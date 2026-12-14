/**
 * Audience Comment & Topic Idea Miner (YouTube Shorts)
 * Usage:
 *   npm run comments:sync
 *   npm run comments:sync -- --write-sheet
 */
import { loadConfig } from "../automation/config.mjs";
import { createSheetsClient } from "../automation/services/googleAuth.mjs";
import { fetchRecentYouTubeComments } from "../automation/services/youtubeManager.mjs";

const WRITE_SHEET = process.argv.includes("--write-sheet");

function looksLikeTopicRequest(text) {
  return /\b(bongkar|bahas|coba|review|mending|vs|bandingin|request|req|spil|spill)\b|\?/i.test(text);
}

async function main() {
  const cfg = loadConfig();
  const sheets = createSheetsClient(cfg);
  const res = await sheets.spreadsheets.values.get({
    spreadsheetId: cfg.google.sheetId,
    range: `'${cfg.google.sheetTab}'!A1:Q200`,
  });

  const rows = (res.data.values || []).slice(1);
  const videoIds = [];
  const topicByVid = new Map();
  for (const r of rows) {
    const m = String(r[9] || "").match(/\(([A-Za-z0-9_-]{11})/);
    if (m && !/Scheduled/i.test(String(r[6] || ""))) {
      videoIds.push(m[1]);
      topicByVid.set(m[1], `${r[0]} — ${r[1]}`);
    }
  }

  console.log(`Mengambil komentar dari ${videoIds.length} video YouTube terbit...`);
  const comments = await fetchRecentYouTubeComments({ cfg, videoIds });
  console.log(`Total komentar ditemukan: ${comments.length}\n`);

  const ideas = comments.filter((c) => looksLikeTopicRequest(c.text));
  for (const c of comments.slice(0, 30)) {
    const tag = looksLikeTopicRequest(c.text) ? "[IDE TOPIK]" : "[KOMEN]";
    console.log(`${tag} (${topicByVid.get(c.videoId) || c.videoId}) @${c.author}: ${c.text.replace(/\s+/g, " ")}`);
  }

  if (WRITE_SHEET && comments.length > 0) {
    const tabName = "Comment_Ideas";
    const meta = await sheets.spreadsheets.get({ spreadsheetId: cfg.google.sheetId });
    if (!(meta.data.sheets || []).some((s) => s.properties?.title === tabName)) {
      await sheets.spreadsheets.batchUpdate({
        spreadsheetId: cfg.google.sheetId,
        requestBody: { requests: [{ addSheet: { properties: { title: tabName } } }] },
      });
    }
    const values = [
      ["is_idea", "episode", "video_id", "author", "comment", "likes", "published_at"],
      ...comments.map((c) => [
        looksLikeTopicRequest(c.text) ? "YES" : "NO",
        topicByVid.get(c.videoId) || "",
        c.videoId,
        c.author,
        c.text,
        c.likes,
        c.publishedAt,
      ]),
    ];
    await sheets.spreadsheets.values.update({
      spreadsheetId: cfg.google.sheetId,
      range: `'${tabName}'!A1:G${values.length}`,
      valueInputOption: "RAW",
      requestBody: { values },
    });
    console.log(`\n${comments.length} komentar (${ideas.length} kandidat ide) disimpan ke tab "${tabName}".`);
  }
}

main().catch((err) => {
  console.error("Gagal sinkronisasi komentar:", err?.message || err);
  process.exit(1);
});
