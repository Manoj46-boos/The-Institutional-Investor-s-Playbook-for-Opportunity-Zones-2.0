/**
 * OZ 2.0 — script data, chapters 5–8 (Acts IV–VI + the coda).
 */

import { ChapterSpec } from './script-data';

const P = (type: string, sceneKey: string, props: Record<string, unknown> = {}) => ({
  type,
  sceneKey,
  ...props,
});

export const CHAPTERS_B: ChapterSpec[] = [
  // ─────────────────────────────────────────────────────────────────────────────
  // 05 | ACT IV — "The fund is the deal"
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 'ch5',
    title: 'The fund that taxed its own investors',
    beats: [
      {
        vo:
          'Let me tell you about a fund that taxed its own investors. Not through fraud. Through arithmetic.',
        pauseAfter: 900,
        voStyle: 'reveal',
        dropOut: true,
        scene: P('perpetualFund', 'c5-fund', {
          opening: true,
          source: 'Dossier p.2, p.7–8 · structural scenario (cohort misalignment)',
        }),
      },
      {
        vo:
          'The fund is perpetual. It never closes. New investors can subscribe in any year, and the rolling five-year clock means each of them is on a different tax calendar.',
        pauseAfter: 460,
        scene: P('perpetualFund', 'c5-fund', {}),
      },
      {
        vo:
          'The investor who came in during year one is thinking about an exit around year eleven. The investor who came in during year twelve does not reach their ten-year mark until year twenty-two. Same fund. Same buildings. Two different decades of intent.',
        pauseAfter: 560,
        scene: P('perpetualFund', 'c5-fund', {}),
      },
      {
        vo:
          'Now performance softens. The year-twelve crowd wants out. The fund honors redemptions. To pay them, it sells a building.',
        pauseAfter: 620,
        scene: P('perpetualFund', 'c5-fund', {}),
      },
      {
        vo:
          'And here is the reversal: selling that building triggers a taxable gain for every investor in the fund — including the year-one investor who has not yet hit ten years, whose entire reason for being here was the ten-year exclusion. The shelter becomes an accelerator.',
        pauseAfter: 800,
        voStyle: 'urgent',
        scene: P('perpetualFund', 'c5-fund', {
          reversal: true,
          revT: 500,
        }),
      },
      {
        vo:
          'The person who did everything right, who held, who waited, gets a tax bill because someone else needed liquidity. The structure converted a tax advantage into a tax event, and it did it legally.',
        pauseAfter: 900,
        voStyle: 'reveal',
        scene: P('perpetualFund', 'c5-fund', {}),
      },
      {
        vo:
          'This is what happens when a rolling clock meets an open-ended fund. The dossier calls it the Hotel California problem: you can check out any time you like, but your exit is someone else\u2019s taxable event.',
        pauseAfter: 900,
        voStyle: 'reveal',
        scene: P('perpetualFund', 'c5-fund', {
          hotel: true,
          hotelT: 600,
        }),
      },
      {
        vo:
          'The fix is boring, and boring is what you want here. A finite-life fund closes its subscription window fast — twelve to twenty-four months — so every investor is on roughly the same clock, and the portfolio is built around a single coordinated exit near the ten-year mark.',
        pauseAfter: 480,
        scene: P('finiteFund', 'c5-finite', {
          opening: true,
          source: 'Dossier p.8 · 12–24 month subscription close; single coordinated exit',
        }),
      },
      {
        vo:
          'Nobody\u2019s redemption is anybody else\u2019s tax bill, because everybody leaves at roughly the same time.',
        pauseAfter: 700,
        scene: P('finiteFund', 'c5-finite', {
          aligned: true,
          alignedT: 300,
        }),
      },
      {
        vo:
          'The fee alignment follows the structure. In a perpetual fund, the manager earns ongoing fees on assets under management and incentive fees on unrealized value — which pays them to keep assets on the books indefinitely and delay the wind-down. In a finite-life fund, the incentive fee is paid on liquidation, on realized proceeds distributed to investors. The manager gets paid when you get paid.',
        pauseAfter: 480,
        scene: P('finiteFund', 'c5-fees', {
          opening: true,
          fees: true,
        }),
      },
      {
        vo:
          'That is the entire alignment question, and you can answer it by reading one clause in the operating agreement.',
        pauseAfter: 560,
        scene: P('finiteFund', 'c5-fees', {}),
      },
      {
        vo:
          'In plain terms: ask when the sponsor gets their performance fee. If the answer is \u201Con the value we mark the assets at,\u201D they are paid to never sell. If the answer is \u201Con the cash we hand you at the end,\u201D they are paid to finish. One of those is your friend.',
        pauseAfter: 800,
        scene: P('finiteFund', 'c5-fees', {}),
      },
      {
        vo:
          'There is a second structural fork: is the sponsor a developer or an allocator? An allocator raises your money and hands it to unaffiliated developers — diversification, but less control over execution. A developer does the work through affiliated entities — more control, but related-party transactions and execution risk concentrated inside the sponsor\u2019s own ecosystem.',
        pauseAfter: 520,
        scene: P('sponsorBench', 'c5-fork', {
          opening: true,
          allocator: true,
          source: 'Dossier p.7 · developer vs allocator; arm\u2019s-length governance question',
        }),
      },
      {
        vo:
          'Neither is wrong. What matters is how they prove arm\u2019s-length pricing and governance when they are paying their own affiliates.',
        pauseAfter: 700,
        scene: P('sponsorBench', 'c5-fork', {}),
      },
      {
        vo:
          'You are not choosing from a handful of funds. Novogradac\u2019s tracking list ran to more than two thousand funds reporting roughly forty-two billion dollars raised as of mid-2025. At that scale, reputation is not diligence.',
        pauseAfter: 480,
        scene: P('sponsorBench', 'c5-bench', {
          opening: true,
          source: 'Novogradac, Jul 31, 2025 — 2,080 QOFs, $42.05B raised as of Jun 30, 2025',
        }),
      },
      {
        vo:
          'A self-managed fund needs a bench — tax counsel, securities counsel, ERISA counsel if there is plan money, and a dedicated administrator to run the ninety-percent asset test and produce investor data.',
        pauseAfter: 480,
        scene: P('sponsorBench', 'c5-bench', {}),
      },
      {
        vo:
          'A sponsor who cannot name that bench is telling you something about their operational capacity, and it is not good.',
        pauseAfter: 800,
        voStyle: 'urgent',
        scene: P('sponsorBench', 'c5-bench', {
          verdict: true,
          verdictT: 300,
        }),
      },
      {
        vo:
          'So you are not buying a zone. You are buying a clock shared with strangers, and the terms on which those strangers can leave. The geography got you in the door. The structure decides whether the benefit survives contact with other people\u2019s liquidity needs.',
        pauseAfter: 800,
        voStyle: 'reveal',
        scene: P('host', 'c5-close', {
          stage: 'spot',
          gesture: 'heroPresent',
          entrance: 'walk',
          headline: 'You are not buying a zone.\nYou are buying a clock — shared with strangers.',
          sub: 'The structure decides whether the benefit survives other people\u2019s liquidity needs.',
          kicker: 'ACT IV · THE FUND IS THE DEAL',
        }),
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // 06 | ACT V — "The tax alpha has a plumbing problem"
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 'ch6',
    title: 'The tax alpha has a plumbing problem',
    beats: [
      {
        vo:
          'Now the part the advanced audience came for, and the part that punishes people who skip the plumbing.',
        pauseAfter: 700,
        voStyle: 'urgent',
        scene: P('host', 'c6-open', {
          stage: 'spot',
          gesture: 'heroPoint',
          entrance: 'walk',
          headline: 'The tax alpha has\na plumbing problem.',
          sub: 'The part that punishes people who skip it.',
          kicker: 'ACT V · THE PLUMBING',
        }),
      },
      {
        vo:
          'A cost-segregation study takes a building and breaks it into parts. Instead of depreciating the whole thing over twenty-seven and a half or thirty-nine years, an engineer identifies the carpeting, the lighting, the HVAC, the site improvements — and reclassifies them into five-, seven-, and fifteen-year lives.',
        pauseAfter: 480,
        scene: P('costSeg', 'c6-costseg', {
          opening: true,
          source: 'Dossier p.5 · Plante Moran, Jun 16, 2026 · MACRS 5/7/15-year lives',
        }),
      },
      {
        vo:
          'Often twenty to thirty percent of the real estate can be moved into shorter lives. With hundred-percent bonus depreciation restored for property placed in service after January nineteenth, 2025, some of that comes off in year one.',
        pauseAfter: 520,
        scene: P('costSeg', 'c6-costseg', {}),
      },
      {
        vo:
          'Plain version: you pull deductions forward, into the years you own the building, instead of spreading them across four decades. Outside an opportunity zone, that is a timing trick — you get the deduction early, but when you sell, the IRS recaptures it as ordinary income, up to twenty-five percent. The benefit reverses.',
        pauseAfter: 700,
        scene: P('costSeg', 'c6-costseg', {
          plain: true,
          plainT: 400,
        }),
      },
      {
        vo:
          'Inside an opportunity zone held past ten years, the recapture does not reverse. The ten-year election steps your basis up to fair market value and excludes the appreciation — and the depreciation recapture with it. The deductions you pulled forward become permanent.',
        pauseAfter: 480,
        scene: P('tripleBenefit', 'c6-triple', {
          opening: true,
          strikeT: 2000,
          source: 'IRC §1400Z-2(c) · Plante Moran, Jun 16, 2026 · Dossier p.5–6',
        }),
      },
      {
        vo:
          'Plante Moran\u2019s illustrative rehabilitation shows six million five hundred and sixty-seven thousand dollars of additional depreciation over the hold, and three million and seven thousand eight hundred and twenty-seven dollars of permanent tax savings at a roughly forty-six percent marginal rate.',
        pauseAfter: 560,
        scene: P('tripleBenefit', 'c6-triple', {
          figT: 300,
        }),
      },
      {
        vo:
          'That is the triple benefit: deferral of the original gain, accelerated deductions along the way, and permanent exclusion of both the gain and the recapture at the exit.',
        pauseAfter: 560,
        scene: P('tripleBenefit', 'c6-triple', {}),
      },
      {
        vo:
          'In human terms: the government lets you keep the depreciation you claimed early, and never asks for it back, if you stay ten years. That is a permanent difference, not a timing one. It is the single most powerful piece of arithmetic in the whole program, and the reason sophisticated capital is here at all.',
        pauseAfter: 800,
        voStyle: 'reveal',
        scene: P('tripleBenefit', 'c6-triple', {}),
      },
      {
        vo:
          'But here is the reversal, and it is the one that catches people who read the headline and skipped the footnote.',
        pauseAfter: 800,
        voStyle: 'reveal',
        dropOut: true,
        scene: P('basisWall', 'c6-basis', {
          opening: true,
          source: 'IRC §752 · Plante Moran, Jun 16, 2026 · Dossier p.6 (zero-basis problem)',
        }),
      },
      {
        vo:
          'If you deferred a gain to make this investment, you do not have tax basis in the fund yet. Basis arrives when the deferred gain is recognized. No basis means the losses from the cost-segregation study cannot be used in the year they arise. They sit suspended. The beautiful year-one shield you were promised is, for the moment, a number on a page you cannot spend.',
        pauseAfter: 620,
        scene: P('basisWall', 'c6-basis', {}),
      },
      {
        vo:
          'The fix is debt. Under Section seven-fifty-two, allocating qualified nonrecourse financing to the partners gives them basis equal to their share of the entity\u2019s liabilities.',
        pauseAfter: 480,
        scene: P('basisWall', 'c6-basis', {
          fix: true,
          fixT: 400,
        }),
      },
      {
        vo:
          'That allocated basis unlocks the suspended losses, and the year-one shield becomes spendable. The benefit was real. It was just locked behind a structuring step that has to be done deliberately, before the fact, by someone who knew it was there.',
        pauseAfter: 620,
        scene: P('basisWall', 'c6-basis', {}),
      },
      {
        vo:
          'Translation: the tax break does not activate itself. Somebody has to wire the plumbing — the debt allocation — so the deduction has basis to land on. If your sponsor cannot explain this in one sentence, they have not done it, and your projected after-tax return is fiction.',
        pauseAfter: 800,
        voStyle: 'urgent',
        scene: P('basisWall', 'c6-basis', {
          test: true,
          testT: 400,
        }),
      },
      {
        vo:
          'And the plumbing does not end at the tax return. The reboot turned compliance into a governance question.',
        pauseAfter: 560,
        scene: P('complianceForms', 'c6-forms', {
          opening: true,
          source: 'OBBBA §70421 adding §§6039K/6039L/6726 · REG-116506-25 (proposed), Sep 11, 2026',
        }),
      },
      {
        vo:
          'The new law added three sections to the Code. Sixty-thirty-nine K requires the fund to file an annual information return. Sixty-thirty-nine L requires the operating business underneath to hand the fund the data to complete it. Sixty-seven-twenty-six is the penalty section aimed at funds that do not file.',
        pauseAfter: 480,
        scene: P('complianceForms', 'c6-forms', {}),
      },
      {
        vo:
          'The proposed regulations, published in the Federal Register on September eleventh, 2026, would turn Form 8996 from a certification into a disclosure document: census-tract-level asset values, employee counts, residential units, NAICS codes, real versus personal property. The IRS is using this program as a data-collection instrument, and it wants granularity.',
        pauseAfter: 560,
        scene: P('complianceForms', 'c6-forms', {
          instrument: true,
          instT: 3400,
        }),
      },
      {
        vo:
          'Plain version: the fund now reports, tract by tract, what it owns and who works there — and the operating company has to feed it the numbers. If the fund and the operating company are run by the same two people and nobody drafted an information covenant between them, the fund is liable for a return it cannot complete. That is a governance failure waiting for a calendar.',
        pauseAfter: 700,
        scene: P('complianceForms', 'c6-forms', {}),
      },
      {
        vo:
          'The penalties are designed to be felt. Five hundred dollars a day for a late or incomplete return, capped at ten thousand. For a fund with more than ten million in gross assets, the cap is fifty thousand. Intentional disregard takes it to two hundred and fifty thousand. The daily rate hits the ten-thousand-dollar cap in twenty days.',
        pauseAfter: 480,
        scene: P('penaltyMeter', 'c6-meter', {
          opening: true,
          source: 'IRC §6726 · REG-116506-25 preamble · Cazes Law, Sep 25, 2026',
        }),
      },
      {
        vo:
          'And there are two clocks: the fund\u2019s return can be extended to September, but the statement to a departing investor is due March first. A sponsor who tracks investor changes only at K-1 time is late by design.',
        pauseAfter: 560,
        scene: P('penaltyMeter', 'c6-meter', {
          twoClocks: true,
          twoClocksT: 400,
        }),
      },
      {
        vo:
          'In human terms: a small fund that files a month late is at the penalty cap before anyone notices, and in a partnership the passive co-investor bears that cost proportionally — including the one who never saw the return. The penalty lands on people who did nothing wrong, because the sponsor\u2019s calendar was wrong.',
        pauseAfter: 700,
        scene: P('penaltyMeter', 'c6-meter', {
          who: true,
          whoT: 300,
        }),
      },
      {
        vo:
          'Beyond reporting, the benefit itself is contingent. Fail the substantial-improvement test, miss a holding-period milestone, or let the ninety-percent asset test slip on its two measurement dates, and the status can decertify — which recaptures the step-up and makes the deferred gain immediately taxable.',
        pauseAfter: 480,
        scene: P('dominoes', 'c6-dominoes', {
          opening: true,
          source: 'IRC §1400Z-2(f) · Dossier p.10–11',
        }),
      },
      {
        vo:
          'And if you used a valuation discount to shrink the recognized gain, the IRS has a special inclusion rule and wants contemporaneous third-party appraisal. Without documentation, the discount is a challenge waiting to happen.',
        pauseAfter: 700,
        scene: P('dominoes', 'c6-dominoes', {}),
      },
      {
        vo:
          'So the tax alpha is real, and it is conditional. It survives only if the basis is structured, the tests are met, the forms are filed, and the discounts are documented. Tax alpha you cannot document is tax alpha you do not have. Which is a useful place to stand while we hear the strongest argument against all of this.',
        pauseAfter: 800,
        voStyle: 'reveal',
        scene: P('host', 'c6-close', {
          stage: 'spot',
          gesture: 'heroPresent',
          entrance: 'walk',
          headline: 'Tax alpha you cannot document\nis tax alpha you do not have.',
          sub: 'The basis structured, the tests met, the forms filed, the discounts documented.',
          kicker: 'ACT V · THE PLUMBING',
        }),
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // 07 | ACT VI — "The case against Opportunity Zones 2.0"
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 'ch7',
    title: 'The case against Opportunity Zones 2.0',
    beats: [
      {
        vo:
          'Here is the case against, and it is stronger than the enthusiasts admit.',
        pauseAfter: 800,
        voStyle: 'urgent',
        scene: P('host', 'c7-open', {
          stage: 'spot',
          gesture: 'heroPresent',
          entrance: 'walk',
          headline: 'The case against.\nArgued at full strength.',
          sub: 'Stronger than the enthusiasts admit.',
          kicker: 'ACT VI · THE STEELMAN',
        }),
      },
      {
        vo:
          'First, you cannot underwrite the wrapper from track records, because there are barely any. Direct, verifiable performance data for opportunity funds is nascent. You are forced to proxy it with generic value-add and opportunistic real estate data — which shows a higher median, yes, and a materially wider dispersion of outcomes. You are being asked to lock capital for ten years into a strategy whose opportunity-zone-specific evidence base does not yet exist.',
        pauseAfter: 700,
        scene: P('boxPlots', 'c7-nascent', {
          opening: true,
          nascent: true,
          nascentT: 2600,
          source: 'Dossier p.12 · CAIS / Preqin, Feb 2024 · the dispersion is the price',
        }),
      },
      {
        vo:
          'Second, for a real-estate principal whose actual goal is to swap one building for another, the 1031 exchange beats this program on nearly every axis that matters.',
        pauseAfter: 480,
        scene: P('toolMatch', 'c7-toolmatch', {
          opening: true,
          source: 'Dossier p.13–15 · 1031 vs OZ tool-matching',
        }),
      },
      {
        vo:
          'A 1031 defers the entire net proceeds — capital gains and depreciation recapture alike. An opportunity zone defers only the capital gain; the recapture is taxable in the year of the sale, no matter what you do with the gain afterward.',
        pauseAfter: 480,
        scene: P('toolMatch', 'c7-toolmatch', {}),
      },
      {
        vo:
          'A 1031 has no ten-year lock. It does not force you into a fund with strangers on different clocks. It does not carry a six-figure reporting penalty regime. For pure portfolio rebalancing, the simpler tool is the better tool, and pretending otherwise is marketing.',
        pauseAfter: 620,
        scene: P('toolMatch', 'c7-toolmatch', {
          verdict: true,
          verdictT: 2400,
        }),
      },
      {
        vo:
          'Third, the policy itself is unproven where it counts most. The housing evidence is real — the Economic Innovation Group\u2019s working paper attributes a net three hundred and thirteen thousand additional housing units to the original zones over five years, above what would otherwise have been built. But the same organization is explicit that the longer-term effects on employment, business formation, income, and poverty are not yet clear.',
        pauseAfter: 620,
        scene: P('statCards', 'c7-housing', {
          sceneTitle: 'The evidence, plainly',
          source: 'EIG housing-supply working paper via \u201CWhere Things Stand,\u201D Jul 2025',
          cards: [
            { big: '+313,000', label: 'housing units', tone: 'up' },
            { big: 'UNCLEAR', label: 'jobs & poverty', tone: 'down' },
          ],
        }),
      },
      {
        vo:
          'You are being asked to accept a ten-year lock and a compliance burden in service of a social outcome the program\u2019s own designers cannot yet confirm.',
        pauseAfter: 700,
        voStyle: 'reveal',
        scene: P('statCards', 'c7-housing', {}),
      },
      {
        vo:
          'And fourth, the quiet one. The wrapper can pay you to accept a deal you would otherwise reject. The step-up, the exclusion, the accelerated depreciation — they improve the after-tax math of a marginal project enough to make it look investable. The tax benefit becomes the reason you are in the building. And when the building underperforms, the tax benefit does not save you. It just means you lost money efficiently.',
        pauseAfter: 900,
        voStyle: 'reveal',
        dropOut: true,
        scene: P('host', 'c7-quiet', {
          stage: 'spot',
          gesture: 'leanIn',
          headline: 'The wrapper can pay you\nto accept a deal you wouldn\u2019t.',
          sub: 'When the building underperforms, the tax benefit does not save you. You just lost money efficiently.',
          kicker: 'THE QUIET ONE · THE SPINE',
        }),
      },
      {
        vo:
          'That is the case against, and it deserves its weight. The verdict is that opportunity zones are a specific tool for a specific job: converting a realized gain into a ten-year, tax-free growth vehicle on a deal that stands on its own.',
        pauseAfter: 560,
        scene: P('host', 'c7-verdict', {
          stage: 'spot',
          gesture: 'heroPresent',
          headline: 'A specific tool\nfor a specific job.',
          sub: 'Converting a realized gain into a ten-year, tax-free growth vehicle — on a deal that stands on its own.',
          kicker: 'THE VERDICT',
        }),
      },
      {
        vo:
          'If your job is rebalancing real estate, use the 1031. If your job is a ten-year build you would fund anyway, the zone enhances it. The boot strategy — a 1031 for the bulk of the proceeds, an opportunity fund for the gain — exists precisely because these are complements, not rivals. Match the tool to the job.',
        pauseAfter: 700,
        scene: P('stampCard', 'c7-stamp', {
          stamp: 'MATCH THE TOOL',
          sub: '1031 for the bulk · opportunity fund for the gain — complements, not rivals.',
        }),
      },
      {
        vo:
          'A tax benefit is not a return. It is a discount on a return you still have to earn.',
        pauseAfter: 1200,
        voStyle: 'reveal',
        dropOut: true,
        scene: P('bigText', 'c7-spine', {
          lines: ['A TAX BENEFIT', 'IS NOT A RETURN'],
        }),
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // 08 | CODA — "The Two-Map Transition Matrix"
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 'ch8',
    title: 'The Two-Map Transition Matrix',
    beats: [
      {
        vo:
          'So here is the artifact. One page. Three lookups, ten minutes.',
        pauseAfter: 700,
        voStyle: 'calm',
        scene: P('ozMatrix', 'c8-matrix', {
          opening: true,
          source: 'Synthesis artifact — mechanics per IRS Notice 2026-40 · Rev. Proc. 2026-14',
        }),
      },
      {
        vo:
          'Lookup one: when does the money go into the fund — before or after January first? That sets your rulebook.',
        pauseAfter: 620,
        scene: P('ozMatrix', 'c8-matrix', {
          lookupRow: 0,
          readT: 400,
        }),
      },
      {
        vo:
          'Lookup two: which map is the tract on, and until when? Check the Census geocoder, then the Treasury list, then the Novogradac mapping tool.',
        pauseAfter: 620,
        scene: P('ozMatrix', 'c8-matrix', {
          lookupCol: 0,
        }),
      },
      {
        vo:
          'Lookup three: is the zone entirely rural, and is the fund a QROF? That sets your step-up and your improvement test. Read the cell where your three answers meet. It tells you the clock, the forgiveness, and the one condition that kills the deal.',
        pauseAfter: 700,
        scene: P('ozMatrix', 'c8-matrix', {
          lookupRow: 1,
          lookupCol: 1,
          rural: true,
          ruralT: 300,
        }),
      },
      {
        vo:
          'The footer is the part that saves people. Five kill conditions. A deal that only pencils because of the wrapper. A perpetual fund with an open subscription door. A sponsor who cannot name the compliance owner. A recapture exposure nobody modeled. A 2018-only tract with a post-2026 acquisition and no transition relief. Any one of those, and the cell does not matter. You walk.',
        pauseAfter: 800,
        voStyle: 'urgent',
        scene: P('ozMatrix', 'c8-matrix', {
          kill: true,
          killT: 300,
        }),
      },
      {
        vo:
          'The list Treasury published on November fifth was six thousand five hundred and seventy-six lines. It did not tell you which clock you are on, which map governs your building, or whether the sponsor can file the forms. The list is the beginning of the question. The matrix is how you finish answering it.',
        pauseAfter: 900,
        voStyle: 'reveal',
        scene: P('docList', 'c8-callback', {
          opening: true,
          cell: true,
          cellT: 3200,
          cellLines: 'YOUR CLOCK: ROLLING FROM WIRING DAY\nYOUR MAP: 2018 LIST · UNTIL DEC 31, 2028\nYOUR CONDITION: THE SPONSOR\u2019S FORMS FILE ON TIME',
          source: 'Treasury sb0682 · the list was the beginning of the question',
        }),
      },
      {
        vo:
          'Two things I would genuinely like to know, and neither is rhetorical.',
        pauseAfter: 620,
        scene: P('commentPrompt', 'c8-ask', {
          opening: true,
          question: 'Same projected IRR. The standard-zone fund on both maps — or the rural QROF with one regional buyer at the end. Which do you take, and what does your answer cost you?',
          sub: 'And: pull your last K-1. Find the depreciation recapture you deferred — not the gain, the recapture. Tell me what you found.',
        }),
      },
      {
        vo:
          'First: two deals, same projected IRR. A standard-zone fund on both maps, ten percent step-up, a dozen exit buyers. Or a rural QROF, thirty percent, the fifty-percent improvement test — and a town of forty-nine thousand with one regional buyer at the end. Which do you take, and what does your answer cost you?',
        pauseAfter: 620,
        scene: P('commentPrompt', 'c8-ask', {}),
      },
      {
        vo:
          'Second: pull your last closing statement or your last K-1. Find the depreciation recapture you deferred — not the gain, the recapture. If that number is not on the page, that is the number to ask for. Tell me what you found.',
        pauseAfter: 600,
        scene: P('commentPrompt', 'c8-ask', {}),
      },
      {
        vo: '',
        pauseAfter: 600,
        scene: P('endScreen', 'c8-end', {}),
      },
    ],
  },
];
