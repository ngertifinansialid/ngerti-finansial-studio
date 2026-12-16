import React from "react";
import {
  AbsoluteFill,
  Audio,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { NFLogoBadge, SignatureBGM } from "../shared/EditorialChrome";
import { ReactionBadge, TopicIllustration } from "../shared/EditorialIllustrations";
import { StudioCutoutImg } from "../shared/StudioCutoutImg";
import { COLORS, FONT_MONO, FONT_SANS } from "../shared/theme";
import type { AutoEpisodeProps, AutoSceneBlueprint } from "./AutoEpisode";

type HighlightColor = "gold" | "red" | "navy" | "green" | "white";

type PhraseToken = {
  text: string;
  block?: HighlightColor;
};

type PhraseLine = {
  appearFrame: number;
  tokens: PhraseToken[];
};

export type ReferenceShot = {
  id: string;
  start: number;
  end: number;
  mode: "light_circle" | "light_square" | "light_split_circle" | "light_monolith" | "dark_void" | "dark_end";
  microLeft: string;
  microRight: string;
  centerTag?: string;
  accentColor?: string;
  watermark: string;
  watermarkMode?: "blurred_bottom" | "marquee" | "barcode" | "none";
  prop: "winter_jacket" | "gear_set" | "chained_crate" | "steam_dryer" | "twist_split" | "coins_ledger" | "monolith_bep" | "end_brand";
  imageFile?: string;
  fallbackIllustration?: string;
  reactionIcon?: string;
  splitMeta?: { leftTitle: string; leftValue: string; rightTitle: string; rightValue: string };
  bepText?: string;
  lines: PhraseLine[];
};

export type BongkarBisnisReferenceProps = {
  seriesTitle: string;
  caseTitle: string;
  audioFile?: string;
  totalFrames: number;
  outroCtaLine1?: string;
  outroCtaLine2?: string;
  shots: ReferenceShot[];
};

export const DEFAULT_BB_REFERENCE_PROPS: BongkarBisnisReferenceProps = {
  seriesTitle: "BONGKAR // 09",
  caseTitle: "SEWA JAKET WINTER",
  totalFrames: 1350, // 45s @ 30fps
  outroCtaLine1: "Menurut lo gimana?",
  outroCtaLine2: "KOMEN BISNIS APA LAGI? ↓",
  shots: [
    {
      id: "beat1_hook",
      start: 0,
      end: 170,
      mode: "light_circle",
      microLeft: "MODAL // 09",
      microRight: "SEWA JAKET",
      centerTag: "BONGKAR BISNIS #9",
      accentColor: COLORS.yellow,
      watermark: "NF // BONGKAR BISNIS",
      watermarkMode: "barcode",
      prop: "winter_jacket",
      imageFile: "ref_props/winter_jacket.jpg",
      lines: [
        {
          appearFrame: 4,
          tokens: [
            { text: "MODAL" },
            { text: "45 JUTA,", block: "navy" },
          ],
        },
        {
          appearFrame: 38,
          tokens: [
            { text: "OMZET" },
            { text: "24 JUTA/BLN?", block: "gold" },
          ],
        },
        {
          appearFrame: 80,
          tokens: [
            { text: "BONGKAR BISNIS" },
            { text: "JAKET WINTER!", block: "red" },
          ],
        },
      ],
    },
    {
      id: "beat2_modal1set",
      start: 170,
      end: 340,
      mode: "light_square",
      microLeft: "BEAT 02 // 1 SET",
      microRight: "MODAL AWAL",
      centerTag: "HITUNGAN 1 SET",
      accentColor: COLORS.navy,
      watermark: "RP 1,2 JUTA",
      watermarkMode: "blurred_bottom",
      prop: "gear_set",
      imageFile: "ref_props/winter_jacket.jpg",
      lines: [
        {
          appearFrame: 4,
          tokens: [
            { text: "1 SET JAKET + SYAL" },
            { text: "RP1,2 JUTA.", block: "navy" },
          ],
        },
        {
          appearFrame: 48,
          tokens: [
            { text: "SEWA" },
            { text: "100RB / TRIP", block: "gold" },
            { text: "MUTER TIAP PEKAN." },
          ],
        },
      ],
    },
    {
      id: "beat3_masalah1",
      start: 340,
      end: 510,
      mode: "dark_void",
      microLeft: "CASE STUDY",
      microRight: "MASALAH 01",
      accentColor: COLORS.red,
      watermark: "STOK HABIS STOK HABIS",
      watermarkMode: "marquee",
      prop: "chained_crate",
      imageFile: "ref_props/chained_crate.jpg",
      lines: [
        {
          appearFrame: 4,
          tokens: [
            { text: "MASALAH #1," },
            { text: "STOK SIZE M–L HABIS.", block: "red" },
          ],
        },
        {
          appearFrame: 52,
          tokens: [
            { text: "20 ORANG NANYA," },
            { text: "STOK CUMA 5.", block: "white" },
          ],
        },
        {
          appearFrame: 96,
          tokens: [
            { text: "TAMBAH 25 SET → OMZET" },
            { text: "RP15 JT/BLN.", block: "green" },
          ],
        },
      ],
    },
    {
      id: "beat4_masalah2",
      start: 510,
      end: 680,
      mode: "dark_void",
      microLeft: "OPERATION",
      microRight: "MASALAH 02",
      accentColor: COLORS.yellow,
      watermark: "UPGRADE DRYER UPGRADE",
      watermarkMode: "marquee",
      prop: "steam_dryer",
      imageFile: "ref_props/hourglass.jpg",
      lines: [
        {
          appearFrame: 4,
          tokens: [
            { text: "SUDAH RAME," },
            { text: "JAKET BAU & LEMBAB.", block: "red" },
          ],
        },
        {
          appearFrame: 52,
          tokens: [
            { text: "UPGRADE DRYER UAP" },
            { text: "+15 JUTA,", block: "gold" },
          ],
        },
        {
          appearFrame: 96,
          tokens: [
            { text: "TARIF NAIK" },
            { text: "RP120RB / TRIP.", block: "green" },
          ],
        },
      ],
    },
    {
      id: "beat5_twist",
      start: 680,
      end: 850,
      mode: "light_split_circle",
      microLeft: "TWIST // 05",
      microRight: "MARGIN TEBAL",
      centerTag: "SUMBER CUAN ASLI",
      accentColor: COLORS.green,
      watermark: "NF // TWIST SAMPINGAN",
      watermarkMode: "barcode",
      prop: "twist_split",
      splitMeta: {
        leftTitle: "UTAMA",
        leftValue: "RP12 JT",
        rightTitle: "SAMPINGAN",
        rightValue: "RP12 JT",
      },
      lines: [
        {
          appearFrame: 4,
          tokens: [
            { text: "TWIST-NYA:" },
            { text: "BUKAN DARI SEWA.", block: "navy" },
          ],
        },
        {
          appearFrame: 44,
          tokens: [
            { text: "AKSESORIS" },
            { text: "RP12 JUTA", block: "green" },
            { text: "SAINGI SEWA" },
            { text: "RP12 JUTA.", block: "gold" },
          ],
        },
      ],
    },
    {
      id: "beat6_xray",
      start: 850,
      end: 1030,
      mode: "dark_void",
      microLeft: "X-RAY // REAL",
      microRight: "BIAYA TERSEMBUNYI",
      accentColor: COLORS.red,
      watermark: "RP7,5 JUTA RP7,5 JUTA",
      watermarkMode: "marquee",
      prop: "coins_ledger",
      imageFile: "ref_props/stamp_coins.jpg",
      lines: [
        {
          appearFrame: 4,
          tokens: [
            { text: "OMZET" },
            { text: "24 JUTA", block: "white" },
            { text: "BELUM POTONG" },
            { text: "BIAYA REAL.", block: "red" },
          ],
        },
        {
          appearFrame: 56,
          tokens: [
            { text: "RUKO, GAJI, LAUNDRY, HPP" },
            { text: "-16,5 JUTA.", block: "red" },
          ],
        },
        {
          appearFrame: 104,
          tokens: [
            { text: "UNTUNG BERSIH:" },
            { text: "RP7,5 JUTA / BLN.", block: "gold" },
          ],
        },
      ],
    },
    {
      id: "beat7_bep_verdict",
      start: 1030,
      end: 1210,
      mode: "light_monolith",
      microLeft: "BEP & VERDICT",
      microRight: "2 SISI",
      centerTag: "BALIK MODAL",
      accentColor: COLORS.navy,
      watermark: "6 BULAN",
      watermarkMode: "blurred_bottom",
      prop: "monolith_bep",
      imageFile: "ref_props/balance_scale.jpg",
      bepText: "±6 BULAN",
      lines: [
        {
          appearFrame: 4,
          tokens: [
            { text: "ESTIMASI BEP" },
            { text: "±6 BULAN.", block: "gold" },
          ],
        },
        {
          appearFrame: 48,
          tokens: [
            { text: "WORTH IT:" },
            { text: "KOTA BESAR + AKSESORIS.", block: "green" },
          ],
        },
        {
          appearFrame: 96,
          tokens: [
            { text: "BONCOS:" },
            { text: "CUMA NGANDELIN SEWA.", block: "red" },
          ],
        },
      ],
    },
    {
      id: "beat8_outro",
      start: 1210,
      end: 1350,
      mode: "dark_end",
      microLeft: "NGERTI FINANSIAL",
      microRight: "OUTRO",
      watermark: "",
      watermarkMode: "none",
      prop: "end_brand",
      lines: [],
    },
  ],
};

function stripSubtitleTokens(raw = ""): string {
  return String(raw || "")
    .replace(/(\{\{|\}\}|\[\[|\]\]|<<|>>)/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function clampWords(raw: string, maxLen: number): string {
  const clean = stripSubtitleTokens(raw);
  if (clean.length <= maxLen) return clean;
  const sliced = clean.slice(0, maxLen);
  const lastSpace = sliced.lastIndexOf(" ");
  return (lastSpace > Math.round(maxLen * 0.55) ? sliced.slice(0, lastSpace) : sliced).trim();
}

function sanitizeMark(raw: string, fallback = "BONGKAR BISNIS"): string {
  const s = stripSubtitleTokens(raw)
    .toUpperCase()
    .replace(/[^A-Z0-9\s/.,±-]/g, "")
    .trim();
  return clampWords(s || fallback, 22);
}

function resolveCurated3dProp(caseTitle = "", illustration = ""): string {
  const hay = `${caseTitle} ${illustration}`.toLowerCase();
  if (/jaket|winter/.test(hay)) return "ref_props/winter_jacket.jpg";
  if (/mainan|toys|kids/.test(hay)) return "ref_props/kids_toys.jpg";
  if (/katering|bento|sehat|makan/.test(hay)) return "ref_props/healthy_bento.jpg";
  if (/fotokopi|photocopy|printer/.test(hay)) return "ref_props/photocopy_machine.jpg";
  if (/game|top\s*up|gamepad|ps/.test(hay)) return "ref_props/gamepad.jpg";
  if (/sepatu|shoe/.test(hay)) return "ref_props/shoe_care.jpg";
  if (/ayam|fried_chicken|crispy/.test(hay)) return "ref_props/fried_chicken.jpg";
  if (/kantin|canteen|sekolah/.test(hay)) return "ref_props/school_canteen.jpg";
  if (/warung|madura|sembako/.test(hay)) return "ref_props/warung_madura.jpg";
  if (/gym|fitness/.test(hay)) return "ref_props/gym_fitness.jpg";
  if (/nasgor|nasi goreng|gerobak/.test(hay)) return "ref_props/nasgor_cart.jpg";
  return "ref_props/stamp_coins.jpg";
}

const DOMAIN_3D_PROP_SET = new Set([
  "laundry_steamer",
  "ac_comfort",
  "delivery_courier",
]);

/**
 * Picks a contextual 3D prop OR animated editorial illustration matching the exact narrative
 * being spoken in Beats 2, 3, 4, 6, and 7 — eliminating repetitive template props.
 */
function resolveNarrativeVisual(
  sc: AutoSceneBlueprint | undefined,
  beatRole: "modal" | "problem1" | "problem2" | "xray" | "bep",
  heroPropFile: string
): { imageFile?: string; fallbackIllustration: string; reactionIcon: string } {
  const explicitIll = String(sc?.illustration || "").toLowerCase().trim();
  const reactionIcon = String(sc?.reactionIcon || "none");
  const rowsText = (sc?.calcRows || []).map((r) => `${r.label} ${r.value}`).join(" ");
  const hay = [
    explicitIll,
    sc?.headline,
    sc?.highlightBox,
    sc?.effectText,
    sc?.bottomBanner,
    sc?.worthItText,
    sc?.notWorthItText,
    sc?.voText,
    rowsText,
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();

  if (beatRole === "modal") {
    return {
      imageFile: heroPropFile,
      fallbackIllustration: explicitIll || "shop",
      reactionIcon,
    };
  }

  // Beat 7 (BEP & Verdict): determine location-strategy vs ROI-calendar before operational prop keywords
  if (beatRole === "bep") {
    if (
      explicitIll === "location_pin" ||
      /\b(lokasi|dekat|kampus|bandara|travel|sekolah|kantoran|strategis|ramai|pinggir jalan|perumahan|kosan|tempat sendiri)\b/.test(hay)
    ) {
      return { fallbackIllustration: "location_pin", reactionIcon };
    }
    return { fallbackIllustration: "bep_calendar", reactionIcon };
  }

  // Beat 6 (X-Ray Biaya Tersembunyi): itemized utilities/expenses by default, unless explicitly focused on courier/laundry/AC
  if (beatRole === "xray") {
    if (DOMAIN_3D_PROP_SET.has(explicitIll)) {
      return { imageFile: `ref_props/${explicitIll}.jpg`, fallbackIllustration: explicitIll, reactionIcon };
    }
    if (
      /\b(qris|admin fee|marketplace|potongan aplikasi|payment gateway)\b/.test(hay) &&
      !/\b(listrik|sewa|gaji|hpp|bahan)\b/.test(hay)
    ) {
      return { fallbackIllustration: "credit_card", reactionIcon };
    }
    return { fallbackIllustration: "expense_breakdown", reactionIcon };
  }

  // Direct domain 3D props unlocked by Beat 3 / Beat 4 narrative or explicit Gemini illustration choice
  if (
    explicitIll === "laundry_steamer" ||
    explicitIll === "washing_machine" ||
    /\b(dry\s*clean|laundry|steril|higienis|bau|lembab|lembap|cuci|sabun|jamur|setrika|kotor)\b/.test(hay)
  ) {
    return { imageFile: "ref_props/laundry_steamer.jpg", fallbackIllustration: "laundry_steamer", reactionIcon };
  }
  if (
    explicitIll === "ac_comfort" ||
    /\b(panas|gerah|kipas|\bac\b|dinginin|adem|kursi|sofa|ruang tunggu|kenyamanan|nyaman|betah)\b/.test(hay)
  ) {
    return { imageFile: "ref_props/ac_comfort.jpg", fallbackIllustration: "ac_comfort", reactionIcon };
  }
  if (
    explicitIll === "delivery_courier" ||
    explicitIll === "delivery_truck" ||
    /\b(kurir|antar|ojol|ongkir|pengiriman|terlambat|telat kirim|thermal|ekspedisi|driver|delivery)\b/.test(hay)
  ) {
    return { imageFile: "ref_props/delivery_courier.jpg", fallbackIllustration: "delivery_courier", reactionIcon };
  }

  if (beatRole === "problem1") {
    if (/\b(stok|size|ukuran|habis|gudang|kardus|rak|inventori|inventory)\b/.test(hay)) {
      return { fallbackIllustration: explicitIll === "warehouse" ? "warehouse" : "inventory_boxes", reactionIcon };
    }
    if (/\b(sepi|promosi|marketing|promo|diskon|sepi pembeli)\b/.test(hay)) {
      return { fallbackIllustration: "megaphone", reactionIcon };
    }
    if (/\b(iklan|ads|marketplace|shopee|tiktok|admin|chat|order|aplikasi|top\s*up|server)\b/.test(hay)) {
      return { fallbackIllustration: "phone_ads", reactionIcon };
    }
    if (/\b(cabang|ruko|outlet|sempit|tempat|meja)\b/.test(hay)) {
      return { fallbackIllustration: "branch_expand", reactionIcon };
    }
    if (/\b(dapur|masak|lauk|menu|porsi|kompor|bahan)\b/.test(hay)) {
      return { fallbackIllustration: "rice_bowl", reactionIcon };
    }
    if (explicitIll && explicitIll !== "coins" && explicitIll !== "money_rupiah") {
      return { fallbackIllustration: explicitIll, reactionIcon };
    }
    return { fallbackIllustration: "inventory_boxes", reactionIcon };
  }

  // Beat 4 (problem2)
  if (/\b(kasir|qris|bayar|rekap|pembayaran|antre bayar|sistem)\b/.test(hay)) {
    return { fallbackIllustration: "credit_card", reactionIcon };
  }
  if (/\b(servis|service|rusak|maintenance|perawatan|drum|toner|sparepart)\b/.test(hay)) {
    return { fallbackIllustration: "tools", reactionIcon };
  }
  if (/\b(kopi|minum|cafe|teh)\b/.test(hay)) {
    return { fallbackIllustration: "coffee", reactionIcon };
  }
  if (/\b(makan|rasa|porsi|menu|bento|basi|hangat)\b/.test(hay)) {
    return { fallbackIllustration: "rice_bowl", reactionIcon };
  }
  if (/\b(nunggu lama|antre lama|lambat|jam operasional|durasi)\b/.test(hay)) {
    return { imageFile: "ref_props/hourglass.jpg", fallbackIllustration: "person_think", reactionIcon };
  }
  if (explicitIll && explicitIll !== "coins") {
    return { fallbackIllustration: explicitIll, reactionIcon };
  }
  return { fallbackIllustration: "tools", reactionIcon };
}

function makeLineFromText(
  prefix: string | undefined,
  highlight: string | undefined,
  block: HighlightColor,
  appearFrame: number,
  maxHighlightChars = 54
): PhraseLine | null {
  const p = stripSubtitleTokens(prefix).toUpperCase();
  const h = clampWords(stripSubtitleTokens(highlight).toUpperCase(), maxHighlightChars);
  const tokens: PhraseToken[] = [];
  if (p) tokens.push({ text: p });
  if (h) tokens.push({ text: h, block });
  return tokens.length > 0 ? { appearFrame, tokens } : null;
}

/**
 * Converts ANY Gemini-generated Bongkar Bisnis AutoEpisodeProps into an 8-shot
 * Opsi C Full-Copy Reference Style episode with synced VO frames & dynamic 3D cutouts.
 */
export function mapAutoEpisodeToReferenceProps(ep: AutoEpisodeProps): BongkarBisnisReferenceProps {
  const scenes = ep.scenes || [];
  const totalFrames = Math.max(120, ep.totalFrames || 1800);
  const outroStart = Math.min(totalFrames - 30, Math.max(90, ep.outroStartFrame || totalFrames - 120));
  const numMatch = String(ep.seriesTitle || "").match(/#\s*(\d+)/);
  const epNum = numMatch ? numMatch[1].padStart(2, "0") : "01";
  const s = (idx: number): AutoSceneBlueprint | undefined => scenes[idx];
  const s0 = s(0);
  const heroPropFile =
    ep.coverImageFile || resolveCurated3dProp(ep.caseTitle, s0?.leftIllustration || s0?.illustration);

  const dur = (sc: AutoSceneBlueprint | undefined, defLen = 200) =>
    Math.max(45, (sc?.end || defLen) - (sc?.start || 0));

  const shots: ReferenceShot[] = [];

  // SHOT 1: Hook 2 Angka (Light Giant Gold Circle + Unique 3D Prop)
  if (s0) {
    const d0 = dur(s0);
    shots.push({
      id: "beat1_hook",
      start: s0.start,
      end: s0.end,
      mode: "light_circle",
      microLeft: `MODAL // ${epNum}`,
      microRight: sanitizeMark(ep.caseTitle, "BONGKAR").slice(0, 20),
      centerTag: ep.seriesTitle || `BONGKAR BISNIS #${parseInt(epNum, 10)}`,
      accentColor: COLORS.yellow,
      watermark: `NF // ${sanitizeMark(ep.caseTitle, "BONGKAR BISNIS")}`,
      watermarkMode: "barcode",
      prop: "winter_jacket",
      imageFile: heroPropFile,
      fallbackIllustration: s0.leftIllustration || s0.illustration || "shop",
      lines: [
        makeLineFromText(s0.leftTitle || "MODAL", s0.leftValue || "AWAL", "navy", 4),
        makeLineFromText(s0.rightTitle || "OMZET", s0.rightValue || "BULANAN", "gold", Math.round(d0 * 0.28)),
        makeLineFromText("BONGKAR", ep.caseTitle || s0.headline, "red", Math.round(d0 * 0.56)),
      ].filter(Boolean) as PhraseLine[],
    });
  }

  // SHOT 2: Modal 1 Set (Light Sharp Navy Square + Unique 3D Prop + Blurred Bottom Watermark)
  const s1 = s(1);
  if (s1) {
    const d1 = dur(s1);
    const r0 = s1.calcRows?.[0];
    const r2 = s1.calcRows?.[2] || s1.calcRows?.[1];
    const v1 = resolveNarrativeVisual(s1, "modal", heroPropFile);
    shots.push({
      id: "beat2_modal1set",
      start: s1.start,
      end: s1.end,
      mode: "light_square",
      microLeft: `BEAT 02 // 1 SET`,
      microRight: "MODAL KECIL",
      centerTag: "HITUNGAN 1 SET",
      accentColor: COLORS.navy,
      watermark: sanitizeMark(s1.highlightBox || r0?.value || "MODAL 1 SET"),
      watermarkMode: "blurred_bottom",
      prop: "gear_set",
      imageFile: v1.imageFile,
      fallbackIllustration: v1.fallbackIllustration,
      reactionIcon: v1.reactionIcon,
      lines: [
        makeLineFromText(r0?.label || s1.headline, s1.highlightBox || r0?.value || "", "navy", 4),
        makeLineFromText(r2?.label || "OMZET", r2?.value || s1.effectText || "", "gold", Math.round(d1 * 0.32)),
        s1.stepFormula ? makeLineFromText("", s1.stepFormula, "green", Math.round(d1 * 0.62), 54) : null,
      ].filter(Boolean) as PhraseLine[],
    });
  }

  // SHOT 3: Masalah #1 (Dark Void + Contextual Visual Matching Narrative)
  const s2 = s(2);
  if (s2) {
    const d2 = dur(s2);
    const r0 = s2.calcRows?.[0];
    const r1 = s2.calcRows?.[1];
    const v2 = resolveNarrativeVisual(s2, "problem1", heroPropFile);
    shots.push({
      id: "beat3_masalah1",
      start: s2.start,
      end: s2.end,
      mode: "dark_void",
      microLeft: "CASE STUDY",
      microRight: "MASALAH 01",
      accentColor: COLORS.red,
      watermark: sanitizeMark(s2.highlightBox || s2.headline),
      watermarkMode: "marquee",
      prop: "chained_crate",
      imageFile: v2.imageFile,
      fallbackIllustration: v2.fallbackIllustration,
      reactionIcon: v2.reactionIcon,
      lines: [
        makeLineFromText("MASALAH #1,", s2.headline, "red", 4),
        makeLineFromText(r0?.label || "", r0?.value || s2.highlightBox || "", "white", Math.round(d2 * 0.3)),
        makeLineFromText(r1?.label || "SOLUSI:", s2.effectText || r1?.value || "", "green", Math.round(d2 * 0.6)),
      ].filter(Boolean) as PhraseLine[],
    });
  }

  // SHOT 4: Masalah #2 (Dark Void + Contextual Upgrade / Care Visual)
  const s3 = s(3);
  if (s3) {
    const d3 = dur(s3);
    const r0 = s3.calcRows?.[0];
    const r1 = s3.calcRows?.[1];
    const v3 = resolveNarrativeVisual(s3, "problem2", heroPropFile);
    shots.push({
      id: "beat4_masalah2",
      start: s3.start,
      end: s3.end,
      mode: "dark_void",
      microLeft: "OPERATION",
      microRight: "MASALAH 02",
      accentColor: COLORS.yellow,
      watermark: sanitizeMark(s3.highlightBox || "UPGRADE"),
      watermarkMode: "marquee",
      prop: "steam_dryer",
      imageFile: v3.imageFile,
      fallbackIllustration: v3.fallbackIllustration,
      reactionIcon: v3.reactionIcon,
      lines: [
        makeLineFromText("MASALAH #2,", s3.headline, "red", 4),
        makeLineFromText(r0?.label || "", r1?.value || s3.highlightBox || "", "gold", Math.round(d3 * 0.32)),
        makeLineFromText("", s3.effectText || r1?.label || "", "green", Math.round(d3 * 0.62)),
      ].filter(Boolean) as PhraseLine[],
    });
  }

  // SHOT 5: Twist Produk Sampingan (Light Emerald Circle + Dynamic Split Emblem)
  const s4 = s(4);
  if (s4) {
    const d4 = dur(s4);
    const r0 = s4.calcRows?.[0];
    const r1 = s4.calcRows?.[1];
    shots.push({
      id: "beat5_twist",
      start: s4.start,
      end: s4.end,
      mode: "light_split_circle",
      microLeft: "TWIST // 05",
      microRight: "MARGIN TEBAL",
      centerTag: "SUMBER CUAN ASLI",
      accentColor: COLORS.green,
      watermark: `NF // ${sanitizeMark(s4.highlightBox || "TWIST SAMPINGAN")}`,
      watermarkMode: "barcode",
      prop: "twist_split",
      splitMeta: {
        leftTitle: clampWords(stripSubtitleTokens(r0?.label || "UTAMA").toUpperCase(), 18),
        leftValue: clampWords(stripSubtitleTokens(r0?.value || "OMZET").toUpperCase(), 16),
        rightTitle: clampWords(stripSubtitleTokens(r1?.label || "SAMPINGAN").toUpperCase(), 18),
        rightValue: clampWords(stripSubtitleTokens(r1?.value || s4.effectText || "CUAN").toUpperCase(), 16),
      },
      lines: [
        makeLineFromText("TWIST-NYA:", s4.headline, "navy", 4),
        makeLineFromText(r0?.label || "", s4.highlightBox || r0?.value || "", "green", Math.round(d4 * 0.32)),
        makeLineFromText("", s4.effectText || s4.stepFormula || "", "gold", Math.round(d4 * 0.62)),
      ].filter(Boolean) as PhraseLine[],
    });
  }

  // SHOT 6: [X-RAY] Biaya Tersembunyi (Dark Void + Contextual Expense Visual)
  const s5 = s(5);
  if (s5) {
    const d5 = dur(s5);
    const rows = s5.calcRows || [];
    const costSummary = rows.map((r) => r.value).filter(Boolean).slice(0, 2).join(" • ");
    const v5 = resolveNarrativeVisual(s5, "xray", heroPropFile);
    shots.push({
      id: "beat6_xray",
      start: s5.start,
      end: s5.end,
      mode: "dark_void",
      microLeft: "X-RAY // REAL",
      microRight: "BIAYA TERSEMBUNYI",
      accentColor: COLORS.red,
      watermark: sanitizeMark(s5.calcResultValue || "UNTUNG BERSIH"),
      watermarkMode: "marquee",
      prop: "coins_ledger",
      imageFile: v5.imageFile,
      fallbackIllustration: v5.fallbackIllustration,
      reactionIcon: v5.reactionIcon,
      lines: [
        makeLineFromText("AWAS!", s5.headline, "white", 4),
        makeLineFromText(rows[0]?.label || "POTONGAN BIAYA:", costSummary || rows[0]?.value || "-BIAYA", "red", Math.round(d5 * 0.32)),
        makeLineFromText(s5.calcResultLabel || "UNTUNG BERSIH:", s5.calcResultValue || s5.bottomBanner || "", "gold", Math.round(d5 * 0.62)),
      ].filter(Boolean) as PhraseLine[],
    });
  }

  // SHOT 7: BEP + Verdict 2 Sisi (Light Monolith Pedestal + Contextual BEP/Location Visual)
  const s6 = s(6);
  if (s6) {
    const d6 = dur(s6);
    const cleanWorth = stripSubtitleTokens(s6.worthItText || "").replace(/^(gak\s+)?worth\s+it\s*(kalau)?[:\s-]*/i, "").trim();
    const cleanNotWorth = stripSubtitleTokens(s6.notWorthItText || "").replace(/^(gak|tidak|nggak)\s+worth\s+it\s*(kalau)?[:\s-]*/i, "").trim();
    const v6 = resolveNarrativeVisual(s6, "bep", heroPropFile);
    shots.push({
      id: "beat7_bep_verdict",
      start: s6.start,
      end: s6.end,
      mode: "light_monolith",
      microLeft: "BEP & VERDICT",
      microRight: "2 SISI",
      centerTag: "BALIK MODAL",
      accentColor: COLORS.navy,
      watermark: sanitizeMark(s6.bepValue || "BEP"),
      watermarkMode: "blurred_bottom",
      prop: "monolith_bep",
      imageFile: v6.imageFile,
      fallbackIllustration: v6.fallbackIllustration,
      reactionIcon: v6.reactionIcon,
      bepText: sanitizeMark(s6.bepValue || "BEP"),
      lines: [
        makeLineFromText("ESTIMASI BEP", s6.bepValue || s6.highlightBox || "", "gold", 4, 48),
        makeLineFromText("WORTH IT:", cleanWorth || s6.worthItText || "", "green", Math.round(d6 * 0.3), 58),
        makeLineFromText("BONCOS:", cleanNotWorth || s6.notWorthItText || "", "red", Math.round(d6 * 0.6), 58),
      ].filter(Boolean) as PhraseLine[],
    });
  }

  // SHOT 8: Mandatory End Card (Dark 01:23 Reference Style + NF Outro CTA)
  shots.push({
    id: "beat8_outro",
    start: outroStart,
    end: totalFrames,
    mode: "dark_end",
    microLeft: "NGERTI FINANSIAL",
    microRight: "OUTRO",
    watermark: "",
    watermarkMode: "none",
    prop: "end_brand",
    lines: [],
  });

  return {
    seriesTitle: ep.seriesTitle || `BONGKAR // ${epNum}`,
    caseTitle: ep.caseTitle || "BONGKAR BISNIS",
    audioFile: ep.audioFile,
    totalFrames,
    outroCtaLine1: ep.outroCtaLine1 || "Menurut lo gimana?",
    outroCtaLine2: ep.outroCtaLine2 || "KOMEN BISNIS APA LAGI? ↓",
    shots,
  };
}

function resolveBlockStyle(block: HighlightColor | undefined, isDark: boolean) {
  if (block === "gold") return { bg: COLORS.yellow, fg: COLORS.dark };
  if (block === "red") return { bg: COLORS.red, fg: COLORS.white };
  if (block === "green") return { bg: COLORS.green, fg: COLORS.white };
  if (block === "navy") return { bg: COLORS.navy, fg: COLORS.white };
  if (block === "white") return { bg: COLORS.white, fg: COLORS.dark };
  return { bg: "transparent", fg: isDark ? COLORS.white : COLORS.dark };
}

/**
 * Progressive Editorial Typography (upper third, exact reference cadence):
 * Crisp text + sharp 0px-radius solid colored highlight blocks popping word by word.
 */
const ProgressiveEditorialText: React.FC<{
  lines: PhraseLine[];
  isDark: boolean;
  localFrame: number;
  fps: number;
}> = ({ lines, isDark, localFrame, fps }) => {
  return (
    <div
      style={{
        position: "absolute",
        top: 205,
        left: 88,
        width: 904,
        display: "flex",
        flexDirection: "column",
        gap: 14,
        zIndex: 15,
      }}
    >
      {lines.map((line, lIdx) => {
        const dt = Math.max(0, localFrame - line.appearFrame);
        const lineOpacity = interpolate(localFrame, [line.appearFrame, line.appearFrame + 6], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        const lineY = interpolate(
          spring({ frame: dt, fps, config: { damping: 18, stiffness: 200 } }),
          [0, 1],
          [16, 0]
        );
        if (lineOpacity <= 0.01) return null;

        return (
          <div
            key={lIdx}
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: "8px 12px",
              opacity: lineOpacity,
              transform: `translateY(${lineY}px)`,
            }}
          >
            {line.tokens.map((tok, tIdx) => {
              const style = resolveBlockStyle(tok.block, isDark);
              const isBlock = Boolean(tok.block);
              const pop = isBlock
                ? spring({
                    frame: Math.max(0, dt - tIdx * 5),
                    fps,
                    config: { damping: 15, stiffness: 240 },
                  })
                : 1;
              const charLen = tok.text.length;
              const fontSize = isBlock
                ? charLen > 28
                  ? 36
                  : 44
                : charLen > 28
                ? 36
                : 40;
              return (
                <span
                  key={tIdx}
                  style={{
                    fontFamily: FONT_SANS,
                    fontSize,
                    fontWeight: isBlock ? 900 : 700,
                    letterSpacing: isBlock ? "-0.01em" : "-0.02em",
                    lineHeight: 1.08,
                    backgroundColor: style.bg,
                    color: style.fg,
                    padding: isBlock ? "6px 16px" : "2px 0px",
                    borderRadius: 0,
                    maxWidth: "100%",
                    wordBreak: "break-word",
                    transform: isBlock ? `scale(${interpolate(pop, [0, 1], [0.88, 1])})` : "none",
                    boxShadow: isBlock
                      ? isDark
                        ? "0 6px 20px rgba(0,0,0,0.45)"
                        : "0 5px 16px rgba(10,37,64,0.16)"
                      : "none",
                  }}
                >
                  {tok.text}
                </span>
              );
            })}
          </div>
        );
      })}
    </div>
  );
};

/**
 * Vector fallback centerpiece (used only on Split Circle Beat 5 or if 3D Cutout image is omitted)
 */
const ReferenceHeroProp: React.FC<{
  shot: ReferenceShot;
  localFrame: number;
}> = ({ shot, localFrame }) => {
  const floatY = Math.sin(localFrame * 0.08) * 7;

  if (shot.prop === "twist_split") {
    const m = shot.splitMeta || {
      leftTitle: "UTAMA",
      leftValue: "OMZET",
      rightTitle: "SAMPINGAN",
      rightValue: "CUAN",
    };
    return (
      <g transform="scale(1.18)">
        <g transform="translate(-128, 0)">
          <rect x={-96} y={-106} width={192} height={212} rx={18} fill="#0A2540" stroke={COLORS.white} strokeWidth={3.5} />
          <foreignObject x={-88} y={-94} width={176} height={188}>
            <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 12, textAlign: "center", padding: 6, boxSizing: "border-box" }}>
              <div style={{ fontFamily: FONT_MONO, fontSize: 15, fontWeight: 800, color: COLORS.yellow, lineHeight: 1.15, wordBreak: "break-word" }}>
                {m.leftTitle}
              </div>
              <div style={{ fontFamily: FONT_MONO, fontSize: 20, fontWeight: 900, color: COLORS.white, lineHeight: 1.15, wordBreak: "break-word" }}>
                {m.leftValue}
              </div>
            </div>
          </foreignObject>
        </g>
        <line x1={0} y1={-155} x2={0} y2={155} stroke={COLORS.ink} strokeWidth={3} strokeDasharray="8 8" />
        <circle cx={0} cy={0} r={10} fill={COLORS.ink} />
        <g transform="translate(128, 0)">
          <rect x={-96} y={-106} width={192} height={212} rx={18} fill={COLORS.white} stroke={COLORS.ink} strokeWidth={4} />
          <foreignObject x={-88} y={-94} width={176} height={188}>
            <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10, textAlign: "center", padding: 6, boxSizing: "border-box" }}>
              <div style={{ backgroundColor: COLORS.red, color: COLORS.white, borderRadius: 8, padding: "5px 10px", fontFamily: FONT_MONO, fontSize: 14, fontWeight: 900, lineHeight: 1.15, wordBreak: "break-word" }}>
                {m.rightTitle}
              </div>
              <div style={{ fontFamily: FONT_MONO, fontSize: 20, fontWeight: 900, color: COLORS.green, lineHeight: 1.15, wordBreak: "break-word" }}>
                {m.rightValue}
              </div>
            </div>
          </foreignObject>
        </g>
      </g>
    );
  }

  if (shot.prop === "monolith_bep") {
    return (
      <g>
        <circle cx={0} cy={-175} r={195} fill="rgba(255,214,0,0.16)" />
        <TopicIllustration type={shot.fallbackIllustration || "bep_calendar"} x={0} y={-175} scale={2.15} />
        {shot.reactionIcon && shot.reactionIcon !== "none" && (
          <ReactionBadge type={shot.reactionIcon} x={155} y={-285} scale={0.95} />
        )}
      </g>
    );
  }

  // Rich editorial vector illustration fallback when no 3D cutout JPG is needed
  const isDark = shot.mode === "dark_void";
  const vecScale = isDark ? 2.45 : shot.mode === "light_square" ? 1.85 : 2.1;
  return (
    <g>
      {isDark && (
        <circle cx={0} cy={0} r={225} fill="rgba(56,189,248,0.10)" stroke="rgba(56,189,248,0.28)" strokeWidth={2} strokeDasharray="10 10" />
      )}
      <TopicIllustration type={shot.fallbackIllustration || "shop"} x={0} y={0} scale={vecScale} xray={isDark} />
      {shot.reactionIcon && shot.reactionIcon !== "none" && (
        <ReactionBadge type={shot.reactionIcon} x={175} y={-135} scale={1.0} />
      )}
    </g>
  );
};

export const BongkarBisnisReference: React.FC<BongkarBisnisReferenceProps> = (props) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const shot =
    props.shots.find((s) => frame >= s.start && frame < s.end) ||
    props.shots[props.shots.length - 1];
  const localFrame = Math.max(0, frame - shot.start);
  const isDark = shot.mode === "dark_void" || shot.mode === "dark_end";

  const shotScale = interpolate(localFrame, [0, Math.max(1, shot.end - shot.start)], [1.02, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const enterOpacity = interpolate(localFrame, [0, 6], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const endStart = props.shots[props.shots.length - 1]?.start ?? props.totalFrames - 140;

  // 01:23 Reference End Card with Mandatory NF Logo & Comment CTA
  if (shot.mode === "dark_end") {
    const endPop = spring({ frame: localFrame, fps, config: { damping: 14, stiffness: 170 } });
    return (
      <AbsoluteFill style={{ backgroundColor: COLORS.xrayBg, overflow: "hidden" }}>
        {props.audioFile && <Audio src={staticFile(props.audioFile)} />}
        <SignatureBGM outroStartFrame={endStart} totalFrames={props.totalFrames} baseVolume={0.11} />
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `
              linear-gradient(to right, rgba(56,189,248,0.08) 1.5px, transparent 1.5px),
              linear-gradient(to bottom, rgba(56,189,248,0.08) 1.5px, transparent 1.5px)
            `,
            backgroundSize: "54px 54px",
          }}
        />
        <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, width: 1080, height: 1920 }}>
          <path d="M 64 170 L 64 126 L 108 126" fill="none" stroke="rgba(56,189,248,0.65)" strokeWidth={3} />
          <path d="M 972 126 L 1016 126 L 1016 170" fill="none" stroke="rgba(56,189,248,0.65)" strokeWidth={3} />
          <path d="M 64 1750 L 64 1794 L 108 1794" fill="none" stroke="rgba(56,189,248,0.65)" strokeWidth={3} />
          <path d="M 972 1794 L 1016 1794 L 1016 1750" fill="none" stroke="rgba(56,189,248,0.65)" strokeWidth={3} />
        </svg>

        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "0 80px",
            gap: 28,
            opacity: endPop,
            transform: `scale(${interpolate(endPop, [0, 1], [0.94, 1])})`,
          }}
        >
          <NFLogoBadge size={172} xray />
          <div
            style={{
              fontFamily: FONT_SANS,
              fontSize: 58,
              fontWeight: 900,
              letterSpacing: "0.14em",
              color: COLORS.white,
              textAlign: "center",
            }}
          >
            NGERTI FINANSIAL
          </div>
          <div style={{ width: 96, height: 4, backgroundColor: COLORS.yellow }} />
          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: "0.16em",
              color: COLORS.xrayGlow,
              textAlign: "center",
            }}
          >
            BIAR NGGAK CUMA DENGAR, TAPI NGERTI.
          </div>

          <div
            style={{
              marginTop: 18,
              border: `2px solid ${COLORS.yellow}`,
              backgroundColor: "rgba(255,214,0,0.12)",
              padding: "20px 38px",
              textAlign: "center",
            }}
          >
            <div style={{ fontFamily: FONT_SANS, fontSize: 32, fontWeight: 800, color: COLORS.white }}>
              {props.outroCtaLine1 || "Menurut lo gimana?"}
            </div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 24, fontWeight: 900, color: COLORS.yellow, marginTop: 8, letterSpacing: "0.08em" }}>
              {props.outroCtaLine2 || "KOMEN BISNIS APA LAGI? ↓"}
            </div>
          </div>

          <div
            style={{
              marginTop: 10,
              fontFamily: FONT_MONO,
              fontSize: 18,
              fontWeight: 700,
              letterSpacing: "0.24em",
              color: "rgba(255,255,255,0.6)",
            }}
          >
            FOLLOW FOR MORE
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  const circlePop = spring({
    frame: Math.max(0, localFrame - 6),
    fps,
    config: { damping: 16, stiffness: 145 },
  });
  const floatY = Math.sin(localFrame * 0.08) * 8;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: isDark ? COLORS.xrayBg : COLORS.bg,
        overflow: "hidden",
      }}
    >
      {props.audioFile && <Audio src={staticFile(props.audioFile)} />}
      <SignatureBGM outroStartFrame={endStart} totalFrames={props.totalFrames} baseVolume={0.11} />

      {/* Subtle NF Architectural Grid + Edge Vignette */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `
            linear-gradient(to right, ${isDark ? "rgba(56,189,248,0.08)" : COLORS.grid} 1.5px, transparent 1.5px),
            linear-gradient(to bottom, ${isDark ? "rgba(56,189,248,0.08)" : COLORS.grid} 1.5px, transparent 1.5px)
          `,
          backgroundSize: "54px 54px",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: isDark
            ? "radial-gradient(circle at 50% 58%, rgba(56,189,248,0.09) 0%, rgba(2,8,18,0.68) 78%)"
            : "radial-gradient(circle at 50% 52%, rgba(255,255,255,0) 45%, rgba(10,37,64,0.09) 100%)",
        }}
      />

      {/* Top Micro Metadata Bar + Tiny NF Logo */}
      <div
        style={{
          position: "absolute",
          top: 52,
          left: 64,
          right: 64,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          zIndex: 25,
        }}
      >
        <span
          style={{
            fontFamily: FONT_MONO,
            fontSize: 16,
            fontWeight: 700,
            letterSpacing: "0.2em",
            color: isDark ? "rgba(186,230,253,0.65)" : "#64748B",
          }}
        >
          {shot.microLeft}
        </span>

        {shot.centerTag ? (
          <span
            style={{
              fontFamily: FONT_MONO,
              fontSize: 16,
              fontWeight: 800,
              letterSpacing: "0.16em",
              color: isDark ? COLORS.xrayCyan : COLORS.dark,
              border: `1.5px solid ${isDark ? "rgba(56,189,248,0.55)" : COLORS.dark}`,
              padding: "5px 18px",
              backgroundColor: isDark ? "rgba(6,24,44,0.6)" : "rgba(255,255,255,0.85)",
            }}
          >
            {shot.centerTag}
          </span>
        ) : (
          <span />
        )}

        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <span
            style={{
              fontFamily: FONT_MONO,
              fontSize: 16,
              fontWeight: 700,
              letterSpacing: "0.2em",
              color: isDark ? "rgba(186,230,253,0.65)" : "#64748B",
            }}
          >
            {shot.microRight}
          </span>
          <NFLogoBadge size={44} xray={isDark} />
        </div>
      </div>

      {/* Main Motion Stage */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: enterOpacity,
          transform: `scale(${shotScale})`,
          transformOrigin: "center center",
        }}
      >
        <ProgressiveEditorialText
          lines={shot.lines}
          isDark={isDark}
          localFrame={localFrame}
          fps={fps}
        />

        {/* SVG Backdrop, Geometric Shapes & Monolith */}
        <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, width: 1080, height: 1920 }}>
          {!isDark ? (
            <g>
              <circle cx={540} cy={1950} r={860} fill="none" stroke="rgba(10,37,64,0.12)" strokeWidth={1.8} />
              <circle cx={140} cy={260} r={220} fill="none" stroke="rgba(10,37,64,0.09)" strokeWidth={1.5} />
            </g>
          ) : (
            <g>
              <path d="M 62 178 L 62 134 L 106 134" fill="none" stroke="rgba(56,189,248,0.55)" strokeWidth={3} />
              <path d="M 974 134 L 1018 134 L 1018 178" fill="none" stroke="rgba(56,189,248,0.55)" strokeWidth={3} />
              <path d="M 62 1742 L 62 1786 L 106 1786" fill="none" stroke="rgba(56,189,248,0.55)" strokeWidth={3} />
              <path d="M 974 1786 L 1018 1786 L 1018 1742" fill="none" stroke="rgba(56,189,248,0.55)" strokeWidth={3} />
              <g transform={`translate(116, 178) scale(${circlePop}) rotate(${(localFrame * 0.8) % 360})`}>
                <line x1={-16} y1={0} x2={16} y2={0} stroke={COLORS.yellow} strokeWidth={4} strokeLinecap="round" />
                <line x1={0} y1={-16} x2={0} y2={16} stroke={COLORS.yellow} strokeWidth={4} strokeLinecap="round" />
                <line x1={-11} y1={-11} x2={11} y2={11} stroke={COLORS.yellow} strokeWidth={3.5} strokeLinecap="round" />
                <line x1={-11} y1={11} x2={11} y2={-11} stroke={COLORS.yellow} strokeWidth={3.5} strokeLinecap="round" />
              </g>
            </g>
          )}

          {/* DARK MODE GIANT REPEATING WATERMARK BEHIND OBJECT */}
          {shot.watermarkMode === "marquee" && shot.watermark && (
            <g opacity={0.09}>
              <text
                x={-((localFrame * 2.6) % 780)}
                y={1440}
                fontFamily={FONT_SANS}
                fontSize={165}
                fontWeight={900}
                fill={COLORS.xrayCyan}
                letterSpacing="0.03em"
              >
                {`${shot.watermark}  ${shot.watermark}  ${shot.watermark}`}
              </text>
              <text
                x={-((localFrame * 2.6) % 780) - 240}
                y={1610}
                fontFamily={FONT_SANS}
                fontSize={165}
                fontWeight={900}
                fill={COLORS.xrayCyan}
                letterSpacing="0.03em"
              >
                {`${shot.watermark}  ${shot.watermark}  ${shot.watermark}`}
              </text>
            </g>
          )}

          {/* LIGHT MODE GIANT SOLID CIRCLE */}
          {(shot.mode === "light_circle" || shot.mode === "light_split_circle") && (
            <g transform={`translate(540, 1085) scale(${circlePop})`}>
              <circle
                cx={0}
                cy={0}
                r={344}
                fill="none"
                stroke={COLORS.navy}
                strokeWidth={2.5}
                strokeDasharray="10 10"
                transform={`rotate(${(localFrame * 0.4) % 360})`}
              />
              <circle
                cx={0}
                cy={0}
                r={315}
                fill={shot.accentColor || COLORS.yellow}
                stroke={COLORS.ink}
                strokeWidth={4}
              />
              {(!shot.imageFile || shot.mode === "light_split_circle") && (
                <ReferenceHeroProp shot={shot} localFrame={localFrame} />
              )}
            </g>
          )}

          {/* LIGHT MODE SHARP SQUARE FRAME */}
          {shot.mode === "light_square" && (
            <g transform={`translate(540, 1030) scale(${circlePop})`}>
              <rect x={-236} y={-236} width={472} height={472} rx={0} fill={shot.accentColor || COLORS.navy} />
              <rect x={-216} y={-216} width={432} height={432} rx={0} fill="none" stroke={COLORS.white} strokeWidth={12} />
              {!shot.imageFile && <ReferenceHeroProp shot={shot} localFrame={localFrame} />}
            </g>
          )}

          {/* LIGHT MODE MONOLITH PEDESTAL (Beat 7) */}
          {shot.mode === "light_monolith" && (
            <g transform={`translate(540, ${1085 + interpolate(circlePop, [0, 1], [120, 0])})`}>
              <rect x={-195} y={0} width={390} height={860} rx={0} fill="#0A2540" />
              <rect x={-195} y={0} width={16} height={860} fill="#04111F" />
              {!shot.imageFile && <ReferenceHeroProp shot={shot} localFrame={localFrame} />}
            </g>
          )}

          {/* DARK MODE FALLBACK OBJECT */}
          {shot.mode === "dark_void" && !shot.imageFile && (
            <g transform={`translate(540, 1185) scale(${circlePop})`}>
              <ReferenceHeroProp shot={shot} localFrame={localFrame} />
            </g>
          )}

          {/* MICRO BARCODE AT BOTTOM */}
          {shot.watermarkMode === "barcode" && (
            <g transform="translate(540, 1690)" opacity={0.75}>
              <g transform="translate(-112, -16)">
                {[3, 2, 6, 2, 4, 7, 2, 3, 5, 2, 8, 3, 2, 6, 4, 2, 5, 3, 7, 2, 4].map((w, idx, arr) => {
                  const x = arr.slice(0, idx).reduce((a, b) => a + b + 4, 0);
                  return <rect key={idx} x={x} y={0} width={w} height={24} fill={COLORS.dark} />;
                })}
              </g>
              <text
                x={0}
                y={30}
                textAnchor="middle"
                fontFamily={FONT_MONO}
                fontSize={15}
                fontWeight={700}
                letterSpacing="0.22em"
                fill={COLORS.muted}
              >
                {shot.watermark}
              </text>
            </g>
          )}
        </svg>

        {/* OPSI C 3D STUDIO CUTOUT OVERLAY (True alpha cutout via StudioCutoutImg!) */}
        {shot.imageFile && shot.mode !== "light_split_circle" && (
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top:
                shot.mode === "light_square"
                  ? 760
                  : shot.mode === "light_monolith"
                  ? 684
                  : shot.mode === "dark_void"
                  ? 910
                  : 825,
              display: "flex",
              justifyContent: "center",
              pointerEvents: "none",
              transform: `translateY(${floatY}px) scale(${circlePop})`,
              zIndex: 12,
            }}
          >
            <StudioCutoutImg
              src={staticFile(shot.imageFile)}
              size={
                shot.mode === "light_square"
                  ? 520
                  : shot.mode === "light_monolith"
                  ? 480
                  : shot.mode === "dark_void"
                  ? 560
                  : 540
              }
            />
          </div>
        )}

        {/* MASSIVE BLURRED BOTTOM WATERMARK */}
        {shot.watermarkMode === "blurred_bottom" && shot.watermark && (
          <div
            style={{
              position: "absolute",
              bottom: -48,
              left: -60,
              right: -60,
              textAlign: "center",
              fontFamily: FONT_SANS,
              fontSize: 215,
              fontWeight: 900,
              letterSpacing: "-0.03em",
              lineHeight: 0.85,
              color: shot.mode === "light_monolith" ? "rgba(10,37,64,0.16)" : "rgba(10,37,64,0.24)",
              filter: "blur(3px)",
              whiteSpace: "nowrap",
              pointerEvents: "none",
              zIndex: 2,
            }}
          >
            {shot.watermark}
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};
