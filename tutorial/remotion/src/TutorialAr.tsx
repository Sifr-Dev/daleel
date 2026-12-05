import React from "react";
import { Sequence } from "remotion";
import { INTRO, STEP, DETAILED, TUTORIAL_DURATION } from "./Tutorial";
import { Intro } from "./scenes/ar/Intro";
import { Install } from "./scenes/ar/Install";
import { SetKey } from "./scenes/ar/SetKey";
import { RunCompare } from "./scenes/ar/RunCompare";
import { ReadResults } from "./scenes/ar/ReadResults";
import { RankTracker } from "./scenes/ar/RankTracker";
import { Language } from "./scenes/ar/Language";
import { Tests } from "./scenes/ar/Tests";
import { Deploy } from "./scenes/ar/Deploy";
import { Outro } from "./scenes/ar/Outro";

/** The Arabic cut: same eight steps, Arabic as the primary language. */
export { TUTORIAL_DURATION };

export const TutorialAr: React.FC = () => (
  <>
    <Sequence durationInFrames={INTRO} name="مقدمة">
      <Intro />
    </Sequence>
    <Sequence from={INTRO} durationInFrames={STEP} name="٠١ التثبيت">
      <Install />
    </Sequence>
    <Sequence from={INTRO + STEP} durationInFrames={STEP} name="٠٢ المفتاح">
      <SetKey />
    </Sequence>
    <Sequence from={INTRO + STEP * 2} durationInFrames={STEP} name="٠٣ المقارنة">
      <RunCompare />
    </Sequence>
    <Sequence from={INTRO + STEP * 3} durationInFrames={DETAILED} name="٠٤ النتائج">
      <ReadResults />
    </Sequence>
    <Sequence from={INTRO + STEP * 3 + DETAILED} durationInFrames={DETAILED} name="٠٥ الترتيب">
      <RankTracker />
    </Sequence>
    <Sequence from={INTRO + STEP * 3 + DETAILED * 2} durationInFrames={DETAILED} name="٠٦ اللغة">
      <Language />
    </Sequence>
    <Sequence from={INTRO + STEP * 3 + DETAILED * 3} durationInFrames={DETAILED} name="٠٧ الاختبارات">
      <Tests />
    </Sequence>
    <Sequence from={INTRO + STEP * 3 + DETAILED * 4} durationInFrames={DETAILED} name="٠٨ النشر">
      <Deploy />
    </Sequence>
    <Sequence from={INTRO + STEP * 3 + DETAILED * 5} durationInFrames={STEP} name="الخلاصة">
      <Outro />
    </Sequence>
  </>
);
