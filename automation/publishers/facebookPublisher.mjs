import { downloadDriveVideoBuffer } from "../services/driveStorage.mjs";
import { fetchJsonWithRetry, log } from "../utils/retry.mjs";

function extractDriveId(url) {
  const m = String(url || "").match(/[?&]id=([^&]+)/i);
  return m ? decodeURIComponent(m[1]) : "";
}

async function attachFacebookThumbnail({ cfg, base, videoId, coverFileId, coverUrl }) {
  const resolvedCoverId = coverFileId || extractDriveId(coverUrl);
  if (!resolvedCoverId) return false;
  const fb = cfg.meta.facebook;
  try {
    const { buffer, mimeType } = await downloadDriveVideoBuffer(cfg, resolvedCoverId);
    const form = new FormData();
    form.append("access_token", fb.pageAccessToken);
    form.append("is_preferred", "true");
    form.append("source", new Blob([buffer], { type: mimeType || "image/png" }), "cover.png");

    const res = await fetchJsonWithRetry(
      `${base}/${videoId}/thumbnails`,
      { method: "POST", body: form },
      { label: `FB upload thumbnail (${videoId})`, maxAttempts: 2 }
    );
    log("FB", `Custom cover thumbnail berhasil dipasang ke video ${videoId}: ${JSON.stringify(res)}`);
    return Boolean(res?.success || res?.id);
  } catch (err) {
    log("FB", `Info: gagal pasang custom thumbnail FB (${videoId}): ${err?.message || err}`);
    return false;
  }
}

/**
 * Modular Publisher: Facebook Page Video / Reels via Facebook Graph API
 * Supports:
 * - FB_POST_MODE="reels": Facebook Page Reels API (start -> URL pull -> finish -> /{video_id}/thumbnails)
 * - FB_POST_MODE="video": Classic Page /videos endpoint pulling directly from videoUrl + thumbnail
 */
export async function publishToFacebookPage({ cfg, videoUrl, coverFileId, coverUrl, title, caption, scheduledAt, draft = false }) {
  const fb = cfg.meta.facebook;
  if (!fb.enabled) {
    return { ok: true, skipped: true, status: "Skipped" };
  }

  let scheduledUnix = null;
  if (!draft && scheduledAt) {
    const ms = new Date(scheduledAt).getTime();
    // Meta requires scheduled_publish_time to be 10 minutes .. 29 days in the future
    if (!Number.isNaN(ms) && ms > Date.now() + 10 * 60 * 1000) {
      scheduledUnix = Math.floor(ms / 1000);
    }
  }

  if (cfg.dryRun) {
    log("FB", `[DRY_RUN] Simulasi publish Facebook (${fb.postMode}${draft ? ", DRAFT" : scheduledUnix ? `, scheduled=${scheduledUnix}` : ""}) via URL ${videoUrl}`);
    return {
      ok: true,
      status: draft ? "DryRun_Draft" : scheduledUnix ? `Scheduled (${scheduledUnix})` : "DryRun_OK",
      postId: `dry_fb_${Date.now()}`,
    };
  }

  if (!fb.pageId || !fb.pageAccessToken) {
    throw new Error("Kredensial Facebook belum lengkap (FB_PAGE_ID, FB_PAGE_ACCESS_TOKEN).");
  }

  const base = `https://graph.facebook.com/${cfg.meta.graphVersion}`;
  const description = String(caption || title || "").trim();

  if (fb.postMode === "video") {
    log("FB", `Mengunggah video Page /videos untuk Page ${fb.pageId}...`);
    const params = new URLSearchParams({
      file_url: videoUrl,
      title: String(title || "").slice(0, 255),
      description,
      access_token: fb.pageAccessToken,
    });
    if (draft) {
      params.set("published", "false");
      params.set("unpublished_content_type", "DRAFT");
    } else if (scheduledUnix) {
      params.set("published", "false");
      params.set("scheduled_publish_time", String(scheduledUnix));
    }

    const res = await fetchJsonWithRetry(
      `${base}/${fb.pageId}/videos`,
      {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: params.toString(),
      },
      { label: "FB Page /videos", maxAttempts: 3, timeoutMs: 90000 }
    );

    const videoId = res?.id;
    if (!videoId) throw new Error(`Facebook /videos gagal: ${JSON.stringify(res)}`);
    await attachFacebookThumbnail({ cfg, base, videoId, coverFileId, coverUrl });
    log("FB", `Facebook Page Video berhasil dipublikasikan: id=${videoId}`);
    return {
      ok: true,
      status: draft
        ? `Draft (${videoId})`
        : scheduledUnix
        ? `Scheduled (${videoId} @ ${scheduledAt})`
        : `Published (${videoId})`,
      postId: videoId,
    };
  }

  // Default: Facebook Page Reels API (9:16 vertical native Reels)
  log("FB", `Memulai sesi upload Facebook Reels untuk Page ${fb.pageId}...`);

  // Step 1: Start upload session
  const startParams = new URLSearchParams({
    upload_phase: "start",
    access_token: fb.pageAccessToken,
  });
  const startRes = await fetchJsonWithRetry(
    `${base}/${fb.pageId}/video_reels`,
    {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: startParams.toString(),
    },
    { label: "FB Reels start", maxAttempts: 3 }
  );

  const videoId = startRes?.video_id;
  const uploadUrl = startRes?.upload_url;
  if (!videoId || !uploadUrl) {
    throw new Error(`Facebook Reels start session gagal: ${JSON.stringify(startRes)}`);
  }

  // Step 2: Instruct rupload.facebook.com to pull MP4 directly from Drive URL
  log("FB", `Upload Facebook Reels via file_url (video_id=${videoId})...`);
  await fetchJsonWithRetry(
    uploadUrl,
    {
      method: "POST",
      headers: {
        Authorization: `OAuth ${fb.pageAccessToken}`,
        file_url: videoUrl,
      },
    },
    { label: "FB Reels file_url pull", maxAttempts: 3, timeoutMs: 120000 }
  );

  // Step 3: Finish & Publish (or Draft / Schedule) Reels
  const targetState = draft ? "DRAFT" : scheduledUnix ? "SCHEDULED" : "PUBLISHED";
  log("FB", `Menyelesaikan Facebook Reels (video_id=${videoId}, state=${targetState})...`);
  const finishParams = new URLSearchParams({
    upload_phase: "finish",
    video_id: videoId,
    video_state: targetState,
    description,
    access_token: fb.pageAccessToken,
  });
  if (!draft && scheduledUnix) {
    finishParams.set("scheduled_publish_time", String(scheduledUnix));
  }

  const finishRes = await fetchJsonWithRetry(
    `${base}/${fb.pageId}/video_reels`,
    {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: finishParams.toString(),
    },
    { label: "FB Reels finish", maxAttempts: 3 }
  );

  if (!finishRes?.success && !finishRes?.post_id) {
    throw new Error(`Facebook Reels finish gagal: ${JSON.stringify(finishRes)}`);
  }

  await attachFacebookThumbnail({ cfg, base, videoId, coverFileId, coverUrl });
  const finalId = finishRes.post_id || videoId;
  log("FB", `Facebook Reels berhasil (${targetState}): id=${finalId}`);
  return {
    ok: true,
    status: draft
      ? `Draft (${finalId})`
      : scheduledUnix
      ? `Scheduled (${finalId} @ ${scheduledAt})`
      : `Published (${finalId})`,
    postId: finalId,
  };
}
