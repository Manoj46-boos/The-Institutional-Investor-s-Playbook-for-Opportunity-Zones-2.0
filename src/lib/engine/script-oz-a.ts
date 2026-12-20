/**
 * OZ 2.0 — THE INSTITUTIONAL INVESTOR'S PLAYBOOK FOR OPPORTUNITY ZONES 2.0
 * Script data, chapters 1–4 (cold open + Acts I–III).
 *
 * Every beat carries the production script's spoken text VERBATIM (the
 * [VISUAL]/[SRC]/[BEAT]/[TONE] cues become scene props). Scene keys prefix
 * c1..c8 — the timeline, room families, chapter tones and the mixer all
 * key on that namespace.
 */

import { BeatSpec, ChapterSpec } from './script-data';

const P = (type: string, sceneKey: string, props: Record<string, unknown> = {}) => ({
  type,
  sceneKey,
  ...props,
});

export const CHAPTERS_A: ChapterSpec[] = [
  // ─────────────────────────────────────────────────────────────────────────────
  // 01 | COLD OPEN — "The list Treasury published"
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 'ch1',
    title: 'The list Treasury published',
    beats: [
      {
        vo:
          'On November fifth, the Treasury published a list. Six thousand five hundred and seventy-six lines. Each line is a census tract — a few thousand households, a stretch of road, a downtown that has been waiting a long time for someone to show up with money.',
        pauseAfter: 420,
        voStyle: 'calm',
        scene: P('docList', 'c1-document', {
          opening: true,
          source: 'U.S. Treasury press release sb0682 · IRS IR-2026-132 · Nov 5, 2026',
        }),
      },
      {
        vo:
          'Somewhere on that list is a tract you could drive to in twenty minutes. The same address sits on another list, the one drawn in 2018. Two maps. Two sets of rules. And depending on which map your deal sits on, and which week you wire the money, the tax outcome changes structurally, not marginally.',
        pauseAfter: 900,
        scene: P('docList', 'c1-document', {
          row: 2,
          rowT: 700,
        }),
      },
      {
        vo:
          'The question for the next half hour is narrow. Does the tax wrapper improve a deal you would already want — or is it the reason you accept one you wouldn\u2019t? Everything else is detail.',
        pauseAfter: 800,
        voStyle: 'reveal',
        dropOut: true,
        scene: P('twoLists', 'c1-twoLists', {
          spine: true,
          source: 'Treasury sb0682 · IRS Notice 2026-40',
        }),
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // 02 | ACT I — "Two clocks and a disappearing number"
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 'ch2',
    title: 'Two clocks and a disappearing number',
    beats: [
      {
        vo:
          'Start with the people who already did this. If you deferred a capital gain into an opportunity fund any time between 2018 and today, that deferral ends on December thirty-first. Not when the fund sells. Not when it sends you a distribution. On the calendar date.',
        pauseAfter: 480,
        voStyle: 'calm',
        scene: P('twoCalendars', 'c2-calendars', {
          opening: true,
          janT: 5200,
          source: 'IRC §1400Z-2(b)(1)(B) · Greenberg Traurig alert, Jul 20, 2026',
        }),
      },
      {
        vo:
          'The gain lands on your 2026 return, and the tax is payable next April, whether or not the building has been finished, whether or not the sponsor has returned a dollar of your capital.',
        pauseAfter: 620,
        scene: P('twoCalendars', 'c2-calendars', {
          due: true,
          dueT: 900,
        }),
      },
      {
        vo:
          'This is the part the 2019 videos never had to explain, because in 2019 the deadline was seven years away and abstract. It is now eleven days away and concrete.',
        pauseAfter: 520,
        scene: P('twoCalendars', 'c2-calendars', {}),
      },
      {
        vo:
          'A deferral was always a loan from your future self, and the bill arrives on a fixed date even if the investment is still illiquid. If you are holding a legacy position, the number to ask your sponsor for this week is the cash you will need next April to pay tax on a gain you have not yet received in cash. The projected IRR can wait.',
        pauseAfter: 700,
        voStyle: 'reveal',
        scene: P('twoCalendars', 'c2-calendars', {}),
      },
      {
        vo:
          'Now the correction. If your mental model of this program comes from 2019, it contains a number that no longer exists.',
        pauseAfter: 700,
        voStyle: 'reveal',
        dropOut: true,
        scene: P('struckNumber', 'c2-fifteen', {
          opening: true,
          strikeT: 900,
        }),
      },
      {
        vo:
          'The old rules gave you ten percent of your deferred gain forgiven after five years, and another five percent after seven. Fifteen percent, if you got in early enough to hit both milestones before the 2026 deadline. Most of the coverage you have seen quotes that fifteen.',
        pauseAfter: 420,
        scene: P('struckNumber', 'c2-fifteen', {}),
      },
      {
        vo:
          'Under the new law, the seven-year five percent is gone. There is one step-up. Ten percent, at five years. That is the whole ladder.',
        pauseAfter: 620,
        voStyle: 'urgent',
        scene: P('struckNumber', 'c2-fifteen', {}),
      },
      {
        vo:
          'In plain terms: the government used to forgive up to fifteen percent of the gain you parked. Now it forgives ten. The deferral got more flexible; the forgiveness got smaller. If a pitch deck still shows fifteen percent, it is describing a program that ended, and you should ask what else in the deck is describing a program that ended.',
        pauseAfter: 700,
        scene: P('struckNumber', 'c2-fifteen', {
          correct: true,
        }),
      },
      {
        vo:
          'What replaced the deadline is a clock you carry with you. For money invested into a fund on or after January first, 2027, the deferred gain comes due at the earliest of three events: you sell the fund interest, some other inclusion event occurs, or five years pass from the day you invested. Whichever happens first.',
        pauseAfter: 500,
        scene: P('rollingClock', 'c2-rolling', {
          opening: true,
          source: 'IRS Notice 2026-40, Jun 18, 2026 · rolling five-year inclusion',
        }),
      },
      {
        vo:
          'There is no common December anymore. Your neighbor in the same fund can be on a completely different tax calendar than you, because they wired in a different month.',
        pauseAfter: 620,
        scene: P('rollingClock', 'c2-rolling', {
          cohort: true,
          cohortT: 600,
        }),
      },
      {
        vo:
          'And the ten-year exclusion — the part that lets you walk away from the appreciation tax-free — now has a ceiling. Hold past thirty years and the basis freezes at the value on the thirtieth anniversary; everything that grows after that is taxable. It is a freeze, not a forfeiture. You keep what you earned up to year thirty, and the clock stops counting in your favor.',
        pauseAfter: 480,
        scene: P('freezeCurve', 'c2-freeze', {
          opening: true,
          source: 'IRS Notice 2026-40 · FMV step-up at earlier of sale or 30th anniversary',
        }),
      },
      {
        vo:
          'Translation: the deal can be tax-free on the way out, but only the growth inside a thirty-year window. For a family thinking in generations, that is a planning boundary.',
        pauseAfter: 620,
        scene: P('freezeCurve', 'c2-freeze', {
          plain: true,
          plainT: 500,
        }),
      },
      {
        vo:
          'Here is the line almost everyone gets wrong, and it is the hinge of the whole transition. The new rules do not key to when you sold the asset. They key to when you put the money into the fund.',
        pauseAfter: 520,
        voStyle: 'reveal',
        scene: P('regimeFlip', 'c2-regime', {
          opening: true,
          source: 'IRS Notice 2026-40 · eligible gain realized on, before, or after Dec 31, 2026',
        }),
      },
      {
        vo:
          'A gain you realize in December 2026 can still land under the new rules, if you invest it into a fund in January 2027 within the hundred-and-eighty-day window. The Notice says this explicitly. The gain date is not the border. The investment date is.',
        pauseAfter: 560,
        voStyle: 'urgent',
        scene: P('regimeFlip', 'c2-regime', {
          moveT: 500,
        }),
      },
      {
        vo:
          'Which means the decision in front of you this month is not \u201Cdo I beat the deadline.\u201D It is \u201Cwhich side of January first do I want my clock to start on.\u201D',
        pauseAfter: 700,
        scene: P('regimeFlip', 'c2-regime', {
          notice: true,
          noticeT: 400,
        }),
      },
      {
        vo:
          'So the program stopped being a deadline and became a calendar you carry. That is the first change. It is neutral on its own. A clock does not tell you whether the deal is good. It only tells you when the bill arrives. The next question is where the deal is allowed to be.',
        pauseAfter: 800,
        voStyle: 'calm',
        scene: P('host', 'c2-close', {
          stage: 'spot',
          gesture: 'heroPresent',
          entrance: 'walk',
          headline: 'The deadline became a calendar\nyou carry.',
          sub: 'A clock does not tell you whether the deal is good. Only when the bill arrives.',
          kicker: 'ACT I · TWO CLOCKS, ONE DISAPPEARING NUMBER',
        }),
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // 03 | ACT II — "The smaller map"
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 'ch3',
    title: 'The smaller map',
    beats: [
      {
        vo:
          'The first map, drawn in 2018, covered eight thousand seven hundred and sixty-four tracts. The new one covers six thousand five hundred and seventy-six. About a quarter fewer. This was not an accident, and it was not a budget cut. It was the point.',
        pauseAfter: 480,
        scene: P('mapThin', 'c3-map', {
          opening: true,
          thinT: 2200,
          point: true,
          pointT: 4300,
          source: 'Treasury sb0682 · EIG estimate, Jul 2025',
        }),
      },
      {
        vo:
          'Congress tightened three screws. First, the income test. A tract used to qualify if its median family income was at or below eighty percent of the area median. Now it is seventy. Second, the poverty route — the one that let a tract qualify on a twenty-percent poverty rate even if incomes were higher — now carries a ceiling: median income cannot exceed one hundred and twenty-five percent of the area median.',
        pauseAfter: 420,
        scene: P('filterStack', 'c3-filters', {
          opening: true,
          source: 'OBBBA §70421 amending IRC §1400Z-1 · EIG, Jul 2025',
        }),
      },
      {
        vo:
          'That closes the loophole that let a handful of genuinely wealthy tracts wear the label. Third, the contiguous-tract rule, which let governors designate a slightly richer neighborhood next to a qualifying one, was repealed outright. Every tract now has to qualify on its own.',
        pauseAfter: 560,
        scene: P('filterStack', 'c3-filters', {}),
      },
      {
        vo:
          'Plain version: fewer places qualify, the places that do are poorer on average, and the trick of borrowing a neighbor\u2019s eligibility is gone. The map is smaller and more distressed by design. If your thesis was \u201Cfind a gentrifying tract that is technically a zone but already feels expensive,\u201D that thesis just got harder, because the gentrifying tracts are the ones being filtered out.',
        pauseAfter: 700,
        scene: P('filterStack', 'c3-filters', {
          plain: true,
          plainT: 300,
        }),
      },
      {
        vo:
          'The states still pick up to twenty-five percent of their eligible tracts, with a floor of twenty-five. Treasury published the eligible universe in April — twenty-five thousand three hundred and thirty-two tracts — governors nominated over the summer, and Treasury certified all six thousand five hundred and seventy-six on November fifth. The new designations run ten years, through the end of 2036. Then the map redraws. This is now a permanent, decennial program, not a one-off with a sunset.',
        pauseAfter: 620,
        scene: P('designationWindow', 'c3-cycle', {
          opening: true,
          source: 'IRC §1400Z-1 as amended · Rev. Proc. 2026-14 · FRB Law, Nov 17, 2026',
        }),
      },
      {
        vo:
          'But the old map does not vanish on January first. For most of the country, the 2018 designations stay in effect through December thirty-first, 2028. Puerto Rico\u2019s expire a year earlier. That gives you a two-year overlap in which two maps and two rulebooks operate at the same time, on the same streets.',
        pauseAfter: 560,
        scene: P('designationWindow', 'c3-overlap', {
          opening: true,
          overlap: true,
          ovT: 1600,
          source: 'IRS Notice 2026-40 · 2018 designations expire Dec 31, 2028 (PR 2027)',
        }),
      },
      {
        vo:
          'This is where deals go to die quietly. A project underwritten in 2025 on a tract that was a zone, and is not redesignated, and whose designation lapses at the end of 2028, has a timing problem that does not show up in the pro forma. The building does not care. The tax code does. And the tax code is the only reason the equity is there.',
        pauseAfter: 800,
        voStyle: 'urgent',
        scene: P('designationWindow', 'c3-overlap', {
          tract: true,
          tractT: 500,
        }),
      },
      {
        vo:
          'Scarcity, in other words, is the point of the reboot. A smaller, poorer, more carefully drawn map changes what the word \u201Cqualified\u201D is worth — and it means the first diligence question is no longer \u201Cis this a good building.\u201D It is \u201Cwhich map is this building on, and until when.\u201D',
        pauseAfter: 800,
        voStyle: 'reveal',
        dropOut: true,
        scene: P('bigText', 'c3-which', {
          lines: ['WHICH MAP,', 'AND UNTIL WHEN?'],
        }),
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // 04 | ACT III — "The rural arithmetic"
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 'ch4',
    title: 'The rural arithmetic',
    beats: [
      {
        vo:
          'The headline of the reboot is rural. Congress wants capital in small towns, and it is willing to pay triple to get it there. But the payment is structured, and the structure is where the money is.',
        pauseAfter: 480,
        scene: P('qrofSplit', 'c4-qrof', {
          opening: true,
          source: 'IRC §1400Z-2(b)(2)(C) · §1400Z-2(d)(2)(D)(ii) · Sherbert Group guide, Sep 2026',
        }),
      },
      {
        vo:
          'To get the thirty percent, you cannot simply buy a building in a small town. You have to invest through a Qualified Rural Opportunity Fund — a fund that holds at least ninety percent of its assets in property located entirely within a rural area. And \u201Crural\u201D is a statutory word, not a vibe. It means an area that is not a city or town of more than fifty thousand people, and not the urbanized area contiguous or adjacent to one.',
        pauseAfter: 520,
        scene: P('qrofSplit', 'c4-qrof', {}),
      },
      {
        vo:
          'A suburb of a city of sixty thousand is not rural, no matter how many cornfields you drive through to reach it.',
        pauseAfter: 620,
        voStyle: 'reveal',
        scene: P('qrofSplit', 'c4-qrof', {}),
      },
      {
        vo:
          'In human terms: the bonus is for places genuinely far from a big city, not for exurbs that look rural on a postcard. The fund has to be almost all-in on those places. If a sponsor shows you a \u201Crural\u201D fund with a strip mall forty minutes from a metro of two hundred thousand, the thirty percent is not on the table, and the pitch is mislabeled.',
        pauseAfter: 700,
        scene: P('qrofSplit', 'c4-qrof', {}),
      },
      {
        vo:
          'Now the math, on a number you can hold in your head. Say you defer a one-million-dollar gain. In a standard fund, after five years, ten percent is forgiven — a hundred thousand dollars — and you recognize nine hundred thousand.',
        pauseAfter: 420,
        scene: P('ruralMath', 'c4-math', {
          opening: true,
          source: 'Dossier worked model p.11–13 (illustrative) · $74,000 = $200,000 × 37%, derived',
        }),
      },
      {
        vo:
          'In a rural fund, thirty percent is forgiven — three hundred thousand — and you recognize seven hundred thousand. The difference in taxable gain is two hundred thousand dollars.',
        pauseAfter: 420,
        scene: P('ruralMath', 'c4-math', {}),
      },
      {
        vo:
          'At a thirty-seven percent combined marginal rate, that is seventy-four thousand dollars of tax you do not pay, on the same million-dollar gain, for choosing the rural structure.',
        pauseAfter: 700,
        voStyle: 'reveal',
        dropOut: true,
        scene: P('ruralMath', 'c4-math', {}),
      },
      {
        vo:
          'That seventy-four thousand is real. It reduces the tax on a gain you already had; it does nothing for the return on the building. The building still has to perform. The bonus improves the arithmetic of a deal; it does not rescue one that was never going to work.',
        pauseAfter: 620,
        scene: P('ruralMath', 'c4-math', {
          caution: true,
          cautionT: 500,
        }),
      },
      {
        vo:
          'There is a second rural lever, and for rehabilitation it matters more than the step-up. The substantial-improvement test — the rule that says you must reinvest at least the building\u2019s adjusted basis within thirty months to qualify an existing property — drops from one hundred percent to fifty in zones that are entirely rural. Half the renovation budget to clear the same hurdle.',
        pauseAfter: 480,
        scene: P('improvementTest', 'c4-improve', {
          opening: true,
          source: 'IRC §1400Z-2(d)(2)(D)(ii) · determinations on/after Jul 4, 2025 · Dossier p.3, p.6',
        }),
      },
      {
        vo:
          'A precision worth getting right before you underwrite: the fifty-percent threshold keys to the zone being entirely rural, not merely to the fund calling itself rural. Several published summaries conflate the two. The distinction is the difference between a project that pencils and one that does not, and it is the kind of detail a sponsor should be able to answer without looking it up.',
        pauseAfter: 700,
        scene: P('improvementTest', 'c4-improve', {
          distinction: true,
          distT: 500,
        }),
      },
      {
        vo:
          'Does the underlying strategy deserve the bonus? The honest answer is that we do not have clean opportunity-fund track records yet — the asset class is too young. So we proxy it. Preqin\u2019s data on mature private real estate funds from 2001 through 2017, analyzed by CAIS, shows value-added funds at a median net IRR of twelve point four percent, opportunistic at eleven, core and core-plus at ten.',
        pauseAfter: 480,
        scene: P('boxPlots', 'c4-proxy', {
          opening: true,
          source: 'CAIS / Preqin, Feb 26, 2024 · mature funds, min 6 yrs, 2.5% tail trim',
        }),
      },
      {
        vo:
          'The strategies that involve actually improving assets — the kind the improvement test forces you into — have historically paid more. They have also scattered more widely, in both directions.',
        pauseAfter: 560,
        scene: P('boxPlots', 'c4-proxy', {}),
      },
      {
        vo:
          'Translation: the work the rural bonus pays you to do is the kind that has historically earned a higher median return, with a wider range of outcomes. You are being paid to take execution risk, not to collect a coupon.',
        pauseAfter: 620,
        scene: P('boxPlots', 'c4-proxy', {}),
      },
      {
        vo:
          'The thirty percent is not a gift. It is a wage for work the market underpays.',
        pauseAfter: 1100,
        voStyle: 'reveal',
        dropOut: true,
        scene: P('quoteCard', 'c4-epigram', {
          kicker: 'THE RURAL THESIS',
          lines: ['The thirty percent is not a gift.', 'It is a wage for work the market underpays.'],
        }),
      },
      {
        vo:
          'And a caution on the framing. The reboot was sold as a rural renaissance. The certified map is thirty-nine percent rural — two thousand five hundred and ninety-four of the six thousand five hundred and seventy-six tracts. The nonpartisan Economic Innovation Group, which helped design the original program, notes that the tightened targeting rules disproportionately exclude rural communities that would otherwise have qualified. The policy pays more for rural and simultaneously makes fewer rural places eligible. Both are true. Hold them at once.',
        pauseAfter: 800,
        scene: P('ruralTension', 'c4-hold', {
          opening: true,
          source: 'Treasury sb0682 (2,594/6,576 = 39.4%) · EIG \u201CWhere Things Stand,\u201D Jul 2025',
        }),
      },
      {
        vo:
          'So the rural tier is a multiplier on effort. It enhances a deal that already works. It does not substitute for one. Which brings us to the part of the structure that has nothing to do with geography, and everything to do with who else is in the fund with you.',
        pauseAfter: 800,
        voStyle: 'calm',
        scene: P('host', 'c4-close', {
          stage: 'spot',
          gesture: 'heroPresent',
          entrance: 'walk',
          headline: 'The rural tier is a multiplier\non effort.',
          sub: 'It enhances a deal that already works. It does not substitute for one.',
          kicker: 'ACT III · THE RURAL ARITHMETIC',
        }),
      },
    ],
  },
];
