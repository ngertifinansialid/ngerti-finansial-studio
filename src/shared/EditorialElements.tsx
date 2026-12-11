import React from "react";
import { Img, interpolate, spring, staticFile, useVideoConfig } from "remotion";
import { COLORS, FONT_MONO, FONT_SANS } from "./theme";

/**
 * Reusable Editorial Source Citation Box (SVG Group)
 * Uses bounded <foreignObject> wrapping so long quotes NEVER overflow borders!
 */
export const SourceCardSvg: React.FC<{
  x?: number;
  y?: number;
  width?: number;
  header: string;
  quote: string;
  localFrame: number;
}> = ({ x = 540, y = 410, width = 900, header, quote, localFrame }) => {
  const { fps } = useVideoConfig();
  const enter = spring({
    frame: localFrame,
    fps,
    config: { damping: 16, stiffness: 130 },
  });
  const halfW = width / 2;
  const safeHeader = String(header || "");
  const safeQuote = String(quote || "");
  const quoteFontSize = safeQuote.length > 72 ? 23 : safeQuote.length > 48 ? 26 : 29;

  return (
    <g
      transform={`translate(${x}, ${y}) scale(${interpolate(enter, [0, 1], [0.94, 1])})`}
      opacity={enter}
    >
      <rect x={-halfW + 6} y={-86} width={width - 4} height={184} rx={18} fill="rgba(11,15,23,0.08)" />
      <rect
        x={-halfW}
        y={-92}
        width={width}
        height={184}
        rx={18}
        fill={COLORS.white}
        stroke={COLORS.ink}
        strokeWidth={3.5}
      />
      <rect x={-halfW} y={-92} width={width} height={50} rx={15} fill={COLORS.dark} />
      <rect x={-halfW} y={-56} width={width} height={16} fill={COLORS.dark} />

      <foreignObject x={-halfW + 18} y={-88} width={width - 36} height={44}>
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: FONT_MONO,
            fontSize: safeHeader.length > 42 ? 17 : 20,
            fontWeight: 800,
            color: COLORS.yellow,
            letterSpacing: "0.08em",
            textAlign: "center",
            overflow: "hidden",
            whiteSpace: "nowrap",
            textOverflow: "ellipsis",
          }}
        >
          {header}
        </div>
      </foreignObject>

      <foreignObject x={-halfW + 28} y={-32} width={width - 56} height={114}>
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: FONT_SANS,
            fontSize: quoteFontSize,
            fontWeight: 700,
            color: COLORS.ink,
            textAlign: "center",
            lineHeight: 1.25,
            wordBreak: "break-word",
            overflow: "hidden",
          }}
        >
          {quote}
        </div>
      </foreignObject>
    </g>
  );
};

/**
 * Reusable Tilted Red Rubber Stamp (SVG Group) with punchy slam spring!
 */
export const RedStampSvg: React.FC<{
  x: number;
  y: number;
  text: string;
  startFrame: number;
  localFrame: number;
  rotate?: number;
  width?: number;
  fontSize?: number;
}> = ({
  x,
  y,
  text,
  startFrame,
  localFrame,
  rotate = -10,
  width = 520,
  fontSize = 54,
}) => {
  const { fps } = useVideoConfig();
  if (localFrame < startFrame) return null;

  const dt = localFrame - startFrame;
  const pop = spring({
    frame: dt,
    fps,
    config: { damping: 9, stiffness: 260 },
  });
  const sc = interpolate(pop, [0, 1], [2.35, 1]);
  const safeText = String(text || "");
  const fittedFont = safeText.length > 22 ? Math.min(fontSize, 36) : safeText.length > 16 ? Math.min(fontSize, 42) : fontSize;
  const h = Math.round(fittedFont * 2.1);

  return (
    <g
      transform={`translate(${x}, ${y}) rotate(${rotate}) scale(${sc})`}
      opacity={Math.min(1, pop * 1.4)}
    >
      <rect
        x={-width / 2}
        y={-h / 2}
        width={width}
        height={h}
        rx={16}
        fill="rgba(255,59,48,0.12)"
        stroke={COLORS.red}
        strokeWidth={8.5}
      />
      <rect
        x={-width / 2 + 12}
        y={-h / 2 + 12}
        width={width - 24}
        height={h - 24}
        rx={10}
        fill="none"
        stroke={COLORS.red}
        strokeWidth={2.8}
      />
      <foreignObject x={-width / 2 + 20} y={-h / 2 + 14} width={width - 40} height={h - 28}>
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: FONT_MONO,
            fontSize: fittedFont,
            fontWeight: 800,
            color: COLORS.red,
            letterSpacing: "0.06em",
            textAlign: "center",
            lineHeight: 1.1,
            overflow: "hidden",
          }}
        >
          {text}
        </div>
      </foreignObject>
    </g>
  );
};

/**
 * Reusable Standard NGERTI FINANSIAL ID Outro (3.5 - 4s recommended)
 * Features the Official NF Speech-Bubble Logo, official tagline, and mandatory Comment CTA.
 */
export const NFOutro: React.FC<{
  seriesType?: "jebakan" | "mending-mana" | "bongkar-bisnis";
  seriesBadge: string;
  localFrame: number;
  tagline?: string;
  ctaLine1?: string;
  ctaLine2?: string;
}> = ({
  seriesType = "jebakan",
  seriesBadge,
  localFrame,
  tagline = "BIAR NGGAK CUMA DENGAR, TAPI NGERTI.",
  ctaLine1,
  ctaLine2 = "KOMEN DI BAWAH ↓",
}) => {
  const { fps } = useVideoConfig();

  const resolvedCta1 =
    ctaLine1 ??
    (seriesType === "mending-mana"
      ? "Kalau lo, tim mana?"
      : "Menurut lo gimana?");
  const badgeColor =
    seriesType === "mending-mana"
      ? COLORS.dark
      : seriesType === "bongkar-bisnis"
      ? COLORS.green
      : COLORS.red;
  const badgeBg =
    seriesType === "mending-mana"
      ? "rgba(255,214,0,0.22)"
      : seriesType === "bongkar-bisnis"
      ? "rgba(0,200,83,0.14)"
      : "rgba(255,59,48,0.08)";

  const logoPop = spring({
    frame: localFrame,
    fps,
    config: { damping: 14, stiffness: 140 },
  });
  const textPop = spring({
    frame: Math.max(0, localFrame - 6),
    fps,
    config: { damping: 16, stiffness: 130 },
  });
  const btnPop = spring({
    frame: Math.max(0, localFrame - 12),
    fps,
    config: { damping: 14, stiffness: 140 },
  });
  const pulse = 1 + Math.sin(localFrame * 0.22) * 0.035;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "0 64px",
        textAlign: "center",
      }}
    >
      <div
        style={{
          fontFamily: FONT_MONO,
          fontSize: 22,
          fontWeight: 800,
          color: badgeColor,
          letterSpacing: "0.14em",
          marginBottom: 30,
          border: `2.8px solid ${badgeColor}`,
          padding: "8px 26px",
          borderRadius: 999,
          backgroundColor: badgeBg,
          opacity: logoPop,
        }}
      >
        {seriesBadge}
      </div>

      {/* Official NF Speech-Bubble Logo */}
      <div
        style={{
          width: 240,
          height: 240,
          borderRadius: 40,
          backgroundColor: COLORS.dark,
          border: `5px solid ${COLORS.yellow}`,
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 14px 0 #05080F, 0 28px 56px rgba(11,15,23,0.28)",
          transform: `scale(${logoPop})`,
        }}
      >
        <Img
          src={staticFile("brand/nf_logo.jpg")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </div>

      <div
        style={{
          marginTop: 28,
          fontFamily: FONT_SANS,
          fontSize: 48,
          fontWeight: 800,
          color: COLORS.dark,
          letterSpacing: "0.10em",
          opacity: textPop,
          transform: `translateY(${interpolate(textPop, [0, 1], [16, 0])}px)`,
        }}
      >
        NGERTI FINANSIAL{" "}
        <span
          style={{
            backgroundColor: COLORS.yellow,
            color: COLORS.dark,
            padding: "2px 10px",
            borderRadius: 10,
            border: `2.5px solid ${COLORS.dark}`,
          }}
        >
          ID
        </span>
      </div>

      <div
        style={{
          marginTop: 18,
          fontFamily: FONT_MONO,
          fontSize: 23,
          fontWeight: 800,
          color: COLORS.muted,
          letterSpacing: "0.06em",
          lineHeight: 1.4,
          opacity: textPop,
          transform: `translateY(${interpolate(textPop, [0, 1], [16, 0])}px)`,
        }}
      >
        {tagline}
      </div>

      {/* Mandatory Comment CTA Card */}
      <div
        style={{
          marginTop: 34,
          backgroundColor: COLORS.yellow,
          border: `3.5px solid ${COLORS.dark}`,
          borderRadius: 20,
          padding: "20px 42px",
          boxShadow: "0 7px 0 #0B0F17",
          opacity: btnPop,
          transform: `translateY(${interpolate(btnPop, [0, 1], [16, 0])}px)`,
          maxWidth: 880,
        }}
      >
        <div
          style={{
            fontFamily: FONT_SANS,
            fontSize: 36,
            fontWeight: 800,
            color: COLORS.dark,
            letterSpacing: "-0.01em",
            lineHeight: 1.2,
          }}
        >
          {resolvedCta1}
        </div>
        <div
          style={{
            marginTop: 6,
            fontFamily: FONT_MONO,
            fontSize: 26,
            fontWeight: 800,
            color: COLORS.dark,
            letterSpacing: "0.08em",
          }}
        >
          {ctaLine2}
        </div>
      </div>

      {/* Follow CTA Button */}
      <div
        style={{
          marginTop: 32,
          backgroundColor: COLORS.dark,
          color: COLORS.yellow,
          border: `3px solid ${COLORS.yellow}`,
          fontFamily: FONT_SANS,
          fontSize: 32,
          fontWeight: 800,
          letterSpacing: "0.14em",
          padding: "22px 64px",
          borderRadius: 999,
          boxShadow: "0 8px 0 #05080F, 0 22px 40px rgba(11,15,23,0.24)",
          opacity: btnPop,
          transform: `scale(${btnPop * pulse})`,
        }}
      >
        FOLLOW FOR MORE
      </div>
    </div>
  );
};
