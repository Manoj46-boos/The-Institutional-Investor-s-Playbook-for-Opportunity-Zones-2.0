/**
 * The score, as DATA — single source of truth for the three bed renderers:
 * the deterministic DSP fallback in audio.ts, the MIDI exporter
 * (midi-export.ts), and the offline soundfont bed render (sf2.ts +
 * scripts/render-bed.mjs).
 *
 * OZ 2.0 — THE MAP ROOM SCORE. The previous film ran a 76 BPM D-minor
 * string/piano bed with a falling "Resilience descent" motif. This film is
 * a different instrument on every axis:
 *   • 66 BPM — a surveyor's pace, not a banker's;
 *   • an A-minor world with an F-LYDIAN color (the Fmaj9#11's raised
 *     fourth — the "discovery" chord every nature documentary pays for);
 *   • a new instrumentarium: warm pad (GM Pad 2 warm), VIBRAPHONE as the
 *     melody voice (the museum-hall voice), upright acoustic bass, soft
 *     shaker, low kick;
 *   • eight moods — ledger · clock · map · rural · fund · plumbing ·
 *     case · matrix — one per act of the episode;
 *   • a NEW theme — "the Two Maps": a rising A-B-C-E figure (a map
 *     unfolding) that answers a falling E-C-A line (the list closing),
 *     stated at the cold open, at the fund reversal, and at the matrix.
 *
 * Pure data + pure functions. No browser APIs, no audio buffers — runs
 * identically in the studio page, the render harness, and node scripts.
 */

import { seededRandom } from './easing';

export const SR_BGM = 24000;
export const BPM = 66;
export const BEAT = 60 / BPM;
export const BAR = BEAT * 4;
export const LOOP_BARS = 4;
export const LOOP_DUR = BAR * LOOP_BARS; // ≈ 14.55 s
export const LOOP_LEN = Math.round(LOOP_DUR * SR_BGM);

// ── Note vocabulary ──────────────────────────────────────────────────────────

const NOTE_VALUES: Record<string, number> = {
  C: 0, 'C#': 1, D: 2, 'D#': 3, E: 4, F: 5,
  'F#': 6, G: 7, 'G#': 8, A: 9, 'A#': 10, B: 11,
};

/** 'C3' → MIDI 48 (C4 = 60). Unknown names fall back to 60. */
export function midiOf(note: string): number {
  const m = note.match(/^([A-G]#?)(-?\d)$/);
  if (!m) return 60;
  return NOTE_VALUES[m[1]] + (Number(m[2]) + 1) * 12;
}

/** OZ: the A-minor / F-lydian vocabulary — the map room's chords. The
 *  Fmaj9#11 (the raised fourth, B natural over F) is the episode's
 *  signature color: it is the chord of something being discovered. */
export const CHORDS: Record<string, { root: string; notes: string[] }> = {
  Am9:      { root: 'A2', notes: ['A3', 'E4', 'C4', 'B4'] },
  Fmaj9s11: { root: 'F2', notes: ['F3', 'C4', 'E4', 'B4'] },
  Cmaj9:    { root: 'C2', notes: ['C3', 'G3', 'E4', 'D4'] },
  Em7:      { root: 'E2', notes: ['E3', 'G3', 'B3', 'D4'] },
  Em9:      { root: 'E2', notes: ['E3', 'G3', 'D4', 'F#4'] },
  G6:       { root: 'G2', notes: ['G3', 'D4', 'B3', 'E4'] },
  Dm9:      { root: 'D2', notes: ['D3', 'A3', 'C4', 'E4'] },
  Fmaj9:    { root: 'F2', notes: ['F3', 'C4', 'A3', 'G4'] },
};

/** OZ: the eight moods of the episode — one per act. */
export type Mood =
  | 'ledger' | 'clock' | 'map' | 'rural'
  | 'fund' | 'plumbing' | 'case' | 'matrix';

export const PROGRESSIONS: Record<Mood, string[]> = {
  ledger:   ['Am9', 'Fmaj9s11', 'Cmaj9', 'Em7'],
  clock:    ['Am9', 'Em7', 'Fmaj9s11', 'G6'],
  map:      ['Fmaj9s11', 'Cmaj9', 'Am9', 'Em7'],
  rural:    ['Cmaj9', 'G6', 'Fmaj9s11', 'Am9'],
  fund:     ['Em7', 'Am9', 'Dm9', 'Em9'],
  plumbing: ['Dm9', 'Em7', 'Fmaj9s11', 'Dm9'],
  case:     ['Am9', 'Dm9', 'Fmaj9s11', 'Em7'],
  matrix:   ['Am9', 'Cmaj9', 'Fmaj9s11', 'G6'],
};

/** All distinct moods used by the chapter map (bed render covers these). */
export const MOODS: Mood[] = [
  'ledger', 'clock', 'map', 'rural', 'fund', 'plumbing', 'case', 'matrix',
];

/** OZ: eight chapters — the list, the clocks, the map, the rural math,
 *  the fund, the plumbing, the case against, the matrix. */
export const CHAPTER_MOODS: Mood[] = [
  'ledger', 'clock', 'map', 'rural', 'fund', 'plumbing', 'case', 'matrix',
];

export function levelFor(mood: Mood, vol: number): number {
  const base = 0.5 * vol;
  switch (mood) {
    // The audible arc: the ledger open is the quietest bed the channel
    // has shipped (a document being read); the matrix close is the peak.
    case 'ledger':   return base * 0.46;
    case 'case':     return base * 0.55;
    case 'clock':    return base * 0.64;
    case 'map':      return base * 0.74;
    case 'rural':    return base * 0.88;
    case 'plumbing': return base * 0.92;
    case 'fund':     return base * 0.98;
    case 'matrix':   return base * 1.16;
  }
}

// ── The score ────────────────────────────────────────────────────────────────

export type VoiceName = 'pad' | 'piano' | 'bass' | 'shaker' | 'kick';

/**
 * One played note. `vel`/`pan` are the DSP score's values (rendered 1:1 by
 * the fallback); `midiVelocityFor()` maps them to musical MIDI velocities
 * for the soundfont/MIDI renderers.
 */
export interface ScoreNote {
  voice: VoiceName;
  midi: number;
  startSec: number;
  durSec: number;
  vel: number;
  pan: number;
}

/**
 * General MIDI mapping for the soundfont render — THE NEW INSTRUMENTARIUM.
 * pad → Pad 2 (warm), "piano" → Vibraphone (the melody voice — the
 * museum-hall documentary sound), bass → Acoustic Bass (upright), the
 * DSP shaker/kick → the GM drum kit (bank 128).
 */
export const GM_MAP: Record<VoiceName, { bank: number; program: number; drum: boolean }> = {
  pad:   { bank: 0,   program: 89, drum: false }, // Pad 2 (warm)
  piano: { bank: 0,   program: 11, drum: false }, // Vibraphone
  bass:  { bank: 0,   program: 32, drum: false }, // Acoustic Bass
  shaker:{ bank: 128, program: 0,  drum: true  }, // GM kit · closed hi-hat (key 42)
  kick:  { bank: 128, program: 0,  drum: true  }, // GM kit · bass drum 1 (key 36)
};

/** Percussion keys for the drum voices (ignored for melodic voices). */
export const DRUM_KEYS: Record<'shaker' | 'kick', number> = {
  shaker: 42, // Closed Hi-Hat
  kick: 36,   // Bass Drum 1
};

/** DSP score velocity → musical MIDI velocity (1..127), per voice. */
export function midiVelocityFor(n: ScoreNote): number {
  let v: number;
  switch (n.voice) {
    case 'pad':    v = 28 + n.vel * 90;  break;
    case 'piano':  v = 34 + n.vel * 240; break; // the vibraphone melody
    case 'bass':   v = 45 + n.vel * 180; break;
    case 'shaker': v = 22 + n.vel * 330; break;
    case 'kick':   v = 50 + n.vel * 200; break;
  }
  return Math.max(1, Math.min(127, Math.round(v)));
}

/**
 * One 4-bar loop of a mood as note events. Deterministic per
 * (mood, variant) — the seeded stream is consumed in a fixed order so the
 * vibraphone rolls play identically in every renderer.
 */
export function moodScore(mood: Mood, variant: number): ScoreNote[] {
  const notes: ScoreNote[] = [];
  const rng = seededRandom(variant * 769 + mood.length * 149 + 29);
  const prog = PROGRESSIONS[mood];
  const eighth = BEAT * 0.5;

  // the DSP renderer draws its shaker noise from the same seeded stream;
  // burn those draws here in the same order so the rolls below see the
  // identical stream state.
  const NOISE_DRAWS_PER_HIT = Math.round(0.12 * SR_BGM);
  const burnShakerNoise = (hits: number) => {
    for (let h = 0; h < hits; h++) for (let i = 0; i < NOISE_DRAWS_PER_HIT; i++) rng();
  };

  for (let bar = 0; bar < LOOP_BARS; bar++) {
    const barT = bar * BAR;
    const chordName = prog[bar % 4];
    const chord = CHORDS[chordName];

    // pad — full bar, every chord tone (the warm halo)
    chord.notes.forEach((n) => {
      notes.push({ voice: 'pad', midi: midiOf(n), startSec: barT, durSec: BAR * 1.02, vel: 0.30, pan: 0 });
    });
    // bass — the root, upright and round
    notes.push({ voice: 'bass', midi: midiOf(chord.root), startSec: barT, durSec: BAR * 0.92, vel: 0.42, pan: 0 });
    // the second pulse — fund/plumbing/matrix carry the heartbeat
    if (mood === 'fund' || mood === 'plumbing' || mood === 'matrix') {
      notes.push({ voice: 'bass', midi: midiOf(chord.root), startSec: barT + BEAT * 2, durSec: BAR * 0.4, vel: 0.24, pan: 0 });
    }

    // drum bed per mood — the clock ACT TICKS (the episode's own device:
    // the shaker at the eighth is literally the clock the narration
    // describes), the fund act walks, the rural act keeps field-steps.
    if (mood === 'clock' || mood === 'fund' || mood === 'matrix') {
      notes.push({ voice: 'kick', midi: DRUM_KEYS.kick, startSec: barT, durSec: 0.3, vel: 0.34, pan: 0 });
      notes.push({ voice: 'kick', midi: DRUM_KEYS.kick, startSec: barT + BEAT * 2, durSec: 0.3, vel: 0.26, pan: 0 });
      for (let e = 0; e < 8; e++) {
        const accent = e % 2 === 0 ? 0.85 : 0.45;
        notes.push({ voice: 'shaker', midi: DRUM_KEYS.shaker, startSec: barT + e * eighth, durSec: 0.12, vel: 0.28 * accent, pan: 0 });
      }
      burnShakerNoise(8);
    } else if (mood === 'plumbing') {
      // the tension register — a low pulse on the bar, one dry shaker
      notes.push({ voice: 'kick', midi: DRUM_KEYS.kick, startSec: barT, durSec: 0.3, vel: 0.24, pan: 0 });
      notes.push({ voice: 'shaker', midi: DRUM_KEYS.shaker, startSec: barT + BEAT * 2.5, durSec: 0.12, vel: 0.20, pan: 0 });
      burnShakerNoise(1);
    } else if (mood === 'rural') {
      // field steps — soft quarters, the walking-out-of-town rhythm
      notes.push({ voice: 'shaker', midi: DRUM_KEYS.shaker, startSec: barT + BEAT * 1, durSec: 0.12, vel: 0.16, pan: 0 });
      notes.push({ voice: 'shaker', midi: DRUM_KEYS.shaker, startSec: barT + BEAT * 3, durSec: 0.12, vel: 0.12, pan: 0 });
      burnShakerNoise(2);
    }

    // vibraphone arpeggio — the melody of the bed. The map room rolls
    // slower and rounder than the reserve film's felt piano.
    const arpNotes = [...chord.notes.slice(1), chord.notes[1]];
    const density = mood === 'ledger' ? 0.30
      : mood === 'case' ? 0.30
      : mood === 'plumbing' ? 0.50
      : mood === 'clock' ? 0.56
      : mood === 'map' ? 0.62
      : mood === 'rural' ? 0.66
      : mood === 'fund' ? 0.72
      : 0.78; // matrix
    for (let step = 0; step < 8; step++) {
      if (rng() < density) {
        const ni = (step + bar + variant) % arpNotes.length;
        let note = arpNotes[ni];
        if (rng() < 0.10) {
          note = note.replace(/(\d)$/, (d) => String(Number(d) + 1));
        }
        const swing = (rng() - 0.5) * 0.03;
        const vel = 0.40 + rng() * 0.24;
        const pan = (rng() - 0.5) * 1.2;
        const startSec = Math.max(0, barT + step * eighth + swing);
        notes.push({ voice: 'piano', midi: midiOf(note), startSec, durSec: 2.4, vel, pan });
      }
    }
  }

  return notes;
}

/** Absolute DSP velocities for a mood loop at a given mix volume. */
export function scaledScore(mood: Mood, variant: number, vol: number): ScoreNote[] {
  const lv = levelFor(mood, vol);
  return moodScore(mood, variant).map((n) => ({ ...n, vel: n.vel * lv }));
}

// ── OZ: THE SHOW THEME — 8 bars, stated three times ──────────────────────────
// "The Two Maps". Where the last film descended (A4 F4 D4 A3 — a structure
// settling onto its foundation), this one UNFOLDS: a rising A4-B4-C5-E5
// figure (a map opening), answered by a falling E5-C5-A4 line (the list
// closing), resolving on a held E5 over G6. Same key world as the beds,
// 66 BPM, fully deterministic.

export const THEME_BARS = 8;
export const THEME_DUR = BAR * THEME_BARS; // ≈ 29.1 s

/** The theme's own progression — question → lydian answer → home. */
const THEME_PROGRESSION = [
  'Am9', 'Fmaj9s11', 'Cmaj9', 'Em7',
  'Am9', 'Fmaj9s11', 'Cmaj9', 'G6',
];

/** [midi, bar, beat, durBeats, vel, pan] — the melody, phrase by phrase. */

const THEME_MELODY_DATA: Array<[number, number, number, number, number, number]> = [
  // phrase 1 — the map unfolds: A4 B4 C5
  [69, 0, 0, 1.5, 0.44, -0.12],
  [71, 0, 1.5, 0.5, 0.38, 0.18],
  [72, 0, 2, 2, 0.44, -0.10],
  // the unfold completes an octave up: E5 C5
  [76, 1, 0, 2, 0.46, 0.10],
  [72, 1, 2, 2, 0.40, -0.18],
  // phrase 2 — the question again, then the survey steps up: A4 B4 C5 D5
  [69, 2, 0, 1.5, 0.42, -0.10],
  [71, 2, 1.5, 0.5, 0.36, 0.16],
  [72, 2, 2, 1.5, 0.42, -0.08],
  [74, 2, 3.5, 0.5, 0.36, 0.20],
  // the answer settles: C5 B4 A4 — the list closing
  [72, 3, 0, 2, 0.42, 0.08],
  [71, 3, 2, 1, 0.36, -0.16],
  [69, 3, 3, 1, 0.38, 0.00],
  // phrase 3 — low restatement: E4 G4
  [64, 4, 0, 2, 0.42, -0.14],
  [67, 4, 2, 2, 0.40, 0.16],
  // the unfold returns: A4 B4 C5
  [69, 5, 0, 1.5, 0.44, -0.10],
  [71, 5, 1.5, 0.5, 0.38, 0.18],
  [72, 5, 2, 2, 0.44, -0.08],
  // phrase 4 — the summit: E5 G5 F5
  [76, 6, 0, 2, 0.46, 0.06],
  [79, 6, 2, 1, 0.40, 0.20],
  [77, 6, 3, 1, 0.38, -0.14],
  // resolution — E5 held over G6: the two maps agreeing on one answer
  [76, 7, 0, 4, 0.50, 0.00],
];

/**
 * The theme as note events, truncated to `bars` (2 = the unfold quote,
 * 4 = the A-phrase statement, 8 = the full arc). Melody in the vibraphone
 * voice, soft warm-pad chords, upright bass, off-beat shaker in the back
 * half only — the theme is a foreground gesture over the bed, never a
 * second bed.
 */
export function themeScore(bars: number = THEME_BARS): ScoreNote[] {
  const notes: ScoreNote[] = [];
  const nBars = Math.max(1, Math.min(THEME_BARS, bars));
  for (let bar = 0; bar < nBars; bar++) {
    const barT = bar * BAR;
    const chord = CHORDS[THEME_PROGRESSION[bar]];
    // pad — chord tones, one bar, soft support
    chord.notes.forEach((n) => {
      notes.push({ voice: 'pad', midi: midiOf(n), startSec: barT, durSec: BAR * 1.02, vel: 0.10, pan: 0 });
    });
    // bass — the root
    notes.push({ voice: 'bass', midi: midiOf(chord.root), startSec: barT, durSec: BAR * 0.92, vel: 0.18, pan: 0 });
    // shaker — bars 5-8 only, off-beats, light
    if (bar >= 4) {
      notes.push({ voice: 'shaker', midi: DRUM_KEYS.shaker, startSec: barT + BEAT * 1.5, durSec: 0.12, vel: 0.16, pan: 0 });
      notes.push({ voice: 'shaker', midi: DRUM_KEYS.shaker, startSec: barT + BEAT * 3.5, durSec: 0.12, vel: 0.12, pan: 0 });
    }
  }
  // melody — the phrases, cut at the requested bar count
  for (const [midi, bar, beat, durBeats, vel, pan] of THEME_MELODY_DATA) {
    const startSec = bar * BAR + beat * BEAT;
    if (startSec >= nBars * BAR - 0.05) continue;
    notes.push({ voice: 'piano', midi, startSec, durSec: durBeats * BEAT, vel, pan });
  }
  return notes;
}

/** The coda — bar 8 alone (the held E5 over G6): appended after a 4-bar
 *  statement so the end screen both quotes the theme AND resolves it. */
export function themeCoda(): ScoreNote[] {
  return themeScore(THEME_BARS).filter((n) => n.startSec >= 7 * BAR - 0.05)
    .map((n) => ({ ...n, startSec: n.startSec - 7 * BAR }));
}
