/**
 * THE SCRIPT — "The Institutional Investor's Playbook for Opportunity
 * Zones 2.0" (OZ2_production_script.md), structured as chapters → beats.
 * Every beat carries the exact voiceover text plus the on-screen scene
 * direction from the script's [VISUAL], [SRC], [BEAT] and [TONE] notes.
 *
 * OZ scene families (scenes-oz.ts / scenes-oz2.ts):
 *   docList · twoLists · twoCalendars · struckNumber · rollingClock ·
 *   freezeCurve · regimeFlip · mapThin · filterStack · designationWindow ·
 *   qrofSplit · ruralMath · improvementTest · boxPlots · ruralTension ·
 *   perpetualFund · finiteFund · sponsorBench · costSeg · tripleBenefit ·
 *   basisWall · complianceForms · penaltyMeter · dominoes · toolMatch ·
 *   ozMatrix
 * Reused generic scenes: host · bigText · quoteCard · statCards ·
 *   stampCard · commentPrompt · endScreen
 */

import { CHAPTERS_A } from './script-oz-a';
import { CHAPTERS_B } from './script-oz-b';

export interface BeatSpec {
  /** Voiceover text (verbatim from the script) */
  vo: string;
  /** ms of silence after this beat */
  pauseAfter?: number;
  /** scene props; `sceneKey` groups consecutive beats into one continuous scene */
  scene: { type: string; sceneKey: string; [k: string]: unknown };
  /** per-beat vocal direction → TTS rate/pitch offsets */
  voStyle?: 'calm' | 'neutral' | 'urgent' | 'reveal' | 'quote';
  /** a completely different Edge voice for this beat */
  voice?: string;
  /** duck the BGM to near-silence just before this beat's payoff line */
  dropOut?: boolean;
}

export interface ChapterSpec {
  id: string;
  title: string;
  beats: BeatSpec[];
  /** the VO-cache key namespace this chapter occupies (defaults to its
   *  array position) */
  voiceKeyCi?: number;
}

export const SCRIPT: ChapterSpec[] = [...CHAPTERS_A, ...CHAPTERS_B];

// ── Upload kit metadata (from the script's packaging section) ────────────────
export const TITLE_OPTIONS = [
  'Opportunity Zones 2.0: The Two Maps, the Two Clocks, and the Deal You Shouldn\u2019t Do',
  'The Opportunity Zone Reboot Starts January 1. Most of the 2019 Advice Is Now Wrong.',
  'Opportunity Zones 2.0: When the Tax Shelter Becomes the Tax Bill',
];

export const DESCRIPTION_BODY =
  'The Opportunity Zone program was rebuilt, and the new rules start January 1. The map shrank by a quarter, the 15% step-up is gone, and a perpetual fund can hand you a tax bill because someone else needed liquidity.\n\nThis episode walks the two maps, the two clocks, the rural math, and the one-page matrix that tells you whether the wrapper improves your deal — or is the reason you accepted a bad one. Along the way: the December 31, 2026 legacy deadline (IRC §1400Z-2(b)(1)(B)), OBBBA §70421\u2019s tightened tests, the 8,764 → 6,576 tract redraw, the QROF 30% step-up and the 50% improvement test, the $1M-gain worked model ($74,000 of delta at 37%), the perpetual-fund cohort trap, cost segregation\u2019s $6,567,308 / $3,007,827 exhibit, §§6039K/6039L/6726, the penalty caps, the 1031 tool-matching steelman, and the Two-Map Transition Matrix — each with its source on screen.';

export const DESCRIPTION_TAIL =
  'Educational content only; not investment, legal or tax advice. Opportunity Zone rules depend on transaction structure, timing and applicable law — consult qualified tax counsel before acting. Sources and important qualifications are listed below.\n\nEvidence register (27 rows): Treasury press release sb0682 / IRS IR-2026-132 (Nov 5, 2026) · IRS Notice 2026-40 (Jun 18, 2026) · OBBBA §70421 (P.L. 119-21, Jul 4, 2025) · Greenberg Traurig alert (Jul 20, 2026) · Falcon Rappaport & Berkman (Nov 17, 2026) · Rev. Proc. 2026-14 · EIG \u201CWhere Things Stand\u201D (Jul 2025) · CAIS / Preqin (Feb 26, 2024) · Novogradac (Jul 31, 2025) · Plante Moran (Jun 16, 2026) · REG-116506-25 (Sep 11, 2026) · Cazes Law (Sep 25, 2026) · The Sherbert Group guide (Sep 2026).\n\nSubscribe for measured, source-linked breakdowns of how institutional capital actually works →\n\n#OpportunityZones #TaxAlpha #RealEstate';

export const KEY_SOURCES_LINE =
  'Treasury sb0682 / IRS IR-2026-132 (Nov 5, 2026) · IRS Notice 2026-40 (Jun 18, 2026) · OBBBA §70421 · Rev. Proc. 2026-14 · EIG (Jul 2025) · CAIS / Preqin (Feb 2024) · Novogradac (Jul 2025) · Plante Moran (Jun 2026) · REG-116506-25 (Sep 2026)';

export const TAGS = [
  'opportunity zones', 'opportunity zone funds', 'OZ 2.0', 'QOF', 'QROF',
  'qualified opportunity fund', 'capital gains deferral', 'tax alpha',
  'cost segregation', 'bonus depreciation', '1031 exchange',
  'opportunity zone rules 2027', 'OBBBA', 'section 1400Z-2',
  'rural opportunity fund', 'tax-free growth', 'real estate investing',
  'institutional investing', 'two-map transition matrix', 'novogradac',
];

export const PINNED_COMMENT =
  'Two questions, neither rhetorical.\n(1) Same projected IRR: a standard-zone fund on both maps, 10% step-up, a dozen exit buyers — or a rural QROF, 30%, the 50% improvement test, and a town of 49,000 with one regional buyer at the end. Which do you take, and what does your answer cost you?\n(2) Pull your last closing statement or K-1. Find the depreciation recapture you deferred — not the gain, the recapture. If it isn\u2019t on the page, that\u2019s the number to ask for. What did you find?\n\nSources on screen: Treasury sb0682 (Nov 5, 2026) · IRS Notice 2026-40 (Jun 18, 2026) · OBBBA §70421. The matrix is in the video at 27:40.';

export const NEXT_VIDEO_DEFAULT =
  'The 1031 Playbook: When Swapping Buildings Beats Every Tax Shelter';

export const VIDEO_TITLE =
  'Opportunity Zones 2.0: The Two Maps, the Two Clocks, and the Deal You Shouldn\u2019t Do';

export function totalBeats(): number {
  return SCRIPT.reduce((n, c) => n + c.beats.length, 0);
}
