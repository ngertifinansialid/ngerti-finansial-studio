import fs from "node:fs";
import path from "node:path";
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import { fetchJsonWithRetry, log, sanitizeSlug } from "../utils/retry.mjs";

export function resolveCurated3dProp(topicTitle = "", illustration = "") {
  const hay = `${topicTitle} ${illustration}`.toLowerCase();
  const candidates = [
    [/jaket|winter/, "ref_props/winter_jacket.jpg"],
    [/mainan|toys|kids/, "ref_props/kids_toys.jpg"],
    [/katering|bento|sehat|makan/, "ref_props/healthy_bento.jpg"],
    [/fotokopi|photocopy|printer/, "ref_props/photocopy_machine.jpg"],
    [/game|top\s*up|gamepad|ps\b/, "ref_props/gamepad.jpg"],
    [/sepatu|shoe/, "ref_props/shoe_care.jpg"],
    [/ayam|fried_chicken|crispy/, "ref_props/fried_chicken.jpg"],
    [/kantin|canteen|sekolah/, "ref_props/school_canteen.jpg"],
    [/warung|madura|sembako/, "ref_props/warung_madura.jpg"],
    [/gym|fitness/, "ref_props/gym_fitness.jpg"],
    [/nasgor|nasi goreng|gerobak/, "ref_props/nasgor_cart.jpg"],
  ];
  for (const [rx, rel] of candidates) {
    if (rx.test(hay) && fs.existsSync(path.resolve(process.cwd(), "public", rel))) {
      return rel;
    }
  }
  return undefined;
}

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
      coverImgRel = resolveCurated3dProp(
        `${topicRow.topic_title || ""} ${blueprint.caseTitle || ""}`,
        blueprint.scenes?.[0]?.leftIllustration || blueprint.scenes?.[0]?.illustration
      );
      coverImgAbs = null;
      log(
        "COVER",
        `Peringatan Gemini Image gagal (${err.message}); memakai fallback: ${coverImgRel || "ilustrasi SVG editorial"}.`
      );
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
