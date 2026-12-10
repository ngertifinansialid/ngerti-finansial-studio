import { downloadDriveVideoBuffer } from "../services/driveStorage.mjs";
import { fetchJsonWithRetry, log, sleep, withRetry } from "../utils/retry.mjs";

const TIKTOK_API_BASE = "https://open.tiktokapis.com/v2";

/**
 * Exchange TikTok OAuth 2.0 refresh_token for a fresh access_token.
 */
async function refreshTikTokAccessToken(cfg) {
  const tt = cfg.tiktok;
  const params = new URLSearchParams({
    client_key: tt.clientKey,
    client_secret: tt.clientSecret,
    grant_type: "refresh_token",
    refresh_token: tt.refreshToken,
  });

  const res = await fetchJsonWithRetry(
    `${TIKTOK_API_BASE}/oauth/token/`,
    {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: params.toString(),
    },
    { label: "TikTok OAuth refresh token", maxAttempts: 3 }
  );

  if (!res?.access_token) {
    throw new Error(`TikTok OAuth refresh gagal: ${JSON.stringify(res)}`);
  }

  if (res.refresh_token && res.refresh_token !== tt.refreshToken) {
    log(
      "TIKTOK",
      "PERHATIAN: TikTok merotasi refresh_token baru. Pastikan update secret TT_REFRESH_TOKEN jika perlu."
    );
  }

  return res.access_token;
}

/**
 * Modular Publisher: TikTok Content Posting API v2 (FILE_UPLOAD from Google Drive buffer)
 * Uses FILE_UPLOAD so it does NOT require verified domain ownership (unlike PULL_FROM_URL).
 * Supports both TT_POST_MODE="direct" (video.publish) and "inbox" (video.upload draft).
 */
export async function publishToTikTok({ cfg, driveFileId, caption, draft = false }) {
  const tt = cfg.tiktok;
  if (!tt.enabled) {
    return { ok: true, skipped: true, status: "Skipped" };
  }

  if (cfg.dryRun) {
    log("TIKTOK", `[DRY_RUN] Simulasi upload TikTok (${tt.postMode}/${tt.privacyLevel}) untuk driveFileId=${driveFileId}`);
    return {
      ok: true,
      status: "DryRun_OK",
      postId: `dry_tt_${Date.now()}`,
    };
  }

  if (!tt.clientKey || !tt.clientSecret || !tt.refreshToken) {
    throw new Error("Kredensial TikTok belum lengkap (TT_CLIENT_KEY, TT_CLIENT_SECRET, TT_REFRESH_TOKEN).");
  }

  // 1. Refresh OAuth access token
  const accessToken = await refreshTikTokAccessToken(cfg);

  // 2. Pull MP4 binary from Google Drive directly into memory (no local temp file!)
  log("TIKTOK", `Mengambil binary MP4 dari Google Drive (${driveFileId}) untuk FILE_UPLOAD...`);
  const { buffer } = await downloadDriveVideoBuffer(cfg, driveFileId);
  const videoSize = buffer.length;

  // TikTok chunk rules: for files <= 64MB, single chunk (chunk_size = video_size, total_chunk_count = 1) is cleanest
  const maxSingleChunk = 64 * 1024 * 1024;
  const chunkSize = videoSize <= maxSingleChunk ? videoSize : 10 * 1024 * 1024;
  const totalChunkCount = Math.floor(videoSize / chunkSize);

  const isInbox = tt.postMode === "inbox" || Boolean(draft);
  const initEndpoint = isInbox
    ? `${TIKTOK_API_BASE}/post/publish/inbox/video/init/`
    : `${TIKTOK_API_BASE}/post/publish/video/init/`;

  const initPayload = isInbox
    ? {
        source_info: {
          source: "FILE_UPLOAD",
          video_size: videoSize,
          chunk_size: chunkSize,
          total_chunk_count: totalChunkCount,
        },
      }
    : {
        post_info: {
          title: String(caption || "").slice(0, 2200),
          privacy_level: tt.privacyLevel || "SELF_ONLY",
          disable_duet: Boolean(tt.disableDuet),
          disable_comment: Boolean(tt.disableComment),
          disable_stitch: Boolean(tt.disableStitch),
        },
        source_info: {
          source: "FILE_UPLOAD",
          video_size: videoSize,
          chunk_size: chunkSize,
          total_chunk_count: totalChunkCount,
        },
      };

  // 3. Initialize TikTok upload session
  log("TIKTOK", `Inisialisasi upload TikTok (${tt.postMode}, ${(videoSize / 1024 / 1024).toFixed(2)} MB)...`);
  const initRes = await fetchJsonWithRetry(
    initEndpoint,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json; charset=UTF-8",
      },
      body: JSON.stringify(initPayload),
    },
    { label: "TikTok publish init", maxAttempts: 3 }
  );

  if (initRes?.error?.code && initRes.error.code !== "ok") {
    throw new Error(`TikTok init error [${initRes.error.code}]: ${initRes.error.message}`);
  }

  const publishId = initRes?.data?.publish_id;
  const uploadUrl = initRes?.data?.upload_url;
  if (!publishId || !uploadUrl) {
    throw new Error(`TikTok init tidak mengembalikan publish_id/upload_url: ${JSON.stringify(initRes)}`);
  }

  // 4. Upload video chunks via PUT
  for (let idx = 0; idx < totalChunkCount; idx++) {
    const start = idx * chunkSize;
    const isLast = idx === totalChunkCount - 1;
    const end = isLast ? videoSize - 1 : start + chunkSize - 1;
    const slice = buffer.subarray(start, end + 1);

    await withRetry(
      async () => {
        const res = await fetch(uploadUrl, {
          method: "PUT",
          headers: {
            "Content-Type": "video/mp4",
            "Content-Length": String(slice.length),
            "Content-Range": `bytes ${start}-${end}/${videoSize}`,
          },
          body: slice,
        });
        if (!res.ok) {
          const txt = await res.text();
          const err = new Error(`TikTok PUT chunk ${idx + 1}/${totalChunkCount} HTTP ${res.status}: ${txt.slice(0, 200)}`);
          err.status = res.status;
          throw err;
        }
      },
      { label: `TikTok PUT chunk ${idx + 1}/${totalChunkCount}`, maxAttempts: 3, baseDelayMs: 2000 }
    );
  }

  log("TIKTOK", `Upload binary selesai (publish_id=${publishId}). Polling status...`);

  // 5. Poll publish status until complete
  const maxPolls = 24;
  for (let i = 1; i <= maxPolls; i++) {
    await sleep(5000);
    const stRes = await fetchJsonWithRetry(
      `${TIKTOK_API_BASE}/post/publish/status/fetch/`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json; charset=UTF-8",
        },
        body: JSON.stringify({ publish_id: publishId }),
      },
      { label: "TikTok poll publish status", maxAttempts: 3 }
    );

    const status = String(stRes?.data?.status || "").toUpperCase();
    log("TIKTOK", `Poll ${i}/${maxPolls}: status=${status || "UNKNOWN"}`);

    if (status === "PUBLISH_COMPLETE") {
      return {
        ok: true,
        status: `Published (${publishId})`,
        postId: publishId,
      };
    }
    if (status === "SEND_TO_USER_INBOX") {
      return {
        ok: true,
        status: `Inbox_Draft (${publishId})`,
        postId: publishId,
      };
    }
    if (status === "FAILED") {
      const reason = stRes?.data?.fail_reason || JSON.stringify(stRes);
      const err = new Error(`TikTok publish FAILED: ${reason}`);
      err.nonRetryable = true;
      throw err;
    }
  }

  throw new Error(`Timeout polling TikTok publish_id=${publishId}.`);
}
