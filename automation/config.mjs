import path from "node:path";
import dotenv from "dotenv";

dotenv.config();

function parseBool(val, defaultValue = false) {
  if (val === undefined || val === null || val === "") return defaultValue;
  return ["1", "true", "yes", "on"].includes(String(val).trim().toLowerCase());
}

function parseIntSafe(val, defaultValue) {
  const n = parseInt(String(val ?? ""), 10);
  return Number.isFinite(n) && n > 0 ? n : defaultValue;
}

export function loadConfig(overrides = {}) {
  const dryRun =
    overrides.dryRun !== undefined ? Boolean(overrides.dryRun) : parseBool(process.env.DRY_RUN, false);

  const cfg = {
    dryRun,
    timezone: process.env.TIMEZONE || "Asia/Jakarta",
    tempDir: path.resolve(process.cwd(), process.env.TEMP_DIR || "./tmp"),
    remotionConcurrency: parseIntSafe(process.env.REMOTION_CONCURRENCY, 4),
    cleanupLocalTemp: parseBool(process.env.CLEANUP_LOCAL_TEMP, true),
    keepDrivePublicAfterPost: parseBool(process.env.KEEP_DRIVE_PUBLIC_AFTER_POST, true),

    schedule: {
      slotsWib: String(process.env.AUTO_SCHEDULE_SLOTS || "11,17")
        .split(",")
        .map((s) => parseInt(s.trim(), 10))
        .filter((h) => Number.isFinite(h) && h >= 0 && h <= 23)
        .sort((a, b) => a - b),
      maxBufferDays: parseIntSafe(process.env.MAX_SCHEDULE_BUFFER_DAYS, 25),
    },

    gemini: {
      apiKey: process.env.GEMINI_API_KEY || "",
      textModel: process.env.GEMINI_TEXT_MODEL || "gemini-3.5-flash-lite",
      imageModel: process.env.GEMINI_IMAGE_MODEL || "gemini-3.1-flash-image",
      ttsModel: process.env.GEMINI_TTS_MODEL || "gemini-3.8-flash-tts",
      ttsVoice: process.env.GEMINI_TTS_VOICE || "id-id-podcaster-1",
    },

    google: {
      authMode: (process.env.GOOGLE_AUTH_MODE || "oauth").trim().toLowerCase(),
      driveFolderId: (process.env.GOOGLE_DRIVE_FOLDER_ID || "").trim(),
      sheetId: (process.env.GOOGLE_SHEET_ID || "").trim(),
      sheetTab: (process.env.GOOGLE_SHEET_TAB || "Queue").trim(),
      serviceAccountEmail: (process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL || "").trim(),
      serviceAccountPrivateKey: (process.env.GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY || "").replace(/\\n/g, "\n"),
      serviceAccountJsonB64: (process.env.GOOGLE_SERVICE_ACCOUNT_JSON_B64 || "").trim(),
    },

    youtube: {
      enabled: parseBool(process.env.ENABLE_YT_POST, true),
      queueEnabled: parseBool(process.env.ENABLE_QUEUE_YT_POST, false),
      clientId: (process.env.YT_CLIENT_ID || "").trim(),
      clientSecret: (process.env.YT_CLIENT_SECRET || "").trim(),
      refreshToken: (process.env.YT_REFRESH_TOKEN || "").trim(),
      privacyStatus: (process.env.YT_PRIVACY_STATUS || "public").trim().toLowerCase(),
      categoryId: (process.env.YT_CATEGORY_ID || "27").trim(),
    },

    clipper: {
      inboxFolderId: (process.env.YT_CLIP_INBOX_FOLDER_ID || "123FB6-kkTAPOreF1_powuLBtrOdOVFR_").trim(),
      processedFolderId: (process.env.YT_CLIP_PROCESSED_FOLDER_ID || "1rWm9vFl3Z3kZ4uX_4sBaJ9ZlYPRgOLPo").trim(),
      sheetTab: (process.env.YT_CLIP_SHEET_TAB || "Clips").trim(),
      slotsWib: String(process.env.YT_CLIP_SLOTS || "12,19")
        .split(",")
        .map((s) => parseInt(s.trim(), 10))
        .filter((h) => Number.isFinite(h) && h >= 0 && h <= 23)
        .sort((a, b) => a - b),
    },

    meta: {
      graphVersion: (process.env.META_GRAPH_VERSION || "v21.0").trim(),
      instagram: {
        enabled: parseBool(process.env.ENABLE_IG_POST, true),
        // "auto" (detect IGAA token -> graph.instagram.com, EAA token -> graph.facebook.com)
        apiMode: (process.env.IG_API_MODE || "auto").trim().toLowerCase(),
        userId: (process.env.IG_USER_ID || "").trim(),
        accessToken: (process.env.IG_ACCESS_TOKEN || "").trim(),
        shareToFeed: parseBool(process.env.IG_SHARE_TO_FEED, true),
      },
      facebook: {
        enabled: parseBool(process.env.ENABLE_FB_POST, true),
        pageId: (process.env.FB_PAGE_ID || "").trim(),
        pageAccessToken: (process.env.FB_PAGE_ACCESS_TOKEN || "").trim(),
        postMode: (process.env.FB_POST_MODE || "reels").trim().toLowerCase(),
      },
    },

    tiktok: {
      enabled: parseBool(process.env.ENABLE_TT_POST, true),
      clientKey: (process.env.TT_CLIENT_KEY || "").trim(),
      clientSecret: (process.env.TT_CLIENT_SECRET || "").trim(),
      refreshToken: (process.env.TT_REFRESH_TOKEN || "").trim(),
      postMode: (process.env.TT_POST_MODE || "direct").trim().toLowerCase(),
      privacyLevel: (process.env.TT_PRIVACY_LEVEL || "SELF_ONLY").trim().toUpperCase(),
      disableComment: parseBool(process.env.TT_DISABLE_COMMENT, false),
      disableDuet: parseBool(process.env.TT_DISABLE_DUET, false),
      disableStitch: parseBool(process.env.TT_DISABLE_STITCH, false),
    },
  };

  return cfg;
}

/**
 * Validates required configuration keys without ever leaking credential values.
 */
export function validateConfig(cfg, { requireCore = true } = {}) {
  const missing = [];

  if (!cfg.dryRun && requireCore) {
    if (!cfg.gemini.apiKey) missing.push("GEMINI_API_KEY");
    if (!cfg.google.driveFolderId) missing.push("GOOGLE_DRIVE_FOLDER_ID");
    if (!cfg.google.sheetId) missing.push("GOOGLE_SHEET_ID");

    if (cfg.google.authMode === "service_account") {
      if (!cfg.google.serviceAccountJsonB64) {
        if (!cfg.google.serviceAccountEmail) missing.push("GOOGLE_SERVICE_ACCOUNT_EMAIL");
        if (!cfg.google.serviceAccountPrivateKey) missing.push("GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY");
      }
    } else {
      if (!cfg.youtube.clientId) missing.push("YT_CLIENT_ID");
      if (!cfg.youtube.clientSecret) missing.push("YT_CLIENT_SECRET");
      if (!cfg.youtube.refreshToken) missing.push("YT_REFRESH_TOKEN");
    }
  }

  if (missing.length > 0) {
    throw new Error(
      `Konfigurasi .env belum lengkap! Variabel wajib yang kosong: ${missing.join(", ")}. Lihat .env.example.`
    );
  }

  return cfg;
}

export function getPlatformCredentialIssues(cfg) {
  const issues = {
    yt: [],
    ig: [],
    fb: [],
    tt: [],
  };

  if (cfg.youtube.enabled) {
    if (!cfg.youtube.clientId) issues.yt.push("YT_CLIENT_ID");
    if (!cfg.youtube.clientSecret) issues.yt.push("YT_CLIENT_SECRET");
    if (!cfg.youtube.refreshToken) issues.yt.push("YT_REFRESH_TOKEN");
  }

  if (cfg.meta.instagram.enabled) {
    if (!cfg.meta.instagram.accessToken) issues.ig.push("IG_ACCESS_TOKEN");
  }

  if (cfg.meta.facebook.enabled) {
    if (!cfg.meta.facebook.pageId) issues.fb.push("FB_PAGE_ID");
    if (!cfg.meta.facebook.pageAccessToken) issues.fb.push("FB_PAGE_ACCESS_TOKEN");
  }

  if (cfg.tiktok.enabled) {
    if (!cfg.tiktok.clientKey) issues.tt.push("TT_CLIENT_KEY");
    if (!cfg.tiktok.clientSecret) issues.tt.push("TT_CLIENT_SECRET");
    if (!cfg.tiktok.refreshToken) issues.tt.push("TT_REFRESH_TOKEN");
  }

  return issues;
}
