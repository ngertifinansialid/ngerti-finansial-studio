import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import {
  EditorialHeader,
  EditorialScene,
  GridBackground,
  SignatureBGM,
  SubtitleBar,
} from "../shared/EditorialChrome";
import { NFOutro } from "../shared/EditorialElements";
import { MM1_SCENES, MM1_SUBS, MM1_TOTAL_FRAMES } from "./mm1/data";
import {
  Scene1Jabodetabek,
  Scene2PriceChart,
  Scene3XrayHybrid,
} from "./mm1/ScenesTop";
import {
  Scene4DailyCalc,
  Scene5TrapsToll,
  Scene5Verdict,
} from "./mm1/ScenesBottom";

type SceneKey = keyof typeof MM1_SCENES;

function getScene(frame: number): { key: SceneKey; localFrame: number; duration: number } {
  const order: SceneKey[] = ["s1", "s2", "s3", "s4", "s5a", "s5b", "outro"];
  for (const k of order) {
    const sc = MM1_SCENES[k];
    if (frame >= sc.start && frame < sc.end) {
      return { key: k, localFrame: frame - sc.start, duration: sc.end - sc.start };
    }
  }
  const last = MM1_SCENES.outro;
  return { key: "outro", localFrame: frame - last.start, duration: last.end - last.start };
}

export const MendingMana1: React.FC = () => {
  const frame = useCurrentFrame();
  const { key, localFrame, duration } = getScene(frame);

  const isXray = key === "s3";
  const isOutro = key === "outro";

  const topTags: Record<SceneKey, string | undefined> = {
    s1: "DEPOK – THAMRIN • 70 KM PP",
    s2: "HARGA OTR • TIPE TERENDAH",
    s3: "MODE X-RAY • HEV vs PHEV",
    s4: "BIAYA HARIAN • MACET 70 KM",
    s5a: "BIAYA TOL & JEBAKAN FITUR",
    s5b: "KESIMPULAN • 5 TAHUN",
    outro: undefined,
  };

  return (
    <AbsoluteFill style={{ width: 1080, height: 1920, overflow: "hidden" }}>
      {/* Master Finfluencer VO + Synced Procedural SFX */}
      <Audio src={staticFile("mm1/audio_mixed.wav")} />

      {/* Ngerti Finansial Signature BGM (auto-ducked under VO, lifts on Outro) */}
      <SignatureBGM
        outroStartFrame={MM1_SCENES.outro.start}
        totalFrames={MM1_TOTAL_FRAMES}
        baseVolume={0.10}
      />

      {/* Editorial Grid Background (White or Deep Navy X-RAY) */}
      <GridBackground xray={isXray} />

      {/* Persistent MENDING MANA #1 Header */}
      <EditorialHeader
        seriesType="mending-mana"
        seriesTitle="MENDING MANA #1"
        caseTitle="ZENIX HV vs M6 DM"
        xray={isXray}
        hideHeader={isOutro}
        topTag={topTags[key]}
      />

      {/* Active Scene with subtle editorial motion */}
      <EditorialScene
        localFrame={localFrame}
        duration={duration}
        direction={key === "outro" ? "zoom" : key === "s3" ? "left" : "up"}
      >
        {key === "s1" && <Scene1Jabodetabek localFrame={localFrame} />}
        {key === "s2" && <Scene2PriceChart localFrame={localFrame} />}
        {key === "s3" && <Scene3XrayHybrid localFrame={localFrame} />}
        {key === "s4" && <Scene4DailyCalc localFrame={localFrame} />}
        {key === "s5a" && <Scene5TrapsToll localFrame={localFrame} />}
        {key === "s5b" && <Scene5Verdict localFrame={localFrame} />}
        {key === "outro" && (
          <NFOutro
            seriesType="mending-mana"
            seriesBadge="MENDING MANA #1 • VERDICT"
            localFrame={localFrame}
            ctaLine1="Kalau lo, tim mana?"
            ctaLine2="KOMEN, MENDING MANA? ↓"
          />
        )}
      </EditorialScene>

      {/* Keyword-highlighted Editorial Subtitle Bar */}
      {!isOutro && <SubtitleBar subtitles={MM1_SUBS} xray={isXray} />}
    </AbsoluteFill>
  );
};
