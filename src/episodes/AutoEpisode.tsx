import React from "react";
import { AbsoluteFill, Audio, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Star } from "@remotion/shapes";
import { AlertCircle, TrendingDown, TrendingUp, Wallet } from "lucide-react";
import {
  EditorialHeader,
  EditorialScene,
  GridBackground,
  SignatureBGM,
  SubtitleBar,
} from "../shared/EditorialChrome";
import { NFOutro, RedStampSvg, SourceCardSvg } from "../shared/EditorialElements";
import { BongkarBisnisReference, mapAutoEpisodeToReferenceProps } from "./BongkarBisnisReference";
import {
  IllustrationType,
  ReactionBadge,
  ReactionIconType,
  TopicIllustration,
} from "../shared/EditorialIllustrations";
import { COLORS, FONT_MONO, FONT_SANS, SubtitleCue } from "../shared/theme";

export type AutoSceneBlueprint = {
  kind:
    | "hook_duel"
    | "source_fact"
    | "xray_calc"
    | "bar_chart"
    | "list_examples"
    | "verdict_stamp"
    | "business_step"
    | "bep_verdict";
  start: number;
  end: number;
  topTag: string;
  headline: string;
  highlightBox?: string;
  subline?: string;
  illustration?: IllustrationType | string;
  reactionIcon?: ReactionIconType | string;
  leftTitle?: string;
  leftValue?: string;
  leftNote?: string;
  leftIllustration?: IllustrationType | string;
  leftIcon?: ReactionIconType | string;
  rightTitle?: string;
  rightValue?: string;
  rightNote?: string;
  rightIllustration?: IllustrationType | string;
  rightIcon?: ReactionIconType | string;
  sourceHeader?: string;
  sourceQuote?: string;
  calcRows?: Array<{ label: string; value: string; accent?: "yellow" | "red" | "green" | "white" }>;
  calcResultLabel?: string;
  calcResultValue?: string;
  bars?: Array<{
    label: string;
    valueText: string;
    ratio: number;
    color: "red" | "navy" | "green" | "yellow";
    illustration?: IllustrationType | string;
    icon?: ReactionIconType | string;
  }>;
  items?: Array<{
    title: string;
    subtitle: string;
    value: string;
    illustration?: IllustrationType | string;
  }>;
  stampText?: string;
  bottomBanner?: string;
  // Bongkar Bisnis step & BEP verdict fields
  stepBadge?: string;
  stepFormula?: string;
  effectText?: string;
  bepValue?: string;
  bepFormula?: string;
  worthItText?: string;
  notWorthItText?: string;
  voText?: string;
  subtitleText?: string;
};

export type AutoEpisodeProps = {
  seriesType: "jebakan" | "mending-mana" | "bongkar-bisnis";
  seriesTitle: string;
  caseTitle: string;
  audioFile?: string;
  totalFrames: number;
  outroStartFrame: number;
  outroBadge: string;
  outroCtaLine1: string;
  outroCtaLine2: string;
  scenes: AutoSceneBlueprint[];
  subtitles: SubtitleCue[];
  hookCoverTop?: string;
  hookCoverPill?: string;
  hookCoverCallout?: string;
  coverImageFile?: string;
};

export const DEFAULT_AUTO_EPISODE_PROPS: AutoEpisodeProps = {
  seriesType: "mending-mana",
  seriesTitle: "MENDING MANA #4",
  caseTitle: "KPR 15 VS 25 TAHUN",
  totalFrames: 960,
  outroStartFrame: 840,
  outroBadge: "MENDING MANA #4 • VERDICT",
  outroCtaLine1: "Kalau lo, tim tenor 15 atau 25 tahun?",
  outroCtaLine2: "KOMEN DI BAWAH ↓",
  scenes: [
    {
      kind: "hook_duel",
      start: 0,
      end: 210,
      topTag: "DUEL KPR • BEDA RATUSAN JUTA",
      headline: "KPR 15 TAHUN VS 25 TAHUN",
      highlightBox: "BEDA RATUSAN JUTA RUPIAH!",
      leftTitle: "TENOR 15 THN",
      leftValue: "CICILAN TINGGI",
      leftNote: "Bunga jauh lebih kecil",
      leftIllustration: "house",
      leftIcon: "emoji_smile",
      rightTitle: "TENOR 25 THN",
      rightValue: "CICILAN RINGAN",
      rightNote: "Total bunga menumpuk!",
      rightIllustration: "money_rupiah",
      rightIcon: "emoji_cry",
      bottomBanner: "LIHAT HITUNGAN BUNGANYA! →",
    },
    {
      kind: "source_fact",
      start: 210,
      end: 420,
      topTag: "FAKTA ANALISIS KPR BANK",
      headline: "JEBAKAN TENOR PANJANG",
      sourceHeader: "ANALISIS BANK • SKEMA BUNGA ANUITAS KPR",
      sourceQuote: "Makin panjang tenor, pokok utang melambat turun & akumulasi bunga melonjak tajam.",
      illustration: "bank",
      reactionIcon: "warning",
      highlightBox: "SEMAKIN LAMA, SEMAKIN MAHAL!",
      subline: "Cicilan awal hampir semuanya bayar bunga bank",
      bottomBanner: "JANGAN CUMA LIHAT CICILAN PER BULAN!",
    },
    {
      kind: "xray_calc",
      start: 420,
      end: 630,
      topTag: "MODE X-RAY • PINJAMAN Rp500 JUTA",
      headline: "SIMULASI BUNGA KPR 8%/THN",
      illustration: "house",
      reactionIcon: "arrow_up",
      calcRows: [
        { label: "Total Bayar (15 Tahun)", value: "Rp860 Jt", accent: "green" },
        { label: "Total Bayar (25 Tahun)", value: "Rp1,16 M", accent: "red" },
        { label: "Selisih Bunga Hangus", value: "+Rp300 Jt", accent: "yellow" },
      ],
      calcResultLabel: "RUGI BUNGA TAMBAHAN:",
      calcResultValue: "Rp300 JUTA!",
    },
    {
      kind: "bar_chart",
      start: 630,
      end: 840,
      topTag: "PERBANDINGAN TOTAL BUNGA",
      headline: "TOTAL BUNGA YANG DIBAYAR",
      bars: [
        { label: "Tenor 15 Thn", valueText: "Rp360 Jt", ratio: 0.54, color: "green", illustration: "coins", icon: "emoji_smile" },
        { label: "Tenor 25 Thn", valueText: "Rp660 Jt", ratio: 0.96, color: "red", illustration: "money_rupiah", icon: "emoji_cry" },
      ],
      stampText: "BUNGA BENGKAK 2×!",
    },
  ],
  subtitles: [
    { start: 5, end: 205, text: "Cicil KPR {{15 tahun}} vs [[25 tahun]], bedanya ratusan juta!" },
    { start: 215, end: 415, text: "Tenor panjang bikin pokok lambat turun & bunga [[menumpuk]]!" },
    { start: 425, end: 625, text: "Pinjaman Rp500 juta bisa selisih bunga [[Rp300 JUTA]]!" },
    { start: 635, end: 835, text: "Total bunga tenor 25 tahun bengkak hampir [[2× lipat]]!" },
    { start: 845, end: 955, text: "Kalau lo, tim 15 atau 25 tahun? {{Komen di bawah!}}" },
  ],
};

function colorToken(c?: string, isLightCard = false): string {
  if (c === "red") return COLORS.red;
  if (c === "green") return COLORS.green;
  if (c === "yellow") return COLORS.yellow;
  if (c === "navy" || c === "dark") return COLORS.navy;
  return isLightCard ? COLORS.navy : COLORS.white;
}

/**
 * Bounded HTML text box inside SVG <foreignObject> — guarantees ZERO border overflow!
 */
const BoundedBoxText: React.FC<{
  x: number;
  y: number;
  width: number;
  height: number;
  text: string;
  fontSize: number;
  minFontSize?: number;
  fontFamily?: string;
  fontWeight?: number;
  color: string;
  align?: "center" | "left" | "right";
  letterSpacing?: string;
  lineHeight?: number;
  roughStyle?: "underline" | "highlight" | "box";
  roughProgress?: number;
  roughColor?: string;
}> = ({
  x,
  y,
  width,
  height,
  text,
  fontSize,
  minFontSize = 18,
  fontFamily = FONT_SANS,
  fontWeight = 800,
  color,
  align = "center",
  letterSpacing = "-0.01em",
  lineHeight = 1.15,
  roughStyle,
  roughProgress = 1,
  roughColor = COLORS.yellow,
}) => {
  const cleanText = String(text || "").replace(/(\{\{|\}\}|\[\[|\]\]|<<|>>)/g, "").trim();
  const len = cleanText.length;
  const adaptiveSize =
    len > 48
      ? Math.max(minFontSize, Math.round(fontSize * 0.68))
      : len > 30
      ? Math.max(minFontSize, Math.round(fontSize * 0.78))
      : len > 18
      ? Math.max(minFontSize, Math.round(fontSize * 0.88))
      : fontSize;

  const content =
    roughStyle === "underline" ? (
      <span
        style={{
          display: "inline-block",
          borderBottom: `6px solid ${roughColor}`,
          paddingBottom: 3,
        }}
      >
        {cleanText}
      </span>
    ) : roughStyle === "highlight" ? (
      <span
        style={{
          display: "inline-block",
          backgroundColor: roughColor,
          padding: "2px 10px",
          borderRadius: 6,
        }}
      >
        {cleanText}
      </span>
    ) : roughStyle === "box" ? (
      <span
        style={{
          display: "inline-block",
          border: `4px solid ${roughColor}`,
          padding: "3px 10px",
          borderRadius: 8,
        }}
      >
        {cleanText}
      </span>
    ) : (
      cleanText
    );

  return (
    <foreignObject x={x} y={y} width={width} height={height}>
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent:
            align === "left" ? "flex-start" : align === "right" ? "flex-end" : "center",
          textAlign: align,
          fontFamily,
          fontSize: adaptiveSize,
          fontWeight,
          color,
          letterSpacing,
          lineHeight,
          wordBreak: "break-word",
          overflowWrap: "anywhere",
          overflow: "hidden",
          padding: "2px 6px",
          boxSizing: "border-box",
        }}
      >
        {content}
      </div>
    </foreignObject>
  );
};

const RenderAutoScene: React.FC<{
  scene: AutoSceneBlueprint;
  localFrame: number;
  coverMeta?: { top?: string; pill?: string; callout?: string };
}> = ({ scene, localFrame, coverMeta }) => {
  const { fps } = useVideoConfig();
  const pop1 = spring({ frame: localFrame, fps, config: { damping: 14, stiffness: 180 } });
  const pop2 = spring({ frame: Math.max(0, localFrame - 14), fps, config: { damping: 14, stiffness: 170 } });
  const pop3 = spring({ frame: Math.max(0, localFrame - 30), fps, config: { damping: 13, stiffness: 190 } });
  const stampStart = Math.max(24, Math.round((scene.end - scene.start) * 0.56));

  // === SCENE TYPE: X-RAY CALCULATOR ===
  if (scene.kind === "xray_calc") {
    const rows = scene.calcRows || [];
    return (
      <svg viewBox="0 0 1080 1920" style={{ width: 1080, height: 1920 }}>
        {/* Top X-RAY Hero Illustration Strip + Headline */}
        <g transform={`translate(540, 380) scale(${interpolate(pop1, [0, 1], [0.93, 1])})`} opacity={pop1}>
          <rect x={-462} y={-105} width={924} height={196} rx={24} fill="rgba(14,51,88,0.58)" stroke={COLORS.xrayCyan} strokeWidth={3} />
          <TopicIllustration type={scene.illustration || "coins"} x={-310} y={-8} scale={0.95} xray />
          <BoundedBoxText
            x={-165}
            y={-72}
            width={500}
            height={130}
            text={scene.headline}
            fontSize={38}
            minFontSize={24}
            color={COLORS.white}
            align="left"
          />
          <ReactionBadge type={scene.reactionIcon || "arrow_up"} x={392} y={-8} scale={0.92} />
        </g>

        {/* X-RAY Calculator Card */}
        <g transform={`translate(540, 845) scale(${interpolate(pop2, [0, 1], [0.92, 1])})`} opacity={pop2}>
          <rect x={-462} y={-325} width={924} height={625} rx={26} fill="#0B2440" stroke={COLORS.xrayCyan} strokeWidth={3.8} />
          <rect x={-462} y={-325} width={924} height={60} rx={22} fill={COLORS.xrayCyan} />
          <rect x={-462} y={-288} width={924} height={24} fill={COLORS.xrayCyan} />
          <BoundedBoxText
            x={-440}
            y={-322}
            width={880}
            height={54}
            text="KALKULATOR X-RAY • NGERTI FINANSIAL ID"
            fontSize={22}
            fontFamily={FONT_MONO}
            color={COLORS.dark}
            letterSpacing="0.1em"
          />

          <rect x={-420} y={-240} width={840} height={500} rx={18} fill="#04111F" stroke={COLORS.xrayGlow} strokeWidth={2.5} />

          {rows.slice(0, 4).map((r, idx) => {
            const ry = -196 + idx * 114;
            const rPop = spring({ frame: Math.max(0, localFrame - (12 + idx * 16)), fps, config: { damping: 14, stiffness: 190 } });
            const rowIconColor =
              r.accent === "red"
                ? COLORS.red
                : r.accent === "green"
                ? COLORS.green
                : r.accent === "yellow"
                ? COLORS.yellow
                : COLORS.xrayCyan;
            return (
              <g key={idx} transform={`translate(0, ${ry})`} opacity={rPop}>
                <foreignObject x={-402} y={-14} width={40} height={40}>
                  <div style={{ width: 40, height: 40, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    {r.accent === "red" ? (
                      <TrendingDown size={28} color={rowIconColor} strokeWidth={2.6} />
                    ) : r.accent === "green" ? (
                      <TrendingUp size={28} color={rowIconColor} strokeWidth={2.6} />
                    ) : r.accent === "yellow" ? (
                      <AlertCircle size={28} color={rowIconColor} strokeWidth={2.6} />
                    ) : (
                      <Wallet size={28} color={rowIconColor} strokeWidth={2.6} />
                    )}
                  </div>
                </foreignObject>
                <BoundedBoxText
                  x={-354}
                  y={-28}
                  width={438}
                  height={70}
                  text={r.label}
                  fontSize={26}
                  minFontSize={19}
                  fontFamily={FONT_MONO}
                  fontWeight={700}
                  color={COLORS.xrayGlow}
                  align="left"
                />
                <BoundedBoxText
                  x={92}
                  y={-32}
                  width={305}
                  height={76}
                  text={r.value}
                  fontSize={38}
                  minFontSize={24}
                  fontFamily={FONT_MONO}
                  color={colorToken(r.accent)}
                  align="right"
                />
                <line x1={-390} y1={52} x2={390} y2={52} stroke="rgba(56,189,248,0.22)" strokeWidth={2} strokeDasharray="8 6" />
              </g>
            );
          })}

          {/* Animated X-Ray horizontal laser scan beam */}
          <line
            x1={-406}
            y1={-220 + ((Math.sin(localFrame * 0.08) + 1) / 2) * 450}
            x2={406}
            y2={-220 + ((Math.sin(localFrame * 0.08) + 1) / 2) * 450}
            stroke={COLORS.xrayCyan}
            strokeWidth={3}
            opacity={0.42}
          />
        </g>

        {/* Bottom Smash Result Box */}
        {(scene.calcResultValue || scene.bottomBanner) && (
          <g
            transform={`translate(540, 1345) scale(${interpolate(pop3, [0, 1], [1.24, 1]) * (1 + Math.sin(localFrame * 0.14) * 0.014)})`}
            opacity={pop3}
          >
            <rect x={-462} y={-136} width={924} height={272} rx={24} fill={COLORS.red} stroke={COLORS.yellow} strokeWidth={5.5} />
            <BoundedBoxText
              x={-430}
              y={-114}
              width={860}
              height={54}
              text={scene.calcResultLabel || "HASIL REALITA"}
              fontSize={26}
              fontFamily={FONT_MONO}
              color={COLORS.yellow}
              letterSpacing="0.08em"
            />
            <BoundedBoxText
              x={-430}
              y={-48}
              width={860}
              height={156}
              text={scene.calcResultValue || scene.bottomBanner || ""}
              fontSize={68}
              minFontSize={36}
              fontFamily={FONT_MONO}
              color={COLORS.white}
              roughStyle="underline"
              roughColor={COLORS.yellow}
              roughProgress={interpolate(localFrame, [32, 56], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
            />
          </g>
        )}
      </svg>
    );
  }

  // === SCENE TYPE: SOURCE FACT ===
  if (scene.kind === "source_fact") {
    return (
      <svg viewBox="0 0 1080 1920" style={{ width: 1080, height: 1920 }}>
        <SourceCardSvg
          x={540}
          y={400}
          width={924}
          header={scene.sourceHeader || "RISET EKONOMI PERILAKU"}
          quote={scene.sourceQuote || scene.headline}
          localFrame={localFrame}
        />

        <g transform={`translate(540, 915) scale(${interpolate(pop2, [0, 1], [0.92, 1])})`} opacity={pop2}>
          <rect x={-462} y={-320} width={924} height={630} rx={26} fill={COLORS.white} stroke={COLORS.ink} strokeWidth={4.5} />
          <rect x={-462} y={-320} width={924} height={64} rx={22} fill={COLORS.dark} />
          <rect x={-462} y={-280} width={924} height={24} fill={COLORS.dark} />
          <BoundedBoxText
            x={-440}
            y={-316}
            width={880}
            height={56}
            text="FAKTA KUNCI"
            fontSize={24}
            fontFamily={FONT_MONO}
            color={COLORS.yellow}
            letterSpacing="0.12em"
          />

          {/* Rich Thematic Illustration inside Fact Card */}
          <TopicIllustration type={scene.illustration || "bank"} x={0} y={-148} scale={1.15} />
          <ReactionBadge type={scene.reactionIcon || "warning"} x={375} y={-195} scale={0.95} />

          <BoundedBoxText
            x={-420}
            y={-46}
            width={840}
            height={84}
            text={scene.headline}
            fontSize={40}
            minFontSize={26}
            color={COLORS.dark}
          />

          {scene.highlightBox && (
            <g transform="translate(0, 112)">
              <rect x={-412} y={-62} width={824} height={124} rx={20} fill={COLORS.yellow} stroke={COLORS.ink} strokeWidth={4.5} />
              <BoundedBoxText
                x={-392}
                y={-52}
                width={784}
                height={104}
                text={scene.highlightBox}
                fontSize={36}
                minFontSize={22}
                fontFamily={FONT_MONO}
                color={COLORS.dark}
              />
            </g>
          )}

          {scene.subline && (
            <BoundedBoxText
              x={-410}
              y={196}
              width={820}
              height={80}
              text={scene.subline}
              fontSize={26}
              minFontSize={19}
              fontWeight={700}
              color={COLORS.muted}
            />
          )}
        </g>

        {scene.bottomBanner && (
          <g transform={`translate(540, 1420) scale(${interpolate(pop3, [0, 1], [0.88, 1])})`} opacity={pop3}>
            <rect x={-452} y={-52} width={904} height={104} rx={20} fill={COLORS.dark} />
            <BoundedBoxText
              x={-430}
              y={-42}
              width={860}
              height={84}
              text={scene.bottomBanner}
              fontSize={28}
              minFontSize={20}
              fontFamily={FONT_MONO}
              color={COLORS.yellow}
            />
          </g>
        )}
      </svg>
    );
  }

  // === SCENE TYPE: BAR CHART WITH ILLUSTRATIONS ABOVE BARS ===
  if (scene.kind === "bar_chart") {
    const bars = (scene.bars || []).slice(0, 3);
    const xs = bars.length === 2 ? [-215, 215] : [-278, 0, 278];
    const barMaxH = 380; // Leaves generous room above every bar for Illustration + Value Pill!

    return (
      <svg viewBox="0 0 1080 1920" style={{ width: 1080, height: 1920 }}>
        <g transform="translate(540, 800)">
          <rect x={-462} y={-500} width={924} height={970} rx={26} fill={COLORS.white} stroke={COLORS.ink} strokeWidth={4.5} />
          <rect x={-462} y={-500} width={924} height={68} rx={22} fill={COLORS.dark} />
          <rect x={-462} y={-456} width={924} height={24} fill={COLORS.dark} />
          <BoundedBoxText
            x={-430}
            y={-496}
            width={860}
            height={60}
            text={scene.headline}
            fontSize={24}
            minFontSize={18}
            fontFamily={FONT_MONO}
            color={COLORS.yellow}
          />

          {[-260, -120, 20, 160].map((gy) => (
            <line key={gy} x1={-410} y1={gy} x2={410} y2={gy} stroke="#E2E8F0" strokeWidth={2.2} strokeDasharray="8 8" />
          ))}
          <line x1={-410} y1={310} x2={410} y2={310} stroke={COLORS.ink} strokeWidth={4.5} />

          {bars.map((b, i) => {
            const bPop = spring({ frame: Math.max(0, localFrame - (8 + i * 16)), fps, config: { damping: 13, stiffness: 150 } });
            const parsedRatio = Number(String(b.ratio ?? "").replace("%", "").trim());
            const normalizedRatio = Number.isFinite(parsedRatio)
              ? parsedRatio > 1
                ? parsedRatio / 100
                : parsedRatio
              : 0.65;
            const targetH = Math.max(70, Math.min(barMaxH, Math.round(normalizedRatio * barMaxH)));
            const h = interpolate(bPop, [0, 1], [0, targetH]);
            const col = colorToken(b.color, true);
            const pillW = bars.length === 2 ? 250 : 220;
            const illType = b.illustration || (b.color === "green" ? "coins" : b.color === "red" ? "money_rupiah" : "bank");

            return (
              <g key={i} transform={`translate(${xs[i]}, 310)`}>
                <rect x={-86} y={-h} width={172} height={h} rx={14} fill={col} stroke={COLORS.ink} strokeWidth={4} />

                {/* Thematic Illustration + Value Pill cleanly stacked above bar */}
                <g transform={`translate(0, ${-h - 46})`} opacity={bPop}>
                  <TopicIllustration type={illType} x={0} y={-105} scale={0.72} />
                  {b.icon && <ReactionBadge type={b.icon} x={72} y={-142} scale={0.62} />}
                  <rect x={-pillW / 2} y={-40} width={pillW} height={68} rx={12} fill={COLORS.white} stroke={col === COLORS.yellow ? COLORS.ink : col} strokeWidth={3.5} />
                  <BoundedBoxText
                    x={-pillW / 2 + 10}
                    y={-36}
                    width={pillW - 20}
                    height={60}
                    text={b.valueText}
                    fontSize={bars.length === 2 ? 26 : 22}
                    minFontSize={15}
                    fontFamily={FONT_MONO}
                    color={col === COLORS.yellow ? COLORS.dark : col}
                  />
                </g>

                <BoundedBoxText
                  x={-130}
                  y={18}
                  width={260}
                  height={95}
                  text={b.label}
                  fontSize={25}
                  minFontSize={18}
                  color={COLORS.dark}
                />
              </g>
            );
          })}
        </g>

        {scene.stampText && (
          <RedStampSvg
            x={540}
            y={1380}
            text={scene.stampText}
            startFrame={stampStart}
            localFrame={localFrame}
            rotate={-5}
            width={760}
            fontSize={44}
          />
        )}

        {!scene.stampText && scene.bottomBanner && (
          <g transform={`translate(540, 1415) scale(${interpolate(pop3, [0, 1], [0.88, 1])})`} opacity={pop3}>
            <rect x={-462} y={-52} width={924} height={104} rx={20} fill={COLORS.dark} />
            <BoundedBoxText
              x={-430}
              y={-42}
              width={860}
              height={84}
              text={scene.bottomBanner}
              fontSize={28}
              minFontSize={20}
              fontFamily={FONT_MONO}
              color={COLORS.yellow}
            />
          </g>
        )}
      </svg>
    );
  }

  // === SCENE TYPE: LIST EXAMPLES / VERDICT STAMP ===
  if (scene.kind === "list_examples" || scene.kind === "verdict_stamp") {
    const items = (scene.items || []).slice(0, 3);
    const startY = items.length <= 2 ? 490 : 440;
    const gapY = items.length <= 2 ? 350 : 285;

    return (
      <svg viewBox="0 0 1080 1920" style={{ width: 1080, height: 1920 }}>
        {items.map((it, idx) => {
          const iPop = spring({ frame: Math.max(0, localFrame - (6 + idx * 18)), fps, config: { damping: 14, stiffness: 190 } });
          const accent = idx === 0 ? COLORS.green : idx === 1 ? COLORS.dark : COLORS.red;
          const illType = it.illustration || (idx === 0 ? "person_happy" : idx === 1 ? "coins" : "person_cry");
          return (
            <g
              key={idx}
              transform={`translate(${540 + interpolate(iPop, [0, 1], [65, 0])}, ${startY + idx * gapY})`}
              opacity={iPop}
            >
              <rect x={-462} y={-115} width={924} height={230} rx={24} fill={COLORS.white} stroke={COLORS.ink} strokeWidth={4} />
              <rect x={-462} y={-115} width={22} height={230} rx={10} fill={accent} />

              {/* Left Illustration Thumbnail Box */}
              <rect x={-416} y={-82} width={164} height={164} rx={18} fill="#F8FAFC" stroke={COLORS.ink} strokeWidth={3} />
              <TopicIllustration type={illType} x={-334} y={0} scale={0.74} />

              {/* Center Bounded Title & Subtitle */}
              <BoundedBoxText
                x={-232}
                y={-96}
                width={395}
                height={88}
                text={it.title}
                fontSize={34}
                minFontSize={22}
                color={COLORS.dark}
                align="left"
              />
              <BoundedBoxText
                x={-232}
                y={-4}
                width={395}
                height={102}
                text={it.subtitle}
                fontSize={24}
                minFontSize={18}
                fontWeight={600}
                color={COLORS.muted}
                align="left"
              />

              {/* Right Bounded Value Pill */}
              <rect x={176} y={-62} width={256} height={124} rx={18} fill={COLORS.yellow} stroke={COLORS.ink} strokeWidth={3.5} />
              <BoundedBoxText
                x={186}
                y={-54}
                width={236}
                height={108}
                text={it.value}
                fontSize={32}
                minFontSize={20}
                fontFamily={FONT_MONO}
                color={COLORS.dark}
              />
            </g>
          );
        })}

        {scene.stampText && (
          <RedStampSvg
            x={540}
            y={1380}
            text={scene.stampText}
            startFrame={stampStart}
            localFrame={localFrame}
            rotate={-5}
            width={760}
            fontSize={44}
          />
        )}
      </svg>
    );
  }

  // === SCENE TYPE: BUSINESS STEP (BONGKAR BISNIS BEAT: MODAL / MASALAH / TWIST) ===
  if (scene.kind === "business_step") {
    const rows = (scene.calcRows || []).slice(0, 3);
    const hasEffectBanner = Boolean(scene.effectText || scene.bottomBanner);
    return (
      <svg viewBox="0 0 1080 1920" style={{ width: 1080, height: 1920 }}>
        {/* Step Badge + Headline */}
        <g transform={`translate(540, 325) scale(${interpolate(pop1, [0, 1], [0.9, 1])})`} opacity={pop1}>
          {scene.stepBadge && (
            <g transform="translate(0, -68)">
              <rect x={-260} y={-24} width={520} height={48} rx={24} fill={COLORS.dark} stroke={COLORS.green} strokeWidth={3} />
              <BoundedBoxText
                x={-245}
                y={-22}
                width={490}
                height={44}
                text={scene.stepBadge}
                fontSize={22}
                minFontSize={16}
                fontFamily={FONT_MONO}
                color={COLORS.yellow}
              />
            </g>
          )}
          <BoundedBoxText
            x={-460}
            y={-32}
            width={920}
            height={104}
            text={scene.headline}
            fontSize={40}
            minFontSize={24}
            color={COLORS.dark}
          />
        </g>

        {/* Hero Illustration + Key Formula Card */}
        <g transform={`translate(540, 625) scale(${interpolate(pop2, [0, 1], [0.94, 1])})`} opacity={pop2}>
          <rect x={-462} y={-185} width={924} height={370} rx={24} fill={COLORS.white} stroke={COLORS.ink} strokeWidth={4.5} />

          {/* Left Illustration Box */}
          <rect x={-432} y={-155} width={320} height={310} rx={18} fill="#F8FAFC" stroke={COLORS.ink} strokeWidth={3} />
          <TopicIllustration type={scene.illustration || "store"} x={-272} y={5} scale={1.18} />
          {scene.reactionIcon && (
            <ReactionBadge type={scene.reactionIcon} x={-135} y={-125} scale={0.95} />
          )}

          {/* Right Key Callout + Formula */}
          {scene.highlightBox ? (
            <>
              <rect x={-86} y={-155} width={518} height={92} rx={16} fill={COLORS.yellow} stroke={COLORS.ink} strokeWidth={3.5} />
              <BoundedBoxText
                x={-72}
                y={-148}
                width={490}
                height={78}
                text={scene.highlightBox}
                fontSize={28}
                minFontSize={19}
                fontFamily={FONT_MONO}
                color={COLORS.dark}
              />
              <BoundedBoxText
                x={-86}
                y={-48}
                width={518}
                height={200}
                text={scene.stepFormula || scene.subline || ""}
                fontSize={30}
                minFontSize={20}
                color={COLORS.dark}
                align="left"
              />
            </>
          ) : (
            <BoundedBoxText
              x={-86}
              y={-145}
              width={518}
              height={290}
              text={scene.stepFormula || scene.subline || ""}
              fontSize={34}
              minFontSize={21}
              color={COLORS.dark}
              align="left"
            />
          )}
        </g>

        {/* Breakdown Rows (e.g., 1-set components or Masalah vs Solusi numbers) */}
        {rows.length > 0 ? (
          <g transform="translate(540, 845)">
            {rows.map((r, idx) => {
              const rPop = spring({ frame: Math.max(0, localFrame - (10 + idx * 10)), fps, config: { damping: 14, stiffness: 190 } });
              const rowY = idx * 136;
              const barColor =
                r.accent === "red"
                  ? COLORS.red
                  : r.accent === "green"
                  ? COLORS.green
                  : r.accent === "yellow"
                  ? COLORS.yellow
                  : COLORS.dark;
              const pillFill =
                r.accent === "red"
                  ? "#FEE2E2"
                  : r.accent === "green"
                  ? "#DCFCE7"
                  : r.accent === "yellow"
                  ? COLORS.yellow
                  : "#F1F5F9";
              const pillColor = r.accent === "red" ? COLORS.red : COLORS.dark;
              return (
                <g key={idx} transform={`translate(${interpolate(rPop, [0, 1], [50, 0])}, ${rowY})`} opacity={rPop}>
                  <rect x={-462} y={0} width={924} height={116} rx={18} fill={COLORS.white} stroke={COLORS.ink} strokeWidth={3.5} />
                  <rect x={-462} y={0} width={22} height={116} rx={10} fill={barColor} />
                  <rect x={-424} y={32} width={52} height={52} rx={12} fill={pillFill} stroke={COLORS.ink} strokeWidth={2} />
                  <foreignObject x={-424} y={32} width={52} height={52}>
                    <div style={{ width: 52, height: 52, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      {r.accent === "red" ? (
                        <TrendingDown size={28} color={COLORS.red} strokeWidth={2.6} />
                      ) : r.accent === "green" ? (
                        <TrendingUp size={28} color={COLORS.green} strokeWidth={2.6} />
                      ) : r.accent === "yellow" ? (
                        <AlertCircle size={28} color={COLORS.dark} strokeWidth={2.6} />
                      ) : (
                        <Wallet size={28} color={COLORS.navy} strokeWidth={2.6} />
                      )}
                    </div>
                  </foreignObject>
                  <BoundedBoxText
                    x={-358}
                    y={10}
                    width={462}
                    height={96}
                    text={r.label}
                    fontSize={27}
                    minFontSize={19}
                    color={COLORS.dark}
                    align="left"
                  />
                  <rect x={118} y={16} width={320} height={84} rx={14} fill={pillFill} stroke={COLORS.ink} strokeWidth={2.5} />
                  <BoundedBoxText
                    x={128}
                    y={22}
                    width={300}
                    height={72}
                    text={r.value}
                    fontSize={27}
                    minFontSize={18}
                    fontFamily={FONT_MONO}
                    color={pillColor}
                  />
                </g>
              );
            })}
          </g>
        ) : (
          scene.subline && (
            <g transform={`translate(540, 1020) scale(${interpolate(pop3, [0, 1], [0.92, 1])})`} opacity={pop3}>
              <rect x={-462} y={-110} width={924} height={220} rx={22} fill="#F8FAFC" stroke={COLORS.ink} strokeWidth={4} />
              <BoundedBoxText
                x={-426}
                y={-92}
                width={852}
                height={184}
                text={scene.subline}
                fontSize={34}
                minFontSize={22}
                color={COLORS.dark}
              />
            </g>
          )
        )}

        {/* Bottom Effect / Upgrade / Twist Impact Banner or Stamp */}
        {hasEffectBanner && (
          <g transform={`translate(540, 1365) scale(${interpolate(pop3, [0, 1], [0.9, 1])})`} opacity={pop3}>
            <rect x={-462} y={-56} width={924} height={112} rx={20} fill={COLORS.dark} stroke={COLORS.yellow} strokeWidth={4} />
            <BoundedBoxText
              x={-434}
              y={-46}
              width={868}
              height={92}
              text={scene.effectText || scene.bottomBanner || ""}
              fontSize={28}
              minFontSize={19}
              fontFamily={FONT_MONO}
              color={COLORS.yellow}
            />
          </g>
        )}

        {!hasEffectBanner && scene.stampText && (
          <RedStampSvg
            x={540}
            y={1365}
            text={scene.stampText}
            startFrame={stampStart}
            localFrame={localFrame}
            rotate={-4}
            width={760}
            fontSize={42}
          />
        )}
      </svg>
    );
  }

  // === SCENE TYPE: BEP + 2-SIDED VERDICT (BONGKAR BISNIS PENUTUP) ===
  if (scene.kind === "bep_verdict") {
    return (
      <svg viewBox="0 0 1080 1920" style={{ width: 1080, height: 1920 }}>
        {/* Top Headline */}
        <g transform={`translate(540, 320) scale(${interpolate(pop1, [0, 1], [0.9, 1])})`} opacity={pop1}>
          {scene.stepBadge && (
            <g transform="translate(0, -64)">
              <rect x={-260} y={-22} width={520} height={44} rx={22} fill={COLORS.green} stroke={COLORS.ink} strokeWidth={3} />
              <BoundedBoxText
                x={-240}
                y={-20}
                width={480}
                height={40}
                text={scene.stepBadge}
                fontSize={21}
                minFontSize={16}
                fontFamily={FONT_MONO}
                color={COLORS.white}
              />
            </g>
          )}
          <BoundedBoxText
            x={-460}
            y={-30}
            width={920}
            height={94}
            text={scene.headline}
            fontSize={40}
            minFontSize={24}
            color={COLORS.dark}
          />
        </g>

        {/* Hero BEP Card */}
        <g transform={`translate(540, 560) scale(${interpolate(pop2, [0, 1], [0.92, 1])})`} opacity={pop2}>
          <rect x={-462} y={-140} width={924} height={280} rx={24} fill={COLORS.dark} stroke={COLORS.yellow} strokeWidth={4.5} />
          <rect x={-434} y={-114} width={250} height={228} rx={18} fill="#112236" stroke="rgba(255,214,0,0.45)" strokeWidth={2.5} />
          <TopicIllustration type={scene.illustration || "coins"} x={-309} y={8} scale={0.95} />
          <ReactionBadge type={scene.reactionIcon || "arrow_up"} x={-206} y={-88} scale={0.85} />

          <BoundedBoxText
            x={-160}
            y={-118}
            width={596}
            height={44}
            text="ESTIMASI BALIK MODAL (BEP)"
            fontSize={22}
            minFontSize={16}
            fontFamily={FONT_MONO}
            color="#38BDF8"
            align="left"
          />
          <BoundedBoxText
            x={-160}
            y={-68}
            width={596}
            height={102}
            text={scene.bepValue || scene.highlightBox || "±14 BULAN"}
            fontSize={56}
            minFontSize={30}
            fontFamily={FONT_MONO}
            color={COLORS.yellow}
            align="left"
            roughStyle="underline"
            roughColor={COLORS.red}
            roughProgress={interpolate(localFrame, [18, 44], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
          />
          <BoundedBoxText
            x={-160}
            y={42}
            width={596}
            height={78}
            text={scene.bepFormula || scene.stepFormula || scene.subline || ""}
            fontSize={25}
            minFontSize={17}
            color={COLORS.white}
            align="left"
          />
        </g>

        {/* Verdict 1: WORTH IT KALAU */}
        <g transform={`translate(${540 + interpolate(pop2, [0, 1], [-40, 0])}, 855)`} opacity={pop2}>
          <rect x={-462} y={-112} width={924} height={224} rx={22} fill="#ECFDF5" stroke={COLORS.green} strokeWidth={4.5} />
          <rect x={-462} y={-112} width={24} height={224} rx={10} fill={COLORS.green} />
          <rect x={-416} y={-90} width={330} height={46} rx={12} fill={COLORS.green} />
          <BoundedBoxText
            x={-404}
            y={-88}
            width={306}
            height={42}
            text="✓ WORTH IT KALAU"
            fontSize={22}
            minFontSize={17}
            fontFamily={FONT_MONO}
            color={COLORS.white}
          />
          <ReactionBadge type="emoji_smile" x={392} y={-62} scale={0.9} />
          <BoundedBoxText
            x={-416}
            y={-28}
            width={740}
            height={122}
            text={scene.worthItText || scene.leftNote || ""}
            fontSize={30}
            minFontSize={20}
            color={COLORS.dark}
            align="left"
          />
        </g>

        {/* Verdict 2: GAK WORTH IT KALAU */}
        <g transform={`translate(${540 + interpolate(pop3, [0, 1], [40, 0])}, 1110)`} opacity={pop3}>
          <rect x={-462} y={-112} width={924} height={224} rx={22} fill="#FEF2F2" stroke={COLORS.red} strokeWidth={4.5} />
          <rect x={-462} y={-112} width={24} height={224} rx={10} fill={COLORS.red} />
          <rect x={-416} y={-90} width={376} height={46} rx={12} fill={COLORS.red} />
          <BoundedBoxText
            x={-404}
            y={-88}
            width={352}
            height={42}
            text="✕ GAK WORTH IT KALAU"
            fontSize={22}
            minFontSize={17}
            fontFamily={FONT_MONO}
            color={COLORS.white}
          />
          <ReactionBadge type="emoji_cry" x={392} y={-62} scale={0.9} />
          <BoundedBoxText
            x={-416}
            y={-28}
            width={740}
            height={122}
            text={scene.notWorthItText || scene.rightNote || ""}
            fontSize={30}
            minFontSize={20}
            color={COLORS.dark}
            align="left"
          />
        </g>

        {/* Bottom Callout Banner */}
        {(scene.bottomBanner || scene.effectText) && (
          <g transform={`translate(540, 1345) scale(${interpolate(pop3, [0, 1], [0.9, 1])})`} opacity={pop3}>
            <rect x={-462} y={-50} width={924} height={100} rx={20} fill={COLORS.dark} />
            <BoundedBoxText
              x={-430}
              y={-40}
              width={860}
              height={80}
              text={scene.bottomBanner || scene.effectText || ""}
              fontSize={28}
              minFontSize={19}
              fontFamily={FONT_MONO}
              color={COLORS.yellow}
            />
          </g>
        )}
      </svg>
    );
  }

  // === DEFAULT SCENE TYPE: HOOK INTRO (ANIMATED COVER-TO-DUEL TRANSITION IN FIRST ~2.5-3s!) ===
  const sceneLenFrames = Math.max(90, (scene.end || 180) - (scene.start || 0));
  const coverHoldEnd = Math.min(68, Math.max(46, Math.round(sceneLenFrames * 0.4)));
  const coverFadeEnd = coverHoldEnd + 10;

  const coverEnter = spring({ frame: localFrame, fps, config: { damping: 13, stiffness: 170 } });
  const coverExit = interpolate(localFrame, [coverHoldEnd, coverFadeEnd], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const coverScaleOut = interpolate(localFrame, [coverHoldEnd, coverFadeEnd], [1, 0.86], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const coverShiftY = interpolate(localFrame, [coverHoldEnd, coverFadeEnd], [0, -90], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Start Duel Card entrance right as Cover exits (clean handoff, zero double-text ghosting!)
  const duelSpring = spring({
    frame: Math.max(0, localFrame - (coverFadeEnd - 1)),
    fps,
    config: { damping: 13, stiffness: 175 },
  });
  const duelBannerSpring = spring({
    frame: Math.max(0, localFrame - (coverFadeEnd + 12)),
    fps,
    config: { damping: 14, stiffness: 175 },
  });

  const coverTopText = coverMeta?.top || scene.headline;
  const coverPillText = coverMeta?.pill || scene.highlightBox || "UNTUNG ATAU BONCOS?";
  const coverCalloutText = coverMeta?.callout || scene.bottomBanner || "";

  return (
    <svg viewBox="0 0 1080 1920" style={{ width: 1080, height: 1920 }}>
      {/* PHASE 1 (0s - ~2.5s): ANIMATED COVER DIORAMA INTRO TRANSITION */}
      {coverExit > 0.01 && (
        <g
          transform={`translate(540, ${840 + coverShiftY}) scale(${coverEnter * coverScaleOut})`}
          opacity={coverExit}
        >
          {/* Floating Animated Shapes (@remotion/shapes Star accents) */}
          {[
            { x: -395, y: -195, r: 22, c: COLORS.yellow, sp: 0.14 },
            { x: 355, y: -275, r: 17, c: COLORS.green, sp: 0.18 },
            { x: -365, y: 245, r: 19, c: COLORS.red, sp: 0.12 },
            { x: 335, y: 265, r: 24, c: COLORS.yellow, sp: 0.16 },
          ].map((pt, idx) => (
            <g
              key={idx}
              transform={`translate(${pt.x}, ${pt.y + Math.sin(localFrame * pt.sp + idx) * 18}) rotate(${(localFrame * (idx % 2 === 0 ? 2.5 : -2.5)) % 360})`}
              opacity={0.85}
            >
              <g transform={`translate(${-pt.r}, ${-pt.r})`}>
                <Star points={5} innerRadius={pt.r * 0.45} outerRadius={pt.r} fill={pt.c} stroke={COLORS.ink} strokeWidth={2.5} />
              </g>
            </g>
          ))}

          {/* Bold Cover-style Headline + Navy/Yellow Contrast Pill with RoughNotation Marker */}
          <g transform="translate(0, -455)">
            <BoundedBoxText
              x={-450}
              y={-95}
              width={900}
              height={96}
              text={coverTopText}
              fontSize={56}
              minFontSize={32}
              color={COLORS.dark}
              roughStyle="underline"
              roughColor={COLORS.red}
              roughProgress={interpolate(localFrame, [8, 32], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
            />
            <rect x={-420} y={24} width={840} height={114} rx={24} fill={COLORS.yellow} />
            <rect x={-420} y={14} width={840} height={114} rx={24} fill={COLORS.navy} stroke={COLORS.dark} strokeWidth={4.5} />
            <BoundedBoxText
              x={-396}
              y={22}
              width={792}
              height={98}
              text={coverPillText}
              fontSize={44}
              minFontSize={26}
              fontFamily={FONT_SANS}
              color={COLORS.yellow}
            />
          </g>

          {/* Animated 3D Isometric Diorama Stage (matches @kalbotau Cover!) */}
          <g transform="translate(0, 75)">
            {/* Pulsing dashed aura */}
            <circle
              cx={0}
              cy={-20}
              r={260 + Math.sin(localFrame * 0.12) * 8}
              fill="rgba(255,214,0,0.14)"
              stroke={COLORS.yellow}
              strokeWidth={4}
              strokeDasharray="16 14"
              transform={`rotate(${(localFrame * 0.6) % 360})`}
            />

            {/* Isometric Diorama Plinth */}
            <polygon points="-340,120 0,30 340,120 0,210" fill="#E2E8F0" stroke={COLORS.dark} strokeWidth={4.5} strokeLinejoin="round" />
            <polygon points="-340,120 0,210 0,236 -340,146" fill="#94A3B8" stroke={COLORS.dark} strokeWidth={4} strokeLinejoin="round" />
            <polygon points="340,120 0,210 0,236 340,146" fill={COLORS.navy} stroke={COLORS.dark} strokeWidth={4} strokeLinejoin="round" />

            {/* Live Animated Hero Illustrations interacting on the diorama */}
            <TopicIllustration
              type={scene.leftIllustration || scene.illustration || "house"}
              x={-118}
              y={24}
              scale={1.38}
            />
            <TopicIllustration
              type={scene.rightIllustration || "money_rupiah"}
              x={130}
              y={32}
              scale={1.32}
            />
            <ReactionBadge type={scene.rightIcon || scene.leftIcon || "arrow_up"} x={252} y={-148} scale={1.25} />
          </g>

          {/* Swinging Yellow Callout Pill + Curved Arrow */}
          {coverCalloutText && (
            <g transform={`translate(-155, 365) rotate(${-3 + Math.sin(localFrame * 0.14) * 2.5})`}>
              <rect x={-230} y={-40} width={460} height={80} rx={16} fill={COLORS.yellow} stroke={COLORS.ink} strokeWidth={4.5} />
              <BoundedBoxText
                x={-214}
                y={-32}
                width={428}
                height={64}
                text={coverCalloutText}
                fontSize={30}
                minFontSize={20}
                fontFamily={FONT_MONO}
                color={COLORS.red}
              />
              <path d="M 248 4 Q 306 -4, 336 -54" fill="none" stroke={COLORS.dark} strokeWidth={5.5} strokeLinecap="round" />
              <polygon points="342,-66 320,-48 346,-40" fill={COLORS.yellow} stroke={COLORS.dark} strokeWidth={3} />
            </g>
          )}
        </g>
      )}

      {/* PHASE 2 (~2.5s+): SMOOTH REVEAL OF 2 COMPARISON / HOOK NUMBER CARDS */}
      {duelSpring > 0.01 && (
        <g opacity={duelSpring}>
          {/* Top Headline + Highlight Box */}
          <g transform={`translate(540, 385) scale(${interpolate(duelSpring, [0, 1], [0.9, 1])})`}>
            <BoundedBoxText
              x={-452}
              y={-112}
              width={904}
              height={86}
              text={scene.headline}
              fontSize={42}
              minFontSize={26}
              color={COLORS.dark}
            />
            {scene.highlightBox && (
              <>
                <rect x={-452} y={-18} width={904} height={96} rx={18} fill={COLORS.yellow} stroke={COLORS.ink} strokeWidth={4.5} />
                <BoundedBoxText
                  x={-430}
                  y={-10}
                  width={860}
                  height={80}
                  text={scene.highlightBox}
                  fontSize={36}
                  minFontSize={22}
                  fontFamily={FONT_MONO}
                  color={COLORS.red}
                />
              </>
            )}
          </g>

          {/* LEFT OPTION CARD */}
          <g transform={`translate(${interpolate(duelSpring, [0, 1], [180, 290])}, 905)`}>
            <rect x={-216} y={-340} width={432} height={680} rx={24} fill={COLORS.white} stroke={COLORS.ink} strokeWidth={4.5} />
            <rect x={-216} y={-340} width={432} height={68} rx={20} fill={COLORS.dark} />
            <rect x={-216} y={-298} width={432} height={26} fill={COLORS.dark} />
            <BoundedBoxText
              x={-200}
              y={-336}
              width={400}
              height={60}
              text={scene.leftTitle || "OPSI A"}
              fontSize={25}
              minFontSize={18}
              fontFamily={FONT_MONO}
              color={COLORS.yellow}
            />

            <TopicIllustration type={scene.leftIllustration || scene.illustration || "house"} x={0} y={-120} scale={1.18} />
            <ReactionBadge type={scene.leftIcon || "none"} x={142} y={-208} scale={0.78} />

            <rect x={-182} y={24} width={364} height={134} rx={18} fill="#F8FAFC" stroke={COLORS.ink} strokeWidth={3.5} />
            <BoundedBoxText
              x={-168}
              y={32}
              width={336}
              height={118}
              text={scene.leftValue || "A"}
              fontSize={42}
              minFontSize={24}
              fontFamily={FONT_MONO}
              color={COLORS.dark}
            />

            <BoundedBoxText
              x={-188}
              y={178}
              width={376}
              height={130}
              text={scene.leftNote || ""}
              fontSize={26}
              minFontSize={19}
              fontWeight={700}
              color={COLORS.muted}
            />
          </g>

          {/* RIGHT OPTION CARD */}
          <g transform={`translate(${interpolate(duelSpring, [0, 1], [900, 790])}, 905)`}>
            <rect x={-216} y={-340} width={432} height={680} rx={24} fill={COLORS.white} stroke={COLORS.green} strokeWidth={4.5} />
            <rect x={-216} y={-340} width={432} height={68} rx={20} fill={COLORS.green} />
            <rect x={-216} y={-298} width={432} height={26} fill={COLORS.green} />
            <BoundedBoxText
              x={-200}
              y={-336}
              width={400}
              height={60}
              text={scene.rightTitle || "OPSI B"}
              fontSize={25}
              minFontSize={18}
              fontFamily={FONT_MONO}
              color={COLORS.white}
            />

            <TopicIllustration type={scene.rightIllustration || "money_rupiah"} x={0} y={-120} scale={1.18} />
            <ReactionBadge type={scene.rightIcon || "none"} x={142} y={-208} scale={0.78} />

            <rect x={-182} y={24} width={364} height={134} rx={18} fill="#ECFDF5" stroke={COLORS.green} strokeWidth={3.5} />
            <BoundedBoxText
              x={-168}
              y={32}
              width={336}
              height={118}
              text={scene.rightValue || "B"}
              fontSize={42}
              minFontSize={24}
              fontFamily={FONT_MONO}
              color={COLORS.green}
            />

            <BoundedBoxText
              x={-188}
              y={178}
              width={376}
              height={130}
              text={scene.rightNote || ""}
              fontSize={26}
              minFontSize={19}
              fontWeight={700}
              color={COLORS.dark}
            />
          </g>

          {/* Center VS Circle */}
          <g transform={`translate(540, 785) scale(${duelSpring * (1 + Math.sin(localFrame * 0.16) * 0.05)})`}>
            <circle cx={0} cy={0} r={46} fill={COLORS.yellow} stroke={COLORS.ink} strokeWidth={5} />
            <text x={0} y={13} textAnchor="middle" fontFamily={FONT_MONO} fontSize={32} fontWeight={800} fill={COLORS.dark}>
              VS
            </text>
          </g>

          {scene.bottomBanner && (
            <g transform={`translate(540, 1410) scale(${interpolate(duelBannerSpring, [0, 1], [0.88, 1])})`} opacity={duelBannerSpring}>
              <rect x={-452} y={-50} width={904} height={100} rx={18} fill={COLORS.dark} />
              <BoundedBoxText
                x={-430}
                y={-42}
                width={860}
                height={84}
                text={scene.bottomBanner}
                fontSize={29}
                minFontSize={20}
                fontFamily={FONT_MONO}
                color={COLORS.yellow}
              />
            </g>
          )}
        </g>
      )}
    </svg>
  );
};

export const AutoEpisode: React.FC<AutoEpisodeProps> = (props) => {
  if (props.seriesType === "bongkar-bisnis") {
    return <BongkarBisnisReference {...mapAutoEpisodeToReferenceProps(props)} />;
  }

  const frame = useCurrentFrame();
  const isOutro = frame >= props.outroStartFrame;

  const foundIndex = props.scenes.findIndex((s) => frame >= s.start && frame < s.end);
  const activeSceneIndex = foundIndex >= 0 ? foundIndex : Math.max(0, props.scenes.length - 1);
  const activeScene = props.scenes[activeSceneIndex];
  const isXray = !isOutro && activeScene?.kind === "xray_calc";

  const localFrame = isOutro
    ? frame - props.outroStartFrame
    : Math.max(0, frame - (activeScene?.start || 0));
  const duration = isOutro
    ? Math.max(1, props.totalFrames - props.outroStartFrame)
    : Math.max(1, (activeScene?.end || 90) - (activeScene?.start || 0));

  return (
    <AbsoluteFill style={{ width: 1080, height: 1920, overflow: "hidden" }}>
      {props.audioFile && <Audio src={staticFile(props.audioFile)} />}
      <SignatureBGM
        outroStartFrame={props.outroStartFrame}
        totalFrames={props.totalFrames}
        baseVolume={0.11}
      />

      <GridBackground xray={isXray} />

      <EditorialHeader
        seriesType={props.seriesType}
        seriesTitle={props.seriesTitle}
        caseTitle={props.caseTitle}
        xray={isXray}
        hideHeader={isOutro}
        topTag={isOutro ? undefined : activeScene?.topTag}
      />

      <EditorialScene
        localFrame={localFrame}
        duration={duration}
        direction={isOutro ? "zoom" : isXray ? "left" : "up"}
      >
        {isOutro ? (
          <div style={{ position: "absolute", inset: 0, transform: "translateY(-95px)" }}>
            <NFOutro
              seriesType={props.seriesType}
              seriesBadge={props.outroBadge}
              localFrame={localFrame}
              ctaLine1={props.outroCtaLine1}
              ctaLine2={props.outroCtaLine2}
            />
          </div>
        ) : (
          activeScene && (
            <RenderAutoScene
              scene={activeScene}
              localFrame={localFrame}
              coverMeta={{
                top: props.hookCoverTop,
                pill: props.hookCoverPill,
                callout: props.hookCoverCallout,
              }}
            />
          )
        )}
      </EditorialScene>

      <SubtitleBar subtitles={props.subtitles} xray={isXray} />
    </AbsoluteFill>
  );
};
