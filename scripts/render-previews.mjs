/**
 * 1x-Bundle Fast Batch Preview Renderer for Ngerti Finansial Studio
 * Usage:
 *   node scripts/render-previews.mjs <CompositionId> <frame1:name1> <frame2:name2> ...
 * Example:
 *   node scripts/render-previews.mjs TemplateDemo 45:01_card.png 135:02_outro.png
 *
 * Bundles Webpack ONCE and renders all stills via @remotion/renderer in ~10-20s total!
 */
import path from "node:path";
import fs from "node:fs";
import { fileURLToPath } from "node:url";
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");

const [, , compId = "TemplateDemo", ...frameArgs] = process.argv;
if (frameArgs.length === 0) {
  console.error("Usage: node scripts/render-previews.mjs <CompId> <frame:filename.png> ...");
  process.exit(1);
}

const outDir = path.join(rootDir, "previews", compId);
fs.mkdirSync(outDir, { recursive: true });

const t0 = Date.now();
console.log(`[1/2] Bundling once for ${compId}...`);
const serveUrl = await bundle({
  entryPoint: path.join(rootDir, "src", "index.ts"),
  webpackOverride: (cfg) => cfg,
});
console.log(`      Bundled in ${((Date.now() - t0) / 1000).toFixed(1)}s`);

const composition = await selectComposition({
  serveUrl,
  id: compId,
});

console.log(`[2/2] Rendering ${frameArgs.length} preview stills...`);
for (const spec of frameArgs) {
  const [fStr, name] = spec.split(":");
  const frame = parseInt(fStr, 10);
  const fileName = name || `frame_${frame}.png`;
  const output = path.join(outDir, fileName);
  const ts = Date.now();
  await renderStill({
    composition,
    serveUrl,
    frame,
    output,
    imageFormat: "png",
  });
  console.log(`      OK ${fileName} (frame ${frame}) in ${((Date.now() - ts) / 1000).toFixed(1)}s`);
}

console.log(`ALL ${frameArgs.length} PREVIEWS DONE in ${((Date.now() - t0) / 1000).toFixed(1)}s -> ${outDir}`);
