# Daleel Remotion tutorial

Two Remotion videos that explain how to install and use Daleel: the complete
SerpApi application in the parent repository. One cut is English
(`DaleelTutorial`), one is Arabic (`DaleelTutorialAr`). Both cover the same
eight steps and the same code; neither is a tutorial-only demo.

[العربية](README.ar.md)

## What the videos cover

| Step | Scene | What it shows |
| --- | --- | --- |
| Intro | `Intro.tsx` | one Arabic query, four Google markets |
| 01 | `Install.tsx` | clone, `npm install`, project layout |
| 02 | `SetKey.tsx` | `SERPAPI_KEY` and `MONGODB_URI` as secrets |
| 03 | `RunCompare.tsx` | `npm run dev`, four parallel searches |
| 04 | `ReadResults.tsx` | shared vs unique results, ads, local, PAA |
| 05 | `RankTracker.tsx` | `/track`, on-demand checks, history |
| 06 | `Language.tsx` | Arabic/English toggle and Eastern numerals |
| 07 | `Tests.tsx` | `npm test`, typecheck, build, `serpkit` gates |
| 08 | `Deploy.tsx` | Vercel + MongoDB pre-deploy checklist |
| Outro | `Outro.tsx` | recap and links |

Each composition is 1920x1080, 30 fps, 1575 frames (52.5 s). Rendering uses no
secrets and no network. The Arabic cut is RTL and uses Arabic as its primary
language; English remains available in step 06.

## Requirements

- Node 20+
- `npm install` once in this folder

## Preview and render

```
npm install
npm run dev          # Remotion Studio — both compositions
npm run render       # out/daleel-tutorial-en.mp4
npm run render:ar    # out/daleel-tutorial-ar.mp4
npm run render:both  # both files
npm run still        # one English PNG at frame 90
npm run still:ar     # one Arabic PNG at frame 90
npm run typecheck    # tsc --noEmit
```

## Structure

```
src/
  index.ts        calls registerRoot(RemotionRoot)
  Root.tsx        registers both compositions
  Tutorial.tsx    English scene sequence
  TutorialAr.tsx  Arabic scene sequence
  theme.ts        colours, fonts, shared styles
  components/     Scene shell, terminal card, compare preview
  scenes/         English scenes
  scenes/ar/      Arabic scenes
```

`node_modules/` and `out/` are gitignored.

## Links

- Daleel: [../..](../..)
- serpkit: [`../../serpkit`](../../serpkit)
- Remotion: <https://www.remotion.dev/docs>
