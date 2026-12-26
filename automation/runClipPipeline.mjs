import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { bundle } from "@remotion/bundler";
import { getVideoMetadata, renderMedia, renderStill, selectComposition } from "@remotion/renderer";
import { loadConfig } from "./config.mjs";
import { publishToYouTubeShorts } from "./publishers/youtubeShortsPublisher.mjs";
import { resolveCurated3dProp } from "./services/coverGenerator.mjs";
import {
  downloadDriveVideoBuffer,
  revokeDrivePublicAccess,
  uploadCoverToDrive,
  uploadVideoToDrive,
} from "./services/driveStorage.mjs";
import { createDriveClient, createSheetsClient } from "./services/googleAuth.mjs";
import {
  fetchJsonWithRetry,
  formatError,
  log,
  sanitizeSlug,
  withRetry,
} from "./utils/retry.mjs";

const FPS = 30;
const SR = 24000;
const MAX_CLIP_SEC = 85;
const OUTRO_FRAMES = 105; // 3.5s mandatory NFOutro
const CLIPS_HEADERS = [
  "clip_id",
  "source_file",
  "title_yt",
  "description_yt",
  "status",
  "yt_status",
  "scheduled_at",
  "cover_url",
  "drive_out_id",
  "hook_text",
  "processed_at",
];

function parseCliFlags(argv) {
  const args = new Set(argv.slice(2));
  return {
    dryRun: args.has("--dry-run"),
    draft: args.has("--draft"),
    autoSlot: !args.has("--no-auto-slot") && !args.has("--draft"),
  };
}

/**
 * Resolves an ffmpeg binary across Linux/macOS/Windows without requiring a global PATH install.
 * Reuses Remotion's bundled compositor ffmpeg binary when PATH ffmpeg is unavailable.
 */
export function findFfmpegExecutable() {
  const isWin = process.platform === "win32";
  const binName = isWin ? "ffmpeg.exe" : "ffmpeg";

  // Check bundled Remotion compositor first (predictable version with libx264 + aac)
  const remotionDir = path.resolve(process.cwd(), "node_modules", "@remotion");
  if (fs.existsSync(remotionDir)) {
    for (const entry of fs.readdirSync(remotionDir)) {
      if (!entry.startsWith("compositor-")) continue;
      const direct = path.join(remotionDir, entry, binName);
      if (fs.existsSync(direct)) return direct;
      const nested = path.join(remotionDir, entry, "ffmpeg");
      if (!isWin && fs.existsSync(nested)) return nested;
    }
  }

  return binName;
}

function toWibParts(date = new Date()) {
  const formatter = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Jakarta",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
  const map = {};
  for (const p of formatter.formatToParts(date)) map[p.type] = p.value;
  return {
    ymd: `${map.year}-${map.month}-${map.day}`,
    hour: Number(map.hour === "24" ? "00" : map.hour),
    minute: Number(map.minute),
  };
}

function buildWibSlotIso(ymd, hour) {
  const hh = String(hour).padStart(2, "0");
  return `${ymd}T${hh}:00:00+07:00`;
}

function addDaysToYmd(ymd, deltaDays) {
  const [y, m, d] = ymd.split("-").map(Number);
  const utc = Date.UTC(y, m - 1, d + deltaDays, 12, 0, 0);
  return toWibParts(new Date(utc)).ymd;
}

function findNextOpenClipSlot(slotsWib, occupiedKeys) {
  const todayWib = toWibParts(new Date()).ymd;
  const minEpoch = Date.now() + 35 * 60 * 1000;
  const sortedSlots = [...(slotsWib?.length ? slotsWib : [17])].sort((a, b) => a - b);

  for (let dayOffset = 0; dayOffset <= 90; dayOffset++) {
    const ymd = addDaysToYmd(todayWib, dayOffset);
    for (const hour of sortedSlots) {
      const key = `${ymd}|${hour}`;
      if (occupiedKeys.has(key)) continue;
      const iso = buildWibSlotIso(ymd, hour);
      if (new Date(iso).getTime() >= minEpoch) {
        return { iso, key };
      }
    }
  }
  throw new Error("Tidak ada slot jadwal kosong dalam 90 hari ke depan untuk Clips.");
}

async function ensureClipsSheetAndReadState(cfg) {
  const sheets = createSheetsClient(cfg);
  const spreadsheetId = cfg.google.sheetId;
  const tab = cfg.clipper.sheetTab || "Clips";

  const meta = await withRetry(
    async () => sheets.spreadsheets.get({ spreadsheetId, fields: "sheets.properties" }),
    { label: "Sheets get metadata (Clips)", maxAttempts: 3 }
  );

  const exists = (meta.data.sheets || []).some(
    (s) => s.properties?.title?.toLowerCase() === tab.toLowerCase()
  );

  if (!exists) {
    if (cfg.dryRun) {
      log("CLIP-SHEET", `[DRY_RUN] Tab '${tab}' belum ada, simulasi inisialisasi.`);
      return { nextIndex: 1, occupiedKeys: new Set() };
    }
    await sheets.spreadsheets.batchUpdate({
      spreadsheetId,
      requestBody: {
        requests: [{ addSheet: { properties: { title: tab } } }],
      },
    });
    await sheets.spreadsheets.values.update({
      spreadsheetId,
      range: `${tab}!A1:K1`,
      valueInputOption: "USER_ENTERED",
      requestBody: { values: [CLIPS_HEADERS] },
    });
    return { nextIndex: 1, occupiedKeys: new Set() };
  }

  const rowsRes = await withRetry(
    async () =>
      sheets.spreadsheets.values.get({
        spreadsheetId,
        range: `${tab}!A1:K1000`,
      }),
    { label: `Sheets read ${tab}`, maxAttempts: 3 }
  );

  const values = rowsRes.data.values || [];
  let maxIdNum = 0;
  const occupiedKeys = new Set();

  for (let i = 1; i < values.length; i++) {
    const row = values[i] || [];
    const idMatch = String(row[0] || "").match(/clip[-_\s]*(\d+)/i);
    if (idMatch) {
      maxIdNum = Math.max(maxIdNum, Number(idMatch[1]));
    }
    const schedStr = String(row[6] || "").trim();
    if (schedStr) {
      const dt = new Date(schedStr);
      if (!Number.isNaN(dt.getTime())) {
        const wib = toWibParts(dt);
        occupiedKeys.add(`${wib.ymd}|${wib.hour}`);
      }
    }
  }

  return {
    nextIndex: maxIdNum + 1,
    occupiedKeys,
  };
}

async function appendClipRow(cfg, rowValues) {
  if (cfg.dryRun) {
    log("CLIP-SHEET", `[DRY_RUN] Simulasi append baris ke tab ${cfg.clipper.sheetTab}:`, rowValues);
    return;
  }
  const sheets = createSheetsClient(cfg);
  const tab = cfg.clipper.sheetTab || "Clips";
  await withRetry(
    async () =>
      sheets.spreadsheets.values.append({
        spreadsheetId: cfg.google.sheetId,
        range: `${tab}!A:K`,
        valueInputOption: "USER_ENTERED",
        insertDataOption: "INSERT_ROWS",
        requestBody: { values: [rowValues] },
      }),
    { label: `Sheets append ${tab}`, maxAttempts: 3 }
  );
}

async function listInboxClips(cfg) {
  const drive = createDriveClient(cfg);
  const res = await withRetry(
    async () =>
      drive.files.list({
        q: `'${cfg.clipper.inboxFolderId}' in parents and trashed = false and mimeType != 'application/vnd.google-apps.folder'`,
        fields: "files(id, name, mimeType, size, createdTime)",
        orderBy: "createdTime asc",
        pageSize: 50,
        supportsAllDrives: true,
        includeItemsFromAllDrives: true,
      }),
    { label: "Drive list YT_Clips_Inbox", maxAttempts: 3 }
  );

  return (res.data.files || []).filter(
    (f) =>
      String(f.mimeType || "").startsWith("video/") ||
      /\.(mp4|mov|mkv|webm|m4v)$/i.test(String(f.name || ""))
  );
}

async function moveInboxClipToProcessed(cfg, fileId, fileName) {
  if (cfg.dryRun) {
    log("DRIVE", `[DRY_RUN] Simulasi pindah ${fileName} -> folder Processed.`);
    return;
  }
  const drive = createDriveClient(cfg);
  if (cfg.clipper.processedFolderId) {
    await withRetry(
      async () =>
        drive.files.update({
          fileId,
          addParents: cfg.clipper.processedFolderId,
          removeParents: cfg.clipper.inboxFolderId,
          supportsAllDrives: true,
          fields: "id, parents",
        }),
      { label: `Drive move ${fileName} to Processed`, maxAttempts: 3 }
    );
    log("DRIVE", `Klip sumber dipindahkan ke folder Processed (${fileName}).`);
  } else {
    await withRetry(
      async () =>
        drive.files.update({
          fileId,
          requestBody: { name: `[PROCESSED]_${fileName}` },
          supportsAllDrives: true,
        }),
      { label: `Drive rename processed ${fileName}`, maxAttempts: 3 }
    );
  }
}

function writeWavMono16(filePath, samples) {
  const dataLen = samples.length * 2;
  const buf = Buffer.alloc(44 + dataLen);
  buf.write("RIFF", 0);
  buf.writeUInt32LE(36 + dataLen, 4);
  buf.write("WAVE", 8);
  buf.write("fmt ", 12);
  buf.writeUInt32LE(16, 16);
  buf.writeUInt16LE(1, 20);
  buf.writeUInt16LE(1, 22);
  buf.writeUInt32LE(SR, 24);
  buf.writeUInt32LE(SR * 2, 28);
  buf.writeUInt16LE(2, 32);
  buf.writeUInt16LE(16, 34);
  buf.write("data", 36);
  buf.writeUInt32LE(dataLen, 40);
  for (let i = 0; i < samples.length; i++) {
    const v = Math.max(-1, Math.min(1, samples[i]));
    buf.writeInt16LE(Math.round(v * 32767), 44 + i * 2);
  }
  fs.mkdirSync(path.dirname(path.resolve(filePath)), { recursive: true });
  fs.writeFileSync(filePath, buf);
}

async function generateOutroTtsOptional(cfg, text, outAbsPath) {
  const cleanText = String(text || "").trim();
  if (!cleanText || cfg.dryRun) return "";

  const style =
    "Confident, friendly Indonesian male finfluencer voice, crisp brisk pace (~1.05x), clear call to action.";
  const models = Array.from(
    new Set([
      cfg.gemini.ttsModel || "gemini-3.8-flash-tts",
      "gemini-3.8-flash-lite-tts",
      "gemini-3.1-flash-tts-preview",
    ])
  );

  for (const model of models) {
    try {
      const data = await fetchJsonWithRetry(
        "https://generativelanguage.googleapis.com/v1beta/interactions",
        {
          method: "POST",
          headers: {
            "x-goog-api-key": cfg.gemini.apiKey,
            "Content-Type": "application/json; charset=utf-8",
          },
          body: JSON.stringify({
            model,
            input: [
              {
                type: "user_input",
                content: [
                  model.includes("3.8")
                    ? { type: "text", text: cleanText, annotations: [{ type: "speech_metadata", style }] }
                    : { type: "text", text: cleanText },
                ],
              },
            ],
            response_format: { type: "audio" },
            generation_config: { speech_config: [{ voice: cfg.gemini.ttsVoice }] },
          }),
        },
        {
          label: `Outro TTS (${model})`,
          maxAttempts: 2,
          timeoutMs: 45000,
          shouldRetry: (err) => !/limit:\s*0\b|requests per day|not supported/i.test(String(err?.message || "")),
        }
      );

      let audioB64 = null;
      for (const step of data.steps || []) {
        if (step.type === "model_output") {
          for (const c of step.content || []) {
            if (c.type === "audio" && c.data) audioB64 = c.data;
          }
        }
      }
      if (!audioB64) continue;

      const wavBuf = Buffer.from(audioB64, "base64");
      const sampleCount = (wavBuf.length - 44) / 2;
      const pcm = new Float32Array(sampleCount);
      for (let i = 0; i < sampleCount; i++) {
        pcm[i] = wavBuf.readInt16LE(44 + i * 2) / 32768.0;
      }
      writeWavMono16(outAbsPath, pcm);
      log("TTS", `Outro TTS berhasil via ${model} -> ${path.basename(outAbsPath)}`);
      return outAbsPath;
    } catch (err) {
      log("TTS", `Outro TTS (${model}) dilewati (${formatError(err).slice(0, 90)})`);
    }
  }
  return "";
}

async function analyzeClipWithGemini(cfg, mp3Path, fileName, durationSec) {
  const audioB64 = fs.readFileSync(mp3Path).toString("base64");
  const candidateModels = Array.from(
    new Set([
      cfg.gemini.contentModel || "gemini-3.5-flash-lite",
      "gemini-3.6-flash",
      "gemini-3.7-flash",
      "gemini-3.8-flash",
      "gemini-2.5-flash",
    ])
  );

  const prompt = `Kamu adalah Chief Editor & Growth Strategist channel YouTube Shorts "Ngerti Finansial ID".
Tugasmu menganalisis audio klip video podcast/edukasi finansial berdurasi ${durationSec.toFixed(1)} detik (nama file: "${fileName}") lalu membuat paket transformasi split-screen SOP v2.1 (Bagian atas = speaker/podcast, Tengah = Topic Anchor putih + Hook kuning kontras, Bawah = Visual/Data Analisa + Subtitle akurat + Cover Shorts).

ATURAN KETAT:
1. Transkrip subtitle HARUS bahasa Indonesia natural & akurat sesuai ucapan di audio (jangan ngarang kalimat di luar audio!). Pecah jadi potongan singkat 1.5–4 detik di dalam rentang [0, ${durationSec.toFixed(1)}] detik. Gunakan token highlight: {{kata}} untuk fokus kuning, [[kata]] untuk peringatan merah, <<kata>> untuk angka cuan/positif.
2. "topicAnchor": 1-3 kata KAPITAL pendek sebagai judul utama putih di tengah split-screen (contoh: "PROBABILITAS SAHAM", "PANIK MSCI?", "MARGIN CALL!").
3. "hookHeadline": hook punchline KAPITAL berwarna kuning tepat di bawah topicAnchor, maksimal 56 karakter (contoh: "MASUK TANPA HITUNG RISIKO? INI AKIBATNYA!").
4. "hookAccent": 2 kata kapital singkat (contoh: "WAJIB CATAT!", "JANGAN FOMO!").
5. "topSeriesTag": misal "NGERTI SAHAM" atau "NGERTI BISNIS" atau "NGERTI UANG".
6. "insightText": 1 kalimat analisa tajam "Ngerti Finansial" <= 105 karakter yang menjelaskan implikasi praktis bagi audiens.
7. "bottomStats": array berisi TEPAT 2 baris ringkasan perbandingan singkat untuk kartu data di bawah visual, misal [{"label":"Asal FOMO","value":"-35% RUNGKAD","highlight":false},{"label":"Hitung Risiko","value":"+18% STABIL","highlight":true}].
8. "title_yt": judul high-CTR <= 52 karakter WAJIB mengandung "#Shorts" di akhir!
9. "description_yt": 2 kalimat ringkasan + 1 pertanyaan pemicu komen + hashtag (#Shorts #NgertiFinansial #NgertiSaham #Investasi #LiterasiKeuangan).
10. "coverCallout": maksimal 2 kata badge kuning (contoh: "WIN RATE REAL!").
11. "illustration": pilih SATU: "stock_invest", "money_rupiah", "coins", "chart_growth", "credit_card", "bank", "person_think", "house", "car", "shop".
12. "reactionIcon": pilih SATU: "idea", "fire", "money_fly", "arrow_up", "arrow_down", "emoji_shock", "warning".
13. "outroCtaLine1": pertanyaan singkat 4-7 kata untuk komentar audiens.
14. "outroVoText": kalimat penutup lisan <= 12 kata (misal: "Setuju sama poin ini? Komen pendapat lo di bawah!").

KEMBALIKAN STRICT JSON SAJA (tanpa markdown fence).`;

  const responseSchema = {
    type: "OBJECT",
    properties: {
      topicAnchor: { type: "STRING" },
      hookHeadline: { type: "STRING" },
      hookAccent: { type: "STRING" },
      topSeriesTag: { type: "STRING" },
      insightText: { type: "STRING" },
      bottomStats: {
        type: "ARRAY",
        items: {
          type: "OBJECT",
          properties: {
            label: { type: "STRING" },
            value: { type: "STRING" },
            highlight: { type: "BOOLEAN" },
          },
          required: ["label", "value"],
        },
      },
      title_yt: { type: "STRING" },
      description_yt: { type: "STRING" },
      coverCallout: { type: "STRING" },
      illustration: { type: "STRING" },
      reactionIcon: { type: "STRING" },
      outroCtaLine1: { type: "STRING" },
      outroVoText: { type: "STRING" },
      subtitles: {
        type: "ARRAY",
        items: {
          type: "OBJECT",
          properties: {
            startSec: { type: "NUMBER" },
            endSec: { type: "NUMBER" },
            text: { type: "STRING" },
          },
          required: ["startSec", "endSec", "text"],
        },
      },
    },
    required: [
      "topicAnchor",
      "hookHeadline",
      "hookAccent",
      "topSeriesTag",
      "insightText",
      "bottomStats",
      "title_yt",
      "description_yt",
      "coverCallout",
      "illustration",
      "reactionIcon",
      "outroCtaLine1",
      "outroVoText",
      "subtitles",
    ],
  };

  let lastErr;
  for (const model of candidateModels) {
    try {
      const data = await fetchJsonWithRetry(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
        {
          method: "POST",
          headers: {
            "x-goog-api-key": cfg.gemini.apiKey,
            "Content-Type": "application/json; charset=utf-8",
          },
          body: JSON.stringify({
            contents: [
              {
                role: "user",
                parts: [
                  { inlineData: { mimeType: "audio/mp3", data: audioB64 } },
                  { text: prompt },
                ],
              },
            ],
            generationConfig: {
              temperature: 0.45,
              responseMimeType: "application/json",
              responseSchema,
            },
          }),
        },
        {
          label: `Gemini Audio Analyze (${model})`,
          maxAttempts: 2,
          timeoutMs: 90000,
          shouldRetry: (err) => !/limit:\s*0\b|requests per day|not found|is not supported/i.test(String(err?.message || "")),
        }
      );

      const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!rawText) throw new Error(`Gemini (${model}) mengembalikan respon kosong.`);
      const parsed = JSON.parse(rawText);
      log("GEMINI", `Audio klip berhasil dianalisis via ${model} (${parsed.subtitles?.length || 0} subtitle cues).`);
      return parsed;
    } catch (err) {
      lastErr = err;
      log("GEMINI", `Model ${model} gagal (${formatError(err).slice(0, 120)}), coba fallback...`);
    }
  }
  throw lastErr || new Error("Semua model Gemini gagal menganalisis klip.");
}

function normalizeTitleShorts(rawTitle) {
  let clean = String(rawTitle || "Analisa Saham & Investasi").replace(/#shorts\b/gi, "").trim();
  if (clean.length > 44) clean = clean.slice(0, 44).trim().replace(/[,\-:;]+$/, "");
  return `${clean} #Shorts`;
}

function normalizeSubtitlesToFrames(rawSubtitles, clipFrames) {
  const cues = [];
  for (const item of Array.isArray(rawSubtitles) ? rawSubtitles : []) {
    const startF = Math.max(0, Math.round(Number(item.startSec || 0) * FPS));
    const endF = Math.min(clipFrames, Math.max(startF + 18, Math.round(Number(item.endSec || 0) * FPS)));
    const text = String(item.text || "").trim();
    if (!text || startF >= clipFrames - 6) continue;
    cues.push({ start: startF, end: endF, text });
  }
  return cues;
}

export async function runClipPipeline(cliFlags = parseCliFlags(process.argv)) {
  const overrides = { dryRun: cliFlags.dryRun };
  const cfg = loadConfig(overrides);
  cfg.youtube.enabled = true; // Dedicated YouTube Clipper pipeline

  log(
    "CLIPPER",
    `Memulai YT Clipper Pipeline (dryRun=${cfg.dryRun}, autoSlot=${cliFlags.autoSlot}, draft=${cliFlags.draft})...`
  );

  if (!cfg.dryRun) {
    const missing = [];
    if (!cfg.gemini.apiKey) missing.push("GEMINI_API_KEY");
    if (!cfg.google.driveFolderId) missing.push("GOOGLE_DRIVE_FOLDER_ID");
    if (!cfg.google.sheetId) missing.push("GOOGLE_SHEET_ID");
    if (!cfg.clipper.inboxFolderId) missing.push("YT_CLIP_INBOX_FOLDER_ID");
    if (!cfg.youtube.clientId || !cfg.youtube.clientSecret || !cfg.youtube.refreshToken) {
      missing.push("YT_CLIENT_ID / YT_CLIENT_SECRET / YT_REFRESH_TOKEN");
    }
    if (missing.length > 0) {
      throw new Error(`Konfigurasi Clipper belum lengkap: ${missing.join(", ")}`);
    }
  }

  if (cfg.dryRun && (!cfg.google.sheetId || !cfg.clipper.inboxFolderId)) {
    log("CLIPPER", "[DRY_RUN] Env Google minimal kosong; simulasi berhenti bersih dengan exit 0.");
    return { status: "DryRun_Empty" };
  }

  const inboxClips = await listInboxClips(cfg);
  if (inboxClips.length === 0) {
    log("CLIPPER", "Tidak ada file video baru di YT_Clips_Inbox. Pipeline berhenti bersih (No-Op).");
    return { status: "NoClipsPending" };
  }

  const sourceFile = inboxClips[0];
  const sheetState = await ensureClipsSheetAndReadState(cfg);
  const clipId = `CLIP-${String(sheetState.nextIndex).padStart(2, "0")}`;
  const slug = sanitizeSlug(`${clipId}_${path.parse(sourceFile.name).name}`, "clip");
  log("CLIPPER", `Memproses ${clipId} dari Inbox: ${sourceFile.name} (id=${sourceFile.id})`);

  let scheduledAt = null;
  if (cliFlags.autoSlot && !cliFlags.draft) {
    const slot = findNextOpenClipSlot(cfg.clipper.slotsWib, sheetState.occupiedKeys);
    scheduledAt = slot.iso;
    log("CLIPPER", `Slot jadwal otomatis dipilih: ${scheduledAt}`);
  }

  if (cfg.dryRun) {
    await appendClipRow(cfg, [
      clipId,
      sourceFile.name,
      `[DRY_RUN] ${clipId} #Shorts`,
      "Dry-run simulation",
      "DryRun",
      "DryRun_OK",
      scheduledAt || "",
      "",
      "",
      "Dry-run hook",
      new Date().toISOString(),
    ]);
    return { status: "DryRun_Completed", clipId, sourceFile: sourceFile.name, scheduledAt };
  }

  fs.mkdirSync(cfg.tempDir, { recursive: true });
  const publicAutoDir = path.resolve(process.cwd(), "public", "auto");
  fs.mkdirSync(publicAutoDir, { recursive: true });

  const ts = Date.now();
  const rawDownloadPath = path.join(cfg.tempDir, `${slug}_raw${path.extname(sourceFile.name) || ".mp4"}`);
  const clipPublicRel = `auto/clip_${slug}_${ts}.mp4`;
  const clipPublicAbs = path.resolve(process.cwd(), "public", clipPublicRel);
  const speakerRel = `auto/speaker_${slug}_${ts}.jpg`;
  const speakerAbs = path.resolve(process.cwd(), "public", speakerRel);
  const mp3AudioPath = path.join(cfg.tempDir, `${slug}_${ts}.mp3`);
  const outroWavRel = `auto/outro_${slug}_${ts}.wav`;
  const outroWavAbs = path.resolve(process.cwd(), "public", outroWavRel);
  const renderedMp4Path = path.join(cfg.tempDir, `rendered_${slug}_${ts}.mp4`);
  const renderedCoverPath = path.join(cfg.tempDir, `cover_${slug}_${ts}.png`);

  try {
    // 1. Download source clip & normalize with bundled ffmpeg for crash-proof OffthreadVideo
    const { buffer } = await downloadDriveVideoBuffer(cfg, sourceFile.id);
    fs.writeFileSync(rawDownloadPath, buffer);
    log("CLIPPER", `Klip sumber diunduh (${(buffer.length / 1024 / 1024).toFixed(2)} MB).`);

    const ffmpegBin = findFfmpegExecutable();
    execFileSync(
      ffmpegBin,
      [
        "-y",
        "-i",
        rawDownloadPath,
        "-t",
        String(MAX_CLIP_SEC),
        "-c:v",
        "libx264",
        "-preset",
        "veryfast",
        "-crf",
        "21",
        "-pix_fmt",
        "yuv420p",
        "-c:a",
        "aac",
        "-b:a",
        "128k",
        "-movflags",
        "+faststart",
        clipPublicAbs,
      ],
      { stdio: "pipe" }
    );

    execFileSync(
      ffmpegBin,
      ["-y", "-i", clipPublicAbs, "-vn", "-ac", "1", "-ar", "16000", "-b:a", "48k", mp3AudioPath],
      { stdio: "pipe" }
    );

    const meta = await getVideoMetadata(clipPublicAbs);
    const clipDurationSec = Math.max(4, Math.min(MAX_CLIP_SEC, meta.durationInSeconds || 30));
    const clipDurationFrames = Math.max(120, Math.round(clipDurationSec * FPS));
    const isLandscape = (meta.width || 1080) > (meta.height || 1920);
    log("CLIPPER", `Metadata klip ternormalisasi: ${meta.width}x${meta.height}, durasi=${clipDurationSec.toFixed(1)}s, landscape=${isLandscape}`);

    // Extract clear podcast speaker frame (~25% mark) for Split-Screen ClipCover thumbnail
    let extractedSpeakerRel = "";
    try {
      const grabSec = Math.max(0.5, Math.min(clipDurationSec - 0.5, clipDurationSec * 0.25));
      execFileSync(
        ffmpegBin,
        ["-y", "-ss", grabSec.toFixed(2), "-i", clipPublicAbs, "-frames:v", "1", "-q:v", "2", speakerAbs],
        { stdio: "pipe" }
      );
      if (fs.existsSync(speakerAbs)) extractedSpeakerRel = speakerRel;
    } catch (e) {
      log("CLIPPER", `Peringatan gagal ekstrak frame speaker: ${e.message}`);
    }

    // 2. Analyze audio with Gemini Multimodal -> hook, insight, subtitles, SEO copy
    const analysis = await analyzeClipWithGemini(cfg, mp3AudioPath, sourceFile.name, clipDurationSec);
    const finalTitleYt = normalizeTitleShorts(analysis.title_yt);

    // 3. Generate optional Outro CTA TTS voice (never fatal if TTS quota depleted)
    const generatedOutroPath = await generateOutroTtsOptional(cfg, analysis.outroVoText, outroWavAbs);

    // 4. Build fresh Remotion bundle (after public/auto assets exist) & render ClipEpisode MP4 + ClipCover PNG
    const serveUrl = await bundle({
      entryPoint: path.resolve(process.cwd(), "src", "index.ts"),
      webpackOverride: (c) => c,
    });
    const totalFrames = clipDurationFrames + OUTRO_FRAMES;
    const insightStartFrame = Math.round(clipDurationFrames * 0.42);
    const insightDurationFrames = Math.max(120, Math.round(clipDurationFrames * 0.36));
    const bottomImageRel =
      resolveCurated3dProp(`${finalTitleYt} ${analysis.topicAnchor || ""}`, analysis.illustration) ||
      "ref_props/stamp_coins.jpg";

    const clipProps = {
      videoFile: clipPublicRel,
      bottomImageFile: bottomImageRel,
      isLandscape,
      clipDurationFrames,
      outroStartFrame: clipDurationFrames,
      totalFrames,
      topSeriesTag: analysis.topSeriesTag || "NGERTI SAHAM",
      topicAnchor: analysis.topicAnchor || finalTitleYt.replace(/#Shorts/i, "").trim(),
      hookHeadline: analysis.hookHeadline || finalTitleYt.replace(/#Shorts/i, "").trim(),
      hookAccent: analysis.hookAccent || "WAJIB TAU!",
      insightText: analysis.insightText || "Pahami logika risiko & peluangnya sebelum ambil keputusan.",
      insightStartFrame,
      insightDurationFrames,
      bottomStats: Array.isArray(analysis.bottomStats) ? analysis.bottomStats.slice(0, 3) : [],
      illustration: analysis.illustration || "stock_invest",
      reactionIcon: analysis.reactionIcon || "idea",
      subtitles: normalizeSubtitlesToFrames(analysis.subtitles, clipDurationFrames),
      outroCtaLine1: analysis.outroCtaLine1 || "Setuju sama poin ini?",
      outroCtaLine2: "KOMEN DI BAWAH ↓",
      outroAudioFile: generatedOutroPath ? outroWavRel : "",
    };

    const composition = await selectComposition({
      serveUrl,
      id: "ClipEpisode",
      inputProps: clipProps,
    });

    log("RENDER", `Merender ${clipId} (${totalFrames} frames @ concurrency=${cfg.remotionConcurrency})...`);
    await renderMedia({
      composition,
      serveUrl,
      codec: "h264",
      outputLocation: renderedMp4Path,
      inputProps: clipProps,
      concurrency: cfg.remotionConcurrency || 2,
    });

    // Split-screen ClipCover PNG (extracted speaker top + contextual finance visual & bold center text bottom)
    const coverProps = {
      speakerImageFile: extractedSpeakerRel,
      bottomImageFile: bottomImageRel,
      topicAnchor: clipProps.topicAnchor,
      hookYellow: clipProps.hookHeadline,
      seriesTag: clipProps.topSeriesTag,
      illustration: clipProps.illustration,
      reactionIcon: clipProps.reactionIcon,
      calloutText: analysis.coverCallout || "WAJIB TAU!",
      bottomStats: clipProps.bottomStats,
    };
    const coverComp = await selectComposition({
      serveUrl,
      id: "ClipCover",
      inputProps: coverProps,
    });
    await renderStill({
      composition: coverComp,
      serveUrl,
      frame: 0,
      output: renderedCoverPath,
      imageFormat: "png",
      inputProps: coverProps,
    });
    log("COVER", `Split-Screen ClipCover PNG selesai dirender: ${renderedCoverPath}`);

    // 5. Upload transformed video + cover to Drive output folder
    const videoDrive = await uploadVideoToDrive({ cfg, localFilePath: renderedMp4Path, topicId: clipId });
    const coverDrive = await uploadCoverToDrive({ cfg, localFilePath: renderedCoverPath, topicId: clipId });

    // 6. Upload & schedule on YouTube Shorts
    const ytRes = await publishToYouTubeShorts({
      cfg,
      driveFileId: videoDrive.fileId,
      coverFileId: coverDrive.fileId,
      topicId: clipId,
      title: finalTitleYt,
      description: analysis.description_yt,
      scheduledAt,
      draft: cliFlags.draft,
    });

    await revokeDrivePublicAccess(cfg, videoDrive.fileId, videoDrive.permissionId);
    await revokeDrivePublicAccess(cfg, coverDrive.fileId, coverDrive.permissionId);

    // 7. Move Inbox source video to Processed folder ONLY if YouTube upload succeeded
    if (ytRes.ok) {
      await moveInboxClipToProcessed(cfg, sourceFile.id, sourceFile.name);
    }

    await appendClipRow(cfg, [
      clipId,
      sourceFile.name,
      finalTitleYt,
      analysis.description_yt,
      ytRes.ok ? (scheduledAt ? "Scheduled" : "Published") : "Failed",
      ytRes.status,
      scheduledAt || "",
      coverDrive.directDownloadUrl,
      videoDrive.fileId,
      analysis.hookHeadline || "",
      new Date().toISOString(),
    ]);

    log("CLIPPER", `Selesai! ${clipId} -> ${ytRes.status} (${ytRes.url || "N/A"})`);
    return { status: "Completed", clipId, ytRes, scheduledAt };
  } finally {
    for (const p of [rawDownloadPath, clipPublicAbs, speakerAbs, mp3AudioPath, outroWavAbs, renderedMp4Path, renderedCoverPath]) {
      if (p && fs.existsSync(p)) {
        try {
          fs.unlinkSync(p);
        } catch {
          // ignore cleanup failure
        }
      }
    }
  }
}

const isEntryPoint = process.argv[1] && import.meta.url.endsWith(path.basename(process.argv[1]));
if (isEntryPoint) {
  runClipPipeline()
    .then((res) => {
      log("CLIPPER", `Ringkasan runClipPipeline: ${res.status}`);
      process.exit(0);
    })
    .catch((err) => {
      log("CLIPPER", `Pipeline gagal: ${formatError(err)}`);
      process.exit(1);
    });
}
