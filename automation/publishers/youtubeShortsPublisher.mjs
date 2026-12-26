import { createYouTubeClient } from "../services/googleAuth.mjs";
import { getDriveVideoStream } from "../services/driveStorage.mjs";
import {
  buildYouTubeSeoTags,
  ensureSeriesPlaylistAndAddVideo,
  postFirstCommentCta,
} from "../services/youtubeManager.mjs";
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
export async function publishToYouTubeShorts({ cfg, driveFileId, coverFileId, topicId, title, description, scheduledAt, draft = false }) {
  if (!cfg.youtube.enabled) {
    return { ok: true, skipped: true, status: "Skipped" };
  }

  const seriesTag = /^clip[-_\s]/i.test(String(topicId || ""))
    ? "#NgertiSaham"
    : /^bb[-_\s]/i.test(String(topicId || ""))
    ? "#BongkarBisnis"
    : /^mm[-_\s]/i.test(String(topicId || ""))
    ? "#MendingMana"
    : "#JebakanMarketing";
  const finalTitle = enforceShortsTag(title);
  const baseDesc = String(description || finalTitle).trim();
  const extraTagsLine = `${/#shorts\b/i.test(baseDesc) ? "" : "#Shorts "}#NgertiFinansial ${seriesTag} #EdukasiFinansial #BisnisIndonesia #Keuangan`.trim();
  const finalDesc = /#ngertifinansial/i.test(baseDesc)
    ? (/#shorts\b/i.test(baseDesc) ? baseDesc : `${baseDesc}\n\n#Shorts`)
    : `${baseDesc}\n\n${extraTagsLine}`;
  const seoTags = buildYouTubeSeoTags({ topicId, title: finalTitle, description: finalDesc });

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
            tags: seoTags,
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

  // Apply custom 9:16 cover thumbnail cleanly, retrying transient upload/processing errors
  // and re-applying after YouTube's async frame picker (~30s later) so auto-frames never overwrite it.
  if (coverFileId) {
    const applyCoverThumbnail = async (label) =>
      withRetry(
        async () => {
          const { stream: coverStream } = await getDriveVideoStream(cfg, coverFileId);
          const thumbRes = await youtube.thumbnails.set({
            videoId,
            media: {
              mimeType: "image/png",
              body: coverStream,
            },
          });
          return thumbRes?.data?.items?.[0]?.shortsAspectRatio?.url || thumbRes?.data?.items?.[0]?.default?.url || "";
        },
        { label, maxAttempts: 4, baseDelayMs: 10000 }
      );

    try {
      log("YT", `Menunggu 35 detik agar transcoding awal YouTube stabil sebelum memasang cover ${videoId}...`);
      await sleep(35000);
      const thumbUrl = await applyCoverThumbnail(`YouTube thumbnails.set (pass 1) ${videoId}`);
      log("YT", `Custom cover thumbnail pass 1 dipasang ke ${videoId}${thumbUrl ? ` (${thumbUrl})` : ""}.`);

      // Wait another 35s and verify/re-apply so YouTube's background storyboard generator doesn't overwrite it
      await sleep(35000);
      let needsReapply = true;
      if (privacyStatus === "public") {
        try {
          const cdnCheck = await fetch(`https://i.ytimg.com/vi/${videoId}/sardefault.jpg`, { method: "HEAD" });
          if (cdnCheck.ok) {
            needsReapply = false;
            log("YT", `Verifikasi CDN sardefault.jpg OK untuk ${videoId}.`);
          }
        } catch {
          needsReapply = true;
        }
      }
      if (needsReapply) {
        await applyCoverThumbnail(`YouTube thumbnails.set (pass 2) ${videoId}`);
        log("YT", `Custom cover thumbnail pass 2 dikunci ke ${videoId}.`);
      }
    } catch (thumbErr) {
      log("YT", `Peringatan: custom thumbnail YT gagal setelah retry (${thumbErr?.message || thumbErr}).`);
    }
  }

  // Auto-assign to Series Playlist (works for public & scheduled videos once `youtube` scope is authorized)
  try {
    await ensureSeriesPlaylistAndAddVideo({ cfg, videoId, topicId });
  } catch (plErr) {
    log("YT", `Info: skip auto-playlist YT (${plErr?.message || plErr}).`);
  }

  // Auto First-Comment CTA (only when immediately public, since YouTube disallows comments on private videos)
  if (privacyStatus === "public") {
    try {
      await postFirstCommentCta({ cfg, videoId, topicId });
    } catch (cmErr) {
      log("YT", `Info: skip auto-first-comment YT (${cmErr?.message || cmErr}).`);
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
