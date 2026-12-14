/**
 * Cross-Platform Analytics Evaluator (YouTube Data + YouTube Analytics + Instagram Insights + Google Sheets Queue)
 *
 * Usage:
 *   npm run analytics:report
 *   npm run analytics:report -- --write-sheet
 */
import fs from "node:fs";
import path from "node:path";
import { loadConfig } from "../automation/config.mjs";
import {
  createSheetsClient,
  createYouTubeAnalyticsClient,
  createYouTubeClient,
} from "../automation/services/googleAuth.mjs";

const WRITE_SHEET = process.argv.includes("--write-sheet");

function extractId(text, regex) {
  const m = String(text || "").match(regex);
  return m ? m[1] : null;
}

function detectSeries(topicId, title = "") {
  if (/^bb[-_\s]/i.test(topicId) || /bongkar/i.test(title)) return "BONGKAR BISNIS";
  if (/^mm[-_\s]/i.test(topicId) || /\bvs\b|mending/i.test(title)) return "MENDING MANA";
  return "JEBAKAN";
}

function extractHashtags(text = "") {
  return (String(text).match(/#[A-Za-z0-9_]+/g) || []).map((h) => h.toLowerCase());
}

async function fetchInstagramMediaStats(cfg, mediaId) {
  const tok = cfg.meta.instagram.accessToken;
  if (!tok || !mediaId) return null;
  const host = tok.startsWith("IGAA") ? "https://graph.instagram.com" : "https://graph.facebook.com";
  const ver = cfg.meta.graphVersion || "v21.0";

  try {
    const basicRes = await fetch(
      `${host}/${ver}/${mediaId}?fields=id,caption,like_count,comments_count,timestamp,media_product_type&access_token=${encodeURIComponent(tok)}`
    );
    const basic = basicRes.ok ? await basicRes.json() : {};

    let views = null;
    let reach = null;
    let shares = null;
    let saved = null;
    const insRes = await fetch(
      `${host}/${ver}/${mediaId}/insights?metric=reach,shares,saved,views&access_token=${encodeURIComponent(tok)}`
    );
    if (insRes.ok) {
      const ins = await insRes.json();
      for (const m of ins.data || []) {
        const val = Number(m.values?.[0]?.value || 0);
        if (m.name === "views") views = val;
        if (m.name === "reach") reach = val;
        if (m.name === "shares") shares = val;
        if (m.name === "saved") saved = val;
      }
    }
    return {
      views,
      reach,
      likes: Number(basic.like_count || 0),
      comments: Number(basic.comments_count || 0),
      shares,
      saved,
    };
  } catch {
    return null;
  }
}

async function main() {
  const cfg = loadConfig();
  const sheets = createSheetsClient(cfg);
  const yt = createYouTubeClient(cfg);
  const ytAnalytics = createYouTubeAnalyticsClient(cfg);

  // 1. Read Queue Sheet
  const sheetRes = await sheets.spreadsheets.values.get({
    spreadsheetId: cfg.google.sheetId,
    range: `'${cfg.google.sheetTab}'!A1:Q200`,
  });
  const rowsRaw = sheetRes.data.values || [];
  const headers = rowsRaw[0] || [];
  const rows = rowsRaw.slice(1).map((r) => {
    const obj = {};
    headers.forEach((h, i) => {
      obj[h] = r[i] || "";
    });
    return obj;
  });

  const publishedRows = rows.filter((r) => {
    const ytId = extractId(r.yt_status, /Published\s*\(([A-Za-z0-9_-]{11})\)/i) ||
      extractId(r.yt_status, /Scheduled\s*\(([A-Za-z0-9_-]{11})/i);
    return Boolean(ytId) && !/Scheduled/i.test(r.status);
  });

  const videoIds = publishedRows
    .map((r) => extractId(r.yt_status, /\(([A-Za-z0-9_-]{11})/))
    .filter(Boolean);

  console.log(`\n=== NGERTI FINANSIAL ANALYTICS EVALUATOR ===`);
  console.log(`Video terbit ditemukan di Sheet: ${videoIds.length}`);

  // 2. YouTube Data API v3 stats + snippet
  const ytVideoMap = new Map();
  let ytDataError = null;
  if (videoIds.length > 0) {
    try {
      for (let i = 0; i < videoIds.length; i += 50) {
        const chunk = videoIds.slice(i, i + 50);
        const vRes = await yt.videos.list({
          part: ["snippet", "statistics", "contentDetails"],
          id: chunk,
        });
        for (const item of vRes.data.items || []) {
          ytVideoMap.set(item.id, item);
        }
      }
    } catch (err) {
      ytDataError = err?.message || String(err);
    }
  }

  // 3. YouTube Analytics API v2 per video + traffic source
  const ytAnalyticsMap = new Map();
  const trafficSources = [];
  let ytAnalyticsError = null;
  const endDate = new Date().toISOString().slice(0, 10);
  const startDate = "2026-01-01";

  if (videoIds.length > 0) {
    try {
      const aRes = await ytAnalytics.reports.query({
        ids: "channel==MINE",
        startDate,
        endDate,
        dimensions: "video",
        metrics:
          "views,estimatedMinutesWatched,averageViewDuration,averageViewPercentage,likes,comments,shares,subscribersGained",
        filters: `video==${videoIds.slice(0, 200).join(",")}`,
        sort: "-views",
      });
      const cols = (aRes.data.columnHeaders || []).map((c) => c.name);
      for (const row of aRes.data.rows || []) {
        const rec = {};
        cols.forEach((c, idx) => {
          rec[c] = row[idx];
        });
        ytAnalyticsMap.set(rec.video, rec);
      }

      const tRes = await ytAnalytics.reports.query({
        ids: "channel==MINE",
        startDate,
        endDate,
        dimensions: "insightTrafficSourceType",
        metrics: "views,estimatedMinutesWatched",
        sort: "-views",
      });
      const tCols = (tRes.data.columnHeaders || []).map((c) => c.name);
      for (const row of tRes.data.rows || []) {
        const rec = {};
        tCols.forEach((c, idx) => {
          rec[c] = row[idx];
        });
        trafficSources.push(rec);
      }
    } catch (err) {
      ytAnalyticsError = err?.message || String(err);
    }
  }

  if (ytDataError || ytAnalyticsError) {
    console.warn("\n[PERINGATAN API YOUTUBE]");
    if (ytDataError) console.warn("- YouTube Data API:", ytDataError);
    if (ytAnalyticsError) console.warn("- YouTube Analytics API:", ytAnalyticsError);
    console.warn(
      "Pastikan Anda sudah:\n" +
        "  1) Enable 'YouTube Analytics API' di Google Cloud Console\n" +
        "  2) Jalankan ulang `npm run auth:google` untuk mendapatkan token dengan scope baru.\n"
    );
  }

  // 4. Combine per-episode dataset (YouTube + IG + Queue metadata)
  const reportRows = [];
  for (const r of publishedRows) {
    const ytId = extractId(r.yt_status, /\(([A-Za-z0-9_-]{11})/);
    const igId = extractId(r.ig_status, /Published\s*\((\d+)\)/i);
    const vInfo = ytVideoMap.get(ytId);
    const aInfo = ytAnalyticsMap.get(ytId);
    const igStats = igId ? await fetchInstagramMediaStats(cfg, igId) : null;

    const ytTitle = vInfo?.snippet?.title || r.title_yt || r.topic_title;
    const ytViews = Number(aInfo?.views ?? vInfo?.statistics?.viewCount ?? 0);
    const ytLikes = Number(aInfo?.likes ?? vInfo?.statistics?.likeCount ?? 0);
    const ytComments = Number(aInfo?.comments ?? vInfo?.statistics?.commentCount ?? 0);
    const avgPct = Number(aInfo?.averageViewPercentage ?? 0);
    const avgDur = Number(aInfo?.averageViewDuration ?? 0);
    const subsGained = Number(aInfo?.subscribersGained ?? 0);
    const hashtags = [
      ...new Set([...extractHashtags(vInfo?.snippet?.description || ""), ...extractHashtags(r.caption_ig || "")]),
    ];

    reportRows.push({
      topicId: r.topic_id,
      series: detectSeries(r.topic_id, r.topic_title),
      ytId,
      title: ytTitle,
      hasQuestion: /\?/.test(ytTitle),
      hasNumber: /\d|rp/i.test(ytTitle),
      ytViews,
      avgDurSec: +avgDur.toFixed(1),
      retentionPct: +avgPct.toFixed(1),
      ytLikes,
      ytComments,
      ytShares: Number(aInfo?.shares ?? 0),
      subsGained,
      igViews: igStats?.views ?? null,
      igReach: igStats?.reach ?? null,
      igLikes: igStats?.likes ?? 0,
      igSaves: igStats?.saved ?? null,
      hashtags,
      publishedAt: vInfo?.snippet?.publishedAt || r.published_at || r.scheduled_at || "",
    });
  }

  reportRows.sort((a, b) => b.ytViews - a.ytViews);

  // 5. Pattern Evaluation
  const bySeries = {};
  const tagPerf = new Map();
  let qViews = 0, qCount = 0, nonQViews = 0, nonQCount = 0;

  for (const row of reportRows) {
    if (!bySeries[row.series]) bySeries[row.series] = { count: 0, views: 0, retSum: 0 };
    bySeries[row.series].count += 1;
    bySeries[row.series].views += row.ytViews;
    bySeries[row.series].retSum += row.retentionPct;

    if (row.hasQuestion) {
      qCount += 1;
      qViews += row.ytViews;
    } else {
      nonQCount += 1;
      nonQViews += row.ytViews;
    }

    for (const tag of row.hashtags) {
      const cur = tagPerf.get(tag) || { count: 0, views: 0 };
      cur.count += 1;
      cur.views += row.ytViews;
      tagPerf.set(tag, cur);
    }
  }

  // Build Markdown report
  const md = [];
  md.push(`# Ngerti Finansial ID — Laporan Evaluasi Performa Konten`);
  md.push(`_Generated: ${new Date().toISOString()}_`);
  md.push("");
  if (ytDataError || ytAnalyticsError) {
    md.push(`> **Catatan Akses API:** ${ytDataError || ytAnalyticsError}`);
    md.push("");
  }

  md.push(`## 1. Performa Video per Episode (Diurutkan Views YouTube)`);
  md.push(`| ID | Seri | Judul YouTube | YT Views | Retensi % | Avg Durasi | YT Like/Komen | Subs+ | IG Views | IG Save |`);
  md.push(`| :--- | :--- | :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |`);
  for (const r of reportRows) {
    md.push(
      `| ${r.topicId} | ${r.series} | ${r.title.replace(/\|/g, "/")} | ${r.ytViews} | ${r.retentionPct}% | ${r.avgDurSec}s | ${r.ytLikes}/${r.ytComments} | +${r.subsGained} | ${r.igViews ?? "—"} | ${r.igSaves ?? "—"} |`
    );
  }

  md.push("");
  md.push(`## 2. Evaluasi Pola Seri & Judul`);
  for (const [ser, stat] of Object.entries(bySeries)) {
    const avgV = stat.count ? Math.round(stat.views / stat.count) : 0;
    const avgR = stat.count ? (stat.retSum / stat.count).toFixed(1) : "0.0";
    md.push(`- **${ser}** (${stat.count} video): rata-rata **${avgV} views**, retensi rata-rata **${avgR}%**`);
  }
  md.push(
    `- **Judul Kalimat Tanya (\`?\`):** ${qCount} video (rata-rata **${qCount ? Math.round(qViews / qCount) : 0} views**) vs **Tanpa \`?\`:** ${nonQCount} video (rata-rata **${nonQCount ? Math.round(nonQViews / nonQCount) : 0} views**)`
  );

  if (trafficSources.length > 0) {
    md.push("");
    md.push(`## 3. Sumber Traffic YouTube`);
    for (const t of trafficSources) {
      md.push(`- \`${t.insightTrafficSourceType}\`: **${t.views} views** (${Number(t.estimatedMinutesWatched || 0).toFixed(1)} menit)`);
    }
  }

  const topTags = Array.from(tagPerf.entries())
    .sort((a, b) => b[1].views / b[1].count - a[1].views / a[1].count)
    .slice(0, 10);
  if (topTags.length > 0) {
    md.push("");
    md.push(`## 4. Top Hashtags Berdasarkan Rata-rata Views`);
    for (const [tag, s] of topTags) {
      md.push(`- \`${tag}\` (${s.count}x): rata-rata **${Math.round(s.views / s.count)} views**`);
    }
  }

  fs.mkdirSync(path.resolve("previews"), { recursive: true });
  const reportPath = path.resolve("previews", "analytics_report.md");
  fs.writeFileSync(reportPath, md.join("\n"), "utf8");
  console.log(md.join("\n"));
  console.log(`\nLaporan tersimpan ke: ${reportPath}`);

  // 6. Optional Google Sheets Analytics Tab Sync
  if (WRITE_SHEET) {
    const tabName = "Analytics";
    const meta = await sheets.spreadsheets.get({ spreadsheetId: cfg.google.sheetId });
    const exists = (meta.data.sheets || []).some((s) => s.properties?.title === tabName);
    if (!exists) {
      await sheets.spreadsheets.batchUpdate({
        spreadsheetId: cfg.google.sheetId,
        requestBody: { requests: [{ addSheet: { properties: { title: tabName } } }] },
      });
    }
    const values = [
      ["topic_id", "series", "yt_id", "title_yt", "yt_views", "retention_pct", "avg_dur_sec", "yt_likes", "yt_comments", "subs_gained", "ig_views", "ig_reach", "ig_saves", "updated_at"],
      ...reportRows.map((r) => [
        r.topicId,
        r.series,
        r.ytId,
        r.title,
        r.ytViews,
        r.retentionPct,
        r.avgDurSec,
        r.ytLikes,
        r.ytComments,
        r.subsGained,
        r.igViews,
        r.igReach,
        r.igSaves,
        new Date().toISOString(),
      ]),
    ];
    await sheets.spreadsheets.values.update({
      spreadsheetId: cfg.google.sheetId,
      range: `'${tabName}'!A1:N${values.length}`,
      valueInputOption: "RAW",
      requestBody: { values },
    });
    console.log(`Tab "${tabName}" berhasil diupdate di Google Sheet!`);
  }
}

main().catch((err) => {
  console.error("Gagal menjalankan analytics-report:", err?.message || err);
  process.exit(1);
});
