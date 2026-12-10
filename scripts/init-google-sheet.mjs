/**
 * Initialize Google Sheet tab & 15 canonical columns for Ngerti Finansial Cloud Queue.
 * Usage:
 *   npm run sheet:init
 *   node scripts/init-google-sheet.mjs --seed   (also appends 2 sample Pending topics)
 */
import { loadConfig, validateConfig } from "../automation/config.mjs";
import { createSheetsClient } from "../automation/services/googleAuth.mjs";
import { ensureSheetSchema, SHEET_COLUMNS } from "../automation/services/sheetsTracker.mjs";
import { log } from "../automation/utils/retry.mjs";

const seed = process.argv.includes("--seed");
const cfg = validateConfig(loadConfig(), { requireCore: false });

if (!cfg.google.sheetId) {
  throw new Error("GOOGLE_SHEET_ID belum diisi di .env!");
}

await ensureSheetSchema(cfg);
log("INIT", `Schema siap di Sheet ${cfg.google.sheetId} tab "${cfg.google.sheetTab}" (${SHEET_COLUMNS.length} kolom).`);

if (seed) {
  const sheets = createSheetsClient(cfg);
  const sampleRows = [
    [
      "JB-03",
      "JEBAKAN: Efek Decoy — Kenapa Ukuran Kopi Medium Selalu Terasa Paling Rugi Dibanding Large?",
      "",
      "",
      "",
      "",
      "Pending",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
    ],
    [
      "MM-04",
      "MENDING MANA: Cicil KPR Tenor 15 Tahun vs 25 Tahun — Berapa Ratus Juta Bunga yang Hilang?",
      "",
      "",
      "",
      "",
      "Pending",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
    ],
  ];

  await sheets.spreadsheets.values.append({
    spreadsheetId: cfg.google.sheetId,
    range: `'${cfg.google.sheetTab}'!A:O`,
    valueInputOption: "RAW",
    requestBody: { values: sampleRows },
  });
  log("INIT", "2 contoh baris Pending berhasil ditambahkan.");
}
