import { createYouTubeClient } from "./googleAuth.mjs";
import { log, withRetry } from "../utils/retry.mjs";

const BASE_SEO_TAGS = [
  "ngerti finansial",
  "ngerti finansial id",
  "finansial",
  "ekonomi indonesia",
  "literasi keuangan",
  "tips keuangan",
  "edukasi keuangan",
  "personal finance",
  "bisnis",
  "tips bisnis",
  "umkm",
  "peluang usaha",
  "modal usaha",
  "cuan",
  "investasi",
  "investasi indonesia",
  "saham indonesia",
  "uang",
  "rupiah",
  "keuangan",
  "financial education",
  "financial literacy",
  "indonesia",
  "shorts",
  "youtube shorts",
];

const TOPIC_KEYWORD_TAGS = [
  [/laundry|setrika|dryer/i, ["bisnis laundry", "usaha laundry", "laundry koin"]],
  [/jaket|winter/i, ["sewa jaket", "bisnis sewa", "bisnis musiman"]],
  [/warung|madura|sembako/i, ["warung madura", "bisnis warung", "usaha sembako"]],
  [/gym|fitness/i, ["bisnis gym", "usaha fitness"]],
  [/nasgor|nasi goreng|pecel|kantin|kuliner|kopi|teh|ayam/i, ["bisnis kuliner", "usaha makanan", "umkm kuliner", "franchise makanan"]],
  [/saham|reksadana|etf|idx|us/i, ["saham", "reksadana", "ihsg", "investasi pemula"]],
  [/kpr|rumah|properti|ruko/i, ["kpr", "properti", "sewa ruko", "cicilan rumah"]],
  [/kur|utang|pinjam|tabungan/i, ["pinjaman kur", "kur umkm", "modal usaha"]],
  [/iklan|endorse|influencer|agency|konten|shopee|tiktok/i, ["digital marketing", "marketing", "tiktok shop", "shopee", "ide konten"]],
  [/gaji|karyawan|freelance|grosir|diskon|ongkir/i, ["manajemen bisnis", "strategi bisnis", "psikologi harga"]],
];

/**
 * Builds up to ~30 high-performing Indonesian & English SEO tags staying safely inside YouTube's 500-char limit.
 */
export function buildYouTubeSeoTags({ topicId = "", title = "", description = "" } = {}) {
  const id = String(topicId || "").trim();
  const combined = `${id} ${title} ${description}`;
  const candidates = [];

  if (/^bb[-_\s]/i.test(id)) {
    candidates.push("bongkar bisnis", "analisa bisnis", "hitung bep", "ide bisnis");
  } else if (/^mm[-_\s]/i.test(id)) {
    candidates.push("mending mana", "perbandingan bisnis", "keputusan finansial");
  } else if (/^jb[-_\s]/i.test(id)) {
    candidates.push("jebakan marketing", "trik marketing", "psikologi konsumen");
  }

  for (const [rx, extra] of TOPIC_KEYWORD_TAGS) {
    if (rx.test(combined)) candidates.push(...extra);
  }

  for (const hm of String(description).match(/#([A-Za-z0-9_]+)/g) || []) {
    candidates.push(hm.slice(1).toLowerCase());
  }

  candidates.push(...BASE_SEO_TAGS);

  const unique = [];
  const seen = new Set();
  let totalChars = 0;
  for (const raw of candidates) {
    const clean = String(raw || "").trim().replace(/[<>]/g, "");
    if (!clean) continue;
    const key = clean.toLowerCase();
    if (seen.has(key)) continue;
    const addedLen = clean.includes(" ") ? clean.length + 2 : clean.length;
    if (totalChars + addedLen + 1 > 475 || unique.length >= 31) break;
    seen.add(key);
    unique.push(clean);
    totalChars += addedLen + 1;
  }
  return unique;
}

const SERIES_PLAYLIST_MAP = [
  { prefix: /^clip[-_\s]/i, title: "NGERTI SAHAM & INVESTASI — Clips", desc: "Klip edukasi saham, IHSG, psikologi trading, dan literasi keuangan dengan analisa Ngerti Finansial ID." },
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
      ? "Di kota lo hitungan modal segini CUKUP atau KEMAHALAN? Ketik 1 kata di bawah + mau bongkar bisnis apa lagi? 👇"
      : isMm
      ? "Jujur, di kondisi lo sekarang lebih pilih KIRI atau KANAN? Ketik pilihan lo di bawah 👇"
      : "Pernah kejebak trik yang sama? Ketik PERNAH atau BELUM di bawah 👇");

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
