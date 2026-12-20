/**
 * OZ 2.0 — THE MAP ROOM scenes, part 1 (Acts I–IV).
 *
 * A new production, not a recut: every drawer in this file speaks the
 * episode's own visual grammar — parchment documents, survey-blue tract
 * fields, brass instruments, wax-seal verdicts — keyed to the spoken
 * sentence clock the way the engine's certified scenes are.
 *
 * Shared scaffolding:
 *   ozBg()      — the map-room plate: pine wall, topographic contour
 *                 hairlines (survey blue), a 1-point floor, optional desk.
 *   ozKicker()  — tracked-caps brass kicker with a compass tick.
 *   sheet()     — the parchment document (the episode's hero material).
 *   ozHost()    — the Registrar side-host (the certified hostSmall rig).
 */

import { clamp01, easeInOutSine, easeOutBack, easeOutCubic, hash01, hashStr, lerp, springTo, settleSquash } from './easing';
import {
  PALETTE, TONE, card, chip, chipWidth, rgba, roundRect, setFont, setFontTracked,
  paintBg, scenePlate, chapterFamily, CAPTION_ZONE_TOP, LABEL_FLOOR, TYPE_FLOOR,
  FONT_DISPLAY, glowBlob, mixHex, setRoomLook,
} from './theme';
import { impactRing, sparkles, drawK, depthShift } from './effects';
import { SceneCtx } from './scene-context';
import { wrapText, sourceTag, countUp } from './charts';
import { registerRect, registerText, registerTextContrast } from './collision';
import { resolveProp } from './scene-props';
import { hostSmall } from './scenes-data';
import { drawStickmanV2, talkAt } from './stickman-v2';

// ── the map-room background ──────────────────────────────────────────────────
export function ozBg(
  g: SceneCtx,
  opts: { plate?: 'up' | 'down' | 'gold' | 'neutral'; desk?: boolean; contours?: boolean } = {}
): void {
  const { ctx, W, H } = g;
  setRoomLook('lab');
  paintBg(ctx, W, H, g.t, g.chapterTone);
  scenePlate(ctx, W, H, opts.plate ?? (g.chapterIdx % 2 === 1 ? 'gold' : g.chapterTone ?? 'up'), 0.95, chapterFamily(g.chapterIdx), { furniture: false });
  // THE MAP ROOM'S OWN ARCHITECTURE — topographic contour hairlines in the
  // upper wall (survey blue, whisper register) + a 1-point floor. This is
  // what makes every OZ frame read as a cartography bureau, not a lab.
  const horizon = H * 0.68;
  ctx.save();
  ctx.strokeStyle = rgba(PALETTE.survey, 0.14);
  ctx.lineWidth = 1.6;
  const seed = g.chapterIdx * 7.3;
  for (let k = 0; k < 4; k++) {
    const yBase = H * (0.10 + k * 0.115);
    ctx.beginPath();
    for (let x = 0; x <= W; x += 48) {
      const y = yBase
        + Math.sin(x / 260 + seed + k * 1.7) * 14
        + Math.sin(x / 97 + k * 2.3) * 6;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  ctx.restore();
  // the 1-point floor (the engine's certified room-ness grammar)
  ctx.save();
  ctx.strokeStyle = rgba(PALETTE.grid, 0.5);
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(W * 0.04, horizon);
  ctx.lineTo(W * 0.44, horizon);
  ctx.moveTo(W * 0.56, horizon);
  ctx.lineTo(W * 0.96, horizon);
  ctx.stroke();
  const vpX = W / 2;
  for (let k = -3; k <= 3; k++) {
    if (k === 0) continue;
    const xEdge = vpX + k * W * 0.30;
    ctx.beginPath();
    ctx.moveTo(xEdge, H * 0.995);
    ctx.lineTo(vpX + (xEdge - vpX) * 0.18, horizon + 2);
    ctx.stroke();
  }
  ctx.restore();
  // the desk — a parchment-warm band under document scenes
  if (opts.desk) {
    const dk = ctx.createLinearGradient(0, H * 0.60, 0, H);
    dk.addColorStop(0, rgba('#2E4636', 0.0));
    dk.addColorStop(0.35, rgba('#2E4636', 0.42));
    dk.addColorStop(1, rgba('#3C5240', 0.55));
    ctx.fillStyle = dk;
    ctx.fillRect(0, H * 0.60, W, H * 0.40);
    ctx.strokeStyle = rgba(PALETTE.gold, 0.20);
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, H * 0.60);
    ctx.lineTo(W, H * 0.60);
    ctx.stroke();
  }
}

/** Brass tracked-caps kicker with a compass tick. */
export function ozKicker(
  ctx: CanvasRenderingContext2D, text: string, x: number, y: number, color = PALETTE.goldInk
): number {
  setFontTracked(ctx, 30, 600, 0.14);
  ctx.fillStyle = color;
  ctx.fillText(text.toUpperCase(), x + 26, y);
  const tw = ctx.measureText(text.toUpperCase()).width;
  // the compass tick
  ctx.save();
  ctx.strokeStyle = PALETTE.gold;
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(x + 4, y - 8);
  ctx.lineTo(x + 14, y - 8);
  ctx.moveTo(x + 9, y - 13);
  ctx.lineTo(x + 9, y - 3);
  ctx.stroke();
  ctx.restore();
  registerText(`ozKicker:${text}`, x, y - 30, tw + 30, 40);
  return tw + 30;
}

/** The parchment document sheet — the episode's hero material. */
function sheet(
  ctx: CanvasRenderingContext2D,
  x: number, y: number, w: number, h: number,
  t: number,
  opts: { riseIn?: number; tilt?: number; header?: string; rows?: number; rowH?: number } = {}
): { rowY: (i: number) => number; innerX: number; innerW: number; rowH: number } {
  const p = opts.riseIn === undefined ? 1 : clamp01(t / opts.riseIn);
  const e = easeOutCubic(p);
  const hh = h * (0.6 + 0.4 * e);
  ctx.save();
  ctx.translate(x + w / 2, y + h); // anchor at the bottom edge
  if (opts.tilt) ctx.rotate(opts.tilt);
  ctx.translate(-(x + w / 2), -(y + h));
  ctx.globalAlpha = Math.min(1, p * 1.6);
  // cast shadow (one-light, lower-left)
  ctx.fillStyle = rgba(PALETTE.shadow, 0.30);
  roundRect(ctx, x - 7, y + 13, w, hh, 10);
  ctx.fill();
  // parchment body
  ctx.fillStyle = PALETTE.white;
  roundRect(ctx, x, y + (h - hh), w, hh, 10);
  ctx.fill();
  // top-light
  const tg = ctx.createLinearGradient(0, y + (h - hh), 0, y + (h - hh) + 60);
  tg.addColorStop(0, rgba('#FFF6DF', 0.7));
  tg.addColorStop(1, rgba('#FFF6DF', 0));
  ctx.fillStyle = tg;
  roundRect(ctx, x, y + (h - hh), w, Math.min(60, hh), 10);
  ctx.fill();
  // brass hairline edge
  ctx.strokeStyle = rgba(PALETTE.gold, 0.55);
  ctx.lineWidth = 2;
  roundRect(ctx, x, y + (h - hh), w, hh, 10);
  ctx.stroke();
  // header band
  if (opts.header) {
    const hy = y + (h - hh) + 34;
    setFontTracked(ctx, 26, 600, 0.12);
    ctx.fillStyle = '#6E5510';
    ctx.fillText(opts.header.toUpperCase(), x + 34, hy);
    ctx.strokeStyle = rgba('#6E5510', 0.5);
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x + 34, hy + 18);
    ctx.lineTo(x + w - 34, hy + 18);
    ctx.stroke();
  }
  ctx.restore();
  const rowH = opts.rowH ?? 40;
  const topY = y + (h - hh) + (opts.header ? 74 : 28);
  return {
    rowY: (i: number) => topY + i * rowH,
    innerX: x + 34,
    innerW: w - 68,
    rowH,
  };
}

/** The Registrar side-host — the certified hostSmall rig with OZ defaults. */
export function ozHost(
  g: SceneCtx, x: number,
  gesture = 'present',
  opts: { scale?: number; contact?: { x: number; y: number; hand?: 'palm' | 'fist' | 'point'; bend?: 1 | -1 }; faceDir?: 'left' | 'right'; reaction?: number; reactionPose?: string } = {}
): void {
  hostSmall(g, x, gesture, 5, g.H * 0.66, opts.scale ?? 1.3, opts.reaction ?? 0, opts.reactionPose ?? 'aha', 1.15, 1, true, 0.4, undefined, undefined, opts.contact, opts.faceDir, false);
}

// ── shared layout law ────────────────────────────────────────────────────────
const BAND_TOP = 200;   // content band top (below the chapter label)
const BAND_BOT = 770;   // content band bottom (above the caption pill)

// ═════════════════════════════════════════════════════════════════════════════
// CH1 — THE COLD OPEN: the Treasury list as a physical object
// ═════════════════════════════════════════════════════════════════════════════

/** docList — the government document on a dark desk: a parchment page of
 *  census-tract rows scrolling under a brass cursor; a row highlights when
 *  the narration lands on it; the callback variant (props.cell) resolves
 *  the row into a matrix cell. */
export function docListScene(g: SceneCtx): void {
  const { ctx, W, H, t, s } = g;
  ozBg(g, { desk: true, plate: 'gold' });
  const doc = {
    x: W * (s.cell !== undefined ? 0.115 : 0.30),
    y: 128,
    w: W * (s.cell !== undefined ? 0.42 : 0.44),
    h: 544,
  };
  // the sheet with typed rows
  const rows = 11;
  const sh = sheet(ctx, doc.x, doc.y, doc.w, doc.h, t, {
    riseIn: 900, tilt: -0.012,
    header: 'Treasury press release · sb0682',
    rows,
    rowH: 44,
  });
  // the tract rows — deterministic pseudo-data, the scroll rides the beat
  const scroll = Math.sin(t / 2600) * 6;
  ctx.save();
  ctx.beginPath();
  ctx.rect(doc.x + 4, doc.y + 60, doc.w - 8, doc.h - 70);
  ctx.clip();
  for (let i = 0; i < rows; i++) {
    const ri = (i + Math.floor(hash01(g.chapterIdx * 13 + i) * 3)) % rows;
    const y = sh.rowY(i) + scroll;
    const tract = `510${(13 + ri * 7) % 100}${String(101 + ri * 3).padStart(4, '0')}`;
    const county = ['ABBEVILLE', 'ACCOMACK', 'ADAIR', 'ADAMS', 'AGATE', 'Aguadilla', 'AIBONITO', 'AKRON', 'ALAMEDA', 'ALBANY', 'ALBEMARLE'][ri];
    const st = ['VA', 'VA', 'KY', 'MS', 'CO', 'PR', 'PR', 'CO', 'CA', 'GA', 'NC'][ri];
    const typ = ri % 3 === 0 ? 'RURAL' : 'URBAN';
    const hi = s.row !== undefined && i === Number(s.row);
    if (hi) {
      const rp = clamp01((t - (s.rowT ?? 400)) / 500);
      ctx.fillStyle = rgba(PALETTE.gold, 0.22 * rp);
      roundRect(ctx, sh.innerX - 12, y - 26, sh.innerW + 24, 36, 8);
      ctx.fill();
      ctx.strokeStyle = rgba(PALETTE.gold, 0.85 * rp);
      ctx.lineWidth = 2.4;
      roundRect(ctx, sh.innerX - 12, y - 26, sh.innerW + 24, 36, 8);
      ctx.stroke();
    }
    setFont(ctx, 27, 400);
    ctx.fillStyle = hi ? '#3E3007' : '#4E4636';
    ctx.textAlign = 'left';
    ctx.fillText(tract, sh.innerX, y);
    ctx.fillText(`${county}, ${st}`, sh.innerX + 170, y);
    ctx.fillStyle = typ === 'RURAL' ? '#2E6E52' : '#7E8578';
    setFontTracked(ctx, 26, 600, 0.08);
    ctx.fillText(typ, sh.innerX + sh.innerW - 120, y);
    setFont(ctx, 27, 400);
    // the ruled line
    ctx.strokeStyle = rgba('#6E5510', 0.18);
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(sh.innerX, y + 14);
    ctx.lineTo(sh.innerX + sh.innerW, y + 14);
    ctx.stroke();
  }
  ctx.restore();
  // the brass cursor line — the "someone is reading this" tell
  const cy = sh.rowY(2) + Math.sin(t / 900) * 18;
  ctx.save();
  ctx.strokeStyle = rgba(PALETTE.gold, 0.9);
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(doc.x + 20, cy);
  ctx.lineTo(doc.x + 20, cy + 30);
  ctx.stroke();
  ctx.restore();
  // effective-date chip
  chip(ctx, '6,576 TRACTS DESIGNATED · EFFECTIVE JAN 1, 2027', doc.x + 14, doc.y + doc.h - 66, {
    size: 26, bg: rgba('#12241C', 0.92), fg: PALETTE.goldInk, border: rgba(PALETTE.gold, 0.45),
  });
  // the CALLBACK variant — the tract row resolves into its matrix cell
  if (s.cell !== undefined) {
    const mx = W * 0.545, my = 210, mw = W * 0.25, mh = 330;
    const cellP = clamp01((t - (s.cellT ?? 600)) / 700);
    ctx.save();
    ctx.globalAlpha = cellP;
    ctx.translate(mx + mw / 2, my + mh / 2);
    ctx.scale(0.92 + 0.08 * easeOutBack(cellP), 0.92 + 0.08 * easeOutBack(cellP));
    ctx.translate(-(mx + mw / 2), -(my + mh / 2));
    card(ctx, mx, my, mw, mh, { glow: rgba(PALETTE.gold, 0.30) });
    setFontTracked(ctx, 26, 600, 0.12);
    ctx.fillStyle = PALETTE.goldInk;
    ctx.textAlign = 'left';
    ctx.fillText('THE ANSWER, RESOLVED', mx + 28, my + 46);
    setFont(ctx, 30, 600);
    ctx.fillStyle = PALETTE.ink;
    const lines = String(s.cellLines ?? '').split('\n').filter(Boolean);
    lines.forEach((ln, i) => ctx.fillText(ln, mx + 28, my + 110 + i * 48));
    ctx.restore();
    impactRing(ctx, mx + mw / 2, my + mh / 2, t, (s.cellT ?? 600) + t * 0 + t - t + (g.beatT - (s.cellT ?? 600)), 90, 1, PALETTE.gold);
  }
  ozHost(g, W * 0.855, s.cell !== undefined ? 'present' : 'think');
  sourceTag(ctx, W, s.source ?? 'U.S. Treasury press release sb0682 · IRS IR-2026-132 · Nov 5, 2026', 1012);
}

/** twoLists — the cold open's second image: the 2018 list and the 2026
 *  list side by side, the same tract highlighted on both, the two-clock
 *  seed planted between them. */
export function twoListsScene(g: SceneCtx): void {
  const { ctx, W, H, t, s } = g;
  ozBg(g, { plate: 'gold' });
  const colW = W * 0.30;
  const x1 = W * 0.115, x2 = W * 0.475;
  const y0 = 170, hh = 470;
  const inP = (at: number) => clamp01((t - at) / 700);
  // the two sheets
  for (const [i, sx] of [x1, x2].entries()) {
    const p = inP(i === 0 ? 100 : 500);
    ctx.save();
    ctx.globalAlpha = p;
    ctx.translate(sx + colW / 2, y0 + hh / 2);
    const sc = 0.94 + 0.06 * easeOutBack(p);
    ctx.scale(sc, sc);
    ctx.translate(-(sx + colW / 2), -(y0 + hh / 2));
    card(ctx, sx, y0, colW, hh, { glow: i === 1 ? rgba(PALETTE.gold, 0.22) : undefined });
    ctx.restore();
    setFontTracked(ctx, 26, 600, 0.12);
    ctx.fillStyle = i === 0 ? PALETTE.inkSoft : PALETTE.goldInk;
    ctx.textAlign = 'left';
    ctx.fillText(i === 0 ? 'THE 2018 LIST' : 'THE NOV 5, 2026 LIST', sx + 30, y0 + 48);
    ctx.font = '400 26px Inter';
    ctx.fillStyle = PALETTE.inkSoft;
    ctx.fillText(i === 0 ? '8,764 tracts designated' : '6,576 tracts designated', sx + 30, y0 + 86);
    // rows
    for (let r = 0; r < 7; r++) {
      const ry = y0 + 128 + r * 44;
      const hi = r === 2;
      if (hi) {
        ctx.fillStyle = rgba(i === 0 ? PALETTE.survey : PALETTE.gold, 0.16);
        roundRect(ctx, sx + 20, ry - 22, colW - 40, 34, 7);
        ctx.fill();
        ctx.strokeStyle = rgba(i === 0 ? PALETTE.survey : PALETTE.gold, 0.8);
        ctx.lineWidth = 2;
        roundRect(ctx, sx + 20, ry - 22, colW - 40, 34, 7);
        ctx.stroke();
      }
      setFont(ctx, 26, hi ? 600 : 400);
      ctx.fillStyle = hi ? PALETTE.ink : PALETTE.inkSoft;
      ctx.fillText(`TRACT 51013${(1099 + r * 3) % 10000}`, sx + 34, ry);
      if (hi) {
        setFontTracked(ctx, 26, 600, 0.1);
        ctx.fillStyle = i === 0 ? PALETTE.survey : PALETTE.goldInk;
        ctx.fillText(i === 0 ? 'EXPIRES 2028' : 'EFFECTIVE 2027', sx + 34, ry + 58);
      }
    }
  }
  // the seed between the maps — "two maps, two clocks"
  const seedP = inP(1700);
  if (seedP > 0) {
    ctx.save();
    ctx.globalAlpha = seedP;
    const bx = (x1 + colW + x2) / 2 + 8;
    ctx.strokeStyle = rgba(PALETTE.gold, 0.8);
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(x1 + colW + 6, y0 + 198);
    ctx.lineTo(x2 - 6, y0 + 198);
    ctx.stroke();
    drawK(ctx, bx, y0 + 198, 26, 3.4, PALETTE.gold, seedP);
    ctx.restore();
  }
  // the spine question chip — "which map is your deal on?"
  if (s.spine) {
    const sp = clamp01((t - 2000) / 700);
    ctx.save();
    ctx.globalAlpha = sp;
    // the card registers in ABSOLUTE design space (the guard reads registrations)
    card(ctx, W / 2 - 330, 648, 660, 96, { glow: rgba(PALETTE.gold, 0.26), settle: { t, landT: 2000 } });
    setFont(ctx, 34, 600, FONT_DISPLAY);
    ctx.fillStyle = PALETTE.ink;
    ctx.textAlign = 'center';
    ctx.fillText('Two maps. Two sets of rules. One wiring date.', W / 2, 708);
    ctx.restore();
    registerText('spineQ', W / 2 - 304, 666, 608, 62);
  }
  ozHost(g, W * 0.855, s.spine ? 'present' : 'pointL', { faceDir: 'left' });
  sourceTag(ctx, W, s.source ?? 'Treasury sb0682 · IRS Notice 2026-40', 1012);
}

// ═════════════════════════════════════════════════════════════════════════════
// CH2 — ACT I: two clocks and a disappearing number
// ═════════════════════════════════════════════════════════════════════════════

/** twoCalendars — the calendar page with Dec 31, 2026 circled in seal-red
 *  and Jan 1, 2027 circled in jade; the "the bill arrives on a fixed date"
 *  beat and its plain-terms translation. */
export function twoCalendarsScene(g: SceneCtx): void {
  const { ctx, W, t, s } = g;
  ozBg(g, { plate: 'down' });
  const cx = W * 0.355, cy = 430, r = 190;
  // the calendar page
  const inP = easeOutBack(clamp01(t / 800));
  // the card registers in ABSOLUTE design space
  card(ctx, cx - 170, cy - 210, 340, 420, {});
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(inP, inP);
  // the header
  ctx.fillStyle = PALETTE.seal;
  roundRect(ctx, -170, -210, 340, 64, 22);
  ctx.fill();
  setFontTracked(ctx, 28, 600, 0.1);
  ctx.fillStyle = PALETTE.white;
  ctx.textAlign = 'center';
  ctx.fillText('DECEMBER 2026', 0, -165);
  // the date grid
  setFont(ctx, 26, 400);
  ctx.fillStyle = PALETTE.inkSoft;
  for (let wkc = 0; wkc < 5; wkc++) {
    for (let d = 0; d < 7; d++) {
      const day = wkc * 7 + d + 1;
      if (day > 31) break;
      const dx = -140 + d * 47, dy = -96 + wkc * 58;
      const is31 = day === 31;
      ctx.fillStyle = is31 ? PALETTE.ink : PALETTE.inkSoft;
      ctx.textAlign = 'center';
      ctx.fillText(String(day), dx, dy);
      if (is31) {
        // the seal-red circle draws around the 31
        const cp = clamp01((t - 700) / 600);
        ctx.save();
        ctx.strokeStyle = PALETTE.seal;
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.ellipse(dx, dy + 2, 26, 22, -0.15, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * cp);
        ctx.stroke();
        ctx.restore();
      }
    }
  }
  ctx.restore();
  // the jade circle — January 1, 2027
  const jx = W * 0.635, jy = 430;
  const jp = clamp01((t - (s.janT ?? 1800)) / 600);
  if (jp > 0) {
    ctx.save();
    ctx.globalAlpha = jp;
    card(ctx, jx - 150, jy - 120, 300, 240, { tint: rgba(PALETTE.up, 0.35) });
    setFontTracked(ctx, 26, 600, 0.1);
    ctx.fillStyle = PALETTE.up;
    ctx.textAlign = 'center';
    ctx.fillText('JANUARY 1, 2027', jx, jy - 60);
    setFont(ctx, 64, 700, FONT_DISPLAY);
    ctx.fillStyle = PALETTE.ink;
    ctx.fillText('DAY ONE', jx, jy + 20);
    setFont(ctx, 26, 400);
    ctx.fillStyle = PALETTE.inkSoft;
    ctx.fillText('the rolling clock starts', jx, jy + 66);
    ctx.restore();
    impactRing(ctx, jx, jy, t, (s.janT ?? 1800) + (t - t) + (g.beatT - (s.janT ?? 1800)), 120, 1, PALETTE.up);
  }
  // the fixed-date law chip — "the tax is payable next April"
  if (s.due) {
    const dp = clamp01((t - (s.dueT ?? 2600)) / 600);
    ctx.save();
    ctx.globalAlpha = dp;
    chip(ctx, 'THE GAIN LANDS ON YOUR 2026 RETURN — PAYABLE APRIL, FUND SOLD OR NOT', W * 0.5 - 560, 690, {
      size: 26, bg: rgba('#3C2F2A', 0.94), fg: PALETTE.white, border: rgba(PALETTE.seal, 0.7),
      iconDot: PALETTE.seal, settle: { t, landT: (s.dueT ?? 2600) },
    });
    ctx.restore();
  }
  ozHost(g, W * 0.86, s.due ? 'present' : 'pointL', { faceDir: 'left' });
  sourceTag(ctx, W, s.source ?? 'IRC §1400Z-2(b)(1)(B) · Greenberg Traurig alert, Jul 20, 2026', 1012);
}

/** struckNumber — the on-screen self-correction: the 2019 explainer's
 *  "up to 15%" struck through in vermilion; the amended statute beside it
 *  reads "10% at five years". THE trust beat. */
export function struckNumberScene(g: SceneCtx): void {
  const { ctx, W, t, s } = g;
  ozBg(g, { plate: 'down' });
  const y0 = 190, hh = 430;
  // LEFT — the 2019 explainer card
  const lx = W * 0.105, lw = W * 0.365;
  card(ctx, lx, y0, lw, hh, { alpha: 0.92 });
  setFontTracked(ctx, 26, 600, 0.12);
  ctx.fillStyle = PALETTE.inkSoft;
  ctx.textAlign = 'left';
  ctx.fillText('THE 2019 MENTAL MODEL', lx + 32, y0 + 52);
  setFont(ctx, 128, 700, FONT_DISPLAY);
  ctx.fillStyle = PALETTE.ink;
  ctx.fillText('15%', lx + 32, y0 + 218);
  const pctW = ctx.measureText('15%').width;
  // the strike — vermilion, drawn on the sentence that corrects it
  const strikeP = clamp01((t - (s.strikeT ?? 400)) / 420);
  if (strikeP > 0) {
    ctx.save();
    ctx.strokeStyle = PALETTE.seal;
    ctx.lineWidth = 13;
    ctx.lineCap = 'round';
    const sx0 = lx + 22, sx1 = lx + 32 + pctW + 10;
    const sy = y0 + 178;
    ctx.beginPath();
    ctx.moveTo(sx0, sy + 26 * (1 - strikeP) - 12);
    ctx.lineTo(sx0 + (sx1 - sx0) * strikeP, sy + 26 * strikeP + 14);
    ctx.stroke();
    ctx.restore();
    impactRing(ctx, sx1, sy + 14, t, (s.strikeT ?? 400) + 380 + (g.beatT - (s.strikeT ?? 400)), 80, 1, PALETTE.seal);
  }
  setFont(ctx, 27, 400);
  ctx.fillStyle = PALETTE.inkSoft;
  ctx.fillText('10% at five years + 5% at seven', lx + 32, y0 + 296);
  ctx.fillText('"if you hit both milestones"', lx + 32, y0 + 340);
  // RIGHT — the amended statute
  const rx = W * 0.48, rw = W * 0.30;
  const rp = clamp01((t - 900) / 700);
  ctx.save();
  ctx.globalAlpha = rp;
  ctx.translate(rx + rw / 2, y0 + hh / 2);
  const sc = 0.94 + 0.06 * easeOutBack(rp);
  ctx.scale(sc, sc);
  ctx.translate(-(rx + rw / 2), -(y0 + hh / 2));
  card(ctx, rx, y0, rw, hh, { glow: rgba(PALETTE.up, 0.2) });
  ctx.restore();
  setFontTracked(ctx, 26, 600, 0.12);
  ctx.fillStyle = PALETTE.up;
  ctx.textAlign = 'left';
  ctx.fillText('OBBBA §70421 · THE AMENDED STATUTE', rx + 32, y0 + 52);
  setFont(ctx, 128, 700, FONT_DISPLAY);
  ctx.fillStyle = PALETTE.ink;
  ctx.fillText('10%', rx + 32, y0 + 218);
  setFont(ctx, 27, 400);
  ctx.fillStyle = PALETTE.inkSoft;
  ctx.fillText('one step-up, at five years', rx + 32, y0 + 296);
  ctx.fillText('the seven-year 5% is repealed', rx + 32, y0 + 340);
  // the correction chip
  if (s.correct) {
    const cp = clamp01((t - 2100) / 600);
    ctx.save();
    ctx.globalAlpha = cp;
    chip(ctx, 'IF A PITCH DECK STILL SHOWS 15%, THE DECK DESCRIBES A PROGRAM THAT ENDED', W * 0.5 - 600, 676, {
      size: 26, bg: rgba('#12241C', 0.94), fg: PALETTE.goldInk, border: rgba(PALETTE.gold, 0.5),
      iconDot: PALETTE.seal, settle: { t, landT: 2100 },
    });
    ctx.restore();
  }
  ozHost(g, W * 0.86, 'present', { faceDir: 'left' });
  sourceTag(ctx, W, s.source ?? 'OBBBA §70421 (P.L. 119-21) amending IRC §1400Z-2(b)(2)(B) · EIG, Jul 2025', 1012);
}

/** rollingClock — the clock you carry: a circular 5-year dial whose
 *  window rolls with the investment date; three trigger chips; then the
 *  two neighbor timelines sliding past each other (cohort misalignment). */
export function rollingClockScene(g: SceneCtx): void {
  const { ctx, W, t, s } = g;
  ozBg(g, { plate: 'neutral' });
  const cx = W * 0.30, cy = 425, R = 175;
  const inP = easeOutBack(clamp01(t / 800));
  // the dial
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(inP, inP);
  // the ring
  ctx.strokeStyle = rgba(PALETTE.gold, 0.85);
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.arc(0, 0, R, 0, Math.PI * 2);
  ctx.stroke();
  // the rolling window — a jade arc that rotates slowly (the clock you carry)
  const roll = t / 5200;
  ctx.save();
  ctx.rotate(roll);
  ctx.strokeStyle = PALETTE.up;
  ctx.lineWidth = 17;
  ctx.beginPath();
  ctx.arc(0, 0, R, -0.35, 0.35);
  ctx.stroke();
  ctx.restore();
  // tick marks + YEAR labels
  for (let i = 0; i < 20; i++) {
    const a = (i / 20) * Math.PI * 2 - Math.PI / 2;
    const inner = i % 5 === 0 ? R - 22 : R - 12;
    ctx.strokeStyle = rgba(PALETTE.ink, i % 5 === 0 ? 0.9 : 0.4);
    ctx.lineWidth = i % 5 === 0 ? 3.4 : 2;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * inner, Math.sin(a) * inner);
    ctx.lineTo(Math.cos(a) * (R - 4), Math.sin(a) * (R - 4));
    ctx.stroke();
  }
  setFont(ctx, 26, 600);
  ctx.fillStyle = PALETTE.ink;
  ctx.textAlign = 'center';
  ctx.fillText('YEAR 1', 0, -R / 2 + 30);
  ctx.fillText('YEAR 5', 0, R / 2 - 18);
  setFont(ctx, 30, 700, FONT_DISPLAY);
  ctx.fillStyle = PALETTE.goldInk;
  ctx.fillText('5 YEARS', 0, 8);
  setFont(ctx, 26, 400);
  ctx.fillStyle = PALETTE.inkSoft;
  ctx.fillText('from YOUR investment date', 0, 44);
  ctx.restore();
  // the three trigger chips — SALE / INCLUSION EVENT / 5 YEARS
  const triggers = ['YOU SELL', 'AN INCLUSION EVENT', 'FIVE YEARS PASS'];
  triggers.forEach((tr, i) => {
    const cp = clamp01((t - 900 - i * 420) / 480);
    if (cp <= 0) return;
    ctx.save();
    ctx.globalAlpha = cp;
    const tx = W * 0.30 - 260 + i * 260;
    const ty = 680;
    ctx.translate(tx + 110, ty + 26);
    ctx.scale(0.9 + 0.1 * easeOutBack(cp), 0.9 + 0.1 * easeOutBack(cp));
    ctx.translate(-(tx + 110), -(ty + 26));
    chip(ctx, tr, tx, ty, {
      size: 27, bg: rgba('#12241C', 0.94), fg: PALETTE.ink, border: rgba(PALETTE.up, 0.55),
      iconDot: PALETTE.up, settle: { t, landT: 900 + i * 420 },
    });
    ctx.restore();
  });
  // whichever happens first
  setFontTracked(ctx, 26, 600, 0.12);
  ctx.fillStyle = PALETTE.goldInk;
  ctx.textAlign = 'center';
  ctx.fillText('WHICHEVER HAPPENS FIRST — NO COMMON DECEMBER ANYMORE', W * 0.30, 604);
  // the cohort misalignment — two timelines sliding past each other
  if (s.cohort) {
    const cop = clamp01((t - (s.cohortT ?? 2400)) / 800);
    ctx.save();
    ctx.globalAlpha = cop;
    const tlY = 250;
    // timeline A — your neighbor (wired in March)
    ctx.strokeStyle = rgba(PALETTE.survey, 0.9);
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(W * 0.55, tlY);
    ctx.lineTo(W * 0.955, tlY);
    ctx.stroke();
    // timeline B — you (wired in February next year)
    ctx.strokeStyle = rgba(PALETTE.gold, 0.9);
    ctx.beginPath();
    ctx.moveTo(W * 0.55, tlY + 64);
    ctx.lineTo(W * 0.955, tlY + 64);
    ctx.stroke();
    // the offsets
    for (const [yy, col, label, dxy] of [
      [tlY, PALETTE.survey, 'NEIGHBOR · WIRED IN MARCH', 0],
      [tlY + 64, PALETTE.gold, 'YOU · WIRED IN FEBRUARY', 0],
    ] as [number, string, string, number][]) {
      setFontTracked(ctx, 26, 600, 0.1);
      ctx.fillStyle = col;
      ctx.textAlign = 'left';
      ctx.fillText(label, W * 0.55, yy - 14);
      // the 5-year window brackets
      const off = 40 + dxy;
      ctx.lineWidth = 3;
      ctx.strokeRect(W * 0.60 + off, yy - 9, W * 0.24, 18);
      ctx.fillStyle = col;
      ctx.font = '600 26px Inter';
      ctx.fillText('5-YEAR CLOCK', W * 0.60 + off + 8, yy + 34);
    }
    setFontTracked(ctx, 26, 600, 0.14);
    ctx.fillStyle = PALETTE.goldInk;
    ctx.fillText('COHORT MISALIGNMENT', W * 0.55, tlY - 58);
    ctx.restore();
  }
  ozHost(g, W * 0.86, 'present', { faceDir: 'left' });
  sourceTag(ctx, W, s.source ?? 'IRS Notice 2026-40, Jun 18, 2026 · rolling five-year inclusion', 1012);
}

/** freezeCurve — the ten-year exclusion with a ceiling: the growth curve
 *  rises, the basis FREEZES at the 30th anniversary, everything after is
 *  taxable. A freeze, not a forfeiture. */
export function freezeCurveScene(g: SceneCtx): void {
  const { ctx, W, t, s } = g;
  ozBg(g, { plate: 'neutral' });
  const x0 = W * 0.13, y0 = 236, gw = W * 0.60, gh = 430;
  // the parchment chart panel — the freeze curve as an ink-on-document
  // chart (the episode's material language carries the data)
  ctx.fillStyle = PALETTE.white;
  roundRect(ctx, x0 - 34, y0 - 56, gw + 68, gh + 106, 14);
  ctx.fill();
  ctx.strokeStyle = rgba(PALETTE.gold, 0.5);
  ctx.lineWidth = 2;
  roundRect(ctx, x0 - 34, y0 - 56, gw + 68, gh + 106, 14);
  ctx.stroke();
  // the axes (dark ink on parchment)
  ctx.strokeStyle = 'rgba(62,48,7,0.75)';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(x0, y0);
  ctx.lineTo(x0, y0 + gh);
  ctx.lineTo(x0 + gw, y0 + gh);
  ctx.stroke();
  // the taxable-after-30 shade (right zone)
  const frX = x0 + gw * 0.68;
  const frP = clamp01((t - (s.freezeT ?? 1600)) / 800);
  ctx.save();
  ctx.globalAlpha = frP * 0.5;
  ctx.fillStyle = rgba(PALETTE.down, 0.16);
  ctx.fillRect(frX, y0, x0 + gw - frX, gh);
  ctx.strokeStyle = rgba(PALETTE.seal, 0.85);
  ctx.lineWidth = 3.4;
  ctx.setLineDash([10, 8]);
  ctx.beginPath();
  ctx.moveTo(frX, y0);
  ctx.lineTo(frX, y0 + gh);
  ctx.stroke();
  ctx.setLineDash([]);
  setFontTracked(ctx, 26, 600, 0.1);
  ctx.fillStyle = PALETTE.down;
  ctx.textAlign = 'left';
  ctx.fillText('TAXABLE AGAIN', frX + 14, y0 + 40);
  ctx.restore();
  // the growth curve — draws on, then FLATTENS at the freeze
  const drawP = clamp01(t / 1500);
  ctx.save();
  ctx.beginPath();
  const N = 90;
  for (let i = 0; i <= N * drawP; i++) {
    const fx = i / N;
    const growth = 1 - Math.exp(-fx * 3.1);
    const x = x0 + fx * gw;
    const y = y0 + gh - growth * gh * 0.82;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.strokeStyle = PALETTE.upVivid;
  ctx.lineWidth = 8;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.stroke();
  ctx.restore();
  // the freeze cap — the curve flattens; a brass plate under the line
  if (frP > 0) {
    ctx.save();
    ctx.globalAlpha = frP;
    const flatY = y0 + gh - (1 - Math.exp(-0.68 * 3.1)) * gh * 0.82;
    ctx.fillStyle = rgba(PALETTE.gold, 0.9);
    roundRect(ctx, frX - 5, flatY - 9, x0 + gw - frX + 5, 9, 4);
    ctx.fill();
    setFontTracked(ctx, 26, 600, 0.12);
    ctx.fillStyle = PALETTE.goldInk;
    ctx.fillText('BASIS FREEZES — YEAR 30', frX + 14, flatY - 20);
    ctx.restore();
  }
  // axis labels
  setFont(ctx, 26, 400);
  ctx.fillStyle = PALETTE.inkSoft;
  ctx.textAlign = 'left';
  ctx.fillText('year 0', x0 - 6, y0 + gh + 40);
  ctx.textAlign = 'center';
  ctx.fillText('year 30', frX, y0 + gh + 40);
  ctx.fillText('beyond', x0 + gw - 40, y0 + gh + 40);
  // the translation card
  if (s.plain) {
    const pp = clamp01((t - (s.plainT ?? 2400)) / 600);
    ctx.save();
    ctx.globalAlpha = pp;
    const px = W * 0.72, pw = W * 0.19;
    card(ctx, px, 300, pw, 300, {});
    ctx.fillStyle = PALETTE.white;
    roundRect(ctx, px + 3, 303, pw - 6, 294, 20);
    ctx.fill();
    setFontTracked(ctx, 26, 600, 0.12);
    ctx.fillStyle = PALETTE.goldInk;
    ctx.textAlign = 'left';
    ctx.fillText('IN PLAIN TERMS', px + 26, 348);
    setFont(ctx, 26, 400);
    ctx.fillStyle = PALETTE.ink;
    ctx.fillStyle = '#3E3007';
    const lines = wrapText(ctx, 'Tax-free on the way out — but only the growth inside the thirty-year window. For a family thinking in generations, that is a planning boundary.', pw - 52, 26);
    lines.forEach((ln, i) => ctx.fillText(ln, px + 26, 400 + i * 40));
    ctx.restore();
  }
  sourceTag(ctx, W, s.source ?? 'IRS Notice 2026-40 · FMV step-up at earlier of sale or 30th anniversary', 1012);
}
function flatYFor(s: Record<string, unknown>): number {
  // the host's point rides the freeze line (scene-space approximation)
  return 236 + 430 - (1 - Math.exp(-0.68 * 3.1)) * 430 * 0.82;
}

/** regimeFlip — THE HINGE of the whole transition: two dates on a timeline
 *  ("gain realized" · "investment made"); the arrow moves the second one
 *  across Jan 1, 2027 and the regime label flips 1.0 → 2.0. */
export function regimeFlipScene(g: SceneCtx): void {
  const { ctx, W, t, s } = g;
  ozBg(g, { plate: 'gold' });
  const tlY = 400;
  const x0 = W * 0.14, x1 = W * 0.86;
  // the timeline
  ctx.strokeStyle = rgba(PALETTE.grid, 0.9);
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(x0, tlY);
  ctx.lineTo(x1, tlY);
  ctx.stroke();
  // the border — January 1, 2027
  const bx = W * 0.56;
  const bp = clamp01(t / 700);
  ctx.save();
  ctx.globalAlpha = bp;
  ctx.strokeStyle = PALETTE.up;
  ctx.lineWidth = 5;
  ctx.setLineDash([12, 9]);
  ctx.beginPath();
  ctx.moveTo(bx, tlY - 190);
  ctx.lineTo(bx, tlY + 150);
  ctx.stroke();
  ctx.setLineDash([]);
  setFontTracked(ctx, 27, 600, 0.1);
  ctx.fillStyle = PALETTE.up;
  ctx.textAlign = 'center';
  ctx.fillText('JAN 1, 2027', bx, tlY - 205);
  ctx.restore();
  // the two dates
  const gainX = W * 0.24;
  chip(ctx, 'GAIN REALIZED · DEC 2026', gainX - 165, tlY + 84, {
    size: 26, bg: PALETTE.white, fg: '#3E3007', border: rgba(PALETTE.survey, 0.7), iconDot: PALETTE.survey,
  });
  // the investment date — MOVES across the border
  const invP = clamp01((t - (s.moveT ?? 900)) / 1100);
  const invX = lerp(W * 0.40, W * 0.70, easeInOutSine(invP));
  ctx.save();
  ctx.strokeStyle = rgba(PALETTE.gold, 0.95);
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(invX, tlY);
  ctx.lineTo(invX, tlY - 120);
  ctx.stroke();
  ctx.fillStyle = PALETTE.gold;
  ctx.beginPath();
  ctx.moveTo(invX, tlY - 120);
  ctx.lineTo(invX - 9, tlY - 138);
  ctx.lineTo(invX + 9, tlY - 138);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
  chip(ctx, 'INVESTMENT MADE', invX - 118, tlY - 206, {
    size: 26, bg: rgba('#2A3830', 0.96), fg: PALETTE.goldInk, border: rgba(PALETTE.gold, 0.8),
  });
  // the regime label flips 1.0 → 2.0 as the arrow crosses
  const flipped = invX > bx;
  const regX = W * 0.79, regY = 250;
  ctx.save();
  const pop = flipped ? clamp01((t - (s.moveT ?? 900) - 1050) / 420) : 0;
  card(ctx, regX - 130, regY - 86, 260, 172, { glow: flipped ? rgba(PALETTE.up, 0.4) : undefined, settle: flipped ? { t, landT: (s.moveT ?? 900) + 1050 } : undefined });
  ctx.translate(regX, regY);
  if (flipped && pop > 0) {
    const p2 = easeOutBack(pop);
    ctx.scale(p2, p2);
  }
  setFontTracked(ctx, 26, 600, 0.14);
  ctx.fillStyle = PALETTE.inkSoft;
  ctx.textAlign = 'center';
  ctx.fillText('REGIME', 0, -44);
  setFont(ctx, 96, 700, FONT_DISPLAY);
  ctx.fillStyle = flipped ? PALETTE.up : PALETTE.goldInk;
  ctx.fillText(flipped ? '2.0' : '1.0', 0, 48);
  ctx.restore();
  if (flipped && pop >= 1) {
    impactRing(ctx, regX, regY, t, (s.moveT ?? 900) + 1050 + (g.beatT - ((s.moveT ?? 900) + 1050)), 130, 1, PALETTE.up);
  }
  // the notice quote — the border sentence
  if (s.notice) {
    const np = clamp01((t - (s.noticeT ?? 2600)) / 600);
    ctx.save();
    ctx.globalAlpha = np;
    chip(ctx, 'THE GAIN DATE IS NOT THE BORDER. THE INVESTMENT DATE IS.', W * 0.5 - 440, 620, {
      size: 27, bg: rgba('#12241C', 0.95), fg: PALETTE.white, border: rgba(PALETTE.up, 0.75),
      iconDot: PALETTE.up, settle: { t, landT: (s.noticeT ?? 2600) },
    });
    ctx.restore();
  }
  ozHost(g, W * 0.90, flipped ? 'pointL' : 'pointR', { faceDir: flipped ? 'left' : 'right' });
  sourceTag(ctx, W, s.source ?? 'IRS Notice 2026-40 · Treas. Reg. §1.1400Z2(a)-1(b)(7) · 180-day window', 1012);
}

// ═════════════════════════════════════════════════════════════════════════════
// CH3 — ACT II: the smaller map
// ═════════════════════════════════════════════════════════════════════════════

// A coarse continental-US field — 10 rows × 26 columns of presence bits,
// hand-encoded from the census-tract silhouette. This is the episode's
// signature map object: the same field twice, 2018 and 2027.
const US_FIELD = [
  '..........XX...............',
  '....XXXXXXXXXXXXXXXXXXXX...',
  'XXXXXXXXXXXXXXXXXXXXXXXXXXX',
  'XXXXXXXXXXXXXXXXXXXXXXXXXXX',
  'XXXXXXXXXXXXXXXXXXXXXXXXXX.',
  '.XXXXXXXXXXXXXXXXXXXXXXXX..',
  '..XXXXXXXXXXXXXXXXXXXXXX...',
  '...XXXXXXXXXXXXXXXXXXXX....',
  '....XXXXXXXXXXXXXXXXX......',
  '.....XXXX.XXX.XXXXX........',
];

/** mapThin — the map that shrank: 8,764 dots → 6,576; about a quarter of
 *  the dots fade out on the sentence. The counters do the arithmetic. */
export function mapThinScene(g: SceneCtx): void {
  const { ctx, W, t, s } = g;
  ozBg(g, { plate: 'up' });
  const fx = W * 0.115, fy = 195;
  const cw = 47, chh = 47;
  const total = US_FIELD.reduce((a, r) => a + (r.match(/X/g)?.length ?? 0), 0);
  const thinP = clamp01((t - (s.thinT ?? 1200)) / 1300);
  let drawn = 0;
  for (let r = 0; r < US_FIELD.length; r++) {
    for (let c = 0; c < US_FIELD[r].length; c++) {
      if (US_FIELD[r][c] !== 'X') continue;
      const id = drawn++;
      const x = fx + c * cw, y = fy + r * chh;
      const ph = hash01(id * 3.77 + g.chapterIdx);
      // each dot fades out on its own thin-window (a quarter of the field)
      const gone = thinP > 0 && ph < 0.26 * thinP;
      const jp = clamp01(t / 900 - id / total * 0.7);
      ctx.save();
      if (gone) ctx.globalAlpha = Math.max(0, 1 - thinP * 1.6);
      ctx.globalAlpha *= jp;
      ctx.fillStyle = gone ? rgba(PALETTE.sage, 0.55) : ph < 0.38 ? PALETTE.survey : rgba(PALETTE.ink, 0.75);
      ctx.beginPath();
      ctx.arc(x + cw / 2, y + chh / 2, gone ? 7 : 9.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }
  // the counters — 8,764 → 6,576
  const c1x = W * 0.595, c2x = W * 0.765;
  card(ctx, c1x, 210, 260, 190, {});
  setFontTracked(ctx, 26, 600, 0.12);
  ctx.fillStyle = PALETTE.inkSoft;
  ctx.textAlign = 'left';
  ctx.fillText('THE 2018 MAP', c1x + 26, 254);
  setFont(ctx, 76, 700, FONT_DISPLAY);
  ctx.fillStyle = PALETTE.ink;
  ctx.fillText('8,764', c1x + 26, 330);
  setFont(ctx, 26, 400);
  ctx.fillStyle = PALETTE.inkSoft;
  ctx.fillText('census tracts', c1x + 26, 372);
  const c2p = clamp01((t - (s.thinT ?? 1200)) / 500);
  ctx.save();
  ctx.globalAlpha = c2p;
  card(ctx, c2x, 210, 260, 190, { glow: rgba(PALETTE.up, 0.28), settle: { t, landT: (s.thinT ?? 1200) } });
  ctx.restore();
  setFontTracked(ctx, 26, 600, 0.12);
  ctx.fillStyle = PALETTE.up;
  ctx.textAlign = 'left';
  ctx.fillText('THE 2027 MAP', c2x + 26, 254);
  setFont(ctx, 76, 700, FONT_DISPLAY);
  ctx.fillStyle = PALETTE.ink;
  ctx.fillText(String(Math.round(lerp(8764, 6576, thinP))).replace(/\B(?=(\d{3})+(?!\d))/g, ','), c2x + 26, 330);
  setFont(ctx, 26, 400);
  ctx.fillStyle = PALETTE.inkSoft;
  ctx.fillText('census tracts', c2x + 26, 372);
  // the "this was the point" chip
  if (s.point) {
    const pp = clamp01((t - (s.pointT ?? 2400)) / 600);
    ctx.save();
    ctx.globalAlpha = pp;
    chip(ctx, 'NOT A BUDGET CUT. THE POINT.', W * 0.5 - 260, 460, {
      size: 28, bg: rgba('#12241C', 0.95), fg: PALETTE.goldInk, border: rgba(PALETTE.gold, 0.7),
      iconDot: PALETTE.seal, settle: { t, landT: (s.pointT ?? 2400) },
    });
    ctx.restore();
  }
  // the "about a quarter fewer" tag between counters
  setFontTracked(ctx, 26, 600, 0.1);
  ctx.fillStyle = PALETTE.down;
  ctx.textAlign = 'center';
  ctx.fillText('−25%', (c1x + 260 + c2x) / 2, 310);
  // hostless — the map and the counters own the full frame
  sourceTag(ctx, W, s.source ?? 'Treasury sb0682 · EIG "Where Things Stand", Jul 2025', 1012);
}

/** filterStack — the three tightened screws, stacking over the map's
 *  remains: MFI 80→70, the poverty ceiling, the contiguous repeal. */
export function filterStackScene(g: SceneCtx): void {
  const { ctx, W, t, s } = g;
  ozBg(g, { plate: 'up' });
  const filters = [
    { k: 'INCOME TEST', v: 'MFI ≤ 80% → ≤ 70%', note: 'the median-income bar drops ten points' },
    { k: 'POVERTY ROUTE', v: '20% POVERTY + NEW 125% MFI CEILING', note: 'the loophole that let wealthy tracts wear the label closes' },
    { k: 'CONTIGUOUS RULE', v: 'REPEALED', note: 'every tract qualifies on its own now' },
  ];
  const y0 = 208;
  filters.forEach((f, i) => {
    const fp = clamp01((t - 500 - i * 900) / 620);
    if (fp <= 0) return;
    const fy = y0 + i * 152;
    ctx.save();
    ctx.globalAlpha = fp;
    ctx.translate(W * 0.36, fy + 52);
    ctx.scale(0.93 + 0.07 * easeOutBack(fp), 0.93 + 0.07 * easeOutBack(fp));
    ctx.translate(-(W * 0.36), -(fy + 52));
    card(ctx, W * 0.115, fy, W * 0.49, 124, { settle: { t, landT: 500 + i * 900 }, tint: rgba(PALETTE.up, 0.22) });
    setFontTracked(ctx, 27, 600, 0.12);
    ctx.fillStyle = PALETTE.up;
    ctx.textAlign = 'left';
    ctx.fillText(f.k, W * 0.115 + 30, fy + 48);
    setFont(ctx, 33, 700, FONT_DISPLAY);
    ctx.fillStyle = PALETTE.ink;
    ctx.fillText(f.v, W * 0.115 + 30, fy + 98);
    // the count badge
    setFontTracked(ctx, 26, 600, 0.1);
    ctx.fillStyle = PALETTE.inkSoft;
    ctx.fillText(f.note.toUpperCase(), W * 0.115 + 30, fy + 132);
    ctx.restore();
    if (fp >= 1) {
      impactRing(ctx, W * 0.115 + 40, fy + 30, t, 500 + i * 900 + (g.beatT - (500 + i * 900)), 60, 0.7, PALETTE.up);
    }
  });
  // the plain-version card
  if (s.plain) {
    const pp = clamp01((t - (s.plainT ?? 3300)) / 600);
    ctx.save();
    ctx.globalAlpha = pp;
    const px = W * 0.615, pw = W * 0.17;
    card(ctx, px, 236, pw, 330, {});
    setFontTracked(ctx, 26, 600, 0.12);
    ctx.fillStyle = PALETTE.goldInk;
    ctx.textAlign = 'left';
    ctx.fillText('PLAIN VERSION', px + 28, 284);
    setFont(ctx, 26, 400);
    const lines = wrapText(ctx, 'Fewer places qualify. The places that do are poorer on average. The trick of borrowing a neighbor\u2019s eligibility is gone. If your thesis was a gentrifying tract that already feels expensive — that thesis just got harder.', pw - 56, 26);
    lines.forEach((ln, i) => ctx.fillText(ln, px + 28, 336 + i * 42));
    ctx.restore();
  }
  ozHost(g, W * 0.86, 'present', { faceDir: 'left' });
  sourceTag(ctx, W, s.source ?? 'OBBBA §70421 amending IRC §1400Z-1 · EIG, Jul 2025', 1012);
}

/** designationWindow — the decennial cycle: eligibility → nomination →
 *  certification → the 10-year window; the overlap variant shows the two
 *  maps' live spans (2018 zones to Dec 31 2028; 2027 map from Jan 1 2027). */
export function designationWindowScene(g: SceneCtx): void {
  const { ctx, W, t, s } = g;
  ozBg(g, { plate: 'neutral' });
  const tlY = 400;
  const x0 = W * 0.12, x1 = W * 0.88;
  ctx.strokeStyle = rgba(PALETTE.grid, 0.9);
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(x0, tlY);
  ctx.lineTo(x1, tlY);
  ctx.stroke();
  if (s.overlap) {
    // ── the two-map overlap view ──
    // the 2018 designation band — live through Dec 31, 2028
    const b18x = x0, b18w = (x1 - x0) * 0.52;
    const p18 = clamp01(t / 700);
    ctx.save();
    ctx.globalAlpha = p18;
    ctx.fillStyle = rgba(PALETTE.survey, 0.34);
    roundRect(ctx, b18x, tlY - 92, b18w, 56, 14);
    ctx.fill();
    ctx.strokeStyle = rgba(PALETTE.survey, 0.9);
    ctx.lineWidth = 2.6;
    roundRect(ctx, b18x, tlY - 92, b18w, 56, 14);
    ctx.stroke();
    setFontTracked(ctx, 26, 600, 0.1);
    ctx.fillStyle = PALETTE.ink;
    ctx.textAlign = 'left';
    ctx.fillText('2018 MAP · DESIGNATED UNTIL DEC 31, 2028', b18x + 18, tlY - 58);
    ctx.restore();
    // the 2027 designation band — live from Jan 1, 2027 through 2036
    const b27x = x0 + (x1 - x0) * 0.30, b27w = (x1 - x0) * 0.62;
    const p27 = clamp01((t - 700) / 700);
    ctx.save();
    ctx.globalAlpha = p27;
    ctx.fillStyle = rgba(PALETTE.gold, 0.30);
    roundRect(ctx, b27x, tlY + 34, b27w, 56, 14);
    ctx.fill();
    ctx.strokeStyle = rgba(PALETTE.gold, 0.9);
    roundRect(ctx, b27x, tlY + 34, b27w, 56, 14);
    ctx.stroke();
    setFontTracked(ctx, 26, 600, 0.1);
    ctx.fillStyle = PALETTE.goldInk;
    ctx.fillText('2027 MAP · JAN 1, 2027 → DEC 31, 2036', b27x + 18, tlY + 68);
    ctx.restore();
    // the overlap highlight
    const ovx = b27x, ovw = b18x + b18w - b27x;
    const pov = clamp01((t - (s.ovT ?? 1600)) / 600);
    if (pov > 0) {
      ctx.save();
      ctx.globalAlpha = pov * 0.75;
      ctx.fillStyle = rgba(PALETTE.up, 0.35);
      roundRect(ctx, ovx, tlY - 18, ovw, 34, 10);
      ctx.fill();
      setFontTracked(ctx, 26, 600, 0.12);
      ctx.fillStyle = PALETTE.white;
      ctx.textAlign = 'center';
      ctx.fillText('THE TWO-YEAR OVERLAP — TWO RULEBOOKS, SAME STREETS', ovx + ovw / 2, tlY + 5);
      ctx.restore();
    }
    // Puerto Rico's earlier expiry
    setFontTracked(ctx, 26, 600, 0.1);
    ctx.fillStyle = PALETTE.down;
    ctx.textAlign = 'left';
    ctx.fillText('PUERTO RICO EXPIRES DEC 31, 2027', x0 + 6, tlY - 118);
    // the vanishing tract — a dot that exits the 2018 band
    if (s.tract) {
      const tp = clamp01((t - (s.tractT ?? 2400)) / 700);
      ctx.save();
      ctx.globalAlpha = tp;
      const tx = x0 + (x1 - x0) * 0.44;
      ctx.fillStyle = PALETTE.white;
      roundRect(ctx, tx - 150, tlY - 210, 300, 64, 12);
      ctx.fill();
      ctx.strokeStyle = rgba(PALETTE.seal, 0.9);
      ctx.lineWidth = 2.6;
      roundRect(ctx, tx - 150, tlY - 210, 300, 64, 12);
      ctx.stroke();
      setFont(ctx, 26, 600);
      ctx.fillStyle = '#3E3007';
      ctx.textAlign = 'center';
      ctx.fillText('YOUR TRACT: NOT REDESIGNATED', tx, tlY - 168);
      ctx.restore();
    }
  } else {
    // ── the decennial cycle view ──
    const stops = [
      { x: 0.02, label: 'APR 2026', sub: 'ELIGIBLE UNIVERSE 25,332', col: PALETTE.survey },
      { x: 0.30, label: 'SUMMER 2026', sub: 'GOVERNORS NOMINATE ≤ 25%', col: PALETTE.survey },
      { x: 0.58, label: 'NOV 5, 2026', sub: 'TREASURY CERTIFIES 6,576', col: PALETTE.gold },
      { x: 0.88, label: '2036', sub: 'THE MAP REDRAWS', col: PALETTE.up },
    ];
    stops.forEach((st, i) => {
      const sp = clamp01((t - 400 - i * 520) / 520);
      if (sp <= 0) return;
      const sx = x0 + (x1 - x0) * st.x;
      ctx.save();
      ctx.globalAlpha = sp;
      ctx.fillStyle = st.col;
      ctx.beginPath();
      ctx.arc(sx, tlY, 13, 0, Math.PI * 2);
      ctx.fill();
      setFontTracked(ctx, 26, 600, 0.1);
      ctx.fillStyle = st.col;
      ctx.textAlign = 'center';
      ctx.fillText(st.label, sx, tlY - 56);
      setFont(ctx, 26, 400);
      ctx.fillStyle = PALETTE.inkSoft;
      ctx.fillText(st.sub, sx, tlY + 62);
      ctx.restore();
    });
    ctx.fillStyle = PALETTE.white;
    roundRect(ctx, W * 0.5 - 400, 176, 800, 60, 12);
    ctx.fill();
    ctx.strokeStyle = rgba(PALETTE.gold, 0.55);
    ctx.lineWidth = 2;
    roundRect(ctx, W * 0.5 - 400, 176, 800, 60, 12);
    ctx.stroke();
    setFontTracked(ctx, 26, 600, 0.14);
    ctx.fillStyle = '#3E3007';
    ctx.textAlign = 'center';
    ctx.fillText('A PERMANENT, DECENNIAL PROGRAM — NOT A ONE-OFF WITH A SUNSET', W / 2, 214);
  }
  sourceTag(ctx, W, s.source ?? 'IRS Notice 2026-40 · Rev. Proc. 2026-14 · Treasury eligible-tract list, Apr 6, 2026', 1012);
}

// ═════════════════════════════════════════════════════════════════════════════
// CH4 — ACT III: the rural arithmetic
// ═════════════════════════════════════════════════════════════════════════════

/** qrofSplit — the two columns: Standard QOF 10% vs Qualified Rural
 *  Opportunity Fund 30%; the 90% rural-asset test and the statutory
 *  definition of "rural" (not a vibe). */
export function qrofSplitScene(g: SceneCtx): void {
  const { ctx, W, t, s } = g;
  ozBg(g, { plate: 'gold' });
  const y0 = 196, hh = 420;
  const cols = [
    { x: W * 0.09, w: W * 0.38, kicker: 'STANDARD QOF', big: '10%', note: 'the step-up after five years', col: PALETTE.inkSoft, glow: undefined as string | undefined },
    { x: W * 0.50, w: W * 0.29, kicker: 'QUALIFIED RURAL OPPORTUNITY FUND', big: '30%', note: 'the rural step-up — the headline of the reboot', col: PALETTE.up, glow: rgba(PALETTE.up, 0.25) },
  ];
  cols.forEach((c, i) => {
    const cp = clamp01((t - 300 - i * 500) / 620);
    if (cp <= 0) return;
    ctx.save();
    ctx.globalAlpha = cp;
    ctx.translate(c.x + c.w / 2, y0 + hh / 2);
    ctx.scale(0.94 + 0.06 * easeOutBack(cp), 0.94 + 0.06 * easeOutBack(cp));
    ctx.translate(-(c.x + c.w / 2), -(y0 + hh / 2));
    card(ctx, c.x, y0, c.w, hh, { glow: c.glow, settle: { t, landT: 300 + i * 500 } });
    ctx.restore();
    setFontTracked(ctx, 26, 600, 0.12);
    ctx.fillStyle = c.col;
    ctx.textAlign = 'left';
    const kick = c.kicker.length > 30 ? 'QUALIFIED RURAL FUND (QROF)' : c.kicker;
    ctx.fillText(kick, c.x + 32, y0 + 52);
    setFont(ctx, 130, 700, FONT_DISPLAY);
    ctx.fillStyle = PALETTE.ink;
    ctx.fillText(c.big, c.x + 32, y0 + 196);
    setFont(ctx, 26, 400);
    ctx.fillStyle = PALETTE.inkSoft;
    ctx.fillText(c.note, c.x + 32, y0 + 260);
  });
  // the two conditions of the 30% — the 90% test + the statutory "rural"
  const condP = clamp01((t - 1500) / 700);
  if (condP > 0) {
    ctx.save();
    ctx.globalAlpha = condP;
    const cx = W * 0.50, cw = W * 0.29;
    chip(ctx, '90% OF ASSETS IN RURAL PROPERTY', cx + 6, y0 + hh + 26, {
      size: 26, bg: rgba('#12241C', 0.94), fg: PALETTE.ink, border: rgba(PALETTE.up, 0.6), iconDot: PALETTE.up,
    });
    chip(ctx, '"RURAL" IS A STATUTE, NOT A VIBE', cx + 6, y0 + hh + 84, {
      size: 26, bg: rgba('#12241C', 0.94), fg: PALETTE.goldInk, border: rgba(PALETTE.gold, 0.6), iconDot: PALETTE.gold,
    });
    setFont(ctx, 26, 400);
    ctx.fillStyle = PALETTE.inkSoft;
    ctx.textAlign = 'left';
    const lines = wrapText(ctx, 'Not a city or town of more than 50,000 people — and not the urbanized area contiguous or adjacent to one. A suburb of a city of 60,000 is not rural, no matter how many cornfields you drive through to reach it.', cw - 24, 26);
    lines.forEach((ln, i) => ctx.fillText(ln, cx + 10, y0 + hh + 156 + i * 36));
    ctx.restore();
  }
  ozHost(g, W * 0.86, 'present', { faceDir: 'left' });
  sourceTag(ctx, W, s.source ?? 'IRC §1400Z-2(b)(2)(C) · §1400Z-2(d)(2)(D)(ii) · Sherbert Group guide, Sep 2026', 1012);
}

/** ruralMath — the worked model: a $1M gain; 10% → $900k taxable; 30% →
 *  $700k; Δ $200,000 × 37% = $74,000. THE number of the act. */
export function ruralMathScene(g: SceneCtx): void {
  const { ctx, W, t, s } = g;
  ozBg(g, { plate: 'gold' });
  const x0 = W * 0.12, y0 = 300, bw = W * 0.13, gmax = 330;
  // the two bars
  const bars = [
    { x: x0, v: 900000, label: 'STANDARD · 10%', val: '$900,000', col: PALETTE.survey, at: 300 },
    { x: x0 + bw + 130, v: 700000, label: 'RURAL · 30%', val: '$700,000', col: PALETTE.up, at: 800 },
  ];
  for (const b of bars) {
    const bp = clamp01((t - b.at) / 700);
    if (bp <= 0) continue;
    const bh = (b.v / 1000000) * gmax * easeOutCubic(bp);
    ctx.save();
    ctx.fillStyle = b.col;
    roundRect(ctx, b.x, y0 + gmax - bh, bw, bh, 10);
    ctx.fill();
    ctx.fillStyle = rgba(b.col, 0.25);
    roundRect(ctx, b.x, y0, bw, gmax, 10);
    ctx.fill();
    setFontTracked(ctx, 26, 600, 0.1);
    ctx.fillStyle = b.col;
    ctx.textAlign = 'left';
    ctx.fillText(b.label, b.x, y0 - 24);
    setFont(ctx, 40, 700, FONT_DISPLAY);
    ctx.fillStyle = PALETTE.ink;
    ctx.fillText(b.val, b.x, y0 + gmax - bh - 16);
    ctx.restore();
  }
  // the $1M baseline
  ctx.strokeStyle = rgba(PALETTE.grid, 0.9);
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x0 - 20, y0 + gmax);
  ctx.lineTo(x0 + bw * 2 + 130 + 20, y0 + gmax);
  ctx.stroke();
  setFont(ctx, 26, 400);
  ctx.fillStyle = PALETTE.inkSoft;
  ctx.textAlign = 'left';
  ctx.fillText('TAXABLE GAIN AFTER THE STEP-UP — ON A $1,000,000 GAIN', x0 - 10, y0 + gmax + 46);
  // the delta equation — Δ$200,000 × 37% = $74,000
  const dp = clamp01((t - 1500) / 800);
  ctx.save();
  ctx.globalAlpha = dp;
  ctx.translate(W * 0.575, 320);
  const p2 = easeOutBack(dp);
  ctx.scale(0.94 + 0.06 * p2, 0.94 + 0.06 * p2);
  ctx.translate(-(W * 0.575), -320);
  card(ctx, W * 0.44, 210, W * 0.33, 300, { glow: rgba(PALETTE.up, 0.3), settle: { t, landT: 1500 } });
  ctx.restore();
  setFontTracked(ctx, 26, 600, 0.12);
  ctx.fillStyle = PALETTE.goldInk;
  ctx.textAlign = 'left';
  ctx.fillText('THE DELTA, AT A 37% MARGINAL RATE', W * 0.44 + 30, 258);
  setFont(ctx, 44, 600);
  ctx.fillStyle = PALETTE.ink;
  ctx.fillText('$200,000 × 37% =', W * 0.44 + 30, 330);
  setFont(ctx, 120, 700, FONT_DISPLAY);
  ctx.fillStyle = PALETTE.up;
  ctx.fillText('$74,000', W * 0.44 + 30, 452);
  const bigW = ctx.measureText('$74,000').width;
  registerText('ruralMathPayoff', W * 0.44 + 30, 350, bigW, 120);
  if (dp >= 1) {
    impactRing(ctx, W * 0.44 + 30 + bigW / 2, 410, t, 1900 + (g.beatT - 1900), 110, 1, PALETTE.up);
    sparkles(ctx, W * 0.44 + 30 + bigW / 2, 400, t, 1900, { count: 12, radius: 130 });
  }
  // the caution chip
  if (s.caution) {
    const cp = clamp01((t - (s.cautionT ?? 2600)) / 600);
    ctx.save();
    ctx.globalAlpha = cp;
    chip(ctx, 'REAL — BUT IT REDUCES THE TAX ON A GAIN YOU ALREADY HAD', W * 0.40, 560, {
      size: 26, bg: rgba('#3C2F2A', 0.94), fg: PALETTE.white, border: rgba(PALETTE.seal, 0.6),
      iconDot: PALETTE.seal, settle: { t, landT: (s.cautionT ?? 2600) },
    });
    ctx.restore();
  }
  ozHost(g, W * 0.86, 'present', { faceDir: 'left' });
  sourceTag(ctx, W, s.source ?? 'Dossier worked model, p.11–13 (illustrative) · $200,000 × 37% derived', 1012);
}

/** improvementTest — the second rural lever: the substantial-improvement
 *  test drops from 100% to 50% of basis in zones that are ENTIRELY rural. */
export function improvementTestScene(g: SceneCtx): void {
  const { ctx, W, t, s } = g;
  ozBg(g, { plate: 'neutral' });
  const y0 = 330, bh = 240;
  // the hurdle line
  const hx = W * 0.10, hxw = W * 0.58;
  ctx.strokeStyle = rgba(PALETTE.ink, 0.85);
  ctx.lineWidth = 4;
  ctx.setLineDash([14, 10]);
  ctx.beginPath();
  ctx.moveTo(hx, y0 - 24);
  ctx.lineTo(hx + hxw, y0 - 24);
  ctx.stroke();
  ctx.setLineDash([]);
  setFontTracked(ctx, 26, 600, 0.12);
  ctx.fillStyle = PALETTE.ink;
  ctx.textAlign = 'left';
  ctx.fillText('THE SUBSTANTIAL-IMPROVEMENT HURDLE', hx, y0 - 46);
  // the 100% bar — clears at great cost
  const p1 = clamp01(t / 700);
  const w1 = hxw * 0.86 * easeOutCubic(p1);
  ctx.fillStyle = rgba(PALETTE.survey, 0.9);
  roundRect(ctx, hx, y0, w1, 64, 10);
  ctx.fill();
  setFont(ctx, 30, 700);
  ctx.fillStyle = PALETTE.white;
  ctx.textAlign = 'left';
  ctx.fillText('100% OF THE BUILDING\u2019S ADJUSTED BASIS', hx + 18, y0 + 42);
  // the 50% bar — the rural shortcut
  const p2 = clamp01((t - 900) / 700);
  if (p2 > 0) {
    const w2 = hxw * 0.43 * easeOutCubic(p2);
    ctx.save();
    ctx.fillStyle = PALETTE.up;
    roundRect(ctx, hx, y0 + 108, w2, 64, 10);
    ctx.fill();
    ctx.fillStyle = PALETTE.white;
    ctx.fillText('50% — ENTIRELY RURAL ZONE', hx + 18, y0 + 150);
    ctx.restore();
    if (p2 >= 1) impactRing(ctx, hx + w2, y0 + 140, t, 1600 + (g.beatT - 1600), 70, 1, PALETTE.up);
  }
  // "within thirty months" tag
  setFont(ctx, 26, 400);
  ctx.fillStyle = PALETTE.inkSoft;
  ctx.fillText('to be met within thirty months of acquisition', hx, y0 + bh + 60);
  // the precision card — zone vs fund
  if (s.distinction) {
    const dp2 = clamp01((t - (s.distT ?? 2100)) / 600);
    ctx.save();
    ctx.globalAlpha = dp2;
    const px = W * 0.70, pw = W * 0.20;
    card(ctx, px, 240, pw, 350, { glow: rgba(PALETTE.gold, 0.2) });
    setFontTracked(ctx, 26, 600, 0.12);
    ctx.fillStyle = PALETTE.goldInk;
    ctx.textAlign = 'left';
    ctx.fillText('A PRECISION WORTH GETTING RIGHT', px + 26, 290);
    setFont(ctx, 26, 400);
    const lines = wrapText(ctx, 'The 50% threshold keys to the ZONE being entirely rural — not to the fund calling itself rural. Several published summaries conflate the two. A sponsor should answer this without looking it up.', pw - 52, 26);
    lines.forEach((ln, i) => ctx.fillText(ln, px + 26, 340 + i * 42));
    ctx.restore();
  }
  sourceTag(ctx, W, s.source ?? 'IRC §1400Z-2(d)(2)(D)(ii) · determinations on/after Jul 4, 2025', 1012);
}

/** boxPlots — the honest proxy: median net IRR for core / value-add /
 *  opportunistic (Preqin mature funds 2001–2017, via CAIS); the steelman
 *  variant carries the "nascent evidence" warning chip. */
export function boxPlotsScene(g: SceneCtx): void {
  const { ctx, W, t, s } = g;
  ozBg(g, { plate: 'neutral' });
  const groups = [
    { k: 'CORE / CORE-PLUS', med: 10.0, q1: 6, q3: 15, lo: 0, hi: 22, col: PALETTE.survey, at: 300 },
    { k: 'VALUE-ADD', med: 12.4, q1: 3, q3: 19, lo: -6, hi: 28, col: PALETTE.up, at: 800 },
    { k: 'OPPORTUNISTIC', med: 11.0, q1: 0, q3: 21, lo: -9, hi: 32, col: PALETTE.gold, at: 1200 },
  ];
  const x0 = W * 0.13, gw = W * 0.56;
  const vMin = -12, vMax = 36;
  const yFor = (v: number) => 620 - ((v - vMin) / (vMax - vMin)) * 400;
  // the axis
  ctx.strokeStyle = rgba(PALETTE.grid, 0.8);
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(x0, yFor(0));
  ctx.lineTo(x0 + gw, yFor(0));
  ctx.stroke();
  setFont(ctx, 26, 400);
  ctx.fillStyle = PALETTE.inkSoft;
  ctx.textAlign = 'left';
  ctx.fillText('0%', x0 - 40, yFor(0) + 8);
  ctx.fillText('net IRR · Preqin mature funds, 2001–2017 (via CAIS, Feb 2024)', x0, 716);
  const slotW = gw / 3;
  for (const [i, gr] of groups.entries()) {
    const gp = clamp01((t - gr.at) / 700);
    if (gp <= 0) continue;
    const cx = x0 + slotW * i + slotW / 2;
    ctx.save();
    ctx.globalAlpha = gp;
    // the whiskers
    ctx.strokeStyle = rgba(gr.col, 0.75);
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cx, yFor(gr.lo));
    ctx.lineTo(cx, yFor(gr.hi));
    ctx.stroke();
    for (const v of [gr.lo, gr.hi]) {
      ctx.beginPath();
      ctx.moveTo(cx - 26, yFor(v));
      ctx.lineTo(cx + 26, yFor(v));
      ctx.stroke();
    }
    // the box
    const boxT = yFor(gr.q3), boxB = yFor(gr.q1);
    ctx.fillStyle = rgba(gr.col, 0.32);
    roundRect(ctx, cx - 62, boxT, 124, boxB - boxT, 8);
    ctx.fill();
    ctx.strokeStyle = gr.col;
    ctx.lineWidth = 3;
    roundRect(ctx, cx - 62, boxT, 124, boxB - boxT, 8);
    ctx.stroke();
    // the median line
    ctx.strokeStyle = PALETTE.white;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(cx - 62, yFor(gr.med));
    ctx.lineTo(cx + 62, yFor(gr.med));
    ctx.stroke();
    // the median label
    setFont(ctx, 34, 700, FONT_DISPLAY);
    ctx.fillStyle = PALETTE.ink;
    ctx.textAlign = 'center';
    ctx.fillText(`${gr.med.toFixed(1)}%`, cx, boxT - 20);
    setFontTracked(ctx, 26, 600, 0.1);
    ctx.fillStyle = gr.col;
    ctx.fillText(gr.k, cx, 672);
    ctx.restore();
  }
  // the wider-dispersions note
  const np = clamp01((t - 1800) / 600);
  if (np > 0) {
    ctx.save();
    ctx.globalAlpha = np;
    chip(ctx, 'MORE RETURN — AND WIDER DISPERSION, BOTH DIRECTIONS', W * 0.135, 190, {
      size: 26, bg: PALETTE.white, fg: '#3E3007', border: rgba(PALETTE.up, 0.55), iconDot: PALETTE.up,
      settle: { t, landT: 1800 },
    });
    ctx.restore();
  }
  // the steelman variant — the nascent-evidence warning
  if (s.nascent) {
    const np2 = clamp01((t - (s.nascentT ?? 2200)) / 600);
    ctx.save();
    ctx.globalAlpha = np2;
    const px = W * 0.685, pw = W * 0.21;
    card(ctx, px, 320, pw, 250, { glow: rgba(PALETTE.seal, 0.25) });
    ctx.fillStyle = PALETTE.white;
    roundRect(ctx, px + 3, 323, pw - 6, 244, 20);
    ctx.fill();
    setFontTracked(ctx, 26, 600, 0.12);
    ctx.fillStyle = PALETTE.down;
    ctx.textAlign = 'left';
    ctx.fillText('THE STEELMAN\u2019S FIRST POINT', px + 26, 366);
    setFont(ctx, 26, 400);
    ctx.fillStyle = '#3E3007';
    const lines = wrapText(ctx, 'Direct, verifiable performance data for OZ funds is still nascent. You are proxying a ten-year lock with generic value-add data — and the dispersion is the price.', pw - 52, 26);
    lines.forEach((ln, i) => ctx.fillText(ln, px + 26, 412 + i * 40));
    ctx.restore();
  }
  sourceTag(ctx, W, s.source ?? 'CAIS / Preqin, Feb 26, 2024 · min 6 yrs, 2.5% tail trim · Dossier p.12', 1012);
}

/** ruralTension — hold both truths: the certified map is 39% rural, AND
 *  the tightened rules disproportionately exclude rural communities. */
export function ruralTensionScene(g: SceneCtx): void {
  const { ctx, W, t, s } = g;
  ozBg(g, { plate: 'up' });
  // the donut — 2,594 rural of 6,576
  const cx = W * 0.26, cy = 420, R = 165;
  const inP = easeOutBack(clamp01(t / 800));
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(inP, inP);
  ctx.lineWidth = 46;
  ctx.strokeStyle = rgba(PALETTE.ink, 0.35);
  ctx.beginPath();
  ctx.arc(0, 0, R, 0, Math.PI * 2);
  ctx.stroke();
  const share = 2594 / 6576;
  const sweep = Math.PI * 2 * share * clamp01((t - 500) / 900);
  ctx.strokeStyle = PALETTE.up;
  ctx.beginPath();
  ctx.arc(0, 0, R, -Math.PI / 2, -Math.PI / 2 + sweep);
  ctx.stroke();
  setFont(ctx, 56, 700, FONT_DISPLAY);
  ctx.fillStyle = PALETTE.ink;
  ctx.textAlign = 'center';
  ctx.fillText('39%', 0, 12);
  setFont(ctx, 26, 400);
  ctx.fillStyle = PALETTE.inkSoft;
  ctx.fillText('of the certified map', 0, 44);
  ctx.restore();
  setFont(ctx, 26, 400);
  ctx.fillStyle = PALETTE.inkSoft;
  ctx.textAlign = 'left';
  ctx.fillText('2,594 rural tracts of 6,576 · Treasury sb0682', cx - 160, 636);
  // the two truths — held at once
  const truths = [
    { txt: 'THE POLICY PAYS MORE FOR RURAL', col: PALETTE.up, at: 1400, x: W * 0.45, y: 250 },
    { txt: 'THE RULES MAKE FEWER RURAL PLACES ELIGIBLE', col: PALETTE.down, at: 2100, x: W * 0.45, y: 380 },
  ];
  for (const tr of truths) {
    const tp = clamp01((t - tr.at) / 600);
    if (tp <= 0) continue;
    ctx.save();
    ctx.globalAlpha = tp;
    card(ctx, tr.x, tr.y, W * 0.34, 96, { tint: rgba(tr.col, 0.4), settle: { t, landT: tr.at } });
    setFont(ctx, 30, 600, FONT_DISPLAY);
    ctx.fillStyle = PALETTE.ink;
    ctx.textAlign = 'left';
    ctx.fillText(tr.txt, tr.x + 30, tr.y + 58);
    ctx.restore();
  }
  if (t > 2800) {
    setFontTracked(ctx, 27, 600, 0.14);
    ctx.fillStyle = PALETTE.goldInk;
    ctx.textAlign = 'left';
    ctx.fillText('BOTH ARE TRUE. HOLD THEM AT ONCE.', W * 0.48, 540);
    registerText('holdBoth', W * 0.48, 508, 560, 40);
  }
  // the epigram lands here in the VO — the scene holds for it
  if (s.epigram) {
    const ep = clamp01((t - (s.epiT ?? 3200)) / 800);
    ctx.save();
    ctx.globalAlpha = ep * 0.9;
    setFont(ctx, 40, 600, FONT_DISPLAY);
    ctx.fillStyle = PALETTE.goldDisplay;
    ctx.textAlign = 'center';
    ctx.fillText('\u201CThe thirty percent is not a gift.\u201D', W * 0.69, 620);
    ctx.restore();
  }
  ozHost(g, W * 0.93, 'present');
  sourceTag(ctx, W, s.source ?? 'Treasury sb0682 (2,594/6,576 = 39.4%) · EIG, Jul 2025', 1012);
}
