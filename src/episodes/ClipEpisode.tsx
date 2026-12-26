import React from "react";
import {
  AbsoluteFill,
  Audio,
  Img,
  OffthreadVideo,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  GridBackground,
  NFLogoBadge,
  SignatureBGM,
  SubtitleBar,
} from "../shared/EditorialChrome";
import { NFOutro } from "../shared/EditorialElements";
import { ReactionBadge, TopicIllustration } from "../shared/EditorialIllustrations";
import { COLORS, FONT_MONO, FONT_SANS, SubtitleCue } from "../shared/theme";
import type { ClipCoverStatRow } from "./ClipCover";

export type ClipEpisodeProps = {
  /** Relative path inside `public/` (resolved via `staticFile(videoFile)`), optional for static studio previews */
  videoFile?: string;
  /** Optional contextual photo relative to `public/` rendered with slow zoom on bottom half */
  bottomImageFile?: string;
  /** Legacy flag kept for metadata compatibility; split-screen supports both 16:9 & 9:16 cleanly */
  isLandscape?: boolean;
  /** Duration of the main trimmed source clip in frames */
  clipDurationFrames: number;
  /** Frame where mandatory NFOutro starts (typically equals clipDurationFrames) */
  outroStartFrame: number;
  /** Total composition frames (clipDurationFrames + 105 frames = +3.5s outro) */
  totalFrames: number;
  /** Brand header tag, e.g. "NGERTI SAHAM • CLIP" */
  topSeriesTag: string;
  /** Short bold uppercase subject anchor on center seam, e.g. "PROBABILITAS SAHAM" */
  topicAnchor?: string;
  /** Main yellow hook banner headline across split seam (rendered at 0.0s!) */
  hookHeadline: string;
  /** Optional top corner accent pill, e.g. "WAJIB CATAT!" */
  hookAccent?: string;
  /** Transformative mid-clip analytical takeaway popup text */
  insightText: string;
  /** Frame when mid-clip NF analytical insight card pops in */
  insightStartFrame: number;
  /** How many frames the mid-clip insight card stays visible */
  insightDurationFrames: number;
  /** Optional financial comparison/data rows displayed on bottom half */
  bottomStats?: ClipCoverStatRow[];
  /** Topic illustration key from EditorialIllustrations */
  illustration: string;
  /** Expressive reaction icon from EditorialIllustrations */
  reactionIcon: string;
  /** Timed highlighted subtitles */
  subtitles: SubtitleCue[];
  /** Mandatory Outro CTA lines */
  outroCtaLine1: string;
  outroCtaLine2: string;
  /** Optional relative path inside `public/` for generated Indonesian Outro TTS CTA WAV */
  outroAudioFile?: string;
};

export const DEFAULT_CLIP_EPISODE_PROPS: ClipEpisodeProps = {
  videoFile: "",
  bottomImageFile: "ref_props/stamp_coins.jpg",
  isLandscape: true,
  clipDurationFrames: 450,
  outroStartFrame: 450,
  totalFrames: 555,
  topSeriesTag: "NGERTI SAHAM • CLIP",
  topicAnchor: "PROBABILITAS SAHAM",
  hookHeadline: "MASUK TANPA HITUNG RISIKO? INI AKIBATNYA!",
  hookAccent: "WAJIB CATAT!",
  insightText:
    "Investor pro selalu hitung Risk/Reward & batas rugi maksimal sebelum klik beli.",
  insightStartFrame: 150,
  insightDurationFrames: 180,
  bottomStats: [
    { label: "Masuk Asal FOMO", value: "-35% RUNGKAD" },
    { label: "Hitung Risk/Reward", value: "+18% KONSISTEN", highlight: true },
  ],
  illustration: "stock_invest",
  reactionIcon: "idea",
  subtitles: [
    {
      start: 10,
      end: 95,
      text: "Kebanyakan pemula masuk {{saham}} tanpa paham risiko.",
    },
    {
      start: 100,
      end: 210,
      text: "Begitu harga [[turun 15%]], langsung panik cut loss!",
    },
    {
      start: 215,
      end: 340,
      text: "Kuncinya jaga <<modal inti>> dulu baru kejar cuan.",
    },
  ],
  outroCtaLine1: "Setuju atau punya pengalaman beda?",
  outroCtaLine2: "KOMEN DI BAWAH ↓",
  outroAudioFile: "",
};

/**
 * Ngerti Finansial Split-Screen Podcast Clipper Composition (SOP v2.1)
 * Matches high-CTR split-screen Shorts visual architecture:
 * - Top 45% (y=0..865): Live Podcast Speaker Clip (face-centered crop for 16:9 & 9:16)
 * - Center Split Seam (y~700..960): Bold White Topic Anchor + Bold NF Yellow Hook Headline
 * - Bottom 55% (y=865..1920): Contextual B-Roll / Finance Stage + Data Card / Analisa NF Card + Subtitles
 * - Final 3.5s: Mandatory NFOutro CTA + Official Logo
 */
export const ClipEpisode: React.FC<ClipEpisodeProps> = (rawProps) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const props = {
    ...DEFAULT_CLIP_EPISODE_PROPS,
    ...rawProps,
  };

  const clipFrames = Math.max(90, props.clipDurationFrames || 450);
  const outroStart = Math.max(90, props.outroStartFrame || clipFrames);
  const totalFrames = Math.max(outroStart + 90, props.totalFrames || outroStart + 105);
  const resolvedVideoSrc = props.videoFile ? staticFile(props.videoFile) : "";

  const anchorText = String(props.topicAnchor || props.topSeriesTag || "NGERTI FINANSIAL").toUpperCase();
  const yellowText = String(props.hookHeadline || "").toUpperCase();

  const anchorFontSize =
    anchorText.length > 20 ? 58 : anchorText.length > 14 ? 68 : 78;
  const yellowFontSize =
    yellowText.length > 56 ? 34 : yellowText.length > 38 ? 40 : 46;

  const hookEnter = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 185 },
  });

  const bottomZoom = interpolate(frame, [0, clipFrames], [1.0, 1.08], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const isInsightActive =
    Boolean(props.insightText) &&
    frame >= props.insightStartFrame &&
    frame < props.insightStartFrame + props.insightDurationFrames &&
    frame < outroStart - 6;

  const insightLocal = Math.max(0, frame - props.insightStartFrame);
  const insightEnter = spring({
    frame: insightLocal,
    fps,
    config: { damping: 16, stiffness: 175 },
  });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.dark, overflow: "hidden" }}>
      {/* Subtle NF BGM bed across clip + gentle outro swell */}
      <SignatureBGM
        outroStartFrame={outroStart}
        totalFrames={totalFrames}
        baseVolume={0.032}
      />

      {/* MAIN SPLIT-SCREEN TRANSFORMED CLIP SECTION */}
      <Sequence from={0} durationInFrames={outroStart}>
        <AbsoluteFill style={{ backgroundColor: COLORS.dark, overflow: "hidden" }}>
          {/* TOP HALF (45%, y=0..865): LIVE SPEAKER PODCAST CLIP */}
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
            {resolvedVideoSrc ? (
              <OffthreadVideo
                src={resolvedVideoSrc}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "center 22%",
                }}
              />
            ) : (
              <div
                style={{
                  width: "100%",
                  height: "100%",
                  position: "relative",
                  background:
                    "linear-gradient(155deg, #102D49 0%, #0A1E33 65%, #061220 100%)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <GridBackground xray />
                <svg viewBox="-115 -95 230 190" style={{ width: 250, height: 205, zIndex: 4 }}>
                  <TopicIllustration type="camera_studio" xray scale={1.15} />
                </svg>
              </div>
            )}

            {/* Compact Top-Right NF Brand Pill (y=268 sits safely inside Shorts 3:4 grid & away from YT player bar) */}
            <div
              style={{
                position: "absolute",
                top: 268,
                right: 28,
                zIndex: 25,
                display: "flex",
                alignItems: "center",
                gap: 10,
                backgroundColor: "rgba(11,15,23,0.88)",
                border: `2.5px solid ${COLORS.yellow}`,
                borderRadius: 999,
                padding: "5px 16px 5px 6px",
                boxShadow: "0 4px 16px rgba(0,0,0,0.55)",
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
                {props.topSeriesTag || "NGERTI SAHAM • CLIP"}
              </span>
            </div>
          </div>

          {/* BOTTOM HALF (55%, y=865..1920): CONTEXTUAL VISUAL + DATA / INSIGHT */}
          <div
            style={{
              position: "absolute",
              top: 865,
              left: 0,
              width: 1080,
              height: 1055,
              overflow: "hidden",
              backgroundColor: COLORS.xrayBg,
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
                  filter: "brightness(0.42) contrast(1.08)",
                  transform: `scale(${bottomZoom})`,
                }}
              />
            ) : null}

            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "radial-gradient(circle at 50% 42%, rgba(56,189,248,0.16) 0%, rgba(6,24,44,0.88) 76%)",
              }}
            />

            {/* Visual Content Stage above Subtitle safe zone */}
            <div
              style={{
                position: "relative",
                zIndex: 10,
                padding: "160px 44px 260px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 18,
              }}
            >
              {isInsightActive ? (
                /* Mid-clip Transformative NF Analisa Card */
                <div
                  style={{
                    width: "100%",
                    maxWidth: 960,
                    backgroundColor: "rgba(255,255,255,0.97)",
                    border: `4px solid ${COLORS.dark}`,
                    borderRadius: 24,
                    padding: "22px 28px",
                    boxShadow: "0 10px 0 #05080F, 0 24px 48px rgba(0,0,0,0.55)",
                    display: "flex",
                    alignItems: "center",
                    gap: 20,
                    opacity: insightEnter,
                    transform: `translateY(${interpolate(insightEnter, [0, 1], [24, 0])}px) scale(${interpolate(insightEnter, [0, 1], [0.96, 1])})`,
                    boxSizing: "border-box",
                  }}
                >
                  <div
                    style={{
                      width: 132,
                      height: 112,
                      borderRadius: 18,
                      backgroundColor: "#F1F5F9",
                      border: `2.5px solid ${COLORS.dark}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <svg viewBox="-115 -95 230 190" style={{ width: 120, height: 100 }}>
                      <TopicIllustration type={props.illustration || "stock_invest"} />
                    </svg>
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div
                      style={{
                        display: "inline-block",
                        backgroundColor: COLORS.yellow,
                        color: COLORS.dark,
                        border: `2px solid ${COLORS.dark}`,
                        borderRadius: 8,
                        padding: "4px 14px",
                        fontFamily: FONT_MONO,
                        fontSize: 17,
                        fontWeight: 800,
                        letterSpacing: "0.08em",
                        marginBottom: 8,
                      }}
                    >
                      ANALISA NGERTI FINANSIAL
                    </div>
                    <div
                      style={{
                        fontFamily: FONT_SANS,
                        fontSize: props.insightText.length > 85 ? 25 : 29,
                        fontWeight: 800,
                        color: COLORS.dark,
                        lineHeight: 1.24,
                        wordBreak: "break-word",
                      }}
                    >
                      {props.insightText}
                    </div>
                  </div>
                </div>
              ) : (
                /* Default Opening/Visual Stage: Topic Illustration + Comparison Data Card */
                <>
                  <div
                    style={{
                      backgroundColor: "rgba(255,255,255,0.96)",
                      border: `3.5px solid ${COLORS.dark}`,
                      borderRadius: 24,
                      padding: "14px 22px",
                      boxShadow: "0 8px 0 #05080F, 0 18px 36px rgba(0,0,0,0.5)",
                      display: "flex",
                      alignItems: "center",
                      gap: 14,
                    }}
                  >
                    <svg viewBox="-115 -95 230 190" style={{ width: 175, height: 145 }}>
                      <TopicIllustration type={props.illustration || "stock_invest"} />
                    </svg>
                    <svg viewBox="-46 -46 92 92" style={{ width: 78, height: 78 }}>
                      <ReactionBadge type={props.reactionIcon || "idea"} x={0} y={0} />
                    </svg>
                  </div>

                  {props.bottomStats && props.bottomStats.length > 0 && (
                    <div
                      style={{
                        width: "100%",
                        maxWidth: 880,
                        backgroundColor: "rgba(11,15,23,0.94)",
                        border: `3px solid ${COLORS.xrayCyan}`,
                        borderRadius: 20,
                        padding: "14px 22px",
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
                              fontSize: 25,
                              fontWeight: 800,
                              color: row.highlight ? COLORS.dark : COLORS.white,
                            }}
                          >
                            {row.label}
                          </span>
                          <span
                            style={{
                              fontFamily: FONT_MONO,
                              fontSize: 24,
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
                </>
              )}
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
              zIndex: 22,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              padding: "0 42px",
              boxSizing: "border-box",
              textAlign: "center",
              transform: `scale(${interpolate(hookEnter, [0, 1], [0.96, 1])})`,
            }}
          >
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
              {anchorText}
            </div>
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
              {yellowText}
            </div>
          </div>

          {/* Crisp Gold Edge Split Accent */}
          <div
            style={{
              position: "absolute",
              top: 863,
              left: 0,
              width: 1080,
              height: 4,
              background:
                "linear-gradient(to right, rgba(255,214,0,0.95) 0%, rgba(255,214,0,0.12) 22%, rgba(255,214,0,0.12) 78%, rgba(255,214,0,0.95) 100%)",
              zIndex: 20,
            }}
          />

          {/* BOLD HIGHLIGHTED SUBTITLES (Placed cleanly over bottom visual below data card) */}
          <SubtitleBar subtitles={props.subtitles || []} xray />
        </AbsoluteFill>
      </Sequence>

      {/* MANDATORY NGERTI FINANSIAL OUTRO CTA (Final 3.5s) */}
      <Sequence from={outroStart} durationInFrames={Math.max(60, totalFrames - outroStart)}>
        <AbsoluteFill>
          <GridBackground />
          {props.outroAudioFile ? (
            <Audio src={staticFile(props.outroAudioFile)} volume={0.95} />
          ) : null}
          <NFOutro
            seriesType="jebakan"
            seriesBadge={props.topSeriesTag || "NGERTI SAHAM • CLIP"}
            localFrame={Math.max(0, frame - outroStart)}
            ctaLine1={props.outroCtaLine1 || "Setuju atau punya pendapat beda?"}
            ctaLine2={props.outroCtaLine2 || "KOMEN DI BAWAH ↓"}
          />
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
