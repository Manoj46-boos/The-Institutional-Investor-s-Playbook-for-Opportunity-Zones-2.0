/**
 * OZ 2.0 re-theme sweep — "The Map Room".
 * Maps the Architecting-Resilience midnight-navy/champagne register onto the
 * new pine-ink/brass/vermilion/jade/survey-blue register, file by file, with a
 * single deterministic table. Character files (stickman-v2, thumbnail) are
 * intentionally EXCLUDED — their outfit colors are hand-re-arted separately.
 *
 * Usage: node scripts/retheme.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ENGINE = path.join(REPO, 'src', 'lib', 'engine');

// old → new (case-insensitive match on the hex body, rebuilt as uppercase)
const MAP = {
  // ── backgrounds: midnight navy → pine ink-green (never black, never navy)
  '#0F1B30': '#0D1E18',
  '#1D3050': '#1C3128',
  '#16243D': '#14271F',
  '#16233B': '#12241C',
  '#0B1526': '#0A1511',
  '#0A1426': '#081410',
  '#101B30': '#0F1F19',
  '#1B2A45': '#1D2F27',
  '#22334F': '#203429',
  '#26324B': '#26362E',
  '#26395C': '#263A30',
  '#33415C': '#314639',
  '#24395B': '#243B30',
  '#4E6591': '#54705F',
  '#16283F': '#152519',
  '#16324F': '#152F26',
  '#2C3B54': '#273A31',
  '#3D4E6B': '#3A5147',
  '#51617A': '#4E615A',
  '#647691': '#6B7D74',
  '#283A58': '#24382F',
  '#3A4A63': '#40514A',
  '#1D3A4E': '#1C3A34',
  '#3E3049': '#3C2F2A',
  '#2E3350': '#2A3830',

  // ── golds: champagne → brass (warmer, deeper — "engraved brass on pine")
  '#C8A551': '#B98A3E',
  '#C9A227': '#AD842B',
  '#D6B56A': '#D8B268',
  '#E9CB82': '#E4BC77',
  '#C9A55C': '#CBA55F',
  '#D9B224': '#D9AC3A',
  '#E9C94A': '#E4BC55',
  '#F5E6A8': '#F2DFA0',
  '#FFF4D0': '#FFF1C8',
  '#FFE9A8': '#FFE3A0',
  '#FFFAE8': '#FFF6DF',
  '#E8CB6B': '#E0BC6E',
  '#D9C79A': '#D9C48E',
  '#8F6E12': '#7E5E14',
  '#5F4A0E': '#5E470D',
  '#3F3208': '#3E3007',
  '#A8851B': '#967417',
  '#9F7D16': '#8C6C13',
  '#5A4A17': '#584713',
  '#7A5D10': '#6E5510',

  // ── copper → vermilion seal-red
  '#D97C4E': '#C4553B',
  '#F0905C': '#E86A4A',
  '#C2542E': '#C24E38',
  '#A34A1E': '#96402C',
  '#6E3A24': '#64301F',
  '#8A4A2E': '#7E3A28',

  // ── emerald → jade
  '#37B489': '#3FAF87',
  '#4CD9A4': '#54D9A8',

  // ── inks & paper: porcelain → warm parchment
  '#EAE4D3': '#EFE7D6',
  '#B9C2CF': '#BCC5BD',
  '#8391A5': '#7E8C82',
  '#F2ECDD': '#F3EDDC',
  '#F7EFD8': '#F5EED9',
  '#FDFCF8': '#FCFBF4',
  '#F6F1E3': '#F4EFE0',
  '#F6F1E2': '#F4EFE0',
  '#F7F0DC': '#F5EEDA',
  '#F5F0E1': '#F3EEE0',
  '#E0EFE9': '#E4EDE2',
  '#DCE9E3': '#DFE7DA',
  '#EAF4F1': '#E4EDE2',
  '#E9E2CE': '#EAE3CF',
  '#EFE6D2': '#EFE7D0',
  '#E9DFC9': '#EBE1CB',
  '#F2E9D8': '#F1E8D4',
  '#F2EFE4': '#F1EFE2',
  '#FFFCF4': '#FEFCF6',
  '#B9AE93': '#A9A48E',
  '#8C8474': '#7E8578',
  '#B9B4A6': '#B0B0A2',
  '#C8C2B2': '#C2C1B0',
  '#A99F85': '#9C9682',

  // ── steel blues → survey blue (the cartography accent — kept ON PURPOSE:
  //    map/blueprint scenes use it; the rest of the film reads pine + brass)
  '#6E87B8': '#5E93B8',
  '#93A9BD': '#7FA8C4',
  '#BFD2EC': '#BDD8EA',
  '#A8BDE0': '#A6C6DE',
  '#8FA9D6': '#82ACD2',
  '#C9D4E8': '#C6DAE6',
  '#B8C9D8': '#B9CFDB',
};

const FILES = [
  'theme.ts', 'director.ts', 'textfx.ts', 'effects.ts', 'charts.ts',
  'particles.ts', 'collision.ts', 'composition.ts', 'scale-law.ts',
  'scene-context.ts', 'scene-props.ts', 'stage.ts', 'perception.ts',
  'scenes-data.ts', 'scenes-host.ts', 'scenes-text.ts',
  'scenes-wealth.ts', 'scenes-wealth-2.ts', 'scenes-wealth-3.ts',
  'script-data.ts', 'timeline.ts', 'audio.ts', 'score.ts', 'beds.ts', 'sf2.ts',
  'encode.ts', 'thumbnail-excluded.ts',
];

let total = 0;
for (const f of FILES) {
  const p = path.join(ENGINE, f);
  if (!fs.existsSync(p)) continue;
  let src = fs.readFileSync(p, 'utf8');
  let n = 0;
  for (const [oldHex, newHex] of Object.entries(MAP)) {
    // match any case for the old hex
    const re = new RegExp(oldHex.replace('#', '#'), 'gi');
    src = src.replace(re, (m) => {
      n++;
      return newHex;
    });
  }
  fs.writeFileSync(p, src);
  if (n) console.log(`${f}: ${n} replacements`);
  total += n;
}
console.log(`TOTAL: ${total} color replacements`);
