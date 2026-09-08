import React from "react";
import { Composition } from "remotion";
import { TUTORIAL_DURATION, Tutorial } from "./Tutorial";
import { TutorialAr } from "./TutorialAr";

const COMMON = {
  durationInFrames: TUTORIAL_DURATION,
  fps: 30,
  width: 1920,
  height: 1080,
} as const;

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="DaleelTutorial" component={Tutorial} {...COMMON} />
    <Composition id="DaleelTutorialAr" component={TutorialAr} {...COMMON} />
  </>
);
