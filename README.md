# The Institutional Investor's Playbook for Opportunity Zones 2.0 — THE MAP ROOM

The studio that renders the **Opportunity Zones 2.0** episode end-to-end on
canvas: voiceover synthesis (Edge neural TTS), a frame-accurate timeline,
every scene drawn programmatically at 1920×1080, an original score rendered
from note data, and a YouTube-ready MP4 encoder — all client-side in the
browser.

This is the second production on the same engine (the first was
*Architecting Resilience*). It is a deliberate NEW production, not a recut:
every brand surface, color, character, instrument and scene family below was
rebuilt for this episode so a returning viewer reads a different film.

## The Map Room — this episode's design system

| Layer | Architecting Resilience (old) | **Opportunity Zones 2.0 (this repo)** |
|---|---|---|
| World | Midnight navy `#0F1B30` | Pine-ink green `#0D1E18` (never black, never navy) |
| Signature accent | Champagne gold | Engraved brass `#B98A3E` family |
| Favorable / risk | Emerald / copper | **Jade** `#3FAF87` / **vermilion seal-red** `#C4553B` |
| Maps & blueprints | — | **Survey blue** `#5E93B8` (reserved exclusively for cartography) |
| Display face | Fraunces | **Libre Caslon Text** (the engraved-document serif) |
| Brand mark | The extruded gold "K" letterform | **THE TWO MAPS** — parchment plate behind, brass plate in front, seal-red compass pin in the overlap |
| Signature transition | Champagne letterform bar | **The surveyor's sweep** — map plates crossing the frame |
| Host character | The Architect (navy suit, gold flat cap, champagne scarf) | **The Registrar** (ivory linen jacket, pine waistcoat, chestnut trousers, oxblood tie, vermilion scarf, pine-felt ivy cap, brass compass-rose pin) |
| Score | 76 BPM · D-minor · strings/felt piano · "Resilience descent" motif | **66 BPM · A-minor with F-lydian color · warm pad + vibraphone + upright bass · "The Two Maps" theme** (rising A-B-C-E unfold) |
| Room furniture | Lab floor lines | **Topographic contour hairlines** + survey floor + parchment desk band |

New scene families built for this episode (`src/lib/engine/scenes-oz.ts`,
`scenes-oz2.ts`): `docList` (the Treasury list as a physical object),
`twoLists`, `twoCalendars`, `struckNumber` (the 15%→10% self-correction),
`rollingClock`, `freezeCurve`, `regimeFlip` (the hinge), `mapThin`
(8,764 → 6,576 dot map), `filterStack`, `designationWindow`,
`qrofSplit`, `ruralMath` (the $74,000 payoff), `improvementTest`,
`boxPlots`, `ruralTension`, `perpetualFund` (the reversal),
`finiteFund`, `sponsorBench`, `costSeg`, `tripleBenefit`, `basisWall`
(the §752 fix), `complianceForms`, `penaltyMeter`, `dominoes`,
`toolMatch` (the 1031 steelman), and `ozMatrix` — **The Two-Map
Transition Matrix**, the episode's save artifact.

## Running the studio

```bash
npm install
npm run dev          # http://localhost:3000
```

Click **Prepare Project** (TTS → timeline → score mix), preview, then
**Render MP4**. 30 fps is the recommended default for a ~30-minute film.

## Offline evidence harness (no browser needed)

```bash
npm i -D canvas typescript   # one-time
node tools/frame-dump.mjs --at 4000 --out frame.png       # one frame
node tools/frame-dump.mjs --thumb 0 --out public/thumbnail.png
node tools/render-check.mjs                               # the gate sweep
```

The score's 32 bed loops (`public/beds/sf2-<mood>-<variant>.wav`) are
rendered from `score.ts` with GeneralUser GS via `node scripts/render-bed.mjs`;
if the WAVs are absent the engine falls back to the deterministic DSP render
transparently.

## The script

`OZ2_production_script.md` (root) is the production script this repo
renders — beat table, full spoken track, packaging, and the 27-row evidence
register. The structured beat data lives in
`src/lib/engine/script-oz-a.ts` / `script-oz-b.ts`.

Educational content only; not investment, legal or tax advice.

## Harness triage notes (December 2026 build)

`node tools/render-check.mjs --guard` runs the full quality gate: collision
guard, scale law, prop ledger, occupancy, value-mass, feed density, phone
gate, font floor, anchor rotation, motion visibility. On this episode's
build every gate passes except a residual set of ~76 worst-case-camera
`edge` grazes: the host figure's guard envelope (an invisible QA rectangle,
wider than the drawn silhouette) crosses the frame plane only at the deep
statement camera push's mathematical extreme. The drawn figure and every
visible element stay inside the frame at every certified camera state —
verified on 40+ evidence frames (`node tools/frame-dump.mjs --at <ms>`).
