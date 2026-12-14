import fs from "node:fs";
import path from "node:path";
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import { fetchJsonWithRetry, log, sanitizeSlug } from "../utils/retry.mjs";

/**
 * Generates a clean 3D isometric object illustration via Gemini Image API
 * for the center of the @kalbotau-style Cover Thumbnail.
 */
export async function generateCoverObjectImage(cfg, imagePrompt, outAbsPath) {
  const model = cfg.gemini.imageModel || "gemini-3.1-flash-image";
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;

  const fullPrompt = `${imagePrompt}.
Style requirements: Clean 3D isometric miniature diorama / editorial cutaway illustration, crisp studio lighting, vibrant realistic materials with subtle dark navy (#0A2540) and warm gold-yellow (#FFD600) accents, isolated cleanly on a PURE SOLID WHITE (#FFFFFF) background with generous white margin around the object. Strictly NO text, NO letters, NO numbers, NO watermarks, NO badges.`;

  const data = await fetchJsonWithRetry(
    url,
    {
      method: "POST",
      headers: {
        "x-goog-api-key": cfg.gemini.apiKey,
        "Content-Type": "application/json; charset=utf-8",
      },
      body: JSON.stringify({
        contents: [{ role: "user", parts: [{ text: fullPrompt }] }],
        generationConfig: {
          responseModalities: ["IMAGE"],
        },
      }),
    },
    { label: `Gemini Image (${model})`, maxAttempts: 3, timeoutMs: 60000 }
  );

  const parts = data?.candidates?.[0]?.content?.parts || [];
  const imgPart = parts.find((p) => p.inlineData?.data);
  if (!imgPart) {
    throw new Error("Gemini Image API tidak mengembalikan data gambar.");
  }

  fs.mkdirSync(path.dirname(outAbsPath), { recursive: true });
  fs.writeFileSync(outAbsPath, Buffer.from(imgPart.inlineData.data, "base64"));
  log("COVER", `Ilustrasi 3D Cover berhasil digenerate (${model}): ${outAbsPath}`);
}

/**
 * Renders the 1080x1920 PNG Cover Thumbnail using AutoCover Remotion composition.
 */
export async function generateAndRenderCover({ cfg, topicRow, blueprint, serveUrl, pregeneratedCoverImgRel }) {
  const slug = sanitizeSlug(topicRow.topic_id, "ep");
  fs.mkdirSync(cfg.tempDir, { recursive: true });
  const localCoverPath = path.join(cfg.tempDir, `cover_${slug}_${Date.now()}.png`);

  if (cfg.dryRun) {
    fs.writeFileSync(localCoverPath, Buffer.from("DRY_RUN_PLACEHOLDER_PNG"));
    log("COVER", `[DRY_RUN] Placeholder cover ditulis: ${localCoverPath}`);
    return { localCoverPath };
  }

  let coverImgRel = pregeneratedCoverImgRel || undefined;
  let coverImgAbs = null;

  if (!coverImgRel && blueprint.coverImagePrompt) {
    try {
      coverImgRel = `auto/${slug}_${Date.now()}_cover_obj.png`;
      coverImgAbs = path.resolve(process.cwd(), "public", coverImgRel);
      await generateCoverObjectImage(cfg, blueprint.coverImagePrompt, coverImgAbs);
    } catch (err) {
      log("COVER", `Peringatan Gemini Image gagal, pakai fallback ilustrasi SVG editorial: ${err.message}`);
      coverImgRel = undefined;
      coverImgAbs = null;
    }
  }

  const resolvedSeriesType =
    blueprint.seriesType === "mending-mana" || blueprint.seriesType === "bongkar-bisnis"
      ? blueprint.seriesType
      : "jebakan";

  const inputProps = {
    seriesType: resolvedSeriesType,
    seriesTitle: blueprint.seriesTitle || "NGERTI FINANSIAL",
    headlineTop: blueprint.coverHeadlineTop || blueprint.caseTitle || "WAJIB TAU,",
    headlinePill: blueprint.coverHeadlinePill || "untung atau boncos?",
    calloutText: blueprint.coverCallout || "",
    coverImageFile: coverImgRel,
    fallbackIllustration: blueprint.scenes?.[0]?.leftIllustration || blueprint.scenes?.[0]?.illustration || "money_rupiah",
    secondaryIllustration: blueprint.scenes?.[0]?.rightIllustration || "coins",
    reactionIcon: blueprint.scenes?.[0]?.rightIcon || blueprint.scenes?.[0]?.reactionIcon || "arrow_up",
  };

  try {
    const activeServeUrl =
      serveUrl ||
      (await bundle({
        entryPoint: path.resolve(process.cwd(), "src", "index.ts"),
        webpackOverride: (c) => c,
      }));

    const composition = await selectComposition({
      serveUrl: activeServeUrl,
      id: "AutoCover",
      inputProps,
    });

    await renderStill({
      composition,
      serveUrl: activeServeUrl,
      frame: 0,
      output: localCoverPath,
      imageFormat: "png",
      inputProps,
    });

    log("COVER", `Cover Thumbnail PNG selesai dirender: ${localCoverPath}`);
  } finally {
    if (coverImgAbs && fs.existsSync(coverImgAbs)) {
      try {
        fs.unlinkSync(coverImgAbs);
      } catch {
        // ignore cleanup error
      }
    }
  }

  return { localCoverPath };
}
