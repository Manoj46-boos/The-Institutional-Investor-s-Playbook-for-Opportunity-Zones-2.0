/**
 * OZ 2.0 — THE MAP ROOM scenes, part 2 (Acts IV–VIII).
 *
 * The narrative set pieces: the perpetual fund that taxed its own
 * investors (Case A), the finite-life fix, the sponsor bench, the cost-seg
 * plumbing (Case B), the penalty meter, the dominoes, the steelman
 * tool-match, and THE TWO-MAP TRANSITION MATRIX — the episode's save
 * artifact.
 */

import { clamp01, easeInOutSine, easeOutBack, easeOutCubic, hash01, lerp } from './easing';
import {
  PALETTE, card, chip, rgba, roundRect, setFont, setFontTracked,
  CAPTION_ZONE_TOP, FONT_DISPLAY, glowBlob,
} from './theme';
import { impactRing, sparkles, drawK, depthShift } from './effects';
import { SceneCtx } from './scene-context';
import { wrapText, sourceTag } from './charts';
import { registerRect, registerText } from './collision';
import { ozBg, ozHost, ozKicker } from './scenes-oz';

// ═════════════════════════════════════════════════════════════════════════════
// CH5 — ACT IV: the fund is the deal
// ═════════════════════════════════════════════════════════════════════════════

/** perpetualFund — CASE A, the narrative reversal: a perpetual open-ended
 *  fund, two investor cohorts on different clocks; a redemption forces a
 *  building sale; the gain fires for EVERYONE — the Year-1 investor's
 *  shelter becomes an accelerator. Staged on four sentence-keyed beats. */
export function perpetualFundScene(g: SceneCtx): void {
  const { ctx, W, t, s } = g;
  ozBg(g, { plate: 'down' });
  // the parchment act plate — the frame's bright mass (Case A's document)
  {
    const ap = clamp01(t / 700);
    ctx.save();
    ctx.globalAlpha = ap;
    ctx.fillStyle = PALETTE.white;
    roundRect(ctx, W * 0.075, 200, 330, 74, 12);
    ctx.fill();
    ctx.strokeStyle = rgba(PALETTE.gold, 0.55);
    ctx.lineWidth = 2;
    roundRect(ctx, W * 0.075, 200, 330, 74, 12);
    ctx.stroke();
    setFontTracked(ctx, 26, 700, 0.12);
    ctx.fillStyle = PALETTE.seal;
    ctx.textAlign = 'left';
    ctx.fillText('CASE A', W * 0.075 + 24, 232);
    setFont(ctx, 26, 600);
    ctx.fillStyle = '#3E3007';
    ctx.fillText('the fund that taxed its own investors', W * 0.075 + 24, 262);
    ctx.restore();
  }
  const cx = W * 0.36, cy = 380;
  // the fund — a brass ring (perpetual: no door)
  const inP = easeOutBack(clamp01(t / 800));
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(inP, inP);
  ctx.strokeStyle = rgba(PALETTE.gold, 0.9);
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.arc(0, 0, 150, 0, Math.PI * 2);
  ctx.stroke();
  // (the fund's name plate draws in absolute space, below)
  // the dashed subscription door — OPEN forever
  ctx.strokeStyle = rgba(PALETTE.up, 0.85);
  ctx.lineWidth = 5;
  ctx.setLineDash([10, 9]);
  ctx.beginPath();
  ctx.arc(0, 0, 186, -0.9, 0.5);
  ctx.stroke();
  ctx.setLineDash([]);
  setFontTracked(ctx, 26, 600, 0.1);
  ctx.fillStyle = PALETTE.up;
  ctx.textAlign = 'center';
  ctx.fillText('OPEN SUBSCRIPTION', 0, -212);
  setFont(ctx, 30, 700, FONT_DISPLAY);
  ctx.fillStyle = PALETTE.ink;
  ctx.fillText('THE PERPETUAL FUND', 0, 8);
  setFont(ctx, 26, 400);
  ctx.fillStyle = PALETTE.inkSoft;
  ctx.fillText('it never closes', 0, 44);
  ctx.restore();
  // the two cohorts — Year 1 and Year 12, on their own clocks
  const coh = [
    { x: cx - 300, y: 620, label: 'YEAR 1 · EXIT ~YEAR 11', col: PALETTE.survey, hi: false },
    { x: cx + 300, y: 620, label: 'YEAR 12 · EXIT ~YEAR 22', col: PALETTE.gold, hi: false },
  ];
  for (const c of coh) {
    const cp = clamp01((t - (c.hi ? 0 : 1400)) / 600);
    if (cp <= 0) continue;
    ctx.save();
    ctx.globalAlpha = cp;
    ctx.fillStyle = c.col;
    ctx.beginPath();
    ctx.arc(c.x, c.y, 17, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = rgba(PALETTE.ink, 0.7);
    ctx.lineWidth = 2.4;
    ctx.stroke();
    setFontTracked(ctx, 26, 600, 0.08);
    ctx.fillStyle = c.col;
    ctx.textAlign = 'center';
    ctx.fillText(c.label, c.x, c.y + 56);
    ctx.restore();
  }
  // the building inside the fund
  ctx.save();
  ctx.globalAlpha = clamp01((t - 600) / 500);
  const bld = (x: number, y: number, w2: number, h2: number, col: string) => {
    ctx.fillStyle = col;
    roundRect(ctx, x, y - h2, w2, h2, 5);
    ctx.fill();
    ctx.fillStyle = rgba(PALETTE.shadow, 0.5);
    for (let wx = x + 8; wx < x + w2 - 10; wx += 16) {
      for (let wy = y - h2 + 10; wy < y - 12; wy += 18) {
        ctx.fillRect(wx, wy, 7, 9);
      }
    }
  };
  bld(cx - 34, cy + 8, 30, 52, rgba(PALETTE.ink, 0.85));
  bld(cx + 2, cy + 8, 26, 72, rgba(PALETTE.ink, 0.7));
  ctx.restore();
  // THE REVERSAL — the redemption sale; the gain fires for everyone
  if (s.reversal) {
    const rp = clamp01((t - (s.revT ?? 3400)) / 700);
    if (rp > 0) {
      ctx.save();
      ctx.globalAlpha = rp;
      // the sale arrow: the building leaves the ring
      const ax = lerp(cx + 40, cx + 250, easeOutCubic(rp));
      ctx.strokeStyle = PALETTE.down;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(cx + 40, cy - 40);
      ctx.lineTo(ax, cy - 90);
      ctx.stroke();
      chip(ctx, 'REDEMPTION → A BUILDING IS SOLD', cx + 120, cy - 150, {
        size: 26, bg: rgba('#3C2F2A', 0.95), fg: PALETTE.white, border: rgba(PALETTE.down, 0.8),
        iconDot: PALETTE.down,
      });
      // the tax bill lands on the YEAR-1 investor
      const billP = clamp01((t - (s.revT ?? 3400) - 500) / 600);
      if (billP > 0) {
        ctx.save();
        ctx.globalAlpha = billP;
        ctx.translate(coh[0].x, coh[0].y - 120);
        const sc = 0.9 + 0.1 * easeOutBack(billP);
        ctx.scale(sc, sc);
        ctx.translate(-(coh[0].x), -(coh[0].y - 120));
        ctx.fillStyle = PALETTE.white;
        roundRect(ctx, coh[0].x - 108, coh[0].y - 156, 216, 74, 9);
        ctx.fill();
        ctx.strokeStyle = PALETTE.seal;
        ctx.lineWidth = 3;
        roundRect(ctx, coh[0].x - 108, coh[0].y - 156, 216, 74, 9);
        ctx.stroke();
        setFontTracked(ctx, 26, 700, 0.1);
        ctx.fillStyle = PALETTE.seal;
        ctx.textAlign = 'center';
        ctx.fillText('TAX BILL', coh[0].x, coh[0].y - 124);
        setFont(ctx, 26, 600);
        ctx.fillStyle = '#3E3007';
        ctx.fillText('on a gain YOU never sold', coh[0].x, coh[0].y - 96);
        ctx.restore();
        // the Year-1 dot turns seal red
        ctx.fillStyle = PALETTE.seal;
        ctx.beginPath();
        ctx.arc(coh[0].x, coh[0].y, 17, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = PALETTE.white;
        ctx.lineWidth = 3;
        ctx.stroke();
        impactRing(ctx, coh[0].x, coh[0].y, t, (s.revT ?? 3400) + 500 + (g.beatT - ((s.revT ?? 3400) + 500)), 90, 1, PALETTE.seal);
      }
      ctx.restore();
    }
  }
  // the Hotel California chip — the dossier's own name for it
  if (s.hotel) {
    const hp = clamp01((t - (s.hotelT ?? 4600)) / 700);
    ctx.save();
    ctx.globalAlpha = hp;
    chip(ctx, '"YOUR EXIT IS SOMEONE ELSE\u2019S TAXABLE EVENT."', W * 0.5 - 400, 686, {
      size: 26, bg: rgba('#2A3830', 0.96), fg: PALETTE.goldInk, border: rgba(PALETTE.gold, 0.7),
      iconDot: PALETTE.seal, settle: { t, landT: (s.hotelT ?? 4600) },
    });
    ctx.restore();
  }
  ozHost(g, W * 0.86, s.reversal ? 'shock' : 'present', {
    reaction: s.reversal ? clamp01((t - (s.revT ?? 3400)) / 400) * clamp01(1 - (t - (s.revT ?? 3400) - 2600) / 800) : 0,
    reactionPose: 'shock',
    faceDir: 'left',
  });
  sourceTag(ctx, W, s.source ?? 'Dossier p.7–8 · cohort misalignment; redemption-driven sale (structural scenario)', 1012);
}

/** finiteFund — the boring fix: the subscription door closes at month 18,
 *  one shared clock, one exit window; then the fee-clause fork (perpetual
 *  fees on marks vs incentive on realized cash). */
export function finiteFundScene(g: SceneCtx): void {
  const { ctx, W, t, s } = g;
  ozBg(g, { plate: 'up' });
  if (!s.fees) {
    // ── the closed-door fund ──
    const cx = W * 0.30, cy = 400;
    const inP = easeOutBack(clamp01(t / 800));
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(inP, inP);
    ctx.strokeStyle = rgba(PALETTE.up, 0.9);
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.arc(0, 0, 150, 0, Math.PI * 2);
    ctx.stroke();
    // the door — SOLID, closing at month 18
    const doorP = clamp01((t - 900) / 700);
    ctx.save();
    ctx.rotate(-0.9 + 1.4 * doorP);
    ctx.strokeStyle = PALETTE.up;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(0, 0, 186, -0.9, 0.5);
    ctx.stroke();
    ctx.restore();
    setFontTracked(ctx, 26, 600, 0.1);
    ctx.fillStyle = PALETTE.up;
    ctx.textAlign = 'center';
    ctx.fillText(doorP >= 1 ? 'SUBSCRIPTION CLOSED · MONTH 18' : 'SUBSCRIPTION CLOSING · MONTH 18', 0, -214);
    setFont(ctx, 30, 700, FONT_DISPLAY);
    ctx.fillStyle = PALETTE.ink;
    ctx.fillText('THE FINITE-LIFE FUND', 0, 8);
    ctx.restore();
    // the unified timeline — every investor on ONE clock
    const up = clamp01((t - 1600) / 700);
    if (up > 0) {
      ctx.save();
      ctx.globalAlpha = up;
      const ty = 640, tx0 = W * 0.16, tx1 = W * 0.46;
      ctx.strokeStyle = rgba(PALETTE.gold, 0.9);
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.moveTo(tx0, ty);
      ctx.lineTo(tx1, ty);
      ctx.stroke();
      for (const fx of [0.18, 0.26, 0.34]) {
        ctx.fillStyle = PALETTE.survey;
        ctx.beginPath();
        ctx.arc(W * fx, ty, 11, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = PALETTE.up;
      ctx.beginPath();
      ctx.arc(tx1, ty, 13, 0, Math.PI * 2);
      ctx.fill();
      setFontTracked(ctx, 26, 600, 0.1);
      ctx.fillStyle = PALETTE.ink;
      ctx.textAlign = 'left';
      ctx.fillText('ONE COHORT · ONE CLOCK · ONE COORDINATED EXIT', tx0, ty - 22);
      ctx.restore();
    }
    // the alignment verdict
    if (s.aligned) {
      const ap = clamp01((t - (s.alignedT ?? 2600)) / 600);
      ctx.save();
      ctx.globalAlpha = ap;
      chip(ctx, 'NOBODY\u2019S REDEMPTION IS ANYBODY ELSE\u2019S TAX BILL', W * 0.535, 586, {
        size: 26, bg: rgba('#12241C', 0.95), fg: PALETTE.white, border: rgba(PALETTE.up, 0.7),
        iconDot: PALETTE.up, settle: { t, landT: (s.alignedT ?? 2600) },
      });
      ctx.restore();
    }
  } else {
    // ── the fee-clause fork ──
    const y0 = 236;
    const cols = [
      {
        x: W * 0.095, w: W * 0.355, kicker: 'PERPETUAL FUND', l1: 'fees on AUM + UNREALIZED value',
        l2: 'paid to never sell', col: PALETTE.down, win: false,
      },
      {
        x: W * 0.475, w: W * 0.355, kicker: 'FINITE-LIFE FUND', l1: 'incentive on REALIZED cash at liquidation',
        l2: 'paid when YOU are paid', col: PALETTE.up, win: true,
      },
    ];
    cols.forEach((c, i) => {
      const cp = clamp01((t - 300 - i * 600) / 620);
      if (cp <= 0) return;
      ctx.save();
      ctx.globalAlpha = cp;
      ctx.translate(c.x + c.w / 2, y0 + 170);
      ctx.scale(0.94 + 0.06 * easeOutBack(cp), 0.94 + 0.06 * easeOutBack(cp));
      ctx.translate(-(c.x + c.w / 2), -(y0 + 170));
      card(ctx, c.x, y0, c.w, 340, { glow: c.win ? rgba(PALETTE.up, 0.28) : undefined, settle: { t, landT: 300 + i * 600 } });
      ctx.restore();
      setFontTracked(ctx, 26, 600, 0.12);
      ctx.fillStyle = c.col;
      ctx.textAlign = 'left';
      ctx.fillText(c.kicker, c.x + 30, y0 + 52);
      setFont(ctx, 28, 600, FONT_DISPLAY);
      ctx.fillStyle = PALETTE.ink;
      ctx.fillText(c.l1, c.x + 30, y0 + 118);
      setFont(ctx, 26, 400);
      ctx.fillStyle = PALETTE.inkSoft;
      ctx.fillText(c.l2, c.x + 30, y0 + 168);
      if (c.win) {
        const wp = clamp01((t - 1900) / 500);
        if (wp > 0) {
          ctx.save();
          ctx.globalAlpha = wp;
          chip(ctx, 'THE MANAGER GETS PAID WHEN YOU GET PAID', c.x + 30, y0 + 226, {
            size: 26, bg: rgba('#12241C', 0.95), fg: PALETTE.white, border: rgba(PALETTE.up, 0.7), iconDot: PALETTE.up,
          });
          ctx.restore();
        }
      }
    });
    // the one-clause read
    const op = clamp01((t - 2400) / 600);
    if (op > 0) {
      ctx.save();
      ctx.globalAlpha = op;
      setFont(ctx, 30, 600, FONT_DISPLAY);
      ctx.fillStyle = PALETTE.goldInk;
      ctx.textAlign = 'center';
      ctx.fillText('Ask when the sponsor gets their performance fee. Read one clause.', W * 0.5, 668);
      registerText('oneClause', W * 0.5 - 480, 636, 960, 44);
      ctx.restore();
    }
  }
  ozHost(g, s.fees ? W * 0.955 : W * 0.875, 'present', { faceDir: 'left' });
  sourceTag(ctx, W, s.source ?? 'Dossier p.8 · 12–24 month subscription close; incentive on realized proceeds', 1012);
}

/** sponsorBench — 2,080 funds · $42B raised: reputation is not diligence.
 *  Four chairs — tax / securities / ERISA / administrator — fill on their
 *  sentences. The allocator variant swaps in the developer-vs-allocator
 *  fork. */
export function sponsorBenchScene(g: SceneCtx): void {
  const { ctx, W, t, s } = g;
  ozBg(g, { plate: 'neutral' });
  if (s.allocator) {
    // ── the developer-vs-allocator fork ──
    const forks = [
      { x: W * 0.11, k: 'THE ALLOCATOR', d: 'raises your money → hands it to unaffiliated developers', n: 'diversification · less control over execution', col: PALETTE.survey },
      { x: W * 0.505, k: 'THE DEVELOPER', d: 'does the work through affiliated entities', n: 'more control · related-party transactions inside its own ecosystem', col: PALETTE.gold },
    ];
    forks.forEach((f, i) => {
      const fp = clamp01((t - 300 - i * 700) / 620);
      if (fp <= 0) return;
      ctx.save();
      ctx.globalAlpha = fp;
      card(ctx, f.x, 226, W * 0.29, 300, { settle: { t, landT: 300 + i * 700 } });
      setFontTracked(ctx, 26, 600, 0.12);
      ctx.fillStyle = f.col;
      ctx.textAlign = 'left';
      ctx.fillText(f.k, f.x + 30, 276);
      setFont(ctx, 26, 400);
      const lines = wrapText(ctx, f.d, W * 0.29 - 60, 26);
      lines.forEach((ln, j) => ctx.fillText(ln, f.x + 30, 326 + j * 40));
      setFont(ctx, 26, 600);
      ctx.fillStyle = PALETTE.inkSoft;
      const nlines = wrapText(ctx, f.n, W * 0.29 - 60, 26);
      nlines.forEach((ln, j) => ctx.fillText(ln, f.x + 30, 428 + j * 36));
      ctx.restore();
    });
    const np = clamp01((t - 2000) / 600);
    if (np > 0) {
      ctx.save();
      ctx.globalAlpha = np;
      chip(ctx, 'NEITHER IS WRONG — ASK HOW THEY PROVE ARM\u2019S-LENGTH PRICING', W * 0.5 - 470, 600, {
        size: 26, bg: rgba('#12241C', 0.95), fg: PALETTE.goldInk, border: rgba(PALETTE.gold, 0.6),
        iconDot: PALETTE.gold, settle: { t, landT: 2000 },
      });
      ctx.restore();
    }
  } else {
    // ── the four chairs ──
    const chairs = [
      { k: 'TAX COUNSEL', at: 700 },
      { k: 'SECURITIES COUNSEL', at: 1400 },
      { k: 'ERISA COUNSEL', at: 2100 },
      { k: 'ADMINISTRATOR', at: 2800 },
    ];
    setFontTracked(ctx, 26, 600, 0.12);
    ctx.fillStyle = PALETTE.goldInk;
    ctx.textAlign = 'left';
    ctx.fillText('A SELF-MANAGED FUND NEEDS A BENCH', W * 0.12, 226);
    chairs.forEach((c, i) => {
      const cp = clamp01((t - c.at) / 560);
      const x = W * 0.12 + i * (W * 0.185);
      // the chair
      ctx.save();
      ctx.strokeStyle = rgba(PALETTE.grid, 0.9);
      ctx.lineWidth = 3.4;
      // seat + back
      roundRect(ctx, x, 470, 120, 16, 8);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x + 8, 470);
      ctx.lineTo(x + 8, 380);
      ctx.moveTo(x + 112, 470);
      ctx.lineTo(x + 112, 380);
      ctx.stroke();
      ctx.restore();
      if (cp > 0) {
        ctx.save();
        ctx.globalAlpha = cp;
        // the occupant — a brass disc with the discipline's initial
        ctx.fillStyle = PALETTE.up;
        ctx.beginPath();
        ctx.arc(x + 60, 420, 26, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = PALETTE.ink;
        ctx.lineWidth = 2.6;
        ctx.stroke();
        setFont(ctx, 28, 700, FONT_DISPLAY);
        ctx.fillStyle = PALETTE.white;
        ctx.textAlign = 'center';
        ctx.fillText(c.k[0], x + 60, 430);
        setFont(ctx, 26, 600);
        ctx.fillStyle = PALETTE.ink;
        ctx.fillText(c.k, x + 60 - 80, 540);
        ctx.restore();
        if (cp >= 1) impactRing(ctx, x + 60, 420, t, c.at + (g.beatT - c.at), 52, 0.8, PALETTE.up);
      } else {
        setFont(ctx, 26, 400);
        ctx.fillStyle = PALETTE.inkFaint;
        ctx.textAlign = 'center';
        ctx.fillText('empty', x + 60, 426);
      }
    });
    // the scale stats
    const sp = clamp01(t / 700);
    ctx.save();
    ctx.globalAlpha = sp;
    setFont(ctx, 60, 700, FONT_DISPLAY);
    ctx.fillStyle = PALETTE.ink;
    ctx.textAlign = 'left';
    ctx.fillText('2,080', W * 0.12, 320);
    setFont(ctx, 26, 400);
    ctx.fillStyle = PALETTE.inkSoft;
    ctx.fillText('QOFs tracked by Novogradac', W * 0.12 + 210, 320);
    setFont(ctx, 60, 700, FONT_DISPLAY);
    ctx.fillStyle = PALETTE.ink;
    ctx.fillText('$42.05B', W * 0.55, 320);
    setFont(ctx, 26, 400);
    ctx.fillStyle = PALETTE.inkSoft;
    ctx.fillText('raised as of Jun 30, 2025', W * 0.55 + 300, 320);
    ctx.restore();
    // the verdict
    if (s.verdict) {
      const vp = clamp01((t - (s.verdictT ?? 3600)) / 600);
      ctx.save();
      ctx.globalAlpha = vp;
      chip(ctx, 'REPUTATION IS NOT DILIGENCE AT THIS SCALE', W * 0.12, 590, {
        size: 26, bg: rgba('#3C2F2A', 0.94), fg: PALETTE.white, border: rgba(PALETTE.seal, 0.6),
        iconDot: PALETTE.seal, settle: { t, landT: (s.verdictT ?? 3600) },
      });
      ctx.restore();
    }
  }
  ozHost(g, W * 0.86, 'present', { faceDir: 'left' });
  sourceTag(ctx, W, s.source ?? 'Novogradac, Jul 31, 2025 (2,080 QOFs / $42.05B) · Dossier p.7–8', 1012);
}

// ═════════════════════════════════════════════════════════════════════════════
// CH6 — ACT V: the tax alpha has a plumbing problem
// ═════════════════════════════════════════════════════════════════════════════

/** costSeg — the building cross-section, color-coded by depreciation life;
 *  components reclassify from 27.5/39 years into 5 / 7 / 15. */
export function costSegScene(g: SceneCtx): void {
  const { ctx, W, t, s } = g;
  ozBg(g, { plate: 'gold' });
  const bx = W * 0.14, by = 236, bw = W * 0.34, bh = 380;
  // the building cross-section — stacked floors
  card(ctx, bx, by, bw, bh, { tint: rgba(PALETTE.survey, 0.3) });
  const parts = [
    { k: 'SITE / LANDSCAPING', life: '15-YR', col: PALETTE.up, frac: 0.16, at: 700 },
    { k: 'HVAC · ELECTRICAL', life: '5-YR', col: PALETTE.gold, frac: 0.20, at: 1100 },
    { k: 'CARPETING · FIXTURES', life: '5-YR', col: PALETTE.gold, frac: 0.14, at: 1500 },
    { k: 'SHELL · STRUCTURE', life: '39-YR', col: PALETTE.survey, frac: 0.50, at: 300 },
  ];
  let py = by + bh;
  for (const p of parts) {
    const phh = bh * p.frac - 6;
    py -= phh + 6;
    const pp = clamp01((t - p.at) / 600);
    if (pp <= 0) continue;
    ctx.save();
    ctx.globalAlpha = pp;
    ctx.fillStyle = rgba(p.col, 0.55);
    roundRect(ctx, bx + 14, py, bw - 28, phh, 8);
    ctx.fill();
    ctx.strokeStyle = rgba(p.col, 0.95);
    ctx.lineWidth = 2.4;
    roundRect(ctx, bx + 14, py, bw - 28, phh, 8);
    ctx.stroke();
    setFont(ctx, 26, 600);
    ctx.fillStyle = PALETTE.white;
    ctx.textAlign = 'left';
    ctx.fillText(p.k, bx + 30, py + phh / 2 + 8);
    setFontTracked(ctx, 26, 700, 0.1);
    ctx.fillStyle = p.col === PALETTE.survey ? PALETTE.inkSoft : PALETTE.goldInk;
    ctx.textAlign = 'right';
    ctx.fillText(p.life, bx + bw - 30, py + phh / 2 + 8);
    ctx.restore();
  }
  setFontTracked(ctx, 26, 600, 0.12);
  ctx.fillStyle = PALETTE.goldInk;
  ctx.textAlign = 'left';
  ctx.fillText('THE COST-SEGREGATION STUDY', bx, 206);
  // the two dials
  const dials = [
    { big: '20–30%', note: 'of the real estate reclassified into shorter lives', x: W * 0.50, at: 1900 },
    { big: '100%', note: 'bonus depreciation — some of it lands in YEAR ONE', x: W * 0.50, at: 2400 },
  ];
  for (const d of dials) {
    const dp = clamp01((t - d.at) / 600);
    if (dp <= 0) continue;
    ctx.save();
    ctx.globalAlpha = dp;
    card(ctx, d.x, d.at === 1900 ? 210 : 400, W * 0.26, 160, { settle: { t, landT: d.at } });
    setFont(ctx, 64, 700, FONT_DISPLAY);
    ctx.fillStyle = PALETTE.ink;
    ctx.textAlign = 'left';
    ctx.fillText(d.big, d.x + 28, (d.at === 1900 ? 210 : 400) + 86);
    setFont(ctx, 26, 400);
    ctx.fillStyle = PALETTE.inkSoft;
    const lines = wrapText(ctx, d.note, W * 0.26 - 240, 26);
    lines.forEach((ln, i) => ctx.fillText(ln, d.x + 250, (d.at === 1900 ? 210 : 400) + 62 + i * 34));
    ctx.restore();
  }
  // the plain-terms translation
  if (s.plain) {
    const pp = clamp01((t - (s.plainT ?? 3000)) / 600);
    ctx.save();
    ctx.globalAlpha = pp;
    chip(ctx, 'YOU PULL DEDUCTIONS FORWARD — NOT ACROSS FOUR DECADES', W * 0.09, 668, {
      size: 26, bg: rgba('#12241C', 0.95), fg: PALETTE.ink, border: rgba(PALETTE.up, 0.55),
      iconDot: PALETTE.up, settle: { t, landT: (s.plainT ?? 3000) },
    });
    ctx.restore();
  }
  ozHost(g, W * 0.86, 'pointL', { faceDir: 'left', contact: { x: bx + bw + 20, y: 420, hand: 'point' } });
  sourceTag(ctx, W, s.source ?? 'Plante Moran, Jun 16, 2026 · MACRS 5/7/15-year lives · 100% bonus after Jan 19, 2025', 1012);
}

/** tripleBenefit — DEFER / ACCELERATE / EXCLUDE, the triple benefit; the
 *  recapture bar that would normally appear at exit is CROSSED OUT; the
 *  Plante Moran figures land as the act's proof. */
export function tripleBenefitScene(g: SceneCtx): void {
  const { ctx, W, t, s } = g;
  ozBg(g, { plate: 'gold' });
  const steps = [
    { k: 'DEFER', d: 'the original gain', col: PALETTE.survey, at: 300 },
    { k: 'ACCELERATE', d: 'the deductions, pulled forward', col: PALETTE.gold, at: 800 },
    { k: 'EXCLUDE', d: 'the gain AND the recapture at exit', col: PALETTE.up, at: 1300 },
  ];
  steps.forEach((st, i) => {
    const sp = clamp01((t - st.at) / 560);
    if (sp <= 0) return;
    const x = W * 0.11 + i * (W * 0.155);
    ctx.save();
    ctx.globalAlpha = sp;
    ctx.translate(x + 90, 330);
    ctx.scale(0.92 + 0.08 * easeOutBack(sp), 0.92 + 0.08 * easeOutBack(sp));
    ctx.translate(-(x + 90), -330);
    card(ctx, x, 236, 180, 190, { glow: rgba(st.col, 0.25), settle: { t, landT: st.at } });
    setFontTracked(ctx, 26, 700, 0.14);
    ctx.fillStyle = st.col;
    ctx.textAlign = 'center';
    ctx.fillText(st.k, x + 90, 300);
    setFont(ctx, 26, 400);
    ctx.fillStyle = PALETTE.inkSoft;
    const lines = wrapText(ctx, st.d, 150, 26);
    lines.forEach((ln, j) => ctx.fillText(ln, x + 90, 340 + j * 30));
    ctx.restore();
    if (i < 2) {
      const ap = clamp01((t - st.at - 300) / 400);
      if (ap > 0) {
        ctx.save();
        ctx.globalAlpha = ap;
        ctx.strokeStyle = rgba(PALETTE.gold, 0.9);
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(x + 186, 330);
        ctx.lineTo(x + 216, 330);
        ctx.moveTo(x + 206, 322);
        ctx.lineTo(x + 216, 330);
        ctx.lineTo(x + 206, 338);
        ctx.stroke();
        ctx.restore();
      }
    }
  });
  // THE RECAPTURE STRIKE — the bar that doesn't appear
  const kp = clamp01((t - (s.strikeT ?? 2000)) / 700);
  if (kp > 0) {
    ctx.save();
    ctx.globalAlpha = kp;
    const rx = W * 0.11, rw = W * 0.46;
    ctx.fillStyle = rgba(PALETTE.sage, 0.30);
    roundRect(ctx, rx, 470, rw, 66, 10);
    ctx.fill();
    ctx.strokeStyle = rgba(PALETTE.inkFaint, 0.7);
    ctx.lineWidth = 2;
    roundRect(ctx, rx, 470, rw, 66, 10);
    ctx.stroke();
    setFont(ctx, 26, 600);
    ctx.fillStyle = PALETTE.inkSoft;
    ctx.textAlign = 'left';
    ctx.fillText('§1245 RECAPTURE AT EXIT — UP TO 25%', rx + 20, 510);
    // the vermilion strike
    ctx.strokeStyle = PALETTE.seal;
    ctx.lineWidth = 11;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(rx - 6, 548);
    ctx.lineTo(rx + rw + 6, 462);
    ctx.stroke();
    setFontTracked(ctx, 26, 700, 0.12);
    ctx.fillStyle = PALETTE.seal;
    ctx.fillText('NEVER REVERSES — INSIDE THE ZONE, PAST TEN YEARS', rx + rw + 30, 516);
    ctx.restore();
  }
  // the figures
  const fp = clamp01((t - (s.figT ?? 2700)) / 700);
  if (fp > 0) {
    ctx.save();
    ctx.globalAlpha = fp;
    const fx = W * 0.52, fw = W * 0.23;
    card(ctx, fx, 452, fw, 220, { glow: rgba(PALETTE.up, 0.3) });
    setFontTracked(ctx, 26, 600, 0.12);
    ctx.fillStyle = PALETTE.goldInk;
    ctx.textAlign = 'left';
    ctx.fillText('PLANTE MORAN\u2019S REHABILITATION MODEL', fx + 28, 500);
    setFont(ctx, 40, 700, FONT_DISPLAY);
    ctx.fillStyle = PALETTE.ink;
    ctx.fillText('$6,567,308', fx + 28, 556);
    setFont(ctx, 26, 400);
    ctx.fillStyle = PALETTE.inkSoft;
    ctx.fillText('additional depreciation over the hold', fx + 28, 590);
    setFont(ctx, 40, 700, FONT_DISPLAY);
    ctx.fillStyle = PALETTE.up;
    ctx.fillText('$3,007,827', fx + 28, 640);
    setFont(ctx, 26, 400);
    ctx.fillStyle = PALETTE.inkSoft;
    ctx.fillText('permanent tax savings at ~46% marginal', fx + 28, 668);
    ctx.restore();
    if (fp >= 1) sparkles(ctx, fx + fw / 2, 560, t, (s.figT ?? 2700) + 700, { count: 10, radius: 110 });
  }
  ozHost(g, W * 0.86, 'present', { faceDir: 'left' });
  sourceTag(ctx, W, s.source ?? 'Plante Moran, Jun 16, 2026 (Grunduski & Sompels) · IRC §1400Z-2(c)', 1012);
}

/** basisWall — CASE B's reversal: the year-one loss deduction hits the
 *  ZERO BASIS wall; §752's qualified nonrecourse allocation drops it. */
export function basisWallScene(g: SceneCtx): void {
  const { ctx, W, t, s } = g;
  ozBg(g, { plate: 'down' });
  const wx = W * 0.46, wy = 220, ww = 64, wh = 430;
  // the deduction arrow, flying in from the left
  const arrP = clamp01(t / 600);
  ctx.save();
  ctx.globalAlpha = arrP;
  ctx.strokeStyle = PALETTE.up;
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.moveTo(W * 0.10, 400);
  ctx.lineTo(wx - 8, 400);
  ctx.stroke();
  ctx.fillStyle = PALETTE.up;
  ctx.beginPath();
  ctx.moveTo(wx - 8, 400);
  ctx.lineTo(wx - 34, 388);
  ctx.lineTo(wx - 34, 412);
  ctx.closePath();
  ctx.fill();
  setFont(ctx, 26, 600);
  ctx.fillStyle = PALETTE.up;
  ctx.textAlign = 'left';
  ctx.fillText('THE YEAR-ONE LOSS DEDUCTION', W * 0.10, 356);
  ctx.restore();
  // the wall — ZERO BASIS, bricked
  const wallP = easeOutBack(clamp01((t - 200) / 700));
  ctx.save();
  ctx.translate(wx + ww / 2, wy + wh / 2);
  ctx.scale(wallP, wallP);
  ctx.translate(-(wx + ww / 2), -(wy + wh / 2));
  ctx.fillStyle = rgba('#5C4A36', 0.96);
  roundRect(ctx, wx, wy, ww, wh, 8);
  ctx.fill();
  ctx.strokeStyle = rgba(PALETTE.ink, 0.8);
  ctx.lineWidth = 3;
  roundRect(ctx, wx, wy, ww, wh, 8);
  ctx.stroke();
  // the bricks
  ctx.strokeStyle = rgba(PALETTE.shadow, 0.5);
  ctx.lineWidth = 2;
  for (let yy = wy + 24; yy < wy + wh; yy += 34) {
    ctx.beginPath();
    ctx.moveTo(wx, yy);
    ctx.lineTo(wx + ww, yy);
    ctx.stroke();
  }
  ctx.restore();
  // the label plate — absolute coordinates (registrations live in design space)
  chip(ctx, 'ZERO BASIS', wx + ww / 2 - 92, wy - 58, {
    size: 26, bg: PALETTE.seal, fg: PALETTE.white, border: rgba(PALETTE.white, 0.5),
  });
  // the suspended-losses stack, piling behind the wall
  const pile = clamp01((t - 900) / 800);
  for (let i = 0; i < 3; i++) {
    const pp = clamp01(pile * 3 - i);
    if (pp <= 0) break;
    ctx.save();
    ctx.globalAlpha = pp;
    ctx.fillStyle = rgba(PALETTE.sage, 0.75);
    roundRect(ctx, wx + ww + 16, 560 - i * 40, 170, 32, 7);
    ctx.fill();
    setFont(ctx, 26, 600);
    ctx.fillStyle = PALETTE.ink;
    ctx.textAlign = 'left';
    ctx.fillText('SUSPENDED LOSS', wx + ww + 28, 582 - i * 40);
    ctx.restore();
  }
  // THE FIX — the §752 debt allocation flows in; the wall drops
  if (s.fix) {
    const fp = clamp01((t - (s.fixT ?? 2600)) / 900);
    if (fp > 0) {
      // the flow pipe
      ctx.save();
      ctx.globalAlpha = fp;
      ctx.strokeStyle = PALETTE.gold;
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.moveTo(W * 0.80, 250);
      ctx.lineTo(W * 0.80, 400);
      ctx.lineTo(wx + ww / 2 + 6, 400);
      ctx.stroke();
      setFontTracked(ctx, 26, 600, 0.1);
      ctx.fillStyle = PALETTE.goldInk;
      ctx.textAlign = 'left';
      ctx.fillText('§752 QUALIFIED NONRECOURSE FINANCING', W * 0.62, 232);
      ctx.fillText('→ ALLOCATED BASIS', W * 0.62, 446);
      ctx.restore();
      // the wall drops
      const drop = clamp01((t - (s.fixT ?? 2600) - 600) / 700);
      if (drop > 0) {
        ctx.save();
        ctx.globalAlpha = 1 - drop;
        ctx.translate(0, easeOutCubic(drop) * 380);
        ctx.fillStyle = rgba('#5C4A36', 0.96);
        roundRect(ctx, wx, wy, ww, wh, 8);
        ctx.fill();
        ctx.restore();
        ctx.save();
        ctx.globalAlpha = drop;
        // the deduction flows THROUGH
        ctx.strokeStyle = PALETTE.up;
        ctx.lineWidth = 9;
        ctx.beginPath();
        ctx.moveTo(W * 0.10, 400);
        ctx.lineTo(W * 0.86, 400);
        ctx.stroke();
        chip(ctx, 'THE YEAR-ONE SHIELD BECOMES SPENDABLE', W * 0.16, 320, {
          size: 26, bg: rgba('#12241C', 0.95), fg: PALETTE.white, border: rgba(PALETTE.up, 0.7),
          iconDot: PALETTE.up,
        });
        ctx.restore();
        impactRing(ctx, wx + ww / 2, 560, t, (s.fixT ?? 2600) + 620 + (g.beatT - ((s.fixT ?? 2600) + 620)), 110, 1, PALETTE.gold);
      }
    }
  }
  // the one-sentence test
  if (s.test) {
    const tp = clamp01((t - (s.testT ?? 4000)) / 600);
    ctx.save();
    ctx.globalAlpha = tp;
    chip(ctx, 'IF YOUR SPONSOR CANNOT EXPLAIN THIS IN ONE SENTENCE, THEY HAVE NOT DONE IT.', W * 0.14, 668, {
      size: 26, bg: rgba('#3C2F2A', 0.95), fg: PALETTE.white, border: rgba(PALETTE.seal, 0.7),
      iconDot: PALETTE.seal, settle: { t, landT: (s.testT ?? 4000) },
    });
    ctx.restore();
  }
  ozHost(g, W * 0.86, s.fix ? 'pointL' : 'present', { faceDir: 'left', contact: s.fix ? { x: W * 0.76, y: 260, hand: 'point' } : undefined });
  sourceTag(ctx, W, s.source ?? 'IRC §752 · Plante Moran, Jun 16, 2026 · Dossier p.6', 1012);
}

/** complianceForms — the new reporting stack: §§6039K / 6039L / 6726 and
 *  Forms 8996 / 8997; the IRS as a data-collection instrument. */
export function complianceFormsScene(g: SceneCtx): void {
  const { ctx, W, t, s } = g;
  ozBg(g, { plate: 'neutral' });
  const forms = [
    { k: '§ 6039K', d: 'the FUND files an annual information return', at: 400 },
    { k: '§ 6039L', d: 'the OPERATING BUSINESS feeds the fund the data', at: 1000 },
    { k: '§ 6726', d: 'the penalty section — for funds that do not file', at: 1600 },
  ];
  forms.forEach((f, i) => {
    const fp = clamp01((t - f.at) / 560);
    if (fp <= 0) return;
    const x = W * 0.10 + i * (W * 0.185);
    ctx.save();
    ctx.globalAlpha = fp;
    ctx.translate(x + 120, 330);
    ctx.rotate((hash01(i * 9.7) - 0.5) * 0.05);
    ctx.scale(0.93 + 0.07 * easeOutBack(fp), 0.93 + 0.07 * easeOutBack(fp));
    ctx.translate(-(x + 120), -330);
    card(ctx, x, 226, 240, 210, { settle: { t, landT: f.at } });
    setFont(ctx, 40, 700, FONT_DISPLAY);
    ctx.fillStyle = PALETTE.goldInk;
    ctx.textAlign = 'center';
    ctx.fillText(f.k, x + 120, 290);
    setFont(ctx, 26, 400);
    ctx.fillStyle = PALETTE.inkSoft;
    const lines = wrapText(ctx, f.d, 200, 26);
    lines.forEach((ln, j) => ctx.fillText(ln, x + 120, 336 + j * 30));
    ctx.restore();
  });
  // the forms stack
  const sp = clamp01((t - 2200) / 600);
  if (sp > 0) {
    ctx.save();
    ctx.globalAlpha = sp;
    for (let i = 0; i < 2; i++) {
      ctx.save();
      ctx.translate(W * 0.70 + i * 10, 250 + i * 8);
      ctx.rotate((i === 0 ? -1 : 1) * 0.02);
      ctx.fillStyle = i === 0 ? PALETTE.white : '#EDE5D0';
      roundRect(ctx, 0, 0, 250, 160, 8);
      ctx.fill();
      ctx.strokeStyle = rgba(PALETTE.gold, 0.5);
      ctx.lineWidth = 2;
      roundRect(ctx, 0, 0, 250, 160, 8);
      ctx.stroke();
      setFontTracked(ctx, 26, 700, 0.1);
      ctx.fillStyle = '#6E5510';
      ctx.textAlign = 'left';
      ctx.fillText(i === 0 ? 'FORM 8996' : 'FORM 8997', 20, 40);
      ctx.restore();
    }
    setFont(ctx, 26, 400);
    ctx.fillStyle = PALETTE.inkSoft;
    ctx.textAlign = 'left';
    const lines = wrapText(ctx, 'Proposed regs (REG-116506-25, Sep 11, 2026) would turn Form 8996 into a DISCLOSURE document: tract-level asset values, employee counts, residential units, NAICS codes.', 300, 26);
    lines.forEach((ln, j) => ctx.fillText(ln, W * 0.70 - 10, 470 + j * 34));
    ctx.restore();
  }
  // the data-instrument line
  if (s.instrument) {
    const ip = clamp01((t - (s.instT ?? 3200)) / 600);
    ctx.save();
    ctx.globalAlpha = ip;
    setFont(ctx, 30, 600, FONT_DISPLAY);
    ctx.fillStyle = PALETTE.goldDisplay;
    ctx.textAlign = 'center';
    ctx.fillText('The IRS is using this program as a data-collection instrument. It wants granularity.', W * 0.5, 690);
    registerText('instrument', W * 0.5 - 560, 658, 1120, 44);
    ctx.restore();
  }
  ozHost(g, W * 0.86, 'present', { faceDir: 'left' });
  sourceTag(ctx, W, s.source ?? 'OBBBA §70421 adding §§6039K/6039L/6726 · REG-116506-25 (proposed), Sep 11, 2026', 1012);
}

/** penaltyMeter — the meter climbs $500/day; the caps; the two calendars
 *  (March 1 vs September 15) and the 20-days-to-cap arithmetic. */
export function penaltyMeterScene(g: SceneCtx): void {
  const { ctx, W, t, s } = g;
  ozBg(g, { plate: 'down' });
  const mx = W * 0.12, my = 260, mw = W * 0.46, mh = 110;
  // the meter housing
  card(ctx, mx, my, mw, mh, { tint: rgba(PALETTE.seal, 0.4) });
  setFontTracked(ctx, 26, 600, 0.12);
  ctx.fillStyle = PALETTE.down;
  ctx.textAlign = 'left';
  ctx.fillText('§6726 · THE DAILY METER', mx + 24, my + 40);
  // the fill — climbs $500/day for 20 days → the $10k cap
  const rate = clamp01((t - 500) / 1400);
  const fillW = (mw - 48) * Math.min(1, rate);
  ctx.fillStyle = PALETTE.seal;
  roundRect(ctx, mx + 24, my + 58, fillW, 30, 8);
  ctx.fill();
  ctx.strokeStyle = rgba(PALETTE.ink, 0.6);
  ctx.lineWidth = 2.4;
  roundRect(ctx, mx + 24, my + 58, mw - 48, 30, 8);
  ctx.stroke();
  // the running total
  const val = Math.min(10000, Math.round(500 * rate * 20));
  setFont(ctx, 46, 700, FONT_DISPLAY);
  ctx.fillStyle = PALETTE.ink;
  ctx.textAlign = 'left';
  ctx.fillText(`$${val.toLocaleString('en-US')}`, mx + mw + 30, my + 66);
  setFont(ctx, 26, 400);
  ctx.fillStyle = PALETTE.inkSoft;
  ctx.fillText('$500 / day · capped at $10,000 — day 20', mx + mw + 30, my + 96);
  // the caps column
  const caps = [
    { k: '>$10M GROSS ASSETS', v: 'CAP $50,000', at: 1800 },
    { k: 'INTENTIONAL DISREGARD', v: 'CAP $250,000', at: 2300 },
  ];
  caps.forEach((c, i) => {
    const cp = clamp01((t - c.at) / 500);
    if (cp <= 0) return;
    ctx.save();
    ctx.globalAlpha = cp;
    chip(ctx, `${c.k} — ${c.v}`, mx, my + mh + 30 + i * 62, {
      size: 26, bg: rgba('#3C2F2A', 0.94), fg: PALETTE.white, border: rgba(PALETTE.seal, 0.65),
      iconDot: PALETTE.seal, settle: { t, landT: c.at },
    });
    ctx.restore();
  });
  // the two calendars — March 1 vs September 15
  if (s.twoClocks) {
    const tp = clamp01((t - (s.twoClocksT ?? 3000)) / 700);
    if (tp > 0) {
      ctx.save();
      ctx.globalAlpha = tp;
      const cx = W * 0.63;
      setFontTracked(ctx, 26, 600, 0.12);
      ctx.fillStyle = PALETTE.goldInk;
      ctx.textAlign = 'left';
      ctx.fillText('TWO CLOCKS, ONE FUND', cx, 330);
      // the investor statement deadline
      card(ctx, cx, 356, 300, 108, { tint: rgba(PALETTE.down, 0.4) });
      setFont(ctx, 34, 700, FONT_DISPLAY);
      ctx.fillStyle = PALETTE.ink;
      ctx.fillText('MAR 1', cx + 24, 410);
      setFont(ctx, 26, 400);
      ctx.fillStyle = PALETTE.inkSoft;
      ctx.fillText('statement to a departing investor', cx + 24, 444);
      // the fund return deadline
      card(ctx, cx, 486, 300, 108, { tint: rgba(PALETTE.up, 0.3) });
      setFont(ctx, 34, 700, FONT_DISPLAY);
      ctx.fillStyle = PALETTE.ink;
      ctx.fillText('SEP 15', cx + 24, 540);
      setFont(ctx, 26, 400);
      ctx.fillStyle = PALETTE.inkSoft;
      ctx.fillText('the fund\u2019s return (extended)', cx + 24, 574);
      // the gap — one brass rail between the two calendars
      ctx.strokeStyle = PALETTE.seal;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(cx + 150, 464);
      ctx.lineTo(cx + 150, 486);
      ctx.stroke();
      setFontTracked(ctx, 26, 700, 0.1);
      ctx.fillStyle = PALETTE.down;
      ctx.fillText('LATE BY DESIGN', cx + 24, 622);
      ctx.restore();
    }
  }
  // who pays
  if (s.who) {
    const wp = clamp01((t - (s.whoT ?? 4200)) / 600);
    ctx.save();
    ctx.globalAlpha = wp;
    chip(ctx, 'THE PASSIVE CO-INVESTOR BEARS THE COST — PROPORTIONALLY', W * 0.12, 620, {
      size: 26, bg: rgba('#12241C', 0.95), fg: PALETTE.ink, border: rgba(PALETTE.survey, 0.6),
      iconDot: PALETTE.survey, settle: { t, landT: (s.whoT ?? 4200) },
    });
    ctx.restore();
  }
  ozHost(g, W * 0.86, 'present', { faceDir: 'left' });
  sourceTag(ctx, W, s.source ?? 'IRC §6726 · REG-116506-25 preamble · Cazes Law, Sep 25, 2026', 1012);
}

/** dominoes — the four recapture triggers as standing dominoes; one tips
 *  and the row falls toward the RECAPTURE verdict. */
export function dominoesScene(g: SceneCtx): void {
  const { ctx, W, t, s } = g;
  ozBg(g, { plate: 'down' });
  const tiles = ['IMPROVEMENT TEST', 'HOLDING PERIOD', '90% ASSET TEST', 'VALUATION DOCS'];
  const n = tiles.length;
  const x0 = W * 0.10, gap = W * 0.145;
  const floorY = 560;
  // the tiles
  for (let i = 0; i < n; i++) {
    const tipT = 1200 + i * 380; // the first tips, then the row falls
    const tipped = t > tipT;
    const tp = clamp01((t - tipT) / 320);
    ctx.save();
    ctx.translate(x0 + i * gap, floorY);
    if (tipped) {
      // the fall — rotate about the base's right edge
      const ang = easeOutCubic(tp) * (Math.PI / 2.5) * (1 + i * 0.05);
      ctx.translate(gap - 24, 0);
      ctx.rotate(ang);
      ctx.translate(-(gap - 24), 0);
    } else {
      // the standing breathe
      ctx.rotate(Math.sin(t / 1400 + i) * 0.01);
    }
    const h = 200 + i * 4;
    ctx.fillStyle = tipped ? rgba(PALETTE.down, 0.85) : rgba(PALETTE.white, 0.94);
    roundRect(ctx, 0, -h, gap - 24, h, 10);
    ctx.fill();
    ctx.strokeStyle = tipped ? rgba(PALETTE.seal, 0.9) : rgba(PALETTE.gold, 0.55);
    ctx.lineWidth = 2.6;
    roundRect(ctx, 0, -h, gap - 24, h, 10);
    ctx.stroke();
    setFont(ctx, 26, 600);
    ctx.fillStyle = tipped ? PALETTE.white : PALETTE.ink;
    ctx.textAlign = 'left';
    const lines = wrapText(ctx, tiles[i], gap - 52, 26);
    lines.forEach((ln, j) => ctx.fillText(ln, 16, -h + 44 + j * 30));
    ctx.restore();
  }
  // the verdict plate they fall toward
  const vp = clamp01((t - 1200 + n * 380) / 500);
  if (vp > 0) {
    ctx.save();
    ctx.globalAlpha = vp;
    ctx.translate(W * 0.86, floorY - 120);
    const sc = 0.9 + 0.1 * easeOutBack(vp);
    ctx.scale(sc, sc);
    ctx.translate(-(W * 0.86), -(floorY - 120));
    ctx.fillStyle = PALETTE.white;
    roundRect(ctx, W * 0.78, floorY - 210, 190, 180, 14);
    ctx.fill();
    ctx.strokeStyle = PALETTE.seal;
    ctx.lineWidth = 4;
    roundRect(ctx, W * 0.78, floorY - 210, 190, 180, 14);
    ctx.stroke();
    setFontTracked(ctx, 30, 700, 0.12);
    ctx.fillStyle = PALETTE.seal;
    ctx.textAlign = 'center';
    ctx.fillText('RECAP', W * 0.875, floorY - 140);
    ctx.fillText('TURE', W * 0.875, floorY - 100);
    ctx.restore();
  }
  setFontTracked(ctx, 26, 600, 0.12);
  ctx.fillStyle = PALETTE.goldInk;
  ctx.textAlign = 'left';
  ctx.fillText('ANY ONE OF THEM — AND THE STATUS CAN DECERTIFY', W * 0.10, 236);
  ozHost(g, W * 0.715, 'pointR', { faceDir: 'right' }); // beside the falling row, clear of the tiles
  sourceTag(ctx, W, s.source ?? 'IRC §1400Z-2(f) · Dossier p.10–11', 1012);
}

// ═════════════════════════════════════════════════════════════════════════════
// CH7 — ACT VI: the case against
// ═════════════════════════════════════════════════════════════════════════════

/** toolMatch — the steelman's centerpiece: 1031 vs OZ, the rows that
 *  matter, the 1031 column winning the rebalancing rows. */
export function toolMatchScene(g: SceneCtx): void {
  const { ctx, W, t, s } = g;
  ozBg(g, { plate: 'neutral' });
  const rows = [
    { k: 'WHAT DEFERS', o1031: 'the ENTIRE net proceeds', oz: 'the capital gain only', win1031: true, at: 500 },
    { k: 'RECAPTURE', o1031: 'deferred with the building', oz: 'taxable at the sale — no matter what', win1031: true, at: 1050 },
    { k: 'MINIMUM HOLD', o1031: 'none', oz: 'ten years for the exclusion', win1031: true, at: 1600 },
    { k: 'WHO YOU\u2019RE WITH', o1031: 'your own swap', oz: 'a fund of strangers on different clocks', win1031: true, at: 2150 },
    { k: 'ELIGIBLE PROPERTY', o1031: 'real property only', oz: 'real estate + businesses + debt', win1031: false, at: 2700 },
    { k: 'THE EXCLUSION', o1031: '—', oz: 'appreciation walks away tax-free after 10 years', win1031: false, at: 3250 },
  ];
  const x0 = W * 0.285, colW = W * 0.30;
  // the column heads
  const heads = [
    { x: x0, k: 'THE 1031 EXCHANGE', col: PALETTE.survey },
    { x: x0 + colW + 24, k: 'OPPORTUNITY ZONES 2.0', col: PALETTE.gold },
  ];
  heads.forEach((h, i) => {
    const hp = clamp01((t - 200 - i * 150) / 400);
    if (hp <= 0) return;
    ctx.save();
    ctx.globalAlpha = hp;
    chip(ctx, h.k, h.x, 216, {
      size: 26, bg: PALETTE.white, fg: '#3E3007', border: rgba(h.col, 0.8),
    });
    ctx.restore();
  });
  rows.forEach((r, i) => {
    const rp = clamp01((t - r.at) / 480);
    if (rp <= 0) return;
    const ry = 280 + i * 64;
    ctx.save();
    ctx.globalAlpha = rp;
    setFont(ctx, 26, 600);
    ctx.fillStyle = PALETTE.inkSoft;
    ctx.textAlign = 'left';
    ctx.fillText(r.k, W * 0.10, ry + 30);
    // the two cells
    for (const [ci, val] of [r.o1031, r.oz].entries()) {
      const cx2 = heads[ci].x;
      const win = ci === 0 ? r.win1031 : !r.win1031;
      if (val !== '—') {
        ctx.fillStyle = win ? rgba(ci === 0 ? PALETTE.survey : PALETTE.up, 0.14) : rgba(PALETTE.ink, 0.05);
        roundRect(ctx, cx2 - 6, ry, colW - 12, 58, 9);
        ctx.fill();
        ctx.strokeStyle = win ? rgba(ci === 0 ? PALETTE.survey : PALETTE.up, 0.7) : rgba(PALETTE.grid, 0.5);
        ctx.lineWidth = 2.2;
        roundRect(ctx, cx2 - 6, ry, colW - 12, 58, 9);
        ctx.stroke();
      }
      setFont(ctx, 26, win ? 600 : 400);
      ctx.fillStyle = win ? PALETTE.ink : PALETTE.inkSoft;
      const lines = wrapText(ctx, val, colW - 44, 26);
      lines.slice(0, 2).forEach((ln, j) => ctx.fillText(ln, cx2 + 12, ry + 26 + j * 26));
      if (win) {
        // the brass check
        ctx.strokeStyle = ci === 0 ? PALETTE.survey : PALETTE.up;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(cx2 + colW - 44, ry + 18);
        ctx.lineTo(cx2 + colW - 34, ry + 30);
        ctx.lineTo(cx2 + colW - 16, ry + 8);
        ctx.stroke();
      }
    }
    ctx.restore();
  });
  // the verdict
  if (s.verdict) {
    const vp = clamp01((t - (s.verdictT ?? 3900)) / 600);
    ctx.save();
    ctx.globalAlpha = vp;
    chip(ctx, 'FOR PURE REBALANCING, THE SIMPLER TOOL IS THE BETTER TOOL', W * 0.10, 280 + rows.length * 64 + 12, {
      size: 26, bg: PALETTE.white, fg: '#3E3007', border: rgba(PALETTE.up, 0.7),
      iconDot: PALETTE.up, settle: { t, landT: (s.verdictT ?? 3900) },
    });
    ctx.restore();
  }
  sourceTag(ctx, W, s.source ?? 'Dossier p.13–15 · 1031 vs OZ tool-matching', 1012);
}

// ═════════════════════════════════════════════════════════════════════════════
// CH8 — CODA: the Two-Map Transition Matrix (the save artifact)
// ═════════════════════════════════════════════════════════════════════════════

/** ozMatrix — THE TWO-MAP TRANSITION MATRIX. One page, three lookups, ten
 *  minutes. Rows: the wiring date. Columns: which map the tract sits on.
 *  A rural overlay strip and the five kill-conditions footer. The
 *  sentence-keyed lookups light one row / one column / one overlay at a
 *  time; the cell read is the episode's last held image. */
export function ozMatrixScene(g: SceneCtx): void {
  const { ctx, W, t, s } = g;
  ozBg(g, { plate: 'gold' });
  const mx = W * 0.145, my = 200, mw = W * 0.55, mh = 420;
  // the sheet
  ctx.save();
  ctx.globalAlpha = easeOutBack(clamp01(t / 700));
  card(ctx, mx - 16, my - 16, mw + 32, mh + 32, { glow: rgba(PALETTE.gold, 0.3) });
  ctx.restore();
  setFontTracked(ctx, 28, 700, 0.14);
  ctx.fillStyle = PALETTE.goldInk;
  ctx.textAlign = 'left';
  ctx.fillText('THE TWO-MAP TRANSITION MATRIX', mx, my + 24);
  setFont(ctx, 26, 400);
  ctx.fillStyle = PALETTE.inkSoft;
  ctx.fillText('three lookups · ten minutes · one answer per deal', mx, my + 56);
  // the grid geometry
  const gx = mx + 210, gy = my + 116;
  const cw = (mw - 230) / 3, chh = 92;
  const colHeads = ['2018 MAP ONLY', 'BOTH MAPS', '2027 MAP ONLY'];
  const rowHeads = ['INVEST BY\nDEC 31, 2026', 'INVEST ON OR AFTER\nJAN 1, 2027'];
  const cells = [
    // row 0 (2026 wiring) — rulebook 1.0 until 2028 bridge
    ['LEGACY RULES\nthrough 2028', 'LEGACY RULES\nthrough 2028', '1.0 RULES ·\nNO 2.0 CLOCK'],
    // row 1 (2027+ wiring) — rulebook 2.0, 10% or 30%
    ['2.0 RULES · 10%\n180-DAY GAIN ONLY', '2.0 RULES · 10%\n180-DAY GAIN ONLY', '2.0 RULES · 10%\nFULL 180-DAY WINDOW'],
  ];
  // column heads
  colHeads.forEach((h, i) => {
    setFontTracked(ctx, 26, 600, 0.08);
    ctx.fillStyle = PALETTE.inkSoft;
    ctx.textAlign = 'center';
    ctx.fillText(h, gx + i * cw + cw / 2, gy - 16);
  });
  // row heads
  rowHeads.forEach((h, r) => {
    setFont(ctx, 26, 600);
    ctx.fillStyle = PALETTE.ink;
    ctx.textAlign = 'left';
    const lines = h.split('\n');
    lines.forEach((ln, j) => ctx.fillText(ln, mx + 20, gy + r * chh + chh / 2 + 6 + (j - (lines.length - 1) / 2) * 30));
  });
  // the lookup highlights — one per sentence
  const lookupRow = s.lookupRow !== undefined ? Number(s.lookupRow) : -1;
  const lookupCol = s.lookupCol !== undefined ? Number(s.lookupCol) : -1;
  for (let r = 0; r < 2; r++) {
    for (let c = 0; c < 3; c++) {
      const cx = gx + c * cw, cy = gy + r * chh;
      const inRow = lookupRow === r;
      const inCol = lookupCol === c;
      const read = lookupRow === r && lookupCol === c;
      ctx.fillStyle = read
        ? rgba(PALETTE.up, 0.30)
        : inRow || inCol
          ? rgba(PALETTE.gold, 0.16)
          : rgba(PALETTE.ink, 0.055);
      roundRect(ctx, cx + 5, cy + 5, cw - 10, chh - 10, 9);
      ctx.fill();
      ctx.strokeStyle = read
        ? rgba(PALETTE.up, 0.95)
        : inRow || inCol
          ? rgba(PALETTE.gold, 0.7)
          : rgba(PALETTE.grid, 0.6);
      ctx.lineWidth = read ? 3.4 : 2;
      roundRect(ctx, cx + 5, cy + 5, cw - 10, chh - 10, 9);
      ctx.stroke();
      setFont(ctx, 26, read ? 700 : 400);
      ctx.fillStyle = read ? PALETTE.white : PALETTE.inkSoft;
      ctx.textAlign = 'center';
      const lines = cells[r][c].split('\n');
      lines.forEach((ln, j) => ctx.fillText(ln, cx + cw / 2, cy + chh / 2 + 4 + (j - (lines.length - 1) / 2) * 28));
      if (read) {
        impactRing(ctx, cx + cw / 2, cy + chh / 2, t, (s.readT ?? 99999) + (g.beatT - (s.readT ?? 99999)), 70, 0.9, PALETTE.up);
      }
    }
  }
  // the rural overlay strip
  const ovP = s.rural !== undefined ? clamp01((t - (s.ruralT ?? 99999)) / 600) : 0;
  ctx.save();
  ctx.globalAlpha = Math.max(0.35, ovP);
  ctx.fillStyle = rgba(PALETTE.up, 0.14 + ovP * 0.22);
  roundRect(ctx, gx + 5, gy + 2 * chh + 14, mw - 220, 52, 9);
  ctx.fill();
  ctx.strokeStyle = rgba(PALETTE.up, 0.6 + ovP * 0.3);
  ctx.lineWidth = 2.2;
  roundRect(ctx, gx + 5, gy + 2 * chh + 14, mw - 220, 52, 9);
  ctx.stroke();
  setFontTracked(ctx, 26, 600, 0.1);
  ctx.fillStyle = ovP > 0.5 ? PALETTE.white : PALETTE.inkSoft;
  ctx.textAlign = 'left';
  ctx.fillText('RURAL OVERLAY: QROF → 30% STEP-UP · 50% IMPROVEMENT TEST', gx + 22, gy + 2 * chh + 50);
  ctx.restore();
  // the kill-conditions footer — five, drawn on the last sentence
  if (s.kill) {
    const kp = clamp01((t - (s.killT ?? 99999)) / 700);
    const kills = [
      'A deal that only pencils because of the wrapper',
      'A perpetual fund with an open subscription door',
      'A sponsor who cannot name the compliance owner',
      'A recapture exposure nobody modeled',
      'A 2018-only tract, post-2026 acquisition, no transition relief',
    ];
    ctx.save();
    ctx.globalAlpha = kp;
    setFontTracked(ctx, 26, 700, 0.12);
    ctx.fillStyle = PALETTE.seal;
    ctx.textAlign = 'left';
    ctx.fillText('THE KILL CONDITIONS — ANY ONE, AND THE CELL DOES NOT MATTER. YOU WALK.', mx, 636);
    setFont(ctx, 26, 400);
    ctx.fillStyle = PALETTE.inkSoft;
    const joined = kills.join('  ·  ');
    const lines = wrapText(ctx, joined, W * 0.74, 26);
    lines.forEach((ln, j) => ctx.fillText(ln, mx, 672 + j * 34));
    registerText('killConditions', mx, 610, W * 0.76, 130);
    ctx.restore();
  }
  // the three lookups rail (right column)
  const lookups = [
    { k: 'LOOKUP 1', q: 'does the money go in before or after January 1?', at: 400, prop: 'lookupRow' },
    { k: 'LOOKUP 2', q: 'which map is the tract on — and until when?', at: 1200, prop: 'lookupCol' },
    { k: 'LOOKUP 3', q: 'entirely rural zone · is the fund a QROF?', at: 2000, prop: 'rural' },
  ];
  lookups.forEach((lk, i) => {
    const lp = clamp01((t - lk.at) / 500);
    if (lp <= 0) return;
    const active = s[lk.prop] !== undefined && t >= (s[lk.prop === 'rural' ? 'ruralT' : lk.prop] ?? 0);
    ctx.save();
    ctx.globalAlpha = lp;
    card(ctx, W * 0.715, 210 + i * 132, W * 0.20, 108, {
      glow: active ? rgba(PALETTE.gold, 0.3) : undefined,
      settle: { t, landT: lk.at },
    });
    setFontTracked(ctx, 26, 700, 0.12);
    ctx.fillStyle = active ? PALETTE.goldInk : PALETTE.inkSoft;
    ctx.textAlign = 'left';
    ctx.fillText(lk.k, W * 0.725 + 24, 210 + i * 132 + 40);
    setFont(ctx, 26, 400);
    ctx.fillStyle = PALETTE.inkSoft;
    const lines = wrapText(ctx, lk.q, W * 0.20 - 48, 26);
    lines.forEach((ln, j) => ctx.fillText(ln, W * 0.725 + 24, 210 + i * 132 + 72 + j * 28));
    ctx.restore();
  });
  sourceTag(ctx, W, s.source ?? 'Synthesis artifact — mechanics per IRS Notice 2026-40 · Rev. Proc. 2026-14', 1012);
}
