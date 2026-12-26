import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { GridBackground, NFLogoBadge } from "../shared/EditorialChrome";
import {
  ReactionBadge,
  TopicIllustration,
} from "../shared/EditorialIllustrations";
import { COLORS, FONT_MONO, FONT_SANS } from "../shared/theme";

export type ClipCoverStatRow = {
  label: string;
  value: string;
  highlight?: boolean;
};

export type ClipCoverProps = {
  /** Extracted speaker frame relative to `public/`, e.g. "auto/speaker_clip10.jpg" */
  speakerImageFile?: string;
  /** Optional contextual photo relative to `public/` for bottom half */
  bottomImageFile?: string;
  /** Short bold uppercase subject anchor, e.g. "PROBABILITAS SAHAM" */
  topicAnchor: string;
  /** Bold yellow punchline question/hook below anchor, e.g. "MASUK TANPA HITUNG RISIKO? INI AKIBATNYA!" */
  hookYellow: string;
  /** Small top-right series tag inside safe zone */
  seriesTag?: string;
  /** Contextual illustration fallback/overlay */
  illustration?: string;
  /** Expressive reaction icon */
  reactionIcon?: string;
  /** Optional yellow callout tag on bottom visual */
  calloutText?: string;
  /** Optional 2-3 row financial data breakdown card (like sports table in reference) */
  bottomStats?: ClipCoverStatRow[];
};

export const DEFAULT_CLIP_COVER_PROPS: ClipCoverProps = {
  speakerImageFile: "",
  bottomImageFile: "ref_props/stamp_coins.jpg",
  topicAnchor: "PROBABILITAS SAHAM",
  hookYellow: "MASUK TANPA HITUNG RISIKO? INI AKIBATNYA!",
  seriesTag: "NGERTI SAHAM",
  illustration: "stock_invest",
  reactionIcon: "idea",
  calloutText: "WIN RATE REAL!",
  bottomStats: [
    { label: "Modal Asal FOMO", value: "-35% RUNGKAD" },
    { label: "Hitung Risk/Reward", value: "+18% KONSISTEN", highlight: true },
  ],
};

/**
 * Split-Screen Podcast Clipper Cover Thumbnail (1080x1920 + Shorts 3:4 Safe Zone)
 * Top ~45%: Real Podcast Speaker Face Frame
 * Center Seam (~y=700..960): Huge Bold White Topic Anchor + Bold NF Yellow Hook
 * Bottom ~55%: Contextual Finance Visual / Data Table Card + NF Brand Tagline
 */
export const ClipCover: React.FC<ClipCoverProps> = (rawProps) => {
  const props = { ...DEFAULT_CLIP_COVER_PROPS, ...rawProps };
  const anchorUpper = String(props.topicAnchor || "NGERTI SAHAM").toUpperCase();
  const yellowUpper = String(props.hookYellow || "").toUpperCase();

  const anchorFontSize =
    anchorUpper.length > 20 ? 58 : anchorUpper.length > 14 ? 68 : 78;
  const yellowFontSize =
    yellowUpper.length > 56 ? 34 : yellowUpper.length > 38 ? 40 : 46;

  return (
    <AbsoluteFill
      style={{
        width: 1080,
        height: 1920,
        backgroundColor: COLORS.dark,
        overflow: "hidden",
      }}
    >
      {/* TOP HALF (~45%): SPEAKER / PODCAST FRAME */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: 1080,
          height: 865,
          overflow: "hidden",
          backgroundColor: "#0E2238",
        }}
      >
        {props.speakerImageFile ? (
          <Img
            src={staticFile(props.speakerImageFile)}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center 22%",
            }}
          />
        ) : (
          /* Editorial Podcast Studio Fallback when raw clip frame isn't attached */
          <div
            style={{
              width: "100%",
              height: "100%",
              position: "relative",
              background:
                "linear-gradient(155deg, #102D49 0%, #0A1E33 65%, #061220 100%)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <GridBackground xray />
            <div
              style={{
                position: "relative",
                zIndex: 4,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                marginTop: -20,
              }}
            >
              <svg viewBox="-115 -95 230 190" style={{ width: 260, height: 210 }}>
                <TopicIllustration type="camera_studio" xray scale={1.15} animated={false} />
              </svg>
              <div
                style={{
                  marginTop: 4,
                  backgroundColor: "rgba(6,24,44,0.85)",
                  border: `2px solid ${COLORS.xrayCyan}`,
                  borderRadius: 999,
                  padding: "6px 20px",
                  fontFamily: FONT_MONO,
                  fontSize: 18,
                  fontWeight: 800,
                  color: COLORS.xrayGlow,
                  letterSpacing: "0.14em",
                }}
              >
                PODCAST CLIP FRAME (AUTO EXTRACT)
              </div>
            </div>
          </div>
        )}

        {/* Top-Right Compact NF Watermark inside 3:4 Grid Safe Zone (y >= 260) */}
        <div
          style={{
            position: "absolute",
            top: 268,
            right: 28,
            zIndex: 10,
            display: "flex",
            alignItems: "center",
            gap: 10,
            backgroundColor: "rgba(11,15,23,0.86)",
            border: `2px solid ${COLORS.yellow}`,
            borderRadius: 999,
            padding: "5px 14px 5px 6px",
            boxShadow: "0 4px 14px rgba(0,0,0,0.5)",
          }}
        >
          <NFLogoBadge size={40} />
          <span
            style={{
              fontFamily: FONT_MONO,
              fontSize: 17,
              fontWeight: 800,
              color: COLORS.yellow,
              letterSpacing: "0.08em",
            }}
          >
            {props.seriesTag || "NGERTI SAHAM"}
          </span>
        </div>
      </div>

      {/* BOTTOM HALF (~55%): CONTEXTUAL TOPIC VISUAL & DATA BREAKDOWN */}
      <div
        style={{
          position: "absolute",
          top: 865,
          left: 0,
          width: 1080,
          height: 1055,
          overflow: "hidden",
          backgroundColor: "#06182C",
        }}
      >
        <GridBackground xray />

        {props.bottomImageFile ? (
          <Img
            src={staticFile(props.bottomImageFile)}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center center",
              filter: "brightness(0.45) contrast(1.08)",
            }}
          />
        ) : null}

        {/* Rich radial spotlight */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(circle at 50% 42%, rgba(56,189,248,0.16) 0%, rgba(6,24,44,0.88) 76%)",
          }}
        />

        {/* Subject Illustration + Data Card cleanly inside 3:4 Safe Zone (y=980..1580) */}
        <div
          style={{
            position: "relative",
            zIndex: 8,
            padding: "165px 44px 40px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 20,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
            <div
              style={{
                backgroundColor: "rgba(255,255,255,0.96)",
                border: `3.5px solid ${COLORS.dark}`,
                borderRadius: 24,
                padding: "14px 20px",
                boxShadow: "0 8px 0 #05080F, 0 18px 36px rgba(0,0,0,0.5)",
                display: "flex",
                alignItems: "center",
                gap: 14,
              }}
            >
              <svg viewBox="-115 -95 230 190" style={{ width: 175, height: 145 }}>
                <TopicIllustration
                  type={props.illustration || "stock_invest"}
                  animated={false}
                />
              </svg>
              <svg viewBox="-46 -46 92 92" style={{ width: 78, height: 78 }}>
                <ReactionBadge
                  type={props.reactionIcon || "idea"}
                  x={0}
                  y={0}
                  animated={false}
                />
              </svg>
            </div>
          </div>

          {/* Data / Rank Card (echoes the table graphic style in the reference!) */}
          {props.bottomStats && props.bottomStats.length > 0 && (
            <div
              style={{
                width: "100%",
                maxWidth: 880,
                backgroundColor: "rgba(11,15,23,0.94)",
                border: `3px solid ${COLORS.xrayCyan}`,
                borderRadius: 20,
                padding: "16px 24px",
                boxShadow: "0 10px 28px rgba(0,0,0,0.6)",
                display: "flex",
                flexDirection: "column",
                gap: 10,
              }}
            >
              {props.bottomStats.slice(0, 3).map((row, idx) => (
                <div
                  key={idx}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 12,
                    padding: "10px 16px",
                    borderRadius: 12,
                    backgroundColor: row.highlight
                      ? COLORS.yellow
                      : "rgba(255,255,255,0.08)",
                    border: row.highlight
                      ? `2px solid ${COLORS.dark}`
                      : "1px solid rgba(125,211,252,0.22)",
                  }}
                >
                  <span
                    style={{
                      fontFamily: FONT_SANS,
                      fontSize: 26,
                      fontWeight: 800,
                      color: row.highlight ? COLORS.dark : COLORS.white,
                    }}
                  >
                    {row.label}
                  </span>
                  <span
                    style={{
                      fontFamily: FONT_MONO,
                      fontSize: 25,
                      fontWeight: 800,
                      color: row.highlight ? COLORS.dark : COLORS.red,
                    }}
                  >
                    {row.value}
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* Footer Tagline inside 3:4 Safe Zone (y ~ 1580) */}
          <div
            style={{
              backgroundColor: COLORS.dark,
              border: `2px solid ${COLORS.yellow}`,
              borderRadius: 10,
              padding: "8px 24px",
              fontFamily: FONT_MONO,
              fontSize: 19,
              fontWeight: 800,
              color: COLORS.yellow,
              letterSpacing: "0.14em",
            }}
          >
            BIAR NGGAK CUMA DENGAR, TAPI NGERTI.
          </div>
        </div>
      </div>

      {/* CENTER SPLIT GRADIENT SCRIM + BOLD TWO-LINE HOOK TYPOGRAPHY */}
      <div
        style={{
          position: "absolute",
          top: 635,
          left: 0,
          width: 1080,
          height: 410,
          background:
            "linear-gradient(to bottom, rgba(11,15,23,0) 0%, rgba(11,15,23,0.90) 38%, rgba(11,15,23,0.96) 58%, rgba(11,15,23,0) 100%)",
          zIndex: 18,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "0 42px",
          boxSizing: "border-box",
          textAlign: "center",
        }}
      >
        {/* Line 1: Huge Bold White Condensed Title */}
        <div
          style={{
            fontFamily: FONT_SANS,
            fontSize: anchorFontSize,
            fontWeight: 800,
            color: COLORS.white,
            lineHeight: 1.06,
            letterSpacing: "-0.02em",
            textTransform: "uppercase",
            textShadow:
              "0 4px 0 #05080F, -3px -3px 0 #05080F, 3px -3px 0 #05080F, -3px 3px 0 #05080F, 3px 3px 0 #05080F, 0 10px 26px rgba(0,0,0,0.95)",
            maxWidth: 990,
            wordBreak: "break-word",
          }}
        >
          {anchorUpper}
        </div>

        {/* Line 2: Bold NF Yellow Punchline Hook */}
        <div
          style={{
            marginTop: 10,
            fontFamily: FONT_SANS,
            fontSize: yellowFontSize,
            fontWeight: 800,
            color: COLORS.yellow,
            lineHeight: 1.15,
            letterSpacing: "-0.01em",
            textTransform: "uppercase",
            textShadow:
              "0 3px 0 #05080F, -2.5px -2.5px 0 #05080F, 2.5px -2.5px 0 #05080F, -2.5px 2.5px 0 #05080F, 2.5px 2.5px 0 #05080F, 0 8px 20px rgba(0,0,0,0.95)",
            maxWidth: 980,
            wordBreak: "break-word",
          }}
        >
          {yellowUpper}
        </div>
      </div>

      {/* Crisp Gold Center Split Hairline on Edges */}
      <div
        style={{
          position: "absolute",
          top: 863,
          left: 0,
          width: 1080,
          height: 4,
          background:
            "linear-gradient(to right, rgba(255,214,0,0.95) 0%, rgba(255,214,0,0.12) 22%, rgba(255,214,0,0.12) 78%, rgba(255,214,0,0.95) 100%)",
          zIndex: 17,
        }}
      />
    </AbsoluteFill>
  );
};
