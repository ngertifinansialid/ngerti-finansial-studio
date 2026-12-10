import fs from "node:fs";
import path from "node:path";

const SR = 24000;
const FPS = 30;

function readWavMono16(filePath) {
  const buf = fs.readFileSync(filePath);
  const sr = buf.readUInt32LE(24);
  if (sr !== SR) throw new Error(`Expected ${SR}Hz, got ${sr}Hz in ${filePath}`);
  const count = (buf.length - 44) / 2;
  const out = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    out[i] = buf.readInt16LE(44 + i * 2) / 32768.0;
  }
  return out;
}

function writeWavMono16(filePath, samples) {
  const dataLen = samples.length * 2;
  const buf = Buffer.alloc(44 + dataLen);
  buf.write("RIFF", 0);
  buf.writeUInt32LE(36 + dataLen, 4);
  buf.write("WAVE", 8);
  buf.write("fmt ", 12);
  buf.writeUInt32LE(16, 16);
  buf.writeUInt16LE(1, 20); // PCM
  buf.writeUInt16LE(1, 22); // Mono
  buf.writeUInt32LE(SR, 24);
  buf.writeUInt32LE(SR * 2, 28);
  buf.writeUInt16LE(2, 32);
  buf.writeUInt16LE(16, 34);
  buf.write("data", 36);
  buf.writeUInt32LE(dataLen, 40);
  for (let i = 0; i < samples.length; i++) {
    let v = Math.max(-1, Math.min(1, samples[i]));
    buf.writeInt16LE(Math.round(v * 32767), 44 + i * 2);
  }
  fs.mkdirSync(path.dirname(path.resolve(filePath)), { recursive: true });
  fs.writeFileSync(filePath, buf);
}

// Segment boundaries detected from waveform RMS (padded +/- 25ms for clean natural edges)
// Each entry: [id, part, startSec, endSec, gapAfterSec]
const SEGMENTS = [
  // === PART A ===
  // Scene 1: Rak Minimarket (Rp9.900 vs Rp10.000)
  ["A01", "A", 0.00, 0.56, 0.14], // Coba liat ini.
  ["A02", "A", 0.84, 2.36, 0.12], // Sembilan ribu sembilan ratus,
  ["A03", "A", 2.69, 3.39, 0.18], // lawan sepuluh ribu.
  ["A04", "A", 3.96, 5.14, 0.24], // Bedanya cuma seratus rupiah.
  ["A05", "A", 5.71, 7.26, 0.18], // Tapi otak lo bilang bedanya jauh banget.
  ["A06", "A", 7.79, 9.26, 0.12], // Yang kiri kerasa sembilan ribuan,
  ["A07", "A", 9.53, 10.92, 0.18], // yang kanan kerasa sepuluh ribuan.
  ["A08", "A", 11.39, 12.86, 0.34], // Padahal selisihnya cuma satu persen. -> SCENE 2

  // Scene 2: Source Card (Thomas & Morwitz 2005) + Eye Left-to-Right
  ["A09", "A", 13.51, 14.86, 0.20], // Ini namanya Left-Digit Effect.
  ["A10", "A", 15.49, 17.94, 0.22], // Peneliti Thomas dan Morwitz nemuin di tahun dua ribu lima.
  ["A11", "A", 18.41, 20.22, 0.30], // Otak kita baca harga dari kiri ke kanan. -> SCENE 3 X-RAY

  // Scene 3: [X-RAY] Brain Diagram + Bar 9 vs 10 + Calculator 99% / 1%
  ["A12", "A", 20.71, 21.92, 0.18], // Angka pertama yang paling nempel.
  ["A13", "A", 22.39, 23.84, 0.12], // Jadi otak lo buletin ke bawah,
  ["A14", "A", 24.14, 24.81, 0.50], // bukan ke atas. (brief visual hold for X-RAY calc) -> SCENE 4A

  // Scene 4A: Eksperimen 2 Kelompok (Rp20.000 vs Rp19.900 -> 2x)
  ["A15", "A", 25.44, 26.02, 0.14], // Buktinya gini.
  ["A16", "A", 26.41, 27.22, 0.10], // Ada eksperimen,
  ["A17", "A", 27.46, 29.27, 0.18], // dua kelompok orang dikasih barang yang sama.
  ["A18", "A", 29.73, 31.31, 0.12], // Satu dikasih harga dua puluh ribu,
  ["A19", "A", 31.64, 33.46, 0.20], // satu lagi sembilan belas ribu sembilan ratus.
  ["A20", "A", 34.11, 35.84, 0.10], // Yang dikasih sembilan belas ribu sembilan ratus,
  ["A21", "A", 36.11, 37.27, 0.18], // dua kali lebih banyak yang beli.
  ["A22", "A", 37.81, 39.37, 0.30], // Padahal bedanya cuma seratus rupiah. -> SCENE 4B

  // Scene 4B: 3 Contoh Nyata (Indomaret, Shopee, Kopi + Stempel Merah)
  ["A23", "A", 40.01, 40.86, 0.08], // Makanya Indomaret,
  ["A24", "A", 41.01, 41.48, 0.08], // Shopee,
  ["A25", "A", 41.66, 42.45, 0.10], // sampe toko kopi,
  ["A26", "A", 42.69, 44.43, 0.08], // semua pake sembilan ribu sembilan ratus,
  ["A27", "A", 44.56, 45.93, 0.10], // empat puluh sembilan ribu sembilan ratus,
  ["A28", "A", 46.21, 47.49, 0.65], // dua puluh sembilan ribu sembilan ratus. (stamp lands) -> SCENE 5A

  // === PART B ===
  // Scene 5A: Kalkulator Kerugian Setahun (Rp100 x 30 = Rp3.000/bln -> Rp36.000/thn)
  ["B01", "B", 0.00, 1.11, 0.14], // Dan ini bahayanya.
  ["B02", "B", 1.46, 2.89, 0.16], // Bukan cuma seratus rupiahnya.
  ["B03", "B", 3.19, 7.49, 0.28], // Kalo lo ketipu sekali sehari, sebulan tiga ribu, setahun tiga puluh enam ribu hilang. -> SCENE 5B

  // Scene 5B: Barang Gede (Rp99.900 vs Rp100.000 -> beli 2 barang!)
  ["B04", "B", 7.91, 8.72, 0.10], // Kalo barang gede,
  ["B05", "B", 8.99, 11.54, 0.16], // sembilan puluh sembilan ribu sembilan ratus lawan seratus ribu,
  ["B06", "B", 11.91, 12.94, 0.10], // lo jadi ngerasa murah,
  ["B07", "B", 13.14, 14.82, 0.18], // akhirnya beli dua barang, bukan satu.
  ["B08", "B", 15.24, 16.79, 0.08], // Yang bikin boncos itu bukan selisihnya,
  ["B09", "B", 16.94, 18.29, 0.36], // tapi belinya jadi dua kali. -> SCENE 6

  // Scene 6: Kesimpulan (Bulatin ke atas + Stempel JEBAKAN #2)
  ["B10", "B", 19.03, 20.92, 0.18], // Lain kali sebelum beli, bulatin ke atas dulu.
  ["B11", "B", 21.26, 23.72, 0.16], // Sembilan ribu sembilan ratus, anggap aja sepuluh ribu.
  ["B12", "B", 23.98, 24.67, 0.24], // Biar gak ketipu.
  ["B13", "B", 25.28, 26.14, 0.62], // Jebakan nomor dua. (red stamp JEBAKAN #2!) -> OUTRO

  // Outro: CTA Komen + Logo NGERTI FINANSIAL + FOLLOW
  ["B14", "B", 26.71, 27.19, 0.08], // Komen coba,
  ["B15", "B", 27.31, 28.44, 0.14], // lo pernah ketipu harga berapa?
  ["B16", "B", 28.73, 31.52, 0.18], // Sembilan ribu sembilan ratus, atau empat puluh sembilan ribu sembilan ratus?
  ["B17", "B", 31.91, 32.49, 0.12], // Komen di bawah,
  ["B18", "B", 32.76, 33.42, 1.80], // gue baca semua! (+ 1.8s Outro brand/follow hold)
];

const wavA = readWavMono16("public/jb2/vo_partA.wav");
const wavB = readWavMono16("public/jb2/vo_partB.wav");

const leadInSec = 0.12;
let cursor = Math.round(leadInSec * SR);

// Compute total length first
let totalSamples = cursor;
for (const [, , s, e, gap] of SEGMENTS) {
  totalSamples += Math.round((e - s) * SR) + Math.round(gap * SR);
}
// Snap total duration to clean integer frame count
const totalFrames = Math.ceil((totalSamples / SR) * FPS);
totalSamples = Math.round((totalFrames / FPS) * SR);

const master = new Float32Array(totalSamples);
const timings = {};

const fadeSamples = Math.round(0.008 * SR); // 8ms smooth fade on splice boundaries

for (const [id, part, s, e, gap] of SEGMENTS) {
  const src = part === "A" ? wavA : wavB;
  const i0 = Math.max(0, Math.round(s * SR));
  const i1 = Math.min(src.length, Math.round(e * SR));
  const len = i1 - i0;

  const outStartSec = cursor / SR;
  const outEndSec = (cursor + len) / SR;

  for (let i = 0; i < len; i++) {
    let g = 1.0;
    if (i < fadeSamples) g = i / fadeSamples;
    else if (i > len - fadeSamples) g = (len - i) / fadeSamples;
    master[cursor + i] = src[i0 + i] * g;
  }

  timings[id] = {
    startSec: +outStartSec.toFixed(3),
    endSec: +outEndSec.toFixed(3),
    startFrame: Math.round(outStartSec * FPS),
    endFrame: Math.round(outEndSec * FPS),
  };

  cursor += len + Math.round(gap * SR);
}

// === PROCEDURAL SFX SYNTHESIZERS ===
function addSfx(timeSec, fn) {
  const startIdx = Math.round(timeSec * SR);
  fn(startIdx);
}

// 1. "TING!" — bright crystal bell chime when key digit "9" pops
function sfxTing(timeSec, amp = 0.28) {
  addSfx(timeSec, (idx) => {
    const dur = 0.42;
    const n = Math.round(dur * SR);
    for (let i = 0; i < n && idx + i < master.length; i++) {
      const t = i / SR;
      const env = Math.min(1, t / 0.004) * Math.exp(-t * 10.5);
      const sig =
        Math.sin(2 * Math.PI * 1567.98 * t) * 0.60 + // G6
        Math.sin(2 * Math.PI * 3135.96 * t) * 0.28 + // G7
        Math.sin(2 * Math.PI * 4698.63 * t) * 0.12;  // D8 sparkle
      master[idx + i] += sig * env * amp;
    }
  });
}

// 2. "JENG JENG!" — dramatic two-hit stinger + red rubber stamp THUD
function sfxJengJengStamp(timeSec, amp = 0.36) {
  // First hit "JENG" (short sharp minor chord hit)
  addSfx(timeSec, (idx) => {
    const n = Math.round(0.22 * SR);
    for (let i = 0; i < n && idx + i < master.length; i++) {
      const t = i / SR;
      const env = Math.min(1, t / 0.005) * Math.exp(-t * 11);
      const chord =
        Math.sin(2 * Math.PI * 146.83 * t) * 0.42 + // D3
        Math.sin(2 * Math.PI * 220.00 * t) * 0.28 + // A3
        Math.sin(2 * Math.PI * 293.66 * t) * 0.20 + // D4
        Math.sin(2 * Math.PI * 349.23 * t) * 0.18 + // F4
        Math.tanh(Math.sin(2 * Math.PI * 146.83 * t) * 2.2) * 0.14; // brassy edge
      const thud = Math.sin(2 * Math.PI * (110 * Math.exp(-t * 28)) * t) * Math.exp(-t * 26) * 0.5;
      master[idx + i] += (chord * 0.7 + thud) * env * amp;
    }
  });
  // Second hit "JENG!!" (bigger lower punch + slam thud)
  addSfx(timeSec + 0.16, (idx) => {
    const n = Math.round(0.55 * SR);
    for (let i = 0; i < n && idx + i < master.length; i++) {
      const t = i / SR;
      const env = Math.min(1, t / 0.005) * Math.exp(-t * 5.2);
      const chord =
        Math.sin(2 * Math.PI * 110.00 * t) * 0.44 + // A2
        Math.sin(2 * Math.PI * 164.81 * t) * 0.28 + // E3
        Math.sin(2 * Math.PI * 220.00 * t) * 0.22 + // A3
        Math.sin(2 * Math.PI * 261.63 * t) * 0.18 + // C4
        Math.tanh(Math.sin(2 * Math.PI * 110.00 * t) * 2.4) * 0.16;
      const thud = Math.sin(2 * Math.PI * (95 * Math.exp(-t * 24)) * t) * Math.exp(-t * 22) * 0.6;
      master[idx + i] += (chord * 0.72 + thud) * env * amp * 1.08;
    }
  });
}

// 3. Soft editorial whoosh (scene transition)
function sfxWhoosh(timeSec, amp = 0.16) {
  addSfx(timeSec, (idx) => {
    const dur = 0.22;
    const n = Math.round(dur * SR);
    let lp = 0;
    for (let i = 0; i < n && idx + i < master.length; i++) {
      const u = i / n;
      const env = Math.sin(Math.PI * u);
      const noise = Math.random() * 2 - 1;
      const cutoff = 0.04 + 0.20 * Math.sin(Math.PI * u);
      lp += cutoff * (noise - lp);
      master[idx + i] += lp * env * amp;
    }
  });
}

// 4. X-Ray electronic sweep
function sfxXraySweep(timeSec, amp = 0.20) {
  addSfx(timeSec, (idx) => {
    const dur = 0.38;
    const n = Math.round(dur * SR);
    let phase = 0;
    for (let i = 0; i < n && idx + i < master.length; i++) {
      const t = i / SR;
      const u = i / n;
      const freq = 260 + 820 * Math.pow(u, 1.4);
      phase += (2 * Math.PI * freq) / SR;
      const env = Math.sin(Math.PI * u) * Math.exp(-t * 2.2);
      const sig = Math.sin(phase) * 0.65 + Math.sin(phase * 2) * 0.25;
      master[idx + i] += sig * env * amp;
    }
  });
}

// 5. Mechanical calculator click
function sfxCalcClick(timeSec, amp = 0.20) {
  addSfx(timeSec, (idx) => {
    const n = Math.round(0.045 * SR);
    for (let i = 0; i < n && idx + i < master.length; i++) {
      const t = i / SR;
      const env = Math.exp(-t * 90);
      const sig =
        Math.sin(2 * Math.PI * 1950 * t) * 0.5 +
        Math.sin(2 * Math.PI * 980 * t) * 0.35 +
        (Math.random() * 2 - 1) * 0.15;
      master[idx + i] += sig * env * amp;
    }
  });
}

// 6. Rising pop (2x bar chart)
function sfxPopUp(timeSec, amp = 0.24) {
  addSfx(timeSec, (idx) => {
    const dur = 0.20;
    const n = Math.round(dur * SR);
    let phase = 0;
    for (let i = 0; i < n && idx + i < master.length; i++) {
      const u = i / n;
      const freq = 420 + 680 * u;
      phase += (2 * Math.PI * freq) / SR;
      const env = Math.sin(Math.PI * u);
      master[idx + i] += Math.sin(phase) * env * amp;
    }
  });
}

// 7. Outro warm triad chime
function sfxOutroChime(timeSec, amp = 0.20) {
  const notes = [523.25, 659.25, 783.99, 1046.5]; // C5 E5 G5 C6
  notes.forEach((f, idxNote) => {
    addSfx(timeSec + idxNote * 0.065, (idx) => {
      const dur = 0.70;
      const n = Math.round(dur * SR);
      for (let i = 0; i < n && idx + i < master.length; i++) {
        const t = i / SR;
        const env = Math.min(1, t / 0.008) * Math.exp(-t * 4.5);
        master[idx + i] += (Math.sin(2 * Math.PI * f * t) * 0.7 + Math.sin(2 * Math.PI * f * 2 * t) * 0.2) * env * amp;
      }
    });
  });
}

// === PLACE SYNCED SFX ===
// Scene 1: "ting!" on Rp9.900 (A02) & "9 ribuan" (A06)
sfxTing(timings.A02.startSec + 0.05, 0.28);
sfxTing(timings.A06.startSec + 0.55, 0.22);

// Scene 2: Whoosh + "ting!" when digit 9 pops huge (A11)
sfxWhoosh(timings.A09.startSec - 0.14);
sfxTing(timings.A11.startSec + 0.55, 0.28);

// Scene 3 [X-RAY]: Electronic X-ray sweep + calc clicks on 9.900/10.000 = 99%
sfxXraySweep(timings.A12.startSec - 0.16);
sfxCalcClick(timings.A13.startSec + 0.35);
sfxCalcClick(timings.A14.startSec + 0.10);
sfxCalcClick(timings.A14.endSec + 0.06);

// Scene 4A: Whoosh + "ting!" on Rp19.900 (A19) + Pop up on 2x (A21)
sfxWhoosh(timings.A15.startSec - 0.14);
sfxTing(timings.A19.startSec + 0.35, 0.26);
sfxPopUp(timings.A21.startSec + 0.05, 0.26);

// Scene 4B: Whoosh + 3x "ting!" on 9.900, 49.900, 29.900 + "JENG JENG!" on Red Stamp
sfxWhoosh(timings.A23.startSec - 0.12);
sfxTing(timings.A26.startSec + 0.45, 0.25);
sfxTing(timings.A27.startSec + 0.15, 0.26);
sfxTing(timings.A28.startSec + 0.15, 0.28);
sfxJengJengStamp(timings.A28.endSec + 0.02, 0.34);

// Scene 5A: Whoosh + Calculator clicks during Rp100 x 30 -> Rp36.000
sfxWhoosh(timings.B01.startSec - 0.14);
sfxCalcClick(timings.B03.startSec + 1.25);
sfxCalcClick(timings.B03.startSec + 2.35);
sfxCalcClick(timings.B03.startSec + 3.45);

// Scene 5B: Whoosh + "ting!" on Rp99.900 + "JENG JENG!" on Belinya Jadi 2x!
sfxWhoosh(timings.B04.startSec - 0.12);
sfxTing(timings.B05.startSec + 0.10, 0.26);
sfxJengJengStamp(timings.B09.startSec + 0.55, 0.34);

// Scene 6: Whoosh + Calc clicks on Rp9.900 -> Rp10.000 + "JENG JENG!" on JEBAKAN #2 stamp
sfxWhoosh(timings.B10.startSec - 0.14);
sfxCalcClick(timings.B11.startSec + 0.20);
sfxCalcClick(timings.B11.startSec + 1.25);
sfxJengJengStamp(timings.B13.startSec + 0.08, 0.38);

// Outro: Warm brand chime
sfxOutroChime(timings.B14.startSec - 0.16, 0.20);

// Peak normalization / soft limiting to -1.5 dBFS (0.84)
let peak = 0;
for (let i = 0; i < master.length; i++) {
  const a = Math.abs(master[i]);
  if (a > peak) peak = a;
}
if (peak > 0.88) {
  const scale = 0.86 / peak;
  for (let i = 0; i < master.length; i++) master[i] *= scale;
}

writeWavMono16("public/jb2/audio_mixed.wav", master);

const outMeta = {
  sampleRate: SR,
  fps: FPS,
  totalFrames,
  totalSec: +(totalFrames / FPS).toFixed(2),
  timings,
};
fs.writeFileSync("scripts/jb2_timings.json", JSON.stringify(outMeta, null, 2));

console.log(`MIX OK: public/jb2/audio_mixed.wav | dur=${outMeta.totalSec}s (${totalFrames} frames @ ${FPS}fps) | peak=${peak.toFixed(3)}`);
for (const [id, info] of Object.entries(timings)) {
  console.log(`${id}: ${info.startSec.toFixed(2)}s -> ${info.endSec.toFixed(2)}s  (f ${info.startFrame} -> ${info.endFrame})`);
}
