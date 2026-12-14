/**
 * Backfill & Optimize Existing Automated YouTube Videos:
 * 1) Expands generic 4 tags -> ~28-31 high-performing Indonesian/English SEO tags + niche hashtags
 * 2) Adds every video to its Series Playlist (JEBAKAN / MENDING MANA / BONGKAR BISNIS)
 * 3) Posts First-Comment CTA on public videos that have 0 comments so far
 *
 * Usage:
 *   npm run yt:optimize
 */
import { loadConfig } from "../automation/config.mjs";
import { createSheetsClient, createYouTubeClient } from "../automation/services/googleAuth.mjs";
import {
  buildYouTubeSeoTags,
  ensureSeriesPlaylistAndAddVideo,
  postFirstCommentCta,
  updateVideoMetadata,
} from "../automation/services/youtubeManager.mjs";

async function main() {
  const cfg = loadConfig();
  const sheets = createSheetsClient(cfg);
  const yt = createYouTubeClient(cfg);

  const res = await sheets.spreadsheets.values.get({
    spreadsheetId: cfg.google.sheetId,
    range: `'${cfg.google.sheetTab}'!A1:Q60`,
  });
  const rows = (res.data.values || []).slice(1);

  const targets = [];
  for (const r of rows) {
    const topicId = String(r[0] || "").trim();
    const ytStat = String(r[9] || "");
    const vid = ytStat.match(/\(([A-Za-z0-9_-]{11})/)?.[1];
    if (topicId && vid) {
      targets.push({ topicId, topicTitle: r[1] || "", vid });
    }
  }

  console.log(`Mengoptimasi ${targets.length} video YouTube dari Google Sheet...`);
  const existingRes = await yt.videos.list({
    part: ["snippet", "status", "statistics"],
    id: targets.map((t) => t.vid),
  });
  const vMap = new Map((existingRes.data.items || []).map((v) => [v.id, v]));

  // Check existing playlists items once to avoid duplicates
  const plCache = new Map();
  const playlistsRes = await yt.playlists.list({ part: ["snippet"], mine: true, maxResults: 50 });
  for (const pl of playlistsRes.data.items || []) {
    const itemsRes = await yt.playlistItems.list({
      part: ["snippet"],
      playlistId: pl.id,
      maxResults: 50,
    });
    plCache.set(
      pl.id,
      new Set((itemsRes.data.items || []).map((i) => i.snippet?.resourceId?.videoId).filter(Boolean))
    );
  }

  for (const t of targets) {
    const v = vMap.get(t.vid);
    if (!v) continue;

    const title = v.snippet?.title || t.topicTitle;
    const oldDesc = String(v.snippet?.description || "").trim();
    const seriesTag = /^bb[-_\s]/i.test(t.topicId)
      ? "#BongkarBisnis"
      : /^mm[-_\s]/i.test(t.topicId)
      ? "#MendingMana"
      : "#JebakanMarketing";
    const extraTagsLine = `${/#shorts\b/i.test(oldDesc) ? "" : "#Shorts "}#NgertiFinansial ${seriesTag} #EdukasiFinansial #BisnisIndonesia #Keuangan`.trim();
    const newDesc = /#ngertifinansial/i.test(oldDesc) ? oldDesc : `${oldDesc}\n\n${extraTagsLine}`.trim();
    const seoTags = buildYouTubeSeoTags({ topicId: t.topicId, title, description: `${newDesc} ${t.topicTitle}` });

    try {
      await updateVideoMetadata({
        cfg,
        videoId: t.vid,
        description: newDesc,
        tags: seoTags,
      });
      console.log(`[SEO] ${t.topicId} (${t.vid}): updated ${seoTags.length} tags & hashtags.`);
    } catch (e) {
      console.warn(`[SEO] Skip ${t.topicId} (${t.vid}): ${e?.message || e}`);
    }

    try {
      // Ensure playlist exists & add only if not already inside any matching series playlist
      const targetSeriesPrefix = t.topicId.slice(0, 2).toUpperCase();
      let alreadyInPlaylist = false;
      for (const [plId, vidSet] of plCache.entries()) {
        const plObj = (playlistsRes.data.items || []).find((p) => p.id === plId);
        const plTitle = String(plObj?.snippet?.title || "").toUpperCase();
        const matchesSeries =
          (targetSeriesPrefix === "BB" && plTitle.includes("BONGKAR")) ||
          (targetSeriesPrefix === "MM" && plTitle.includes("MENDING")) ||
          (targetSeriesPrefix === "JB" && plTitle.includes("JEBAKAN"));
        if (matchesSeries && vidSet.has(t.vid)) {
          alreadyInPlaylist = true;
          break;
        }
      }
      if (!alreadyInPlaylist) {
        const plId = await ensureSeriesPlaylistAndAddVideo({ cfg, videoId: t.vid, topicId: t.topicId });
        if (plId) {
          if (!plCache.has(plId)) plCache.set(plId, new Set());
          plCache.get(plId).add(t.vid);
        }
      }
    } catch (e) {
      console.warn(`[PLAYLIST] Skip ${t.topicId} (${t.vid}): ${e?.message || e}`);
    }

    // Post First Comment CTA on public videos that have 0 comments
    const commentCount = Number(v.statistics?.commentCount || 0);
    if (v.status?.privacyStatus === "public" && commentCount === 0) {
      try {
        await postFirstCommentCta({ cfg, videoId: t.vid, topicId: t.topicId });
      } catch (e) {
        console.warn(`[COMMENT] Skip ${t.topicId} (${t.vid}): ${e?.message || e}`);
      }
    }
  }

  console.log("\nOptimasi semua video YouTube selesai!");
}

main().catch((err) => {
  console.error("Gagal yt:optimize:", err?.message || err);
  process.exit(1);
});
