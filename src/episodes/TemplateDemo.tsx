import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { SubtitleCue } from "../shared/theme";
import {
  EditorialHeader,
  EditorialScene,
  GridBackground,
  SignatureBGM,
  SubtitleBar,
} from "../shared/EditorialChrome";
import { NFOutro, RedStampSvg, SourceCardSvg } from "../shared/EditorialElements";

const DEMO_SUBS: SubtitleCue[] = [
  { start: 0, end: 90, text: "Harga {{Rp99rb}} kerasa jauh lebih <<murah>> dari [[Rp100rb]]." },
];

export const TemplateDemo: React.FC = () => {
  const frame = useCurrentFrame();
  const isOutro = frame >= 90;

  return (
    <AbsoluteFill style={{ width: 1080, height: 1920, overflow: "hidden" }}>
      <SignatureBGM outroStartFrame={90} totalFrames={180} />
      <GridBackground xray={false} />
      <EditorialHeader
        seriesTitle="JEBAKAN #2"
        caseTitle="TEMPLATE STUDIO"
        hideHeader={isOutro}
        topTag="PREVIEW • REUSABLE ENGINE"
      />

      {!isOutro ? (
        <EditorialScene localFrame={frame} duration={90} direction="up">
          <svg viewBox="0 0 1080 1920" style={{ width: "100%", height: "100%" }}>
            <SourceCardSvg
              header="NGERTI FINANSIAL • STUDIO ENGINE v2"
              quote="“1x Bundle Preview • Auto Highlight • Signature BGM”"
              localFrame={frame}
            />
            <RedStampSvg
              x={540}
              y={960}
              text="SIAP PRODUKSI"
              startFrame={20}
              localFrame={frame}
              width={560}
              fontSize={54}
            />
          </svg>
        </EditorialScene>
      ) : (
        <EditorialScene localFrame={frame - 90} duration={90} direction="zoom">
          <NFOutro seriesBadge="JEBAKAN #2 • SIAP GAS" localFrame={frame - 90} />
        </EditorialScene>
      )}

      {!isOutro && <SubtitleBar subtitles={DEMO_SUBS} />}
    </AbsoluteFill>
  );
};
