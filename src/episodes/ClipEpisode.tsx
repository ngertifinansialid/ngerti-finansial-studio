import React from "react";
import {
  AbsoluteFill,
  Audio,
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

export type ClipEpisodeProps = {
  /** Relative path inside `public/` (resolved via `staticFile(videoFile)`), optional for static studio previews */
  videoFile?: string;
  /** True for 16:9 / horizontal source videos; renders blur-fill backdrop + framed 16:9 cinema box */
  isLandscape: boolean;
  /** Duration of the main trimmed source clip in frames */
  clipDurationFrames: number;
  /** Frame where mandatory NFOutro starts (typically equals clipDurationFrames) */
  outroStartFrame: number;
  /** Total composition frames (clipDurationFrames + 105 frames = +3.5s outro) */
  totalFrames: number;
  /** Brand header tag, e.g. "NGERTI SAHAM • CLIP" */
  topSeriesTag: string;
  /** Main top hook banner headline (rendered immediately at frame 0, punchy & <= 65 chars) */
  hookHeadline: string;
  /** Highlight badge text above/beside hook headline, e.g. "FAKTA PAHIT!" */
  hookAccent: string;
  /** Transformative mid-clip analytical takeaway popup text */
  insightText: string;
  /** Frame when mid-clip NF analytical insight card pops in */
  insightStartFrame: number;
  /** How many frames the mid-clip insight card stays visible */
  insightDurationFrames: number;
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
  isLandscape: true,
  clipDurationFrames: 450,
  outroStartFrame: 450,
  totalFrames: 555,
  topSeriesTag: "NGERTI FINANSIAL • CLIP",
  hookHeadline: "Jangan Asal Masuk Saham Cuma Modal Ikut-Ikutan FOMO!",
  hookAccent: "WAJIB CATAT!",
  insightText:
    "Investor pro selalu hitung Risk/Reward & batas rugi maksimal sebelum klik beli.",
  insightStartFrame: 150,
  insightDurationFrames: 180,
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
 * Ngerti Finansial Clipper Composition (SOP v2.1)
 * Transforms external landscape (16:9) or vertical (9:16) finance clips into
 * transformative, branded YouTube Shorts with 0.0s immediate Hook banner,
 * mid-clip NF analytical insight + illustration popup, highlighted subtitles,
 * subtle BGM continuity, and mandatory NFOutro CTA.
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

  const hookEnter = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 180 },
  });
  const hookY = interpolate(hookEnter, [0, 1], [-18, 0]);

  const hookFontSize =
    props.hookHeadline.length > 62 ? 33 : props.hookHeadline.length > 46 ? 37 : 42;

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
    <AbsoluteFill style={{ backgroundColor: COLORS.xrayBg, overflow: "hidden" }}>
      {/* Subtle NF BGM bed across clip + gentle outro swell */}
      <SignatureBGM
        outroStartFrame={outroStart}
        totalFrames={totalFrames}
        baseVolume={0.032}
      />

      {/* MAIN TRANSFORMED CLIP SECTION */}
      <Sequence from={0} durationInFrames={outroStart}>
        <AbsoluteFill style={{ backgroundColor: COLORS.xrayBg, overflow: "hidden" }}>
          <GridBackground xray />

          {/* VIDEO LAYER */}
          {props.isLandscape ? (
            <>
              {/* Ambient blurred backdrop so 16:9 clip feels cinematic on 9:16 */}
              {resolvedVideoSrc ? (
                <AbsoluteFill
                  style={{
                    filter: "blur(28px) brightness(0.28) saturate(1.15)",
                    transform: "scale(1.18)",
                  }}
                >
                  <OffthreadVideo
                    src={resolvedVideoSrc}
                    muted
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </AbsoluteFill>
              ) : (
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "radial-gradient(circle at 50% 42%, rgba(56,189,248,0.18), rgba(6,24,44,0.92) 72%)",
                  }}
                />
              )}

              {/* Crisp Framed 16:9 Player Window */}
              <div
                style={{
                  position: "absolute",
                  top: 404,
                  left: 36,
                  width: 1008,
                  height: 567,
                  borderRadius: 24,
                  overflow: "hidden",
                  border: `4px solid ${COLORS.yellow}`,
                  backgroundColor: COLORS.dark,
                  boxShadow:
                    "0 12px 0 #05080F, 0 28px 60px rgba(0,0,0,0.65)",
                  zIndex: 8,
                }}
              >
                {resolvedVideoSrc ? (
                  <OffthreadVideo
                    src={resolvedVideoSrc}
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                ) : (
                  <div
                    style={{
                      width: "100%",
                      height: "100%",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      background:
                        "linear-gradient(135deg, #0B1B30 0%, #06182C 100%)",
                      gap: 12,
                    }}
                  >
                    <svg viewBox="-115 -95 230 190" style={{ width: 220, height: 180 }}>
                      <TopicIllustration type={props.illustration} xray />
                    </svg>
                    <div
                      style={{
                        fontFamily: FONT_MONO,
                        fontSize: 20,
                        fontWeight: 800,
                        color: COLORS.xrayCyan,
                        letterSpacing: "0.14em",
                      }}
                    >
                      16:9 SOURCE CLIP PREVIEW
                    </div>
                  </div>
                )}

                {/* Subtle corner watermark inside 16:9 frame */}
                <div
                  style={{
                    position: "absolute",
                    top: 16,
                    left: 16,
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    backgroundColor: "rgba(6,24,44,0.88)",
                    border: `2px solid ${COLORS.xrayCyan}`,
                    borderRadius: 999,
                    padding: "6px 14px",
                  }}
                >
                  <div
                    style={{
                      width: 10,
                      height: 10,
                      borderRadius: "50%",
                      backgroundColor: COLORS.red,
                    }}
                  />
                  <span
                    style={{
                      fontFamily: FONT_MONO,
                      fontSize: 16,
                      fontWeight: 800,
                      color: COLORS.white,
                      letterSpacing: "0.08em",
                    }}
                  >
                    NGERTI FINANSIAL
                  </span>
                </div>
              </div>
            </>
          ) : (
            <>
              {/* 9:16 Vertical Full-Bleed Source Clip */}
              {resolvedVideoSrc ? (
                <AbsoluteFill>
                  <OffthreadVideo
                    src={resolvedVideoSrc}
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </AbsoluteFill>
              ) : (
                <AbsoluteFill
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg viewBox="-115 -95 230 190" style={{ width: 320, height: 260 }}>
                    <TopicIllustration type={props.illustration} xray scale={1.3} />
                  </svg>
                </AbsoluteFill>
              )}

              {/* Readability Top & Bottom Gradient Scrims */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(to bottom, rgba(6,24,44,0.90) 0%, rgba(6,24,44,0.52) 19%, rgba(6,24,44,0) 32%, rgba(6,24,44,0) 70%, rgba(6,24,44,0.86) 100%)",
                  pointerEvents: "none",
                  zIndex: 6,
                }}
              />
            </>
          )}

          {/* TOP BRAND & HOOK HEADER (0.0s Immediate Safe Zone: y=46..365px) */}
          <div
            style={{
              position: "absolute",
              top: 48,
              left: 36,
              right: 36,
              zIndex: 20,
              display: "flex",
              flexDirection: "column",
              gap: 16,
              transform: `translateY(${hookY}px)`,
            }}
          >
            {/* Brand Pill Row */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 12,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <NFLogoBadge size={54} xray />
                <div
                  style={{
                    backgroundColor: COLORS.yellow,
                    color: COLORS.dark,
                    border: `2.5px solid ${COLORS.dark}`,
                    borderRadius: 999,
                    padding: "7px 18px",
                    fontFamily: FONT_MONO,
                    fontSize: 19,
                    fontWeight: 800,
                    letterSpacing: "0.08em",
                    boxShadow: "0 4px 0 #05080F",
                  }}
                >
                  {props.topSeriesTag}
                </div>
              </div>

              <div
                style={{
                  backgroundColor: COLORS.red,
                  color: COLORS.white,
                  border: `2.5px solid ${COLORS.white}`,
                  borderRadius: 12,
                  padding: "7px 16px",
                  fontFamily: FONT_MONO,
                  fontSize: 18,
                  fontWeight: 800,
                  letterSpacing: "0.08em",
                  boxShadow: "0 4px 0 #05080F",
                  flexShrink: 0,
                }}
              >
                {props.hookAccent || "WAJIB TAU!"}
              </div>
            </div>

            {/* Bounded Top Hook Card (zero-overflow flex/clamp box) */}
            <div
              style={{
                backgroundColor: "rgba(11,15,23,0.94)",
                border: `3px solid ${COLORS.xrayCyan}`,
                borderLeft: `12px solid ${COLORS.yellow}`,
                borderRadius: 18,
                padding: "18px 24px",
                boxShadow:
                  "0 8px 0 rgba(5,8,15,0.85), 0 18px 36px rgba(0,0,0,0.45)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 16,
                maxHeight: 190,
                overflow: "hidden",
                boxSizing: "border-box",
              }}
            >
              <div
                style={{
                  fontFamily: FONT_SANS,
                  fontSize: hookFontSize,
                  fontWeight: 800,
                  color: COLORS.white,
                  lineHeight: 1.18,
                  letterSpacing: "-0.015em",
                  wordBreak: "break-word",
                  flex: 1,
                }}
              >
                {props.hookHeadline}
              </div>

              {/* Expressive animated badge inside top card */}
              <div style={{ width: 72, height: 72, flexShrink: 0 }}>
                <svg viewBox="-46 -46 92 92" style={{ width: 72, height: 72 }}>
                  <ReactionBadge type={props.reactionIcon || "idea"} x={0} y={0} scale={0.95} />
                </svg>
              </div>
            </div>
          </div>

          {/* TRANSFORMATIVE MID-CLIP NF ANALYTICAL INSIGHT CARD */}
          {isInsightActive && (
            <div
              style={{
                position: "absolute",
                top: props.isLandscape ? 1005 : undefined,
                bottom: props.isLandscape ? undefined : 320,
                left: 36,
                right: 36,
                zIndex: 24,
                opacity: insightEnter,
                transform: `translateY(${interpolate(insightEnter, [0, 1], [24, 0])}px) scale(${interpolate(insightEnter, [0, 1], [0.96, 1])})`,
              }}
            >
              <div
                style={{
                  backgroundColor: "rgba(255,255,255,0.97)",
                  border: `3.5px solid ${COLORS.dark}`,
                  borderRadius: 22,
                  padding: "18px 24px",
                  boxShadow: "0 8px 0 #05080F, 0 22px 44px rgba(0,0,0,0.45)",
                  display: "flex",
                  alignItems: "center",
                  gap: 18,
                  boxSizing: "border-box",
                  maxHeight: 230,
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    width: 112,
                    height: 96,
                    borderRadius: 16,
                    backgroundColor: "#F1F5F9",
                    border: `2.5px solid ${COLORS.dark}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <svg viewBox="-115 -95 230 190" style={{ width: 102, height: 86 }}>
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
                      padding: "3px 12px",
                      fontFamily: FONT_MONO,
                      fontSize: 16,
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
                      fontSize: props.insightText.length > 85 ? 24 : 28,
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
            </div>
          )}

          {/* Landscape Visual Companion Pill before Insight appears (so 16:9 never feels empty below frame) */}
          {props.isLandscape && !isInsightActive && (
            <div
              style={{
                position: "absolute",
                top: 1010,
                left: 36,
                right: 36,
                zIndex: 18,
                display: "flex",
                justifyContent: "center",
              }}
            >
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 14,
                  backgroundColor: "rgba(6,24,44,0.88)",
                  border: `2px solid ${COLORS.xrayCyan}`,
                  borderRadius: 16,
                  padding: "12px 24px",
                  boxShadow: "0 8px 24px rgba(0,0,0,0.35)",
                }}
              >
                <svg viewBox="-115 -95 230 190" style={{ width: 64, height: 54 }}>
                  <TopicIllustration type={props.illustration || "stock_invest"} xray />
                </svg>
                <span
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 20,
                    fontWeight: 800,
                    color: COLORS.xrayGlow,
                    letterSpacing: "0.06em",
                  }}
                >
                  SIMAK POIN PENTINGNYA SAMPAI HABIS ↓
                </span>
              </div>
            </div>
          )}

          {/* BOLD HIGHLIGHTED SUBTITLES (Above Shorts Bottom Safe Margin) */}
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
            seriesBadge={props.topSeriesTag || "NGERTI FINANSIAL • CLIP"}
            localFrame={Math.max(0, frame - outroStart)}
            ctaLine1={props.outroCtaLine1 || "Setuju atau punya pendapat beda?"}
            ctaLine2={props.outroCtaLine2 || "KOMEN DI BAWAH ↓"}
          />
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
