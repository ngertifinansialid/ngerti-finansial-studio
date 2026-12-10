import { fetchJsonWithRetry, log, sleep } from "../utils/retry.mjs";

/**
 * Resolve host & userId automatically for both Meta Instagram modes:
 * - Instagram Login (`IG_ACCESS_TOKEN` starting with `IGAA` or `IG_API_MODE=instagram_login`)
 *   -> uses `https://graph.instagram.com/{version}` (NO Facebook Page linking required!)
 * - Facebook Login (`EAA...` Page/User token or `IG_API_MODE=facebook_login`)
 *   -> uses `https://graph.facebook.com/{version}`
 */
async function resolveInstagramContext(cfg) {
  const ig = cfg.meta.instagram;
  const ver = cfg.meta.graphVersion || "v21.0";

  const useIgLogin =
    ig.apiMode === "instagram_login" ||
    (ig.apiMode !== "facebook_login" && ig.accessToken.startsWith("IGAA"));

  const base = useIgLogin
    ? `https://graph.instagram.com/${ver}`
    : `https://graph.facebook.com/${ver}`;

  let userId = ig.userId;
  if (!userId && useIgLogin) {
    const me = await fetchJsonWithRetry(
      `${base}/me?fields=id,username&access_token=${encodeURIComponent(ig.accessToken)}`,
      { method: "GET" },
      { label: "IG resolve /me", maxAttempts: 3 }
    );
    userId = me?.id;
    log("IG", `Resolved Instagram Login user: @${me?.username || userId} (id=${userId})`);
  }

  if (!userId) {
    throw new Error("IG_USER_ID belum terisi di .env.");
  }

  return { base, userId, useIgLogin };
}

/**
 * Modular Publisher: Instagram Reels via Instagram Graph API
 * Supports both Instagram Login (graph.instagram.com) and Facebook Login (graph.facebook.com).
 * Flow: Create REELS container -> Poll container status until FINISHED -> media_publish.
 */
export async function publishToInstagramReels({ cfg, videoUrl, coverUrl, caption }) {
  const ig = cfg.meta.instagram;
  if (!ig.enabled) {
    return { ok: true, skipped: true, status: "Skipped" };
  }

  if (cfg.dryRun) {
    log("IG", `[DRY_RUN] Simulasi publish Instagram Reels via URL ${videoUrl}`);
    return {
      ok: true,
      status: "DryRun_OK",
      postId: `dry_ig_${Date.now()}`,
    };
  }

  if (!ig.accessToken) {
    throw new Error("Kredensial Instagram belum lengkap (IG_ACCESS_TOKEN).");
  }

  const { base, userId, useIgLogin } = await resolveInstagramContext(cfg);

  // 1. Create Reels media container
  log("IG", `Membuat media container Reels (${useIgLogin ? "Instagram Login" : "Facebook Login"}) untuk user ${userId}...`);
  const createParams = new URLSearchParams({
    media_type: "REELS",
    video_url: videoUrl,
    caption: String(caption || "").slice(0, 2200),
    share_to_feed: ig.shareToFeed ? "true" : "false",
    access_token: ig.accessToken,
  });
  if (coverUrl) {
    createParams.set("cover_url", coverUrl);
  }

  const containerRes = await fetchJsonWithRetry(
    `${base}/${userId}/media`,
    {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: createParams.toString(),
    },
    { label: "IG create REELS container", maxAttempts: 3 }
  );

  const containerId = containerRes?.id;
  if (!containerId) {
    throw new Error(`Instagram gagal membuat container: ${JSON.stringify(containerRes)}`);
  }
  log("IG", `Container dibuat: ${containerId}. Mulai polling status pemrosesan video...`);

  // 2. Poll container status until FINISHED (max ~3 minutes)
  const maxPolls = 30;
  let ready = false;
  for (let i = 1; i <= maxPolls; i++) {
    await sleep(6000);
    const statusUrl = `${base}/${containerId}?fields=status_code,status&access_token=${encodeURIComponent(ig.accessToken)}`;
    const st = await fetchJsonWithRetry(statusUrl, { method: "GET" }, { label: "IG poll status", maxAttempts: 3 });

    const code = String(st?.status_code || "").toUpperCase();
    log("IG", `Poll ${i}/${maxPolls}: status_code=${code || "UNKNOWN"}`);

    if (code === "FINISHED") {
      ready = true;
      break;
    }
    if (code === "ERROR" || code === "EXPIRED") {
      const err = new Error(`Instagram container gagal diproses (${code}): ${st?.status || JSON.stringify(st)}`);
      err.nonRetryable = true;
      throw err;
    }
  }

  if (!ready) {
    throw new Error(`Timeout polling container Instagram (${containerId}) setelah ${maxPolls} percobaan.`);
  }

  // 3. Publish container
  log("IG", `Memanggil media_publish untuk container ${containerId}...`);
  const pubParams = new URLSearchParams({
    creation_id: containerId,
    access_token: ig.accessToken,
  });

  const pubRes = await fetchJsonWithRetry(
    `${base}/${userId}/media_publish`,
    {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: pubParams.toString(),
    },
    { label: "IG media_publish", maxAttempts: 3 }
  );

  const mediaId = pubRes?.id;
  if (!mediaId) {
    throw new Error(`Instagram media_publish tidak mengembalikan ID: ${JSON.stringify(pubRes)}`);
  }

  log("IG", `Instagram Reels berhasil dipublikasikan: mediaId=${mediaId}`);
  return {
    ok: true,
    status: `Published (${mediaId})`,
    postId: mediaId,
  };
}
