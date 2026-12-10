import fs from "node:fs";
import { createDriveClient } from "./googleAuth.mjs";
import {
  formatTimestampForFilename,
  log,
  sanitizeSlug,
  withRetry,
} from "../utils/retry.mjs";

export function buildDriveFileName(topicId, timeZone = "Asia/Jakarta", prefix = "video", ext = "mp4") {
  const safeId = sanitizeSlug(topicId, "topic");
  const stamp = formatTimestampForFilename(new Date(), timeZone);
  return `${prefix}_${safeId}_${stamp}.${ext}`;
}

export function buildDirectDownloadUrl(fileId) {
  return `https://drive.google.com/uc?export=download&id=${fileId}`;
}

async function uploadMediaFileToDrive({ cfg, localFilePath, fileName, mimeType }) {
  if (cfg.dryRun) {
    const fakeId = `dryrun_${sanitizeSlug(fileName)}_${Date.now()}`;
    log("DRIVE", `[DRY_RUN] Simulasi upload ${localFilePath} -> ${fileName} (folder=${cfg.google.driveFolderId || "N/A"})`);
    return {
      fileId: fakeId,
      fileName,
      sizeBytes: fs.existsSync(localFilePath) ? fs.statSync(localFilePath).size : 0,
      directDownloadUrl: buildDirectDownloadUrl(fakeId),
      webViewLink: `https://drive.google.com/file/d/${fakeId}/view`,
      permissionId: "anyoneWithLink",
    };
  }

  if (!fs.existsSync(localFilePath)) {
    throw new Error(`File lokal tidak ditemukan untuk upload Drive: ${localFilePath}`);
  }
  const localSize = fs.statSync(localFilePath).size;
  if (localSize <= 0) {
    throw new Error(`File lokal kosong (0 byte): ${localFilePath}`);
  }

  const drive = createDriveClient(cfg);
  log("DRIVE", `Mengunggah ${fileName} (${(localSize / 1024 / 1024).toFixed(2)} MB) ke folder ${cfg.google.driveFolderId}...`);

  const created = await withRetry(
    async () => {
      const res = await drive.files.create({
        requestBody: {
          name: fileName,
          parents: [cfg.google.driveFolderId],
          mimeType,
        },
        media: {
          mimeType,
          body: fs.createReadStream(localFilePath),
        },
        fields: "id, name, size, webViewLink",
        supportsAllDrives: true,
      });
      return res.data;
    },
    { label: `Google Drive upload ${fileName}`, maxAttempts: 4, baseDelayMs: 2000 }
  );

  if (!created?.id) {
    throw new Error("Google Drive upload berhasil tanpa mengembalikan file ID.");
  }

  const verified = await withRetry(
    async () => {
      const res = await drive.files.get({
        fileId: created.id,
        fields: "id, name, size, webViewLink",
        supportsAllDrives: true,
      });
      return res.data;
    },
    { label: "Google Drive verify upload", maxAttempts: 3 }
  );

  const remoteSize = Number(verified.size || 0);
  if (remoteSize !== localSize) {
    throw new Error(
      `Verifikasi ukuran file Google Drive gagal! Lokal=${localSize} bytes, Drive=${remoteSize} bytes.`
    );
  }

  const perm = await withRetry(
    async () => {
      const res = await drive.permissions.create({
        fileId: created.id,
        requestBody: {
          role: "reader",
          type: "anyone",
        },
        fields: "id",
        supportsAllDrives: true,
      });
      return res.data;
    },
    { label: "Google Drive set anyone reader", maxAttempts: 3 }
  );

  const directDownloadUrl = buildDirectDownloadUrl(created.id);
  log("DRIVE", `Upload & verifikasi OK: fileId=${created.id}, url=${directDownloadUrl}`);

  if (cfg.cleanupLocalTemp) {
    try {
      fs.unlinkSync(localFilePath);
      log("DRIVE", `File sementara lokal dihapus: ${localFilePath}`);
    } catch (err) {
      log("DRIVE", `Peringatan gagal hapus file lokal sementara: ${err.message}`);
    }
  }

  return {
    fileId: created.id,
    fileName: verified.name || fileName,
    sizeBytes: remoteSize,
    directDownloadUrl,
    webViewLink: verified.webViewLink || `https://drive.google.com/file/d/${created.id}/view`,
    permissionId: perm?.id || "anyoneWithLink",
  };
}

export async function uploadVideoToDrive({ cfg, localFilePath, topicId }) {
  const fileName = buildDriveFileName(topicId, cfg.timezone, "video", "mp4");
  return uploadMediaFileToDrive({
    cfg,
    localFilePath,
    fileName,
    mimeType: "video/mp4",
  });
}

export async function uploadCoverToDrive({ cfg, localFilePath, topicId }) {
  const fileName = buildDriveFileName(topicId, cfg.timezone, "cover", "png");
  return uploadMediaFileToDrive({
    cfg,
    localFilePath,
    fileName,
    mimeType: "image/png",
  });
}

/**
 * Stream a file directly from Google Drive API (zero local temp file required).
 */
export async function getDriveVideoStream(cfg, fileId) {
  const drive = createDriveClient(cfg);

  const meta = await withRetry(
    async () => {
      const res = await drive.files.get({
        fileId,
        fields: "id, name, size, mimeType",
        supportsAllDrives: true,
      });
      return res.data;
    },
    { label: "Google Drive get metadata for stream", maxAttempts: 3 }
  );

  const mediaRes = await withRetry(
    async () => {
      return drive.files.get(
        { fileId, alt: "media", supportsAllDrives: true },
        { responseType: "stream" }
      );
    },
    { label: "Google Drive get media stream", maxAttempts: 3 }
  );

  return {
    stream: mediaRes.data,
    sizeBytes: Number(meta.size || 0),
    mimeType: meta.mimeType || "video/mp4",
    fileName: meta.name || `${fileId}.mp4`,
  };
}

export async function downloadDriveVideoBuffer(cfg, fileId) {
  const { stream, sizeBytes, mimeType, fileName } = await getDriveVideoStream(cfg, fileId);
  const chunks = [];
  for await (const chunk of stream) {
    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
  }
  const buffer = Buffer.concat(chunks);
  return { buffer, sizeBytes: buffer.length || sizeBytes, mimeType, fileName };
}

export async function revokeDrivePublicAccess(cfg, fileId, permissionId = "anyoneWithLink") {
  if (cfg.dryRun || cfg.keepDrivePublicAfterPost) return;
  const drive = createDriveClient(cfg);
  try {
    await withRetry(
      async () => {
        await drive.permissions.delete({
          fileId,
          permissionId,
          supportsAllDrives: true,
        });
      },
      { label: "Google Drive revoke public permission", maxAttempts: 3 }
    );
    log("DRIVE", `Izin publik sementara dicabut untuk fileId=${fileId}`);
  } catch (err) {
    log("DRIVE", `Peringatan gagal mencabut izin publik (${fileId}): ${err.message}`);
  }
}
