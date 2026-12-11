import React from "react";
import {
  AbsoluteFill,
  Audio,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS, FONT_MONO, FONT_SANS, SubtitleCue } from "./theme";

/**
 * Architectural Grid Background (White+Gray or Deep Navy X-RAY + Neon Cyan Grid)
 */
export const GridBackground: React.FC<{ xray?: boolean }> = ({ xray = false }) => {
  const bg = xray ? COLORS.xrayBg : COLORS.bg;
  const line = xray ? COLORS.xrayGrid : COLORS.grid;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundColor: bg,
        backgroundImage: `
          linear-gradient(to right, ${line} 1.5px, transparent 1.5px),
          linear-gradient(to bottom, ${line} 1.5px, transparent 1.5px)
        `,
        backgroundSize: "54px 54px",
        backgroundPosition: "center center",
      }}
    />
  );
};

/**
 * Official Ngerti Finansial ID Speech-Bubble Brand Logo Badge
 */
export const NFLogoBadge: React.FC<{ size?: number; xray?: boolean }> = ({
  size = 64,
  xray = false,
}) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: Math.round(size * 0.24),
      backgroundColor: COLORS.dark,
      border: `2.5px solid ${xray ? COLORS.xrayCyan : COLORS.yellow}`,
      overflow: "hidden",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      boxShadow: "0 3px 0 #05080F",
      flexShrink: 0,
    }}
  >
    <Img
      src={staticFile("brand/nf_logo.jpg")}
      style={{ width: "100%", height: "100%", objectFit: "cover" }}
    />
  </div>
);

interface EditorialHeaderProps {
  seriesType?: "jebakan" | "mending-mana" | "bongkar-bisnis";
  seriesTitle: string;
  caseTitle: string;
  xray?: boolean;
  hideHeader?: boolean;
  topTag?: string;
}

/**
 * Persistent Editorial Top Bar with Official NF Logo & bounded caseTitle (never overflows)
 */
export const EditorialHeader: React.FC<EditorialHeaderProps> = ({
  seriesType = "jebakan",
  seriesTitle,
  caseTitle,
  xray = false,
  hideHeader = false,
  topTag,
}) => {
  if (hideHeader) return null;

  const primaryText = xray ? COLORS.white : COLORS.dark;
  const subText = xray ? COLORS.xrayGlow : COLORS.muted;
  const borderColor = xray ? "rgba(56,189,248,0.35)" : "#CBD5E1";
  const rightPrefix =
    seriesType === "mending-mana"
      ? "DUEL:"
      : seriesType === "bongkar-bisnis"
      ? "BISNIS:"
      : "KASUS:";
  const dotColor = xray
    ? COLORS.xrayCyan
    : seriesType === "mending-mana"
    ? COLORS.yellow
    : seriesType === "bongkar-bisnis"
    ? COLORS.green
    : COLORS.red;

  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        padding: "54px 52px 20px 52px",
        boxSizing: "border-box",
        zIndex: 20,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 16,
          paddingBottom: 18,
          borderBottom: `2px solid ${borderColor}`,
        }}
      >
        {/* Left: Series Title */}
        <div style={{ display: "flex", alignItems: "center", gap: 12, flexShrink: 0 }}>
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: "50%",
              backgroundColor: dotColor,
              border:
                (seriesType === "mending-mana" || seriesType === "bongkar-bisnis") && !xray
                  ? `2px solid ${COLORS.dark}`
                  : "none",
            }}
          />
          <span
            style={{
              fontFamily: FONT_MONO,
              fontSize: 27,
              fontWeight: 800,
              color: primaryText,
              letterSpacing: "0.07em",
            }}
          >
            {seriesTitle}
          </span>
        </div>

        {/* Right: Bounded Case/Duel Title + Official NF Speech-Bubble Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: 14, minWidth: 0 }}>
          <div style={{ textAlign: "right", maxWidth: 340, overflow: "hidden" }}>
            <div
              style={{
                fontFamily: FONT_MONO,
                fontSize: 17,
                fontWeight: 700,
                color: subText,
                letterSpacing: "0.08em",
              }}
            >
              {rightPrefix}
            </div>
            <div
              style={{
                fontFamily: FONT_MONO,
                fontSize: String(caseTitle || "").length > 20 ? 17 : 20,
                fontWeight: 800,
                color: primaryText,
                letterSpacing: "0.04em",
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              {caseTitle || ""}
            </div>
          </div>

          <NFLogoBadge size={64} xray={xray} />
        </div>
      </div>

      {topTag && (
        <div style={{ marginTop: 22, display: "flex", justifyContent: "center" }}>
          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: 20,
              fontWeight: 700,
              color: xray ? COLORS.xrayCyan : COLORS.dark,
              backgroundColor: xray
                ? "rgba(56,189,248,0.12)"
                : "rgba(255,255,255,0.95)",
              border: `1.8px solid ${xray ? COLORS.xrayCyan : COLORS.dark}`,
              borderRadius: 999,
              padding: "8px 26px",
              letterSpacing: "0.12em",
              maxWidth: 880,
              textAlign: "center",
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            {topTag}
          </div>
        </div>
      )}
    </div>
  );
};

/**
 * Editorial Scene Wrapper with smooth paper-push entrance + subtle breathing zoom
 */
export const EditorialScene: React.FC<{
  localFrame: number;
  duration: number;
  direction?: "up" | "left" | "zoom";
  children: React.ReactNode;
}> = ({ localFrame, duration, direction = "up", children }) => {
  const { fps } = useVideoConfig();

  const enter = spring({
    frame: localFrame,
    fps,
    config: { damping: 18, stiffness: 170 },
  });

  const opacity = interpolate(localFrame, [0, 7], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const subtleZoom = interpolate(localFrame, [0, Math.max(1, duration)], [1.0, 1.02], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  let tx = 0;
  let ty = 0;
  let sc = subtleZoom;

  if (direction === "up") {
    ty = interpolate(enter, [0, 1], [26, 0]);
  } else if (direction === "left") {
    tx = interpolate(enter, [0, 1], [44, 0]);
  } else {
    sc = interpolate(enter, [0, 1], [0.95, 1]) * subtleZoom;
  }

  return (
    <AbsoluteFill
      style={{
        opacity,
        transform: `translate(${tx}px, ${ty}px) scale(${sc})`,
        transformOrigin: "center center",
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

/**
 * Parse inline subtitle highlight tokens:
 *  - {{text}} -> yellow highlight (#FFD600)
 *  - [[text]] -> red alert highlight (#FF3B30)
 *  - <<text>> -> green cuan highlight (#00C853)
 */
function renderHighlightedText(raw: string, xray: boolean) {
  const regex = /(\{\{[^}]+\}\}|\[\[[^\]]+\]\]|<<[^>]+>>)/g;
  const parts = raw.split(regex);

  return parts.map((part, idx) => {
    if (part.startsWith("{{") && part.endsWith("}}")) {
      const inner = part.slice(2, -2);
      return (
        <span
          key={idx}
          style={{
            backgroundColor: COLORS.yellow,
            color: COLORS.dark,
            padding: "2px 10px",
            borderRadius: 8,
            margin: "0 3px",
          }}
        >
          {inner}
        </span>
      );
    }
    if (part.startsWith("[[") && part.endsWith("]]")) {
      const inner = part.slice(2, -2);
      return (
        <span key={idx} style={{ color: COLORS.red }}>
          {inner}
        </span>
      );
    }
    if (part.startsWith("<<") && part.endsWith(">>")) {
      const inner = part.slice(2, -2);
      return (
        <span key={idx} style={{ color: COLORS.green }}>
          {inner}
        </span>
      );
    }
    return (
      <span key={idx} style={{ color: xray ? COLORS.white : COLORS.ink }}>
        {part}
      </span>
    );
  });
}

/**
 * Bold Editorial Subtitle Bar with automatic keyword highlight support
 */
export const SubtitleBar: React.FC<{
  subtitles: SubtitleCue[];
  xray?: boolean;
}> = ({ subtitles, xray = false }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cue = subtitles.find((c) => frame >= c.start && frame < c.end);
  if (!cue) return null;

  const dt = frame - cue.start;
  const pop = spring({
    frame: dt,
    fps,
    config: { damping: 18, stiffness: 280 },
  });

  const yOff = interpolate(pop, [0, 1], [12, 0]);

  return (
    <div
      style={{
        position: "absolute",
        bottom: 135,
        left: 0,
        width: "100%",
        display: "flex",
        justifyContent: "center",
        padding: "0 52px",
        boxSizing: "border-box",
        zIndex: 30,
      }}
    >
      <div
        style={{
          backgroundColor: xray ? "rgba(6,24,44,0.95)" : "rgba(255,255,255,0.97)",
          border: xray ? `2.5px solid ${COLORS.xrayCyan}` : `2.5px solid ${COLORS.ink}`,
          borderRadius: 16,
          padding: "16px 34px",
          boxShadow: xray
            ? "0 8px 28px rgba(56,189,248,0.22)"
            : "0 6px 0 rgba(11,15,23,0.14), 0 12px 24px rgba(11,15,23,0.08)",
          transform: `translateY(${yOff}px) scale(${interpolate(pop, [0, 1], [0.95, 1])})`,
          maxWidth: 950,
          textAlign: "center",
        }}
      >
        <span
          style={{
            fontFamily: FONT_SANS,
            fontSize: String(cue?.text || "").length > 68 ? 38 : 44,
            fontWeight: 800,
            letterSpacing: "-0.02em",
            lineHeight: 1.22,
          }}
        >
          {renderHighlightedText(String(cue?.text || ""), xray)}
        </span>
      </div>
    </div>
  );
};

/**
 * Reusable Signature BGM Bed with automatic ducking under VO & gentle lift during Outro
 */
export const SignatureBGM: React.FC<{
  bgmFile?: string;
  outroStartFrame: number;
  totalFrames: number;
  baseVolume?: number;
}> = ({
  bgmFile = "bgm/nf_signature_bgm.wav",
  outroStartFrame,
  totalFrames,
  baseVolume = 0.11,
}) => {
  return (
    <Audio
      src={staticFile(bgmFile)}
      loop
      volume={(f) => {
        const fadeIn = interpolate(f, [0, 18], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        const fadeOut = interpolate(f, [totalFrames - 28, totalFrames], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        const outroLift = interpolate(
          f,
          [outroStartFrame - 8, outroStartFrame + 16],
          [baseVolume, baseVolume * 1.7],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
        );
        return outroLift * fadeIn * fadeOut;
      }}
    />
  );
};
