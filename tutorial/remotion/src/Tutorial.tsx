import React from "react";
import { Sequence } from "remotion";
import { Intro } from "./scenes/Intro";
import { Install } from "./scenes/Install";
import { SetKey } from "./scenes/SetKey";
import { RunCompare } from "./scenes/RunCompare";
import { ReadResults } from "./scenes/ReadResults";
import { RankTracker } from "./scenes/RankTracker";
import { Language } from "./scenes/Language";
import { Tests } from "./scenes/Tests";
import { Deploy } from "./scenes/Deploy";
import { Outro } from "./scenes/Outro";

export const INTRO = 150;
export const STEP = 150;
export const DETAILED = 165;

export const TUTORIAL_DURATION =
  INTRO + STEP * 3 + DETAILED * 5 + STEP;

export const Tutorial: React.FC = () => (
  <>
    <Sequence durationInFrames={INTRO} name="Intro">
      <Intro />
    </Sequence>
    <Sequence from={INTRO} durationInFrames={STEP} name="01 Install">
      <Install />
    </Sequence>
    <Sequence from={INTRO + STEP} durationInFrames={STEP} name="02 SERPAPI_KEY">
      <SetKey />
    </Sequence>
    <Sequence from={INTRO + STEP * 2} durationInFrames={STEP} name="03 Compare">
      <RunCompare />
    </Sequence>
    <Sequence from={INTRO + STEP * 3} durationInFrames={DETAILED} name="04 Results">
      <ReadResults />
    </Sequence>
    <Sequence
      from={INTRO + STEP * 3 + DETAILED}
      durationInFrames={DETAILED}
      name="05 Rank tracker"
    >
      <RankTracker />
    </Sequence>
    <Sequence
      from={INTRO + STEP * 3 + DETAILED * 2}
      durationInFrames={DETAILED}
      name="06 Language"
    >
      <Language />
    </Sequence>
    <Sequence
      from={INTRO + STEP * 3 + DETAILED * 3}
      durationInFrames={DETAILED}
      name="07 Tests"
    >
      <Tests />
    </Sequence>
    <Sequence
      from={INTRO + STEP * 3 + DETAILED * 4}
      durationInFrames={DETAILED}
      name="08 Deploy"
    >
      <Deploy />
    </Sequence>
    <Sequence
      from={INTRO + STEP * 3 + DETAILED * 5}
      durationInFrames={STEP}
      name="Outro"
    >
      <Outro />
    </Sequence>
  </>
);
