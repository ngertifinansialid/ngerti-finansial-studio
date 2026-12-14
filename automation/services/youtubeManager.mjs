import { createYouTubeClient } from "./googleAuth.mjs";
import { log, withRetry } from "../utils/retry.mjs";

const SERIES_PLAYLIST_MAP = [
  { prefix: /^bb[-_\s]/i, title: "BONGKAR BISNIS — Hitungan Real UMKM", desc: "Bongkar modal, omzet, twist sampingan, biaya tersembunyi, dan BEP bisnis nyata Indonesia." },
  { prefix: /^mm[-_\s]/i, title: "MENDING MANA — Duel Keputusan Finansial", desc: "Perbandingan angka nyata A vs B biar nggak salah ambil keputusan keuangan & bisnis." },
  { prefix: /^jb[-_\s]/i, title: "JEBAKAN — Trik Psikologi Harga & Marketing", desc: "Bongkar trik marketing, harga, dan jebakan finansial sehari-hari." },
];

function resolveSeriesPlaylistMeta(topicId) {
  const id = String(topicId || "").trim();
  const hit = SERIES_PLAYLIST_MAP.find((s) => s.prefix.test(id));
  return hit || { title: "Ngerti Finansial ID — Edukasi Keuangan", desc: "Biar nggak cuma dengar, tapi ngerti." };
}

/**
 * Ensures the series playlist exists on the channel and adds the video to it.
 */
export async function ensureSeriesPlaylistAndAddVideo({ cfg, videoId, topicId }) {
  if (!videoId || cfg.dryRun) return null;
  const youtube = createYouTubeClient(cfg);
  const target = resolveSeriesPlaylistMeta(topicId);

  const listRes = await withRetry(
    async () =>
      youtube.playlists.list({
        part: ["snippet"],
        mine: true,
        maxResults: 50,
      }),
    { label: "YouTube playlists.list", maxAttempts: 2 }
  );

  let playlist = (listRes.data.items || []).find(
    (p) => String(p.snippet?.title || "").trim().toLowerCase() === target.title.toLowerCase()
  );

  if (!playlist) {
    const createRes = await withRetry(
      async () =>
        youtube.playlists.insert({
          part: ["snippet", "status"],
          requestBody: {
            snippet: {
              title: target.title,
              description: target.desc,
              defaultLanguage: "id",
            },
            status: { privacyStatus: "public" },
          },
        }),
      { label: "YouTube playlists.insert", maxAttempts: 2 }
    );
    playlist = createRes.data;
    log("YT", `Playlist seri baru dibuat: "${target.title}" (${playlist.id})`);
  }

  if (playlist?.id) {
    await withRetry(
      async () =>
        youtube.playlistItems.insert({
          part: ["snippet"],
          requestBody: {
            snippet: {
              playlistId: playlist.id,
              resourceId: {
                kind: "youtube#video",
                videoId,
              },
            },
          },
        }),
      { label: "YouTube playlistItems.insert", maxAttempts: 2 }
    );
    log("YT", `Video ${videoId} ditambahkan ke playlist "${target.title}".`);
  }

  return playlist?.id || null;
}

/**
 * Posts an engagement CTA as the first comment on a newly published public Short.
 */
export async function postFirstCommentCta({ cfg, videoId, topicId, commentText }) {
  if (!videoId || cfg.dryRun) return null;
  const youtube = createYouTubeClient(cfg);
  const isBb = /^bb[-_\s]/i.test(String(topicId || ""));
  const isMm = /^mm[-_\s]/i.test(String(topicId || ""));
  const text =
    String(commentText || "").trim() ||
    (isBb
      ? "Menurut lo hitungan bisnis ini masuk akal atau kemahalan? Komen BISNIS apa lagi yang wajib kita bongkar selanjutnya! ↓"
      : isMm
      ? "Kalau posisi lo sekarang, lo tim kiri atau tim kanan? Tulis alasan lo di bawah, gue baca semua! ↓"
      : "Lo pernah ketipu trik kayak gini juga nggak? Share pengalaman lo di kolom komentar! ↓");

  const res = await withRetry(
    async () =>
      youtube.commentThreads.insert({
        part: ["snippet"],
        requestBody: {
          snippet: {
            videoId,
            topLevelComment: {
              snippet: { textOriginal: text },
            },
          },
        },
      }),
    { label: "YouTube commentThreads.insert", maxAttempts: 2 }
  );

  log("YT", `First Comment CTA diposting ke ${videoId}.`);
  return res.data?.id || null;
}

/**
 * Updates title, description, or tags on an existing YouTube video safely.
 */
export async function updateVideoMetadata({ cfg, videoId, title, description, tags }) {
  const youtube = createYouTubeClient(cfg);
  const existing = await youtube.videos.list({ part: ["snippet"], id: [videoId] });
  const snippet = existing.data.items?.[0]?.snippet;
  if (!snippet) throw new Error(`Video ${videoId} tidak ditemukan.`);

  const res = await youtube.videos.update({
    part: ["snippet"],
    requestBody: {
      id: videoId,
      snippet: {
        ...snippet,
        title: title !== undefined ? title : snippet.title,
        description: description !== undefined ? description : snippet.description,
        tags: tags !== undefined ? tags : snippet.tags,
        categoryId: snippet.categoryId || cfg.youtube.categoryId || "27",
      },
    },
  });
  return res.data;
}

/**
 * Fetches recent top-level comments across a list of YouTube video IDs.
 */
export async function fetchRecentYouTubeComments({ cfg, videoIds = [], maxPerVideo = 25 }) {
  const youtube = createYouTubeClient(cfg);
  const collected = [];

  for (const videoId of videoIds) {
    try {
      const res = await youtube.commentThreads.list({
        part: ["snippet"],
        videoId,
        maxResults: maxPerVideo,
        order: "time",
        textFormat: "plainText",
      });
      for (const item of res.data.items || []) {
        const c = item.snippet?.topLevelComment?.snippet;
        if (!c) continue;
        collected.push({
          videoId,
          commentId: item.id,
          author: c.authorDisplayName || "Viewer",
          text: c.textDisplay || "",
          likes: Number(c.likeCount || 0),
          publishedAt: c.publishedAt || "",
        });
      }
    } catch (err) {
      log("COMMENTS", `Lewati komentar YT ${videoId}: ${err?.message || err}`);
    }
  }
  return collected;
}
