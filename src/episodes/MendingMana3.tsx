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
import { MM3_SCENES, MM3_SUBS, MM3_TOTAL_FRAMES } from "./mm3/data";
import {
  Scene1HookDuel,
  Scene2TariffTrap,
  Scene3XrayCalc10kWh,
} from "./mm3/ScenesTop";
import {
  Scene4aCostChart,
  Scene4bFullCharge50kWh,
  Scene5Verdict,
} from "./mm3/ScenesBottom";

type SceneKey = keyof typeof MM3_SCENES;

function getScene(frame: number): { key: SceneKey; localFrame: number; duration: number } {
  const order: SceneKey[] = ["s1", "s2", "s3", "s4a", "s4b", "s5", "outro"];
  for (const k of order) {
    const sc = MM3_SCENES[k];
    if (frame >= sc.start && frame < sc.end) {
      return { key: k, localFrame: frame - sc.start, duration: sc.end - sc.start };
    }
  }
  const last = MM3_SCENES.outro;
  return { key: "outro", localFrame: frame - last.start, duration: last.end - last.start };
}

export const MendingMana3: React.FC = () => {
  const frame = useCurrentFrame();
  const { key, localFrame, duration } = getScene(frame);

  const isXray = key === "s3";
  const isOutro = key === "outro";

  const topTags: Record<SceneKey, string | undefined> = {
    s1: "DUEL BIAYA EV • RUMAH vs SPKLU",
    s2: "TARIF LISTRIK & BIAYA LAYANAN",
    s3: "MODE X-RAY • NGECAS NANGGUNG 10 kWh",
    s4a: "ADU BIAYA PER KILOMETER",
    s4b: "SIMULASI SPKLU • ISI PENUH 50 kWh",
    s5: "KESIMPULAN • MENDING MANA?",
    outro: undefined,
  };

  return (
    <AbsoluteFill style={{ width: 1080, height: 1920, overflow: "hidden" }}>
      {/* Master Finfluencer VO + Synced Procedural SFX */}
      <Audio src={staticFile("mm3/audio_mixed.wav")} />

      {/* Ngerti Finansial Signature BGM (auto-ducked under VO, lifts on Outro) */}
      <SignatureBGM
        outroStartFrame={MM3_SCENES.outro.start}
        totalFrames={MM3_TOTAL_FRAMES}
        baseVolume={0.11}
      />

      {/* Editorial Grid Background (Pure White or Deep Navy X-RAY) */}
      <GridBackground xray={isXray} />

      {/* Persistent MENDING MANA #3 Editorial Top Bar */}
      <EditorialHeader
        seriesType="mending-mana"
        seriesTitle="MENDING MANA #3"
        caseTitle="CAS RUMAH vs SPKLU"
        xray={isXray}
        hideHeader={isOutro}
        topTag={topTags[key]}
      />

      {/* Active Editorial Scene */}
      <EditorialScene
        localFrame={localFrame}
        duration={duration}
        direction={key === "outro" ? "zoom" : key === "s3" ? "left" : "up"}
      >
        {key === "s1" && <Scene1HookDuel localFrame={localFrame} />}
        {key === "s2" && <Scene2TariffTrap localFrame={localFrame} />}
        {key === "s3" && <Scene3XrayCalc10kWh localFrame={localFrame} />}
        {key === "s4a" && <Scene4aCostChart localFrame={localFrame} />}
        {key === "s4b" && <Scene4bFullCharge50kWh localFrame={localFrame} />}
        {key === "s5" && <Scene5Verdict localFrame={localFrame} />}
        {key === "outro" && (
          <div style={{ position: "absolute", inset: 0, transform: "translateY(-95px)" }}>
            <NFOutro
              seriesType="mending-mana"
              seriesBadge="MENDING MANA #3 • VERDICT"
              localFrame={localFrame}
              tagline="HITUNG DULU SEBELUM BELI"
              ctaLine1="Kalau lo, tim mana?"
              ctaLine2="CAS RUMAH atau SPKLU? KOMEN ↓"
            />
          </div>
        )}
      </EditorialScene>

      {/* Bold Keyword-Highlighted Editorial Subtitle Bar */}
      <SubtitleBar subtitles={MM3_SUBS} xray={isXray} />
    </AbsoluteFill>
  );
};
