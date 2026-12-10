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
import { JB2_SCENES, JB2_SUBS, JB2_TOTAL_FRAMES } from "./jb2/data";
import {
  Scene1Minimarket,
  Scene2SourceEye,
  Scene3XrayBrain,
} from "./jb2/ScenesTop";
import {
  Scene4aExperiment,
  Scene4bRealExamples,
  Scene5aYearlyCalc,
  Scene5bBuyTwoTrap,
  Scene6Conclusion,
} from "./jb2/ScenesBottom";

type SceneKey = keyof typeof JB2_SCENES;

function getScene(frame: number): { key: SceneKey; localFrame: number; duration: number } {
  const order: SceneKey[] = ["s1", "s2", "s3", "s4a", "s4b", "s5a", "s5b", "s6", "outro"];
  for (const k of order) {
    const sc = JB2_SCENES[k];
    if (frame >= sc.start && frame < sc.end) {
      return { key: k, localFrame: frame - sc.start, duration: sc.end - sc.start };
    }
  }
  const last = JB2_SCENES.outro;
  return { key: "outro", localFrame: frame - last.start, duration: last.end - last.start };
}

export const Jebakan2: React.FC = () => {
  const frame = useCurrentFrame();
  const { key, localFrame, duration } = getScene(frame);

  const isXray = key === "s3";
  const isOutro = key === "outro";

  const topTags: Record<SceneKey, string | undefined> = {
    s1: "OBSERVASI • RAK MINIMARKET",
    s2: "RISET • LEFT-DIGIT EFFECT",
    s3: "MODE X-RAY • CARA OTAK BACA",
    s4a: "BUKTI EKSPERIMEN • 2 KELOMPOK",
    s4b: "CONTOH NYATA • TOKO SEKITAR LO",
    s5a: "HITUNGAN KERUGIAN SETAHUN",
    s5b: "JEBAKAN BARANG GEDE • BELI 2×",
    s6: "KESIMPULAN • CARA ANTI KETIPU",
    outro: undefined,
  };

  return (
    <AbsoluteFill style={{ width: 1080, height: 1920, overflow: "hidden" }}>
      {/* Master Finfluencer VO + Synced Procedural SFX ("ting!", "jeng jeng!", calc, X-ray) */}
      <Audio src={staticFile("jb2/audio_mixed.wav")} />

      {/* Ngerti Finansial Signature BGM (auto-ducked under VO, lifts smoothly on Outro) */}
      <SignatureBGM
        outroStartFrame={JB2_SCENES.outro.start}
        totalFrames={JB2_TOTAL_FRAMES}
        baseVolume={0.11}
      />

      {/* Architectural Grid Background (Pure White or Deep Navy X-RAY) */}
      <GridBackground xray={isXray} />

      {/* Persistent JEBAKAN #2 Editorial Top Header */}
      <EditorialHeader
        seriesType="jebakan"
        seriesTitle="JEBAKAN #2"
        caseTitle="HARGA Rp9.900"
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
        {key === "s1" && <Scene1Minimarket localFrame={localFrame} />}
        {key === "s2" && <Scene2SourceEye localFrame={localFrame} />}
        {key === "s3" && <Scene3XrayBrain localFrame={localFrame} />}
        {key === "s4a" && <Scene4aExperiment localFrame={localFrame} />}
        {key === "s4b" && <Scene4bRealExamples localFrame={localFrame} />}
        {key === "s5a" && <Scene5aYearlyCalc localFrame={localFrame} />}
        {key === "s5b" && <Scene5bBuyTwoTrap localFrame={localFrame} />}
        {key === "s6" && <Scene6Conclusion localFrame={localFrame} />}
        {key === "outro" && (
          <div style={{ position: "absolute", inset: 0, transform: "translateY(-110px)" }}>
            <NFOutro
              seriesType="jebakan"
              seriesBadge="JEBAKAN #2 • TERBONGKAR"
              localFrame={localFrame}
              tagline="TRIK DI BALIK APA YANG LO BELI"
              ctaLine1="LO PERNAH KETIPU HARGA BERAPA?"
              ctaLine2="KOMEN DI BAWAH ↓"
            />
          </div>
        )}
      </EditorialScene>

      {/* Bold Keyword-Highlighted Editorial Subtitle Bar */}
      <SubtitleBar subtitles={JB2_SUBS} xray={isXray} />
    </AbsoluteFill>
  );
};
