import React from "react";
import { Composition } from "remotion";
import { TemplateDemo } from "./episodes/TemplateDemo";
import { MendingMana1 } from "./episodes/MendingMana1";
import { MendingMana3 } from "./episodes/MendingMana3";
import { Jebakan2 } from "./episodes/Jebakan2";
import { AutoEpisode, DEFAULT_AUTO_EPISODE_PROPS } from "./episodes/AutoEpisode";
import { AutoCover, DEFAULT_AUTO_COVER_PROPS } from "./episodes/AutoCover";
import { CoverPosters } from "./episodes/CoverPosters";
import { BongkarBisnisReference, DEFAULT_BB_REFERENCE_PROPS } from "./episodes/BongkarBisnisReference";
import { ClipEpisode, DEFAULT_CLIP_EPISODE_PROPS } from "./episodes/ClipEpisode";
import { ClipCover, DEFAULT_CLIP_COVER_PROPS } from "./episodes/ClipCover";
import { MM1_TOTAL_FRAMES } from "./episodes/mm1/data";
import { MM3_TOTAL_FRAMES } from "./episodes/mm3/data";
import { JB2_TOTAL_FRAMES } from "./episodes/jb2/data";
import { VIDEO } from "./shared/theme";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="TemplateDemo"
        component={TemplateDemo}
        durationInFrames={180}
        fps={VIDEO.fps}
        width={VIDEO.width}
        height={VIDEO.height}
      />
      <Composition
        id="MendingMana1"
        component={MendingMana1}
        durationInFrames={MM1_TOTAL_FRAMES}
        fps={VIDEO.fps}
        width={VIDEO.width}
        height={VIDEO.height}
      />
      <Composition
        id="Jebakan2"
        component={Jebakan2}
        durationInFrames={JB2_TOTAL_FRAMES}
        fps={VIDEO.fps}
        width={VIDEO.width}
        height={VIDEO.height}
      />
      <Composition
        id="MendingMana3"
        component={MendingMana3}
        durationInFrames={MM3_TOTAL_FRAMES}
        fps={VIDEO.fps}
        width={VIDEO.width}
        height={VIDEO.height}
      />
      <Composition
        id="AutoEpisode"
        component={AutoEpisode}
        durationInFrames={DEFAULT_AUTO_EPISODE_PROPS.totalFrames}
        fps={VIDEO.fps}
        width={VIDEO.width}
        height={VIDEO.height}
        defaultProps={DEFAULT_AUTO_EPISODE_PROPS}
        calculateMetadata={({ props }) => ({
          durationInFrames: Math.max(90, Number(props.totalFrames || 900)),
        })}
      />
      <Composition
        id="AutoCover"
        component={AutoCover}
        durationInFrames={1}
        fps={VIDEO.fps}
        width={VIDEO.width}
        height={VIDEO.height}
        defaultProps={DEFAULT_AUTO_COVER_PROPS}
      />
      <Composition
        id="CoverPosters"
        component={CoverPosters}
        durationInFrames={5}
        fps={VIDEO.fps}
        width={VIDEO.width}
        height={VIDEO.height}
      />
      <Composition
        id="BongkarBisnisReference"
        component={BongkarBisnisReference}
        durationInFrames={DEFAULT_BB_REFERENCE_PROPS.totalFrames}
        fps={VIDEO.fps}
        width={VIDEO.width}
        height={VIDEO.height}
        defaultProps={DEFAULT_BB_REFERENCE_PROPS}
      />
      <Composition
        id="ClipEpisode"
        component={ClipEpisode}
        durationInFrames={DEFAULT_CLIP_EPISODE_PROPS.totalFrames}
        fps={VIDEO.fps}
        width={VIDEO.width}
        height={VIDEO.height}
        defaultProps={DEFAULT_CLIP_EPISODE_PROPS}
        calculateMetadata={({ props }) => ({
          durationInFrames: Math.max(120, Number(props.totalFrames || 555)),
        })}
      />
      <Composition
        id="ClipCover"
        component={ClipCover}
        durationInFrames={1}
        fps={VIDEO.fps}
        width={VIDEO.width}
        height={VIDEO.height}
        defaultProps={DEFAULT_CLIP_COVER_PROPS}
      />
    </>
  );
};
