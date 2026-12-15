# Research notes: The Existential Crisis of Intelligence Commoditization

Checked 2026-12-09. Most sources below are blogs or preprints, so re-verify before publishing.

## Riemann Hypothesis
- 20 Nov 2026: Levent Alpöge released a formal Lean proof of RH (and the Dirichlet L-function analogue),
  with a short note written with Claude.
- Passed all machine checks by 25 Nov. Lean FRO and the Mathlib Initiative stated "full confidence" on 21 Nov.
- No human-readable version has been peer reviewed yet. Clay prize undecided.
- Safe wording: "machine-verified, not yet refereed by humans".
- https://en.wikipedia.org/wiki/Alp%C3%B6ge's_proof_of_the_Riemann_hypothesis
- https://github.com/nasqret/riemann-rev
- https://cairn-commons.com/guides/riemann-hypothesis-proof-claim-november-2026
- https://arxiv.org/pdf/2611.38553

## Matrix multiplication exponent
- Upper bound ω ≤ 9/4 (Oct 2026 preprint) is well supported and already cited and reproved elsewhere.
- Previous record before that: ω < 2.371177 (Aug 2026).
- OpenAI preprint (24 Nov 2026) claims ω = 9/4 exactly, with a matching lower bound. Not peer reviewed,
  no independent check of the lower bound found.
- Safe wording: "proved to be at most 9/4, with a claim that it's exactly 9/4".
- https://arxiv.org/pdf/2610.28627
- https://letsdatascience.com/news/openai-preprint-claims-matrix-multiplication-exponent-is-exa-7997d3b1
- https://lilting.ch/en/articles/matrix-multiplication-exponent-nine-fourths-openai

## P vs NP
- Still unsolved. Clay lists it as open (checked 29 Nov 2026).
- AI lab claims were on VP vs VNP (algebraic analogue, Valiant 1979) and the Exponential Time Hypothesis.
- Rumours of a fast factoring algorithm, nothing published.
- Frame in the post as a hypothetical: what would it mean if it were settled.
- https://cacm.acm.org/blogcacm/what-happened-in-fall-2026-ai-and-p-vs-np/
- https://pequalsnp.app/

## Von Neumann singularity
- Origin: Ulam's account of a conversation with von Neumann about progress approaching a point beyond
  which human affairs "could not continue". Vinge applied "singularity" to AI in 1983.
- Mollick "Von Neumann singularity" quote only found second-hand. Find the original.
- Unverified claim: AI-assisted proofs solved more top open problems in six months of 2025 than in
  1992 to 2025 combined. Don't use without a primary source.
- https://robertahunt.substack.com/p/its-not-about-the-solution
- https://venturebeat.com/technology/ai-is-collapsing-centuries-of-math-and-science-research-into-days-is-the-singularity-upon-us
- https://arxiv.org/pdf/1602.06462

## To do
- Dataset for the breakthroughs-over-time chart.
- Chess participation numbers since Deep Blue (1997), if we use that example.
- Primary sources for the mathematician backlash.

## Section 1: philosophers on human purpose (researched 2026-12-09)
- Aristotle: human function (ergon) is activity of the rational part of the soul in accordance with virtue;
  eudaimonia is virtuous *activity*, and needs external goods like friends.
  https://plato.stanford.edu/entries/aristotle-ethics/
- Keynes (1930, "Economic Possibilities for our Grandchildren"): man's "real, his permanent problem" will be
  "how to occupy the leisure, which science and compound interest will have won for him"; "we have been
  trained too long to strive and not to enjoy". Predicted a 15-hour week.
  https://www.marxists.org/reference/subject/economics/keynes/1930/our-grandchildren.htm
- Arendt (The Human Condition, 1958): splits activity into labor, work and action; warns of "a society of
  laborers without labor, that is, without the only activity left to them".
  https://hac.bard.edu/amor-mundi/machine-man-and-man-machines-in-the-last-stage-of-the-laboring-society-2013-08-26
  https://philarchive.org/rec/WAERAA (Waelen 2025, Arendt and automation)
- Marx (1844 Manuscripts): species-being; humans realise themselves through free, conscious, creative
  activity; alienated labour turns that essence into a mere means of survival.
  https://en.wikipedia.org/wiki/Marx%27s_theory_of_human_nature
- Suits (The Grasshopper, 1978): games are "voluntary attempts to overcome unnecessary obstacles"; in utopia
  we would do nothing but play games. Critics say he stipulates this rather than argues it.
  https://www.themarginalian.org/2026/08/02/suits-grasshopper/
- From general knowledge, still to source: Camus (Myth of Sisyphus, 1942), Descartes ("I think, therefore
  I am"), Sartre ("existence precedes essence"), Nietzsche (create your own values).

## Chart: maths problems resolved per year (MathsDiscoveriesChart)
- Damon Binder, "Quantifying the mathocalypse", 2 Dec 2026. Data pulled 2026-12-11 from the dataset embedded in
  the post's interactive chart. https://defensesindepth.bio/quantifying-the-mathocalypse/
- Counts the 100 most-studied problems open at the start of each year, ranked by papers naming them.
- 2026: 32 resolved (28 AI, 3 people with AI, 1 people only). Status: 4 accepted, 16 machine-checked, 12 only claimed.
- 1992 to 2025 combined: 31. Previous best single years: 4, in 1984 and 2008.
- Caveats: one result can settle several problems (the Riemann proof also settles Lindelöf), AI did much of
  Binder's data work, and the ranking measures how much is written about a problem.
- Not used: the viral "333 problems since 1880, 149 in 2026" chart. Thomas Bloom, who runs erdosproblems.com,
  disputes it. https://newzino.com/story/ai-mathematical-problem-solving
- Von Neumann singularity: Ethan Mollick, 8 Dec 2026, https://x.com/emollick/status/2130195896524836962
  He describes it as "accelerating change that breaks old human ways of working" (text seen in search results, the
  page itself would not load). This replaces the earlier note that the quote was only found second-hand.
- Correction to the unverified claim above: the comparison is 32 in six months of 2026 (not 2025) vs 31 in 1992 to 2025.

## Optimus: what Musk has said (researched 2026-12-14, mostly secondary sources, check before quoting)
- Dec 3 2026 shareholder meeting ("amazing abundance"): Optimus could be ~80% of Tesla's long-term revenue
  (Cybercab ~15%, rest ~5%), "a rough guess". Fremont line designed for ~1M robots/year. Headline quote
  "We don't want Terminator, we want Star Trek" (Invezz headline, check the replay).
  https://www.tipranks.com/news/teslas-elon-musk-reveals-what-could-eventually-drive-80-of-revenue-at-shareholder-meeting
  https://invezz.com/news/2026/12/03/tesla-shareholder-meeting-2026/
  https://teslanorth.com/2026/12/03/tesla-2026-shareholder-meeting-transcript-what-elon-musk-said/
- Q3 2026 earnings call (Oct 21): sales to outside companies around end of 2027; Fremont line "vast majority" of
  equipment installed; reaching 20,000/week (~1M/yr) "will probably take at least a year, maybe a little longer".
  https://ai.42how.com/en/article/9b065056-c469-41bc-a03f-89078feb8d28
  https://www.ibtimes.com.au/tesla-optimus-commercial-shipments-2027-1875539
- Early production at Fremont started Oct 2026 (after a summer 2026 target slipped). Giga Texas line planned for
  up to 10M/year long-term, from 2027.
  https://manufacturingdispatch.com/news/tesla-optimus-fremont-production-line-1-million-robots/
- Jan 2026: "By the end of next year, I think we'll be selling humanoid robots to the public." Also warned early
  production would be "agonizingly slow". Nov 2026: Tesla will probably rent Optimus rather than sell it.
  Long-term price target \$20,000 to \$30,000, no official price or order page.
  https://www.roboticscenter.ai/blog/tesla-optimus-price-availability
- Missed timelines: 2022 said "a shot" at v1 in 2023; June 2024 expected "a thousand to a couple thousand" in
  factories in 2025; 2025 target (~5,000 to 10,000) missed; Jan 2026 call: "not in usage in our factories in a
  material way"; V3 reveal planned Q1 2026, still not revealed.
  https://optimusk.blog/blog/tesla-optimus-delay/
  https://finance.yahoo.com/markets/stocks/articles/why-teslas-optimus-story-more-153200371.html
  https://shattered.io/tesla-optimus-v3-eight-months-late-no-reveal-date-musk-dec-5/

## Longevity escape velocity (researched 2026-12-14)
- Definition: the point where remaining life expectancy rises by more than one year per year that passes.
  Term from Aubrey de Grey's 2004 paper (he called it "actuarial escape velocity"; idea credited to David Gobel,
  Methuselah Foundation). Not immortality: accidents, disease etc. still happen.
  https://en.wikipedia.org/wiki/Longevity_escape_velocity
- Predictions: Kurzweil, 2018: within 10 to 12 years; March 2024: "by the end of 2030" for those "in reasonably
  good shape and with reasonable means"; June 2026 report: 2032. De Grey: 50% chance by mid-to-late 2030s.
  https://www.businesstoday.in/amp/science/story/could-todays-40-year-olds-live-forever-renowned-futurist-says-aging-to-end-in-2032-537930-2026-06-20
- Baseline: Oeppen & Vaupel, Science 2002, "Broken Limits to Life Expectancy": record life expectancy has risen
  about 3 months per year for 160 years. LEV would need 12 months per year, about four times faster.
  https://pubmed.ncbi.nlm.nih.gov/12004104/
- 2026 (secondary sources, verify): FDA cleared first human trial of partial epigenetic reprogramming (Life
  Biosciences ER-100, for an eye condition), Jan 2026. Sinclair: "What we do now [using AI] in a month would've
  taken thousands of years." XPRIZE Healthspan trials 2026 to 2029.
  https://healthcarediscovery.ai/epigenetic-reprogramming-reaches-human-trials-as-ai-accelerates-longevity-drug-discovery/
  https://www.aol.com/articles/age-reversal-tech-world-holy-150000000.html

## Biological discoveries: bottleneck and fixes (researched 2026-12-14)
- Core framing: math has an instant checker (Lean); biology's checker is real experiments and clinical trials.
- Drug development: 10 to 15 years; ~90% of clinical programs fail (BIO 2018; 9.6% success 2006 to 2015);
  ~\$879M per approved drug incl. failures (2024 PMC study), up to \$1.9B in other estimates.
  https://archive.bio.org/sites/default/files/docs/toolkit/BIO_Ecosystem_infographic_2018.pdf
  https://pmc.ncbi.nlm.nih.gov/articles/PMC11214120/
- 2026 consensus: AI design is fast, wet-lab validation is now the bottleneck; lab feedback is "sparse, delayed
  and noisy" (Nature review). Self-driving labs are the main proposed fix, but "have not yet demonstrated ability
  to discover validated drug candidates independently" (Drug Target Review 2026 predictions).
  https://www.drugtargetreview.com/ai-in-drug-discovery-predictions-for-2026/1865962.article
  https://www.nature.com/articles/s44386-026-00075-0
  https://arxiv.org/pdf/2607.04508
- Rentosertib (Insilico, AI-discovered target and AI-designed molecule, lung fibrosis): Phase IIa +98.4 mL lung
  function vs -20.3 mL placebo at 12 weeks (top dose); Phase III started July 2026 (52 weeks); not approved.
  Also lowered "biological age" on six protein-based ageing clocks in a 42-person trial (not proof it slows ageing).
  https://www.prnewswire.com/news-releases/insilico-initiates-phase-iii-clinical-trial-for-rentosertib-its-ai-empowered-tnik-inhibitor-for-idiopathic-pulmonary-fibrosis-302819553.html
  https://www.medicalnewstoday.com/articles/ai-designed-lung-disease-drug-lowers-biological-age-markers-early-trial
- FDA: April 2025 plan to phase out animal testing (start with monoclonal antibodies, 3 to 5 years); final rule
  swaps "animal" for "nonclinical" in drug safety rules, effective 4 Feb 2027, opening the door to organ-chips,
  organoids and AI models. No organ-chip fully qualified yet. Researchers urge caution.
  https://pmc.ncbi.nlm.nih.gov/articles/PMC12834477/
  https://curie.md/briefs/31369
  https://news.illinois.edu/animal-testing-drug-development/

## FDA rules that slow trials (researched 2026-12-14)
- One pivotal trial is now the default instead of two (Makary and Prasad, NEJM, 19 Feb 2026). Policy shift, not a
  change in law; "substantial evidence" standard unchanged; single trial needs strong confirmatory evidence.
  https://www.biopharmadive.com/news/fda-makary-prasad0one-pivotal-trial-nejm/812557/
  https://www.troutman.com/insights/fda-announces-a-single-pivotal-trial-as-the-new-default-standard-for-all-drug-approvals-and-unveils-a-plausible-mechanism-framework-for-individualized-therapies/
- Ageing is not an FDA indication, so no approval path for drugs that target ageing itself. TAME (metformin) uses
  age-related diseases as stand-ins. No ageing biomarker accepted as a surrogate endpoint as of 2026 (secondary).
  https://www.clinicalleader.com/doc/anti-aging-drugs-need-fda-support-and-increased-clinical-trial-participation-by-older-adults-0001
- Synthetic / digital-twin control arms: FDA draft guidance on externally controlled trials (Feb 2023) and on AI in
  drug development (draft). No final digital-twin guidance found. Unlearn claims FDA acceptance (company claim).
  https://intuitionlabs.ai/articles/digital-twins-clinical-trials-virtual-control-arms
- Recruitment: ~80% of trials miss original enrolment timelines (industry estimate); Tufts (2008 to 2010): 47% of
  Phase II/III trials enrolled on time; 11% of sites enrol nobody. 86% of sponsors rank recruitment a top-3 delay.
  https://umbrex.com/benchmarks/pharmaceutical-industry/patient-recruitment-and-retention/
  https://www.pharmavoice.com/news/clinical-trial-bottlenecks-pharma-drug-discovery-ai/833630/
- From general knowledge, to source before using: FDA standard review 10 months / priority 6 months (PDUFA);
  FDA's internal AI review tool "Elsa" (2025); thalidomide and Frances Kelsey leading to the 1962 Kefauver-Harris
  amendments.
