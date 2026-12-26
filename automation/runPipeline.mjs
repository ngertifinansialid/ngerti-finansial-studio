import fs from "node:fs";
import path from "node:path";
import { loadConfig, validateConfig } from "./config.mjs";
import {
  claimNextPendingTopic,
  ensureSheetSchema,
  getNextAvailableScheduleSlot,
  SHEET_STATUS,
  updateRowFields,
} from "./services/sheetsTracker.mjs";
import {
  revokeDrivePublicAccess,
  uploadCoverToDrive,
  uploadVideoToDrive,
} from "./services/driveStorage.mjs";
import { generateAndRenderEpisode, generateContentBlueprint } from "./services/contentGenerator.mjs";
import { generateAndRenderCover, generateCoverObjectImage, resolveCurated3dProp } from "./services/coverGenerator.mjs";
import { publishToYouTubeShorts } from "./publishers/youtubeShortsPublisher.mjs";
import { publishToInstagramReels } from "./publishers/instagramPublisher.mjs";
import { publishToFacebookPage } from "./publishers/facebookPublisher.mjs";
import { publishToTikTok } from "./publishers/tiktokPublisher.mjs";
import { createYouTubeClient } from "./services/googleAuth.mjs";
import { postFirstCommentCta } from "./services/youtubeManager.mjs";
import { formatError, log, nowIso, sanitizeSlug } from "./utils/retry.mjs";

function getCliArg(prefix) {
  const hit = process.argv.find((a) => a.startsWith(`${prefix}=`));
  return hit ? hit.slice(prefix.length + 1) : undefined;
}

function extractDriveFileId(url) {
  const m = String(url || "").match(/[?&]id=([^&]+)/i);
  return m ? decodeURIComponent(m[1]) : undefined;
}

async function runIsolatedPublisher(name, fn) {
  try {
    const res = await fn();
    return {
      ok: true,
      skipped: Boolean(res?.skipped),
      status: res?.status || "Published",
      error: null,
    };
  } catch (err) {
    const msg = formatError(err);
    log(name, `GAGAL: ${msg}`);
    return {
      ok: false,
      skipped: false,
      status: "Failed",
      error: `${name}: ${msg}`,
    };
  }
}

function isFutureIso(isoStr) {
  if (!isoStr) return false;
  const ms = new Date(isoStr).getTime();
  return !Number.isNaN(ms) && ms > Date.now() + 60_000;
}

async function processScheduledRelease(cfg, topicRow) {
  log("PIPELINE", `Merilis konten terjadwal ${topicRow.topic_id} (Drive ID=${topicRow.drive_file_id})...`);
  const needsYt = cfg.youtube.enabled && cfg.youtube.queueEnabled && !String(topicRow.yt_status || "").match(/Published|Scheduled/i);
  const needsFb = cfg.meta.facebook.enabled && !String(topicRow.fb_status || "").match(/Published|Scheduled/i);
  const needsIg = cfg.meta.instagram.enabled && !String(topicRow.ig_status || "").match(/Published/i);
  const needsTt = cfg.tiktok.enabled && !String(topicRow.tt_status || "").match(/Published|Inbox_Draft/i);

  let igRes = { ok: true, skipped: true, status: topicRow.ig_status || "Skipped", error: null };
  let ytRes = { ok: true, skipped: true, status: topicRow.yt_status || "Skipped", error: null };
  let fbRes = { ok: true, skipped: true, status: topicRow.fb_status || "Skipped", error: null };
  let ttRes = { ok: true, skipped: true, status: topicRow.tt_status || "Skipped", error: null };

  const coverFileId = extractDriveFileId(topicRow.cover_url);

  if (needsYt) {
    ytRes = await runIsolatedPublisher("YT", () =>
      publishToYouTubeShorts({
        cfg,
        driveFileId: topicRow.drive_file_id,
        coverFileId,
        topicId: topicRow.topic_id,
        title: topicRow.title_yt,
        description: topicRow.caption_ig || topicRow.title_yt,
      })
    );
    await updateRowFields(cfg, topicRow.rowNumber, topicRow.headers, { yt_status: ytRes.status });
  } else if (cfg.youtube.enabled && /^Scheduled\s*\(([A-Za-z0-9_-]{8,})/i.test(String(topicRow.yt_status || ""))) {
    // Scheduled YouTube Shorts had privacy=private at upload time; once release time arrives & video becomes public,
    // automatically drop the engaging First Comment CTA if zero comments exist yet.
    const ytId = String(topicRow.yt_status).match(/^Scheduled\s*\(([A-Za-z0-9_-]{8,})/i)?.[1];
    if (ytId && !cfg.dryRun) {
      try {
        const youtube = createYouTubeClient(cfg);
        const vidRes = await youtube.videos.list({ part: ["status", "statistics"], id: [ytId] });
        const vid = vidRes.data.items?.[0];
        if (vid?.status?.privacyStatus === "public" && Number(vid?.statistics?.commentCount || 0) === 0) {
          await postFirstCommentCta({ cfg, videoId: ytId, topicId: topicRow.topic_id });
        }
      } catch (cmErr) {
        log("YT", `Info: skip release first-comment YT (${cmErr?.message || cmErr}).`);
      }
    }
  }
  if (needsIg) {
    igRes = await runIsolatedPublisher("IG", () =>
      publishToInstagramReels({
        cfg,
        videoUrl: topicRow.video_url,
        coverUrl: topicRow.cover_url || undefined,
        caption: topicRow.caption_ig,
      })
    );
    await updateRowFields(cfg, topicRow.rowNumber, topicRow.headers, { ig_status: igRes.status });
  }
  if (needsFb) {
    fbRes = await runIsolatedPublisher("FB", () =>
      publishToFacebookPage({
        cfg,
        videoUrl: topicRow.video_url,
        coverFileId,
        coverUrl: topicRow.cover_url || undefined,
        title: topicRow.title_yt,
        caption: topicRow.caption_fb,
      })
    );
    await updateRowFields(cfg, topicRow.rowNumber, topicRow.headers, { fb_status: fbRes.status });
  }
  if (needsTt) {
    ttRes = await runIsolatedPublisher("TT", () =>
      publishToTikTok({
        cfg,
        driveFileId: topicRow.drive_file_id,
        caption: topicRow.caption_tiktok,
      })
    );
    await updateRowFields(cfg, topicRow.rowNumber, topicRow.headers, { tt_status: ttRes.status });
  }

  const errors = [ytRes, igRes, fbRes, ttRes].filter((r) => !r.ok).map((r) => r.error);
  const finalStatus = errors.length === 0 ? SHEET_STATUS.PUBLISHED_ALL : SHEET_STATUS.PARTIAL_PUBLISHED;
  await updateRowFields(cfg, topicRow.rowNumber, topicRow.headers, {
    status: finalStatus,
    published_at: nowIso(),
    error_log: errors.join(" | ").slice(0, 1500),
  });
  log("PIPELINE", `Rilis terjadwal ${topicRow.topic_id} selesai -> ${finalStatus}`);
  return { status: finalStatus, topicId: topicRow.topic_id, platforms: { yt: ytRes, ig: igRes, fb: fbRes, tt: ttRes } };
}

export async function runPipeline(options = {}) {
  const dryRunArg = process.argv.includes("--dry-run") || options.dryRun;
  const draftMode = process.argv.includes("--draft") || Boolean(options.draft);
  const produceOnly = process.argv.includes("--produce-only") || Boolean(options.produceOnly);
  const releaseOnly = process.argv.includes("--release-only") || Boolean(options.releaseOnly);
  const autoSlot = process.argv.includes("--auto-slot") || Boolean(options.autoSlot);
  const keepReviewCopy = process.argv.includes("--keep-review-copy") || Boolean(options.keepReviewCopy) || draftMode;
  const scheduledAtArg = getCliArg("--schedule") || options.scheduledAt;
  const minScheduleArg = getCliArg("--min-schedule") || options.minSchedule;
  const targetTopicId = getCliArg("--topic") || options.topicId;

  const cfg = validateConfig(loadConfig({ dryRun: dryRunArg ? true : undefined }));
  const claimMode = releaseOnly ? "release_only" : produceOnly ? "produce_only" : "all";

  log(
    "PIPELINE",
    `Memulai Cloud Auto-Post Pipeline SOP v2.1 (dryRun=${cfg.dryRun}, mode=${claimMode}, autoSlot=${autoSlot}, draft=${draftMode}${minScheduleArg ? `, minSchedule=${minScheduleArg}` : ""}${targetTopicId ? `, topic=${targetTopicId}` : ""})...`
  );

  await ensureSheetSchema(cfg);

  // Release-only mode: drain ALL due Scheduled rows (e.g. IG Reels at 11:00 & 17:00 WIB) without rendering
  if (releaseOnly) {
    const released = [];
    while (true) {
      const dueRow = await claimNextPendingTopic(cfg, { mode: "release_only" });
      if (!dueRow) break;
      released.push(await processScheduledRelease(cfg, dueRow));
    }
    if (released.length === 0) {
      log("PIPELINE", "Tidak ada konten Scheduled yang mencapai jadwal rilis. Berhenti bersih (exit 0).");
      return { status: "NO_DUE_RELEASES", released: [] };
    }
    return { status: "RELEASED_DUE", count: released.length, released };
  }

  // If autoSlot is enabled (and not in draft/explicit schedule), verify an open future slot exists BEFORE claiming
  let resolvedAutoSlot = "";
  if (!draftMode && !scheduledAtArg && autoSlot) {
    resolvedAutoSlot = await getNextAvailableScheduleSlot(cfg, { minScheduleIso: minScheduleArg });
    if (!resolvedAutoSlot) {
      log(
        "PIPELINE",
        `Buffer jadwal (${(cfg.schedule?.slotsWib || [11, 17]).join(":00 & ")}:00 WIB, maks ${cfg.schedule?.maxBufferDays || 25} hari) sudah penuh. Berhenti bersih (exit 0).`
      );
      return { status: "SCHEDULE_BUFFER_FULL" };
    }
    log("SCHEDULE", `Slot rilis kosong berikutnya dipilih otomatis: ${resolvedAutoSlot}`);
  }

  const topicRow = await claimNextPendingTopic(cfg, { targetTopicId, mode: claimMode });

  if (!topicRow) {
    log("PIPELINE", "Tidak ada topik dengan status Pending/Scheduled siap rilis. Berhenti bersih (exit 0).");
    return { status: "NO_PENDING_TOPICS" };
  }

  // Case B: Release a previously rendered & Scheduled row (e.g. Instagram at 06:00 / 11:00 / 17:00 WIB)
  if (topicRow.isScheduledRelease) {
    return await processScheduledRelease(cfg, topicRow);
  }

  // Case A: Generate new Pending topic
  const scheduledAt = scheduledAtArg || topicRow.scheduled_at || resolvedAutoSlot || "";
  const isFutureSchedule = !draftMode && isFutureIso(scheduledAt);

  let localVideoPath = null;
  let localCoverPath = null;
  let coverObjAbs = null;
  let driveResult = null;
  let coverDriveResult = null;
  let reviewVideoPath = null;
  let reviewCoverPath = null;

  try {
    const preBlueprint = await generateContentBlueprint(cfg, topicRow);
    let coverObjectFile = undefined;
    if (!cfg.dryRun && preBlueprint.coverImagePrompt) {
      try {
        const slug = sanitizeSlug(topicRow.topic_id, "ep");
        coverObjectFile = `auto/${slug}_${Date.now()}_cover_obj.png`;
        coverObjAbs = path.resolve(process.cwd(), "public", coverObjectFile);
        await generateCoverObjectImage(cfg, preBlueprint.coverImagePrompt, coverObjAbs);
      } catch (err) {
        coverObjectFile = resolveCurated3dProp(
          `${topicRow.topic_title || ""} ${preBlueprint.caseTitle || ""}`,
          preBlueprint.scenes?.[0]?.leftIllustration || preBlueprint.scenes?.[0]?.illustration
        );
        coverObjAbs = null;
        log(
          "COVER",
          `Peringatan Gemini Image gagal (${err.message}); memakai fallback 3D prop: ${coverObjectFile || "ilustrasi SVG"}.`
        );
      }
    }

    const {
      localVideoPath: renderedPath,
      blueprint,
      serveUrl,
    } = await generateAndRenderEpisode(cfg, topicRow, {
      blueprint: preBlueprint,
      coverObjectFile,
    });
    localVideoPath = renderedPath;

    const { localCoverPath: renderedCoverPath } = await generateAndRenderCover({
      cfg,
      topicRow,
      blueprint,
      serveUrl,
      pregeneratedCoverImgRel: coverObjectFile,
    });
    localCoverPath = renderedCoverPath;

    if (keepReviewCopy && !cfg.dryRun) {
      const reviewDir = path.resolve(process.cwd(), "previews", "review");
      fs.mkdirSync(reviewDir, { recursive: true });
      reviewVideoPath = path.join(reviewDir, `${topicRow.topic_id}.mp4`);
      reviewCoverPath = path.join(reviewDir, `${topicRow.topic_id}_cover.png`);
      fs.copyFileSync(localVideoPath, reviewVideoPath);
      fs.copyFileSync(localCoverPath, reviewCoverPath);
      log("REVIEW", `Salinan review lokal disimpan: ${reviewVideoPath} & ${reviewCoverPath}`);
    }

    const copyPatch = {
      title_yt: blueprint.title_yt,
      caption_ig: blueprint.caption_ig,
      caption_fb: blueprint.caption_fb,
      caption_tiktok: blueprint.caption_tiktok,
    };
    await updateRowFields(cfg, topicRow.rowNumber, topicRow.headers, copyPatch);

    driveResult = await uploadVideoToDrive({
      cfg,
      localFilePath: localVideoPath,
      topicId: topicRow.topic_id,
    });
    if (!fs.existsSync(localVideoPath)) localVideoPath = null;

    coverDriveResult = await uploadCoverToDrive({
      cfg,
      localFilePath: localCoverPath,
      topicId: topicRow.topic_id,
    });
    if (!fs.existsSync(localCoverPath)) localCoverPath = null;

    await updateRowFields(cfg, topicRow.rowNumber, topicRow.headers, {
      status: SHEET_STATUS.UPLOADED,
      drive_file_id: driveResult.fileId,
      video_url: driveResult.directDownloadUrl,
      cover_url: coverDriveResult.directDownloadUrl,
      scheduled_at: scheduledAt || "",
    });

    // YouTube Shorts (disabled on Queue when ENABLE_QUEUE_YT_POST=false so YouTube runs in dedicated Clipper mode)
    let ytRes;
    if (!cfg.youtube.queueEnabled) {
      ytRes = { ok: true, skipped: true, status: "Skipped (Clipper Mode)", error: null };
      log("YT", "Mode YT Clipper aktif (ENABLE_QUEUE_YT_POST=false); lewati upload konten grafis Queue ke YouTube.");
    } else {
      ytRes = await runIsolatedPublisher("YT", () =>
        publishToYouTubeShorts({
          cfg,
          driveFileId: driveResult.fileId,
          coverFileId: coverDriveResult.fileId,
          topicId: topicRow.topic_id,
          title: blueprint.title_yt,
          description: blueprint.description_yt,
          scheduledAt: !draftMode && isFutureSchedule ? scheduledAt : undefined,
          draft: draftMode,
        })
      );
    }
    await updateRowFields(cfg, topicRow.rowNumber, topicRow.headers, { yt_status: ytRes.status });

    // Instagram Reels (API does NOT have a Drafts endpoint -> skip media_publish in draftMode!)
    let igRes;
    if (draftMode && cfg.meta.instagram.enabled) {
      igRes = {
        ok: true,
        skipped: false,
        status: "Manual_Draft (IG API tidak support Draft)",
        error: null,
      };
      log("IG", "Mode --draft: IG Graph API tidak memiliki fitur Draft; video + cover + caption siap di Drive & previews/review/ untuk post manual.");
    } else if (isFutureSchedule && cfg.meta.instagram.enabled) {
      igRes = {
        ok: true,
        skipped: false,
        deferred: true,
        status: `Scheduled (${scheduledAt})`,
        error: null,
      };
      log("IG", `Instagram Graph API tidak mendukung schedule native; dijadwalkan di Sheet untuk rilis otomatis pada ${scheduledAt}.`);
    } else {
      igRes = await runIsolatedPublisher("IG", () =>
        publishToInstagramReels({
          cfg,
          videoUrl: driveResult.directDownloadUrl,
          coverUrl: coverDriveResult.directDownloadUrl,
          caption: blueprint.caption_ig,
        })
      );
    }
    await updateRowFields(cfg, topicRow.rowNumber, topicRow.headers, { ig_status: igRes.status });

    // Facebook Reels (supports native SCHEDULED, DRAFT video_state & custom thumbnail!)
    const fbRes = await runIsolatedPublisher("FB", () =>
      publishToFacebookPage({
        cfg,
        videoUrl: driveResult.directDownloadUrl,
        coverFileId: coverDriveResult.fileId,
        coverUrl: coverDriveResult.directDownloadUrl,
        title: blueprint.title_yt,
        caption: blueprint.caption_fb,
        scheduledAt: !draftMode && isFutureSchedule ? scheduledAt : undefined,
        draft: draftMode,
      })
    );
    await updateRowFields(cfg, topicRow.rowNumber, topicRow.headers, { fb_status: fbRes.status });

    // TikTok
    let ttRes;
    if (!draftMode && isFutureSchedule && cfg.tiktok.enabled) {
      ttRes = { ok: true, skipped: false, deferred: true, status: `Scheduled (${scheduledAt})`, error: null };
    } else {
      ttRes = await runIsolatedPublisher("TT", () =>
        publishToTikTok({
          cfg,
          driveFileId: driveResult.fileId,
          caption: blueprint.caption_tiktok,
          draft: draftMode,
        })
      );
    }
    await updateRowFields(cfg, topicRow.rowNumber, topicRow.headers, { tt_status: ttRes.status });

    if (!isFutureSchedule && !draftMode) {
      await revokeDrivePublicAccess(cfg, driveResult.fileId, driveResult.permissionId);
      await revokeDrivePublicAccess(cfg, coverDriveResult.fileId, coverDriveResult.permissionId);
    }

    const results = [ytRes, igRes, fbRes, ttRes];
    const active = results.filter((r) => !r.skipped);
    const hasDeferred = active.some((r) => r.deferred);
    const succeeded = active.filter((r) => r.ok);
    const errors = active.filter((r) => !r.ok).map((r) => r.error);

    let finalStatus = SHEET_STATUS.UPLOADED;
    let publishedAt = "";

    if (active.length > 0) {
      if (draftMode) {
        finalStatus = succeeded.length > 0 && errors.length === 0
          ? SHEET_STATUS.DRAFT
          : succeeded.length > 0
          ? SHEET_STATUS.PARTIAL_PUBLISHED
          : SHEET_STATUS.FAILED;
      } else if (isFutureSchedule || hasDeferred) {
        finalStatus = succeeded.length > 0 ? SHEET_STATUS.SCHEDULED : SHEET_STATUS.FAILED;
      } else if (succeeded.length === active.length) {
        finalStatus = SHEET_STATUS.PUBLISHED_ALL;
        publishedAt = nowIso();
      } else if (succeeded.length > 0) {
        finalStatus = SHEET_STATUS.PARTIAL_PUBLISHED;
        publishedAt = nowIso();
      } else {
        finalStatus = SHEET_STATUS.FAILED;
      }
    }

    await updateRowFields(cfg, topicRow.rowNumber, topicRow.headers, {
      status: finalStatus,
      published_at: publishedAt,
      error_log: errors.join(" | ").slice(0, 1500),
    });

    log("PIPELINE", `Selesai untuk ${topicRow.topic_id} -> status=${finalStatus}`, {
      yt: ytRes.status,
      ig: igRes.status,
      fb: fbRes.status,
      tt: ttRes.status,
      coverUrl: coverDriveResult.directDownloadUrl,
      reviewVideoPath,
      reviewCoverPath,
    });

    return {
      status: finalStatus,
      topicId: topicRow.topic_id,
      driveFileId: driveResult.fileId,
      videoUrl: driveResult.directDownloadUrl,
      coverUrl: coverDriveResult.directDownloadUrl,
      reviewVideoPath,
      reviewCoverPath,
      platforms: { yt: ytRes, ig: igRes, fb: fbRes, tt: ttRes },
    };
  } catch (err) {
    const errMsg = formatError(err);
    const isTransientPreUpload =
      !driveResult &&
      /\[?(429|503)\]?|high demand|quota exceeded|rate limit|fetch failed|timed? out|Blueprint terlalu singkat|tidak mengembalikan JSON/i.test(
        errMsg
      );
    log("PIPELINE", `ERROR fatal pada topik ${topicRow.topic_id}: ${errMsg}`);

    await updateRowFields(cfg, topicRow.rowNumber, topicRow.headers, {
      status: isTransientPreUpload ? SHEET_STATUS.PENDING : SHEET_STATUS.FAILED,
      error_log: (isTransientPreUpload ? `[Auto-Retry Pending] ${errMsg}` : errMsg).slice(0, 1500),
    });

    throw err;
  } finally {
    if (coverObjAbs && fs.existsSync(coverObjAbs)) {
      try {
        fs.unlinkSync(coverObjAbs);
      } catch {
        // ignore
      }
    }
    for (const p of [localVideoPath, localCoverPath]) {
      if (p && fs.existsSync(p) && cfg.cleanupLocalTemp) {
        try {
          fs.unlinkSync(p);
          log("PIPELINE", `Cleanup file lokal sementara: ${p}`);
        } catch {
          // ignore
        }
      }
    }
  }
}

const isDirect =
  process.argv[1] &&
  import.meta.url.endsWith(process.argv[1].replace(/\\/g, "/").split("/").pop());

if (isDirect) {
  runPipeline().catch((err) => {
    console.error("Pipeline gagal:", formatError(err));
    process.exit(1);
  });
}
