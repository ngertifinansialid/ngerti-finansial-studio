import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { GridBackground, NFLogoBadge } from "../shared/EditorialChrome";
import {
  IllustrationType,
  ReactionBadge,
  ReactionIconType,
  TopicIllustration,
} from "../shared/EditorialIllustrations";
import { COLORS, FONT_MONO, FONT_SANS } from "../shared/theme";

export type AutoCoverProps = {
  seriesType: "jebakan" | "mending-mana" | "bongkar-bisnis";
  seriesTitle: string;
  headlineTop: string;    // Short 2-3 words e.g. "KPR 15 vs 25,"
  headlinePill: string;   // Bold contrast pill e.g. "rugi ratusan juta?"
  calloutText?: string;   // Arrow callout e.g. "+Rp300 JT BUNGA!"
  coverImageFile?: string; // Relative path under public/, e.g. "auto/cover_obj.png"
  fallbackIllustration?: IllustrationType | string;
  secondaryIllustration?: IllustrationType | string;
  reactionIcon?: ReactionIconType | string;
};

export const DEFAULT_AUTO_COVER_PROPS: AutoCoverProps = {
  seriesType: "mending-mana",
  seriesTitle: "MENDING MANA #4",
  headlineTop: "KPR 15 vs 25,",
  headlinePill: "rugi ratusan juta?",
  calloutText: "+Rp300 JUTA BUNGA!",
  fallbackIllustration: "house",
  secondaryIllustration: "money_rupiah",
  reactionIcon: "arrow_up",
};

/**
 * High-CTR Cover Thumbnail inspired by @kalbotau's grid-stopping layout,
 * strictly locked to Ngerti Finansial brand colors, typography, Official NF Logo,
 * and IG/TikTok 3:4 profile grid safe zone (top: 255px..bottom: 255px).
 */
export const AutoCover: React.FC<AutoCoverProps> = ({
  seriesType,
  seriesTitle,
  headlineTop,
  headlinePill,
  calloutText,
  coverImageFile,
  fallbackIllustration = "house",
  secondaryIllustration = "money_rupiah",
  reactionIcon = "arrow_up",
}) => {
  const dotColor =
    seriesType === "mending-mana"
      ? COLORS.yellow
      : seriesType === "bongkar-bisnis"
      ? COLORS.green
      : COLORS.red;
  const topLen = String(headlineTop || "").length;
  const pillLen = String(headlinePill || "").length;

  const topFontSize = topLen > 22 ? 64 : topLen > 15 ? 76 : 92;
  const pillFontSize = pillLen > 24 ? 50 : pillLen > 17 ? 58 : 68;

  return (
    <AbsoluteFill style={{ width: 1080, height: 1920, overflow: "hidden" }}>
      <GridBackground xray={false} />

      {/* 3:4 Profile Grid Safe Zone Container (y = 245..1675 -> 1080x1430 aspect 3:4) */}
      <div
        style={{
          position: "absolute",
          top: 250,
          bottom: 250,
          left: 48,
          right: 48,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        {/* TOP STRIP: Centered Series Tag (like @kalbotau) + Official NF Logo */}
        <div
          style={{
            width: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 6px",
          }}
        >
          <div style={{ width: 68 }} />
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              backgroundColor: "rgba(255,255,255,0.92)",
              border: `2px solid ${COLORS.dark}`,
              borderRadius: 999,
              padding: "8px 24px",
            }}
          >
            <div
              style={{
                width: 14,
                height: 14,
                borderRadius: "50%",
                backgroundColor: dotColor,
                border: seriesType === "mending-mana" ? `2px solid ${COLORS.dark}` : "none",
              }}
            />
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: 22,
                fontWeight: 800,
                color: COLORS.dark,
                letterSpacing: "0.08em",
              }}
            >
              {seriesTitle}
            </span>
          </div>
          <NFLogoBadge size={68} />
        </div>

        {/* HERO 2-LINE CONTRAST HEADLINE (@kalbotau signature!) */}
        <div
          style={{
            width: "100%",
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 12,
            marginTop: 4,
          }}
        >
          <div
            style={{
              fontFamily: FONT_SANS,
              fontSize: topFontSize,
              fontWeight: 800,
              color: COLORS.dark,
              letterSpacing: "-0.035em",
              lineHeight: 1.05,
              maxWidth: "100%",
              wordBreak: "break-word",
            }}
          >
            {headlineTop}
          </div>

          <div
            style={{
              backgroundColor: COLORS.navy,
              border: `4px solid ${COLORS.dark}`,
              borderRadius: 24,
              padding: "16px 38px",
              boxShadow: `0 9px 0 ${COLORS.yellow}`,
              maxWidth: "96%",
            }}
          >
            <span
              style={{
                fontFamily: FONT_SANS,
                fontSize: pillFontSize,
                fontWeight: 800,
                color: COLORS.yellow,
                letterSpacing: "-0.025em",
                lineHeight: 1.1,
                wordBreak: "break-word",
              }}
            >
              {headlinePill}
            </span>
          </div>
        </div>

        {/* LARGE CENTER 3D/ISOMETRIC VISUAL + POINTING ARROW CALLOUT */}
        <div
          style={{
            position: "relative",
            width: "100%",
            height: 760,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {coverImageFile ? (
            <Img
              src={staticFile(coverImageFile)}
              style={{
                width: 820,
                height: 740,
                objectFit: "contain",
                mixBlendMode: "multiply",
              }}
            />
          ) : (
            <svg viewBox="-260 -190 520 380" style={{ width: 880, height: 680 }}>
              {/* Isometric Diorama Stage / Ground Pedestal (@kalbotau-style cutaway base) */}
              <path
                d="M -230 92 L 0 26 L 230 92 L 0 158 Z"
                fill="#E2E8F0"
                stroke={COLORS.dark}
                strokeWidth={4}
                strokeLinejoin="round"
              />
              <path
                d="M -230 92 L 0 158 L 0 182 L -230 116 Z"
                fill="#94A3B8"
                stroke={COLORS.dark}
                strokeWidth={4}
                strokeLinejoin="round"
              />
              <path
                d="M 230 92 L 0 158 L 0 182 L 230 116 Z"
                fill={COLORS.navy}
                stroke={COLORS.dark}
                strokeWidth={4}
                strokeLinejoin="round"
              />
              {/* Soft Highlight Ring */}
              <circle cx={0} cy={-16} r={148} fill="rgba(255,214,0,0.14)" stroke={COLORS.yellow} strokeWidth={3} strokeDasharray="10 8" />
              {/* Primary Hero Object */}
              <TopicIllustration type={fallbackIllustration} x={-35} y={-20} scale={1.65} />
              {/* Secondary Supporting Prop (e.g. Rupiah / Coins) */}
              <TopicIllustration type={secondaryIllustration} x={118} y={56} scale={0.95} />
              {/* Expressive Reaction Icon */}
              <ReactionBadge type={reactionIcon} x={156} y={-105} scale={1.15} />
            </svg>
          )}

          {/* @kalbotau-style Curved Arrow + NF Yellow/Red Callout Badge */}
          {calloutText && (
            <div
              style={{
                position: "absolute",
                bottom: 18,
                left: 24,
                display: "flex",
                alignItems: "center",
                gap: 10,
              }}
            >
              <div
                style={{
                  backgroundColor: COLORS.yellow,
                  border: `4px solid ${COLORS.dark}`,
                  borderRadius: 16,
                  padding: "12px 24px",
                  boxShadow: "0 6px 0 #0B0F17",
                  transform: "rotate(-2deg)",
                }}
              >
                <span
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 28,
                    fontWeight: 800,
                    color: COLORS.red,
                    letterSpacing: "0.04em",
                  }}
                >
                  {calloutText}
                </span>
              </div>
              <svg width="96" height="72" viewBox="0 0 96 72" style={{ overflow: "visible" }}>
                <path
                  d="M 6 52 Q 42 52, 76 14"
                  fill="none"
                  stroke={COLORS.navy}
                  strokeWidth="8"
                  strokeLinecap="round"
                />
                <polygon points="86,4 60,12 78,28" fill={COLORS.yellow} stroke={COLORS.navy} strokeWidth="3" />
              </svg>
            </div>
          )}
        </div>

        {/* BOTTOM BRAND TAGLINE BAR */}
        <div
          style={{
            width: "100%",
            backgroundColor: COLORS.dark,
            border: `3px solid ${COLORS.yellow}`,
            borderRadius: 18,
            padding: "16px 28px",
            textAlign: "center",
            boxShadow: "0 6px 0 #05080F",
          }}
        >
          <span
            style={{
              fontFamily: FONT_MONO,
              fontSize: 24,
              fontWeight: 800,
              color: COLORS.yellow,
              letterSpacing: "0.07em",
            }}
          >
            BIAR NGGAK CUMA DENGAR, TAPI NGERTI.
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
