# Daleel Remotion tutorial

A short Remotion (React) video that explains how to install and use Daleel,
the complete SerpApi application in the parent repository. It is a tutorial
about the app, not a tutorial-only app: the dashboard, rank tracker, cache,
tests, and `serpkit` suite all live in the repository root.

## What the video covers

| Step | Scene | What it shows |
| --- | --- | --- |
| Intro | `scenes/Intro.tsx` | one Arabic query, four Google markets |
| 01 | `scenes/Install.tsx` | clone, `npm install`, project layout |
| 02 | `scenes/SetKey.tsx` | `SERPAPI_KEY` in `.env`, server-side only |
| 03 | `scenes/RunCompare.tsx` | `npm run dev`, query, four parallel searches |
| 04 | `scenes/ReadResults.tsx` | shared vs unique results, ads, local, PAA |
| 05 | `scenes/RankTracker.tsx` | `/track`, check on demand, history chart |
| 06 | `scenes/Language.tsx` | Arabic/English toggle and Eastern numerals |
| 07 | `scenes/Tests.tsx` | `npm test`, typecheck, build, `serpkit` gates |
| 08 | `scenes/Deploy.tsx` | pre-deploy checklist, SQLite persistence caveat |
| Outro | `scenes/Outro.tsx` | recap and links |

The composition is `DaleelTutorial` at 1920x1080, 30 fps, 1575 frames
(52.5 seconds). It uses no secret values and no network at render time.

## Requirements

- Node 20+ (the repository targets Node 20/22; Node 24+ also works)
- `npm install` once in this folder

## Preview and render

```
npm install
npm run dev        # Remotion Studio, entry point src/index.ts
npm run still      # one PNG at frame 90 in out/
npm run render     # full MP4 in out/, if you need it
```

`npm run typecheck` runs `tsc --noEmit` with the strict config in
`tsconfig.json`.

## Structure

```
src/
  index.ts        calls registerRoot(RemotionRoot)
  Root.tsx        defines the <Composition id="DaleelTutorial" />
  Tutorial.tsx    sequences the scenes
  theme.ts        colors, fonts, shared styles
  components/     Scene shell, terminal card, compare preview
  scenes/         one React component per step
```

`node_modules/` and `out/` are gitignored.

## Links

- Daleel: [../..](../..)
- serpkit contract suite: [`../../serpkit`](../../serpkit)
- Remotion docs: <https://www.remotion.dev/docs>
