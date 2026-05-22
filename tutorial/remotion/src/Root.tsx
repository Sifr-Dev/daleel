import React from "react";
import { Composition } from "remotion";
import { TUTORIAL_DURATION, Tutorial } from "./Tutorial";

export const RemotionRoot: React.FC = () => (
  <Composition
    id="DaleelTutorial"
    component={Tutorial}
    durationInFrames={TUTORIAL_DURATION}
    fps={30}
    width={1920}
    height={1080}
  />
);
