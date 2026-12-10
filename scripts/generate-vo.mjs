import fs from "node:fs";
import path from "node:path";

const [, , scriptFile, outFile] = process.argv;
if (!scriptFile || !outFile) {
  console.error("Usage: node scripts/generate-vo.mjs <scriptFile> <outFile>");
  process.exit(1);
}

const key = process.env.GEMINI_API_KEY;
if (!key) {
  console.error("GEMINI_API_KEY env var not set.");
  process.exit(1);
}

const voice = process.env.VO_VOICE || "id-id-podcaster-1";
const style =
  process.env.VO_STYLE ||
  "Confident, firm, sharp Indonesian male finfluencer style, slightly brisk pace (about 1.05x speed), neutral Jakarta accent, neutral pitch, punchy short-form video delivery with crisp articulation and strong emphasis on key numbers and punchlines.";

const scriptText = fs.readFileSync(scriptFile, "utf8");

const bodyObj = {
  model: "gemini-3.8-flash-tts",
  input: [
    {
      type: "user_input",
      content: [
        {
          type: "text",
          text: scriptText,
          annotations: [
            {
              type: "speech_metadata",
              style,
            },
          ],
        },
      ],
    },
  ],
  response_format: { type: "audio" },
  generation_config: {
    speech_config: [{ voice }],
  },
};

const resp = await fetch("https://generativelanguage.googleapis.com/v1beta/interactions", {
  method: "POST",
  headers: {
    "x-goog-api-key": key,
    "Content-Type": "application/json; charset=utf-8",
  },
  body: JSON.stringify(bodyObj),
});

if (!resp.ok) {
  const errTxt = await resp.text();
  console.error(`Gemini TTS HTTP ${resp.status}: ${errTxt}`);
  process.exit(1);
}

const data = await resp.json();
let audioPart = null;
for (const step of data.steps || []) {
  if (step.type === "model_output") {
    for (const c of step.content || []) {
      if (c.type === "audio") audioPart = c;
    }
  }
}

if (!audioPart || !audioPart.data) {
  console.error("No audio returned by Gemini TTS.");
  process.exit(1);
}

const audioBytes = Buffer.from(audioPart.data, "base64");
fs.mkdirSync(path.dirname(path.resolve(outFile)), { recursive: true });
fs.writeFileSync(outFile, audioBytes);

// Parse WAV header
const sampleRate = audioBytes.readUInt32LE(24);
const bitsPerSample = audioBytes.readUInt16LE(34);
const numChannels = audioBytes.readUInt16LE(22);
const totalSamples = (audioBytes.length - 44) / (numChannels * (bitsPerSample / 8));
const dur = totalSamples / sampleRate;
console.log(
  `VO OK: ${outFile} | voice=${voice} | sr=${sampleRate} | ch=${numChannels} | dur=${dur.toFixed(2)}s`
);

// Detect speech segments and pauses from RMS (50ms window)
const winSamples = Math.round(sampleRate * 0.05);
let inSil = false;
let silStart = 0;
for (let i = 0; i < totalSamples; i += winSamples) {
  let sumSq = 0;
  const count = Math.min(winSamples, totalSamples - i);
  for (let j = 0; j < count; j++) {
    const s = audioBytes.readInt16LE(44 + (i + j) * 2) / 32768.0;
    sumSq += s * s;
  }
  const rms = Math.sqrt(sumSq / count);
  const t = i / sampleRate;
  if (rms < 0.015) {
    if (!inSil) {
      inSil = true;
      silStart = t;
    }
  } else {
    if (inSil) {
      const d = t - silStart;
      if (d >= 0.22) {
        console.log(`PAUSE: ${silStart.toFixed(2)}s -> ${t.toFixed(2)}s (dur=${d.toFixed(2)}s)`);
      }
      inSil = false;
    }
  }
}
if (inSil) {
  const d = dur - silStart;
  if (d >= 0.22) {
    console.log(`TRAIL_SIL: ${silStart.toFixed(2)}s -> ${dur.toFixed(2)}s (dur=${d.toFixed(2)}s)`);
  }
}
