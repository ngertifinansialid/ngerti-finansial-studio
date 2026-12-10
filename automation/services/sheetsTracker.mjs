import { createSheetsClient } from "./googleAuth.mjs";
import { log, withRetry } from "../utils/retry.mjs";

export const SHEET_COLUMNS = [
  "topic_id",
  "topic_title",
  "title_yt",
  "caption_ig",
  "caption_fb",
  "caption_tiktok",
  "status",
  "drive_file_id",
  "video_url",
  "yt_status",
  "ig_status",
  "fb_status",
  "tt_status",
  "published_at",
  "error_log",
  "cover_url",
  "scheduled_at",
];

export const SHEET_STATUS = {
  PENDING: "Pending",
  PROCESSING: "Processing",
  UPLOADED: "Uploaded",
  SCHEDULED: "Scheduled",
  DRAFT: "Draft",
  PUBLISHED_ALL: "Published_All",
  PARTIAL_PUBLISHED: "Partial_Published",
  FAILED: "Failed",
};

function colIndexToLetter(indexZeroBased) {
  let n = indexZeroBased + 1;
  let letters = "";
  while (n > 0) {
    const rem = (n - 1) % 26;
    letters = String.fromCharCode(65 + rem) + letters;
    n = Math.floor((n - 1) / 26);
  }
  return letters;
}

const LAST_COL_LETTER = colIndexToLetter(SHEET_COLUMNS.length - 1); // "Q"

function quoteTab(tabName) {
  return `'${String(tabName).replace(/'/g, "''")}'`;
}

/**
 * Ensures the target sheet tab and canonical header row exist.
 */
export async function ensureSheetSchema(cfg) {
  if (cfg.dryRun) return;
  const sheets = createSheetsClient(cfg);
  const spreadsheetId = cfg.google.sheetId;
  const tab = cfg.google.sheetTab;

  const meta = await withRetry(
    async () => (await sheets.spreadsheets.get({ spreadsheetId })).data,
    { label: "Sheets get metadata", maxAttempts: 3 }
  );

  const existingTab = (meta.sheets || []).find((s) => s.properties?.title === tab);
  if (!existingTab) {
    await withRetry(
      async () => {
        await sheets.spreadsheets.batchUpdate({
          spreadsheetId,
          requestBody: {
            requests: [{ addSheet: { properties: { title: tab } } }],
          },
        });
      },
      { label: "Sheets addSheet", maxAttempts: 3 }
    );
    log("SHEETS", `Tab "${tab}" dibuat otomatis.`);
  }

  const headerRange = `${quoteTab(tab)}!A1:${LAST_COL_LETTER}1`;
  const existingHeaderRes = await withRetry(
    async () => (await sheets.spreadsheets.values.get({ spreadsheetId, range: headerRange })).data,
    { label: "Sheets read header", maxAttempts: 3 }
  );

  const currentHeader = (existingHeaderRes.values?.[0] || []).map((h) => String(h || "").trim());
  if (currentHeader.length === 0) {
    await withRetry(
      async () => {
        await sheets.spreadsheets.values.update({
          spreadsheetId,
          range: headerRange,
          valueInputOption: "RAW",
          requestBody: { values: [SHEET_COLUMNS] },
        });
      },
      { label: "Sheets write header", maxAttempts: 3 }
    );
    log("SHEETS", `Header ${SHEET_COLUMNS.length} kolom ditulis ke ${tab}!A1:${LAST_COL_LETTER}1.`);
  } else {
    // Non-destructively append any missing trailing columns (e.g. cover_url, scheduled_at)
    const missingCols = SHEET_COLUMNS.filter((c) => !currentHeader.includes(c));
    if (missingCols.length > 0) {
      const startLetter = colIndexToLetter(currentHeader.length);
      const endLetter = colIndexToLetter(currentHeader.length + missingCols.length - 1);
      await withRetry(
        async () => {
          await sheets.spreadsheets.values.update({
            spreadsheetId,
            range: `${quoteTab(tab)}!${startLetter}1:${endLetter}1`,
            valueInputOption: "RAW",
            requestBody: { values: [missingCols] },
          });
        },
        { label: "Sheets append missing columns", maxAttempts: 3 }
      );
      log("SHEETS", `Kolom baru ditambahkan ke ${tab}!${startLetter}1:${endLetter}1: ${missingCols.join(", ")}`);
    }
  }
}

function normalizeTopicId(id) {
  return String(id || "")
    .replace(/[^a-z0-9]/gi, "")
    .toLowerCase();
}

function formatWibIsoFromUtcParts(year, month1Based, day, hour) {
  const pad = (n) => String(n).padStart(2, "0");
  return `${year}-${pad(month1Based)}-${pad(day)}T${pad(hour)}:00:00+07:00`;
}

/**
 * Finds the earliest unoccupied release slot in WIB (UTC+7) matching `cfg.schedule.slotsWib`
 * (default 11:00 and 17:00 WIB) at least 20 minutes from now and within `maxBufferDays` (<= 29d Meta limit).
 */
export async function getNextAvailableScheduleSlot(cfg, { minScheduleIso } = {}) {
  const slotsWib =
    cfg.schedule?.slotsWib && cfg.schedule.slotsWib.length > 0 ? cfg.schedule.slotsWib : [11, 17];
  const maxDays = Math.min(28, cfg.schedule?.maxBufferDays || 25);
  let minFutureMs = Date.now() + 20 * 60 * 1000;
  if (minScheduleIso) {
    const parsedMin = new Date(minScheduleIso).getTime();
    if (!Number.isNaN(parsedMin)) {
      // Subtract 60s tolerance so an exact slot timestamp (e.g. 17:00:00+07:00) qualifies cleanly
      minFutureMs = Math.max(minFutureMs, parsedMin - 60 * 1000);
    }
  }

  const occupiedTimestamps = [];
  if (!cfg.dryRun) {
    const sheets = createSheetsClient(cfg);
    const range = `${quoteTab(cfg.google.sheetTab)}!A1:${LAST_COL_LETTER}`;
    const res = await withRetry(
      async () => (await sheets.spreadsheets.values.get({ spreadsheetId: cfg.google.sheetId, range })).data,
      { label: "Sheets read scheduled slots", maxAttempts: 4 }
    );
    const rows = res.values || [];
    if (rows.length >= 2) {
      const headers = rows[0].map((h) => String(h || "").trim());
      const statusIdx = headers.indexOf("status");
      const schedIdx = headers.indexOf("scheduled_at");
      if (schedIdx !== -1) {
        for (let i = 1; i < rows.length; i++) {
          const row = rows[i] || [];
          const st = statusIdx !== -1 ? String(row[statusIdx] || "").trim().toLowerCase() : "";
          const rawSched = String(row[schedIdx] || "").trim();
          if (!rawSched || st === "failed" || st === "draft") continue;
          const ms = new Date(rawSched).getTime();
          if (!Number.isNaN(ms)) occupiedTimestamps.push(ms);
        }
      }
    }
  }

  // Shift current UTC instant by +7h to iterate calendar dates in WIB reliably
  const wibOffsetMs = 7 * 60 * 60 * 1000;
  const wibNow = new Date(Date.now() + wibOffsetMs);
  const startUtcMidnight = Date.UTC(
    wibNow.getUTCFullYear(),
    wibNow.getUTCMonth(),
    wibNow.getUTCDate()
  );

  for (let d = 0; d <= maxDays; d++) {
    const dayDate = new Date(startUtcMidnight + d * 86_400_000);
    const y = dayDate.getUTCFullYear();
    const m = dayDate.getUTCMonth() + 1;
    const day = dayDate.getUTCDate();

    for (const hour of slotsWib) {
      const iso = formatWibIsoFromUtcParts(y, m, day, hour);
      const slotMs = new Date(iso).getTime();
      if (slotMs < minFutureMs) continue;
      const isTaken = occupiedTimestamps.some((t) => Math.abs(t - slotMs) < 30 * 60 * 1000);
      if (!isTaken) {
        return iso;
      }
    }
  }

  return null;
}

/**
 * Reads the queue and atomically claims either:
 * - mode="all" (default): earliest due Scheduled row, else top-most Pending row
 * - mode="release_only": only due Scheduled rows (never claims Pending)
 * - mode="produce_only": only top-most Pending row (ignores Scheduled releases)
 * Returns null if no eligible row exists (clean stop condition).
 */
export async function claimNextPendingTopic(cfg, { targetTopicId, mode = "all" } = {}) {
  if (cfg.dryRun) {
    if (mode === "release_only") {
      log("SHEETS", "[DRY_RUN] Cek baris Scheduled jatuh tempo (release_only) -> simulasi kosong.");
      return null;
    }
    const simId = targetTopicId || "DRY-01";
    log("SHEETS", `[DRY_RUN] Mengambil 1 baris simulasi Pending (${simId}, mode=${mode}).`);
    return {
      rowNumber: 2,
      headers: SHEET_COLUMNS,
      topic_id: simId,
      topic_title:
        normalizeTopicId(simId).startsWith("bb")
          ? "Bongkar Bisnis Laundry Premium"
          : "JEBAKAN: Kenapa Ukuran Gelas Kopi Medium Selalu Terasa Paling Worth It?",
      title_yt: "",
      caption_ig: "",
      caption_fb: "",
      caption_tiktok: "",
      status: SHEET_STATUS.PROCESSING,
      drive_file_id: "",
      video_url: "",
      yt_status: "",
      ig_status: "",
      fb_status: "",
      tt_status: "",
      published_at: "",
      error_log: "",
    };
  }

  const sheets = createSheetsClient(cfg);
  const spreadsheetId = cfg.google.sheetId;
  const tab = cfg.google.sheetTab;

  const range = `${quoteTab(tab)}!A1:${LAST_COL_LETTER}`;
  const res = await withRetry(
    async () => (await sheets.spreadsheets.values.get({ spreadsheetId, range })).data,
    { label: "Sheets read queue", maxAttempts: 4 }
  );

  const rows = res.values || [];
  if (rows.length < 2) {
    return null;
  }

  const headers = rows[0].map((h) => String(h || "").trim());
  const idIdx = headers.indexOf("topic_id");
  const statusIdx = headers.indexOf("status");
  const titleIdx = headers.indexOf("topic_title");
  if (statusIdx === -1 || titleIdx === -1) {
    throw new Error(
      `Header Google Sheet tidak sesuai! Kolom wajib 'topic_title' & 'status' tidak ditemukan di tab "${tab}". Jalankan npm run sheet:init.`
    );
  }

  // If a specific targetTopicId is requested (e.g. --topic=BB01), match it directly
  if (targetTopicId) {
    const targetNorm = normalizeTopicId(targetTopicId);
    for (let i = 1; i < rows.length; i++) {
      const row = rows[i] || [];
      const rowId = idIdx !== -1 ? String(row[idIdx] || "").trim() : "";
      if (normalizeTopicId(rowId) !== targetNorm) continue;

      const statusVal = String(row[statusIdx] || "").trim().toLowerCase();
      const titleVal = String(row[titleIdx] || "").trim();
      if (!titleVal) {
        throw new Error(`Baris ${rowId} ditemukan, tetapi topic_title masih kosong.`);
      }
      if (statusVal && statusVal !== "pending" && statusVal !== "failed") {
        throw new Error(`Baris ${rowId} berstatus "${row[statusIdx]}" (bukan Pending/kosong/Failed).`);
      }

      const rowNumber = i + 1;
      const record = { rowNumber, headers };
      for (let c = 0; c < headers.length; c++) {
        record[headers[c]] = row[c] !== undefined ? String(row[c]) : "";
      }
      if (!record.topic_id) record.topic_id = `ROW${rowNumber}`;

      await updateRowFields(cfg, rowNumber, headers, {
        topic_id: record.topic_id,
        status: SHEET_STATUS.PROCESSING,
        error_log: "",
      });
      record.status = SHEET_STATUS.PROCESSING;
      log("SHEETS", `Baris target #${rowNumber} (${record.topic_id}) dikunci ke status "Processing".`);
      return record;
    }
    throw new Error(`Topik "${targetTopicId}" tidak ditemukan di tab "${tab}".`);
  }

  // Check if any previously Scheduled row has reached its scheduled_at time (e.g. Instagram release at 11:00 / 17:00 WIB)
  if (mode !== "produce_only") {
    const schedIdx = headers.indexOf("scheduled_at");
    if (schedIdx !== -1) {
      for (let i = 1; i < rows.length; i++) {
        const row = rows[i] || [];
        const statusVal = String(row[statusIdx] || "").trim().toLowerCase();
        const schedVal = String(row[schedIdx] || "").trim();
        if (statusVal === "scheduled" && schedVal) {
          const ts = new Date(schedVal).getTime();
          if (!Number.isNaN(ts) && ts <= Date.now()) {
            const rowNumber = i + 1;
            const record = { rowNumber, headers, isScheduledRelease: true };
            for (let c = 0; c < headers.length; c++) {
              record[headers[c]] = row[c] !== undefined ? String(row[c]) : "";
            }
            await updateRowFields(cfg, rowNumber, headers, { status: SHEET_STATUS.PROCESSING });
            record.status = SHEET_STATUS.PROCESSING;
            log("SHEETS", `Baris terjadwal #${rowNumber} (${record.topic_id}) mencapai jadwal ${schedVal}, siap dipublikasikan!`);
            return record;
          }
        }
      }
    }
  }

  if (mode === "release_only") {
    return null;
  }

  for (let i = 1; i < rows.length; i++) {
    const row = rows[i] || [];
    const statusVal = String(row[statusIdx] || "").trim().toLowerCase();
    const titleVal = String(row[titleIdx] || "").trim();

    if (statusVal === "pending" && titleVal.length > 0) {
      const rowNumber = i + 1;
      const record = { rowNumber, headers };
      for (let c = 0; c < headers.length; c++) {
        record[headers[c]] = row[c] !== undefined ? String(row[c]) : "";
      }
      if (!record.topic_id) {
        record.topic_id = `ROW${rowNumber}`;
      }

      // Immediately lock row as Processing so concurrent hourly cron won't pick it twice
      await updateRowFields(cfg, rowNumber, headers, {
        topic_id: record.topic_id,
        status: SHEET_STATUS.PROCESSING,
        error_log: "",
      });
      record.status = SHEET_STATUS.PROCESSING;

      log("SHEETS", `Baris #${rowNumber} (${record.topic_id}) dikunci ke status "Processing".`);
      return record;
    }
  }

  return null;
}

/**
 * Updates specific named columns on a given sheet row in a single batchUpdate call.
 */
export async function updateRowFields(cfg, rowNumber, headers, patch) {
  if (cfg.dryRun) {
    log("SHEETS", `[DRY_RUN] Update baris #${rowNumber}:`, patch);
    return;
  }

  const activeHeaders = headers && headers.length > 0 ? headers : SHEET_COLUMNS;
  const data = [];

  for (const [colName, value] of Object.entries(patch)) {
    const idx = activeHeaders.indexOf(colName);
    if (idx === -1) continue;
    const colLetter = colIndexToLetter(idx);
    data.push({
      range: `${quoteTab(cfg.google.sheetTab)}!${colLetter}${rowNumber}`,
      values: [[value === undefined || value === null ? "" : String(value)]],
    });
  }

  if (data.length === 0) return;

  const sheets = createSheetsClient(cfg);
  await withRetry(
    async () => {
      await sheets.spreadsheets.values.batchUpdate({
        spreadsheetId: cfg.google.sheetId,
        requestBody: {
          valueInputOption: "RAW",
          data,
        },
      });
    },
    { label: `Sheets update row #${rowNumber}`, maxAttempts: 4 }
  );
}
