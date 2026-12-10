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
  buf.writeUInt16LE(1, 20);
  buf.writeUInt16LE(1, 22);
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

// Segment boundaries [id, part, startSec, endSec, gapAfterSec]
const SEGMENTS = [
  // Scene 1: Hook Head-to-Head (Cas Rumah vs SPKLU > Hybrid?!)
  ["A01", "A", 0.16, 1.96, 0.14], // Cas mobil listrik di SPKLU,
  ["A02", "A", 2.19, 3.74, 0.24], // bisa lebih mahal dari mobil Hybrid?!
  ["A03", "A", 4.18, 5.31, 0.16], // Banyak yang nggak percaya,
  ["A04", "A", 5.54, 6.71, 0.34], // padahal hitungannya nyata! -> SCENE 2

  // Scene 2: Tarif Dasar + Jebakan Biaya Layanan Rp57.000/sesi
  ["A05", "A", 7.41, 10.19, 0.14], // Di rumah, tarif PLN seribu tujuh ratus per kWh,
  ["A06", "A", 10.49, 11.51, 0.24], // tanpa biaya tambahan.
  ["A07", "A", 12.01, 12.83, 0.10], // Di SPKLU,
  ["A08", "A", 13.03, 15.61, 0.24], // tarifnya dua ribu empat ratus enam puluh enam per kWh.
  ["A09", "A", 16.03, 17.04, 0.20], // Tapi jebakannya di sini:
  ["A10", "A", 17.48, 21.24, 0.28], // SPKLU Ultra Fast ada biaya layanan lima puluh tujuh ribu per sesi!
  ["A11", "A", 21.71, 22.83, 0.10], // Mau cas dikit atau penuh,
  ["A12", "A", 23.01, 24.54, 0.36], // tetep kena lima puluh tujuh ribu. -> SCENE 3 [X-RAY]

  // Scene 3: [X-RAY] Kalkulator Ngecas Nanggung 10 kWh (~64 km) -> Rp1.274/km!
  ["A13", "A", 24.96, 27.64, 0.14], // Sekarang hitung kalo lo cuma cas nanggung sepuluh kWh,
  ["A14", "A", 27.86, 29.34, 0.24], // sekitar enam puluh empat kilometer.
  ["B01", "B", 0.09, 2.34, 0.18],   // Listriknya dua puluh empat ribu enam ratus enam puluh,
  ["B02", "B", 2.69, 4.51, 0.20],   // tambah biaya layanan lima puluh tujuh ribu.
  ["B03", "B", 4.88, 7.29, 0.34],   // Total delapan puluh satu ribu enam ratus enam puluh!
  ["B04", "B", 8.16, 8.69, 0.14],   // Jadinya
  ["B05", "B", 9.01, 11.92, 0.38],  // SERIBU DUA RATUS TUJUH PULUH EMPAT rupiah per kilometer! -> SCENE 4A

  // Scene 4A: Duel Bar Chart Biaya per KM (SPKLU 10kWh vs Hybrid vs Cas Rumah)
  ["B06", "B", 12.49, 15.11, 0.16], // Lebih mahal dari Hybrid tujuh ratus enam puluh per kilo,
  ["B07", "B", 15.36, 18.74, 0.38], // dan hampir lima kali lipat dari cas rumah dua ratus enam puluh lima rupiah! -> SCENE 4B

  // Scene 4B: Simulasi Isi Penuh 50 kWh (Rp563/km)
  ["B08", "B", 19.59, 20.89, 0.14], // Kalo mau pake SPKLU,
  ["B09", "B", 21.14, 22.84, 0.14], // sekalian isi penuh lima puluh kWh,
  ["B10", "B", 23.06, 25.34, 0.38], // biaya turun jadi lima ratus enam puluh tiga per kilo. -> SCENE 5

  // Scene 5: Verdict (Cas Rumah vs SPKLU Luar Kota)
  ["B11", "B", 26.03, 26.99, 0.16], // Jadi kesimpulannya:
  ["B12", "B", 27.26, 28.44, 0.16], // harian wajib cas di rumah,
  ["B13", "B", 28.66, 30.22, 0.36], // SPKLU buat luar kota aja! -> OUTRO

  // Outro: CTA + NFOutro
  ["B14", "B", 30.71, 31.72, 0.16], // Kalau lo, tim mana?
  ["B15", "B", 32.11, 32.68, 3.20], // Komen di bawah! (+3.2s Outro hold -> right at ~60.0s!)
];

const wavA = readWavMono16("public/mm3/vo_partA.wav");
const wavB = readWavMono16("public/mm3/vo_partB.wav");

const leadInSec = 0.12;
let cursor = Math.round(leadInSec * SR);

let totalSamples = cursor;
for (const [, , s, e, gap] of SEGMENTS) {
  totalSamples += Math.round((e - s) * SR) + Math.round(gap * SR);
}
const totalFrames = Math.ceil((totalSamples / SR) * FPS);
totalSamples = Math.round((totalFrames / FPS) * SR);

const master = new Float32Array(totalSamples);
const timings = {};
const fadeSamples = Math.round(0.008 * SR);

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

function addSfx(timeSec, fn) {
  const startIdx = Math.round(timeSec * SR);
  fn(startIdx);
}

// Electric charge chime (EV sparkle)
function sfxChargeChime(timeSec, amp = 0.24) {
  addSfx(timeSec, (idx) => {
    const notes = [880, 1318.5, 1760];
    notes.forEach((f, k) => {
      const off = Math.round(k * 0.055 * SR);
      const n = Math.round(0.32 * SR);
      for (let i = 0; i < n && idx + off + i < master.length; i++) {
        const t = i / SR;
        const env = Math.min(1, t / 0.005) * Math.exp(-t * 10);
        master[idx + off + i] += Math.sin(2 * Math.PI * f * t) * env * amp;
      }
    });
  });
}

// Dramatic JENG-JENG + THUD stinger
function sfxJengJengStamp(timeSec, amp = 0.36) {
  addSfx(timeSec, (idx) => {
    const n = Math.round(0.22 * SR);
    for (let i = 0; i < n && idx + i < master.length; i++) {
      const t = i / SR;
      const env = Math.min(1, t / 0.005) * Math.exp(-t * 11);
      const chord =
        Math.sin(2 * Math.PI * 146.83 * t) * 0.42 +
        Math.sin(2 * Math.PI * 220.00 * t) * 0.28 +
        Math.sin(2 * Math.PI * 293.66 * t) * 0.20 +
        Math.tanh(Math.sin(2 * Math.PI * 146.83 * t) * 2.2) * 0.14;
      const thud = Math.sin(2 * Math.PI * (110 * Math.exp(-t * 28)) * t) * Math.exp(-t * 26) * 0.5;
      master[idx + i] += (chord * 0.7 + thud) * env * amp;
    }
  });
  addSfx(timeSec + 0.16, (idx) => {
    const n = Math.round(0.55 * SR);
    for (let i = 0; i < n && idx + i < master.length; i++) {
      const t = i / SR;
      const env = Math.min(1, t / 0.005) * Math.exp(-t * 5.2);
      const chord =
        Math.sin(2 * Math.PI * 110.00 * t) * 0.44 +
        Math.sin(2 * Math.PI * 164.81 * t) * 0.28 +
        Math.sin(2 * Math.PI * 220.00 * t) * 0.22 +
        Math.tanh(Math.sin(2 * Math.PI * 110.00 * t) * 2.4) * 0.16;
      const thud = Math.sin(2 * Math.PI * (95 * Math.exp(-t * 24)) * t) * Math.exp(-t * 22) * 0.6;
      master[idx + i] += (chord * 0.72 + thud) * env * amp * 1.08;
    }
  });
}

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

function sfxCalcClick(timeSec, amp = 0.22) {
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

function sfxOutroChime(timeSec, amp = 0.20) {
  const notes = [523.25, 659.25, 783.99, 1046.5];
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

// === SYNCED SFX PLACEMENT ===
sfxChargeChime(timings.A01.startSec, 0.22);
sfxWhoosh(timings.A05.startSec - 0.14);
sfxPopUp(timings.A05.startSec + 0.85, 0.20);
sfxPopUp(timings.A08.startSec + 0.40, 0.20);
// SHOCKING +Rp57.000/sesi stamp!
sfxJengJengStamp(timings.A10.startSec + 1.55, 0.34);

// Scene 3 [X-RAY] sweep + calculator clicks + Rp1.274/km BOOM!
sfxXraySweep(timings.A13.startSec - 0.16);
sfxCalcClick(timings.B01.startSec + 0.45);
sfxCalcClick(timings.B02.startSec + 0.55);
sfxCalcClick(timings.B03.startSec + 0.35);
sfxJengJengStamp(timings.B05.startSec + 0.10, 0.38);

// Scene 4A: Duel Bar Chart (Hybrid vs Cas Rumah)
sfxWhoosh(timings.B06.startSec - 0.14);
sfxPopUp(timings.B06.startSec + 0.80, 0.22);
sfxChargeChime(timings.B07.startSec + 1.60, 0.24);

// Scene 4B: Simulasi 50 kWh penuh
sfxWhoosh(timings.B08.startSec - 0.14);
sfxCalcClick(timings.B09.startSec + 0.65);
sfxPopUp(timings.B10.startSec + 0.55, 0.24);

// Scene 5: Verdict
sfxWhoosh(timings.B11.startSec - 0.14);
sfxChargeChime(timings.B12.startSec + 0.20, 0.20);

// Outro
sfxOutroChime(timings.B14.startSec - 0.16, 0.22);

// Normalize cleanly to -1.5 dBFS
let peak = 0;
for (let i = 0; i < master.length; i++) {
  const a = Math.abs(master[i]);
  if (a > peak) peak = a;
}
if (peak > 0.88) {
  const scale = 0.86 / peak;
  for (let i = 0; i < master.length; i++) master[i] *= scale;
}

writeWavMono16("public/mm3/audio_mixed.wav", master);

const outMeta = {
  sampleRate: SR,
  fps: FPS,
  totalFrames,
  totalSec: +(totalFrames / FPS).toFixed(2),
  timings,
};
fs.writeFileSync("scripts/mm3_timings.json", JSON.stringify(outMeta, null, 2));

console.log(`MIX OK: public/mm3/audio_mixed.wav | dur=${outMeta.totalSec}s (${totalFrames} frames @ ${FPS}fps) | peak=${peak.toFixed(3)}`);
for (const [id, info] of Object.entries(timings)) {
  console.log(`${id}: ${info.startSec.toFixed(2)}s -> ${info.endSec.toFixed(2)}s  (f ${info.startFrame} -> ${info.endFrame})`);
}
