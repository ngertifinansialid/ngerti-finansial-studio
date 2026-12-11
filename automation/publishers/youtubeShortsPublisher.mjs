import { createYouTubeClient } from "../services/googleAuth.mjs";
import { getDriveVideoStream } from "../services/driveStorage.mjs";
import { log, sleep, withRetry } from "../utils/retry.mjs";

function enforceShortsTag(title) {
  const clean = String(title || "Ngerti Finansial").trim();
  if (/#shorts\b/i.test(clean)) return clean.slice(0, 100);
  return `${clean.slice(0, 92).trim()} #Shorts`;
}

/**
 * Modular Publisher: YouTube Shorts (YouTube Data API v3 videos.insert)
 * Streams video directly from Google Drive API using OAuth 2.0 auto-refresh token.
 */
export async function publishToYouTubeShorts({ cfg, driveFileId, coverFileId, title, description, scheduledAt, draft = false }) {
  if (!cfg.youtube.enabled) {
    return { ok: true, skipped: true, status: "Skipped" };
  }

  const finalTitle = enforceShortsTag(title);
  const finalDesc = /#shorts\b/i.test(description || "")
    ? String(description)
    : `${String(description || finalTitle).trim()}\n\n#Shorts #NgertiFinansial`;

  let privacyStatus = draft ? "private" : (cfg.youtube.privacyStatus || "public");
  let publishAtIso = undefined;
  if (!draft && scheduledAt) {
    const dt = new Date(scheduledAt);
    if (!Number.isNaN(dt.getTime()) && dt.getTime() > Date.now() + 60_000) {
      privacyStatus = "private"; // YouTube API requires private when publishAt is set
      publishAtIso = dt.toISOString();
    }
  }

  if (cfg.dryRun) {
    log("YT", `[DRY_RUN] Simulasi upload YouTube Shorts: "${finalTitle}" (privacy=${privacyStatus}${publishAtIso ? `, publishAt=${publishAtIso}` : ""})`);
    return {
      ok: true,
      status: draft ? "DryRun_Draft_Private" : publishAtIso ? `Scheduled (${publishAtIso})` : "DryRun_OK",
      postId: `dry_yt_${Date.now()}`,
      url: "https://youtube.com/shorts/dryrun",
    };
  }

  const youtube = createYouTubeClient(cfg);

  const videoId = await withRetry(
    async (attempt) => {
      log("YT", `Streaming video ${driveFileId} dari Drive ke YouTube Data API v3 (attempt ${attempt})...`);
      const { stream, mimeType } = await getDriveVideoStream(cfg, driveFileId);

      const statusPayload = {
        privacyStatus,
        selfDeclaredMadeForKids: false,
      };
      if (publishAtIso) {
        statusPayload.publishAt = publishAtIso;
      }

      const res = await youtube.videos.insert({
        part: ["snippet", "status"],
        requestBody: {
          snippet: {
            title: finalTitle,
            description: finalDesc,
            categoryId: cfg.youtube.categoryId || "27",
            defaultLanguage: "id",
            defaultAudioLanguage: "id",
            tags: ["Shorts", "NgertiFinansial", "EdukasiFinansial", "Keuangan"],
          },
          status: statusPayload,
        },
        media: {
          mimeType: mimeType || "video/mp4",
          body: stream,
        },
      });

      const id = res?.data?.id;
      if (!id) throw new Error("YouTube videos.insert tidak mengembalikan video ID.");
      return id;
    },
    { label: "YouTube videos.insert", maxAttempts: 3, baseDelayMs: 3000 }
  );

  const url = `https://youtube.com/shorts/${videoId}`;
  log("YT", `YouTube Shorts berhasil dipublikasikan: ${url}`);

  // Wait briefly for YouTube's initial video processor to settle so it doesn't overwrite thumbnails.set
  // Note: On YouTube Shorts, custom thumbnails apply to desktop/search/grid; mobile Shorts shelf relies on frame selection.
  if (coverFileId) {
    try {
      log("YT", `Menunggu 25 detik agar transcoding YouTube stabil sebelum memasang cover ${videoId}...`);
      await sleep(25000);
      const { stream: coverStream } = await getDriveVideoStream(cfg, coverFileId);
      const thumbRes = await youtube.thumbnails.set({
        videoId,
        media: {
          mimeType: "image/png",
          body: coverStream,
        },
      });
      const thumbUrl = thumbRes?.data?.items?.[0]?.default?.url || "";
      log("YT", `Custom cover thumbnail berhasil dipasang ke video ${videoId}${thumbUrl ? ` (${thumbUrl})` : ""}.`);
    } catch (thumbErr) {
      log("YT", `Info: skip custom thumbnail YT (${thumbErr?.message || thumbErr}).`);
    }
  }

  return {
    ok: true,
    status: draft
      ? `Draft_Private (${videoId})`
      : publishAtIso
      ? `Scheduled (${videoId} @ ${publishAtIso})`
      : `Published (${videoId})`,
    postId: videoId,
    url,
  };
}
