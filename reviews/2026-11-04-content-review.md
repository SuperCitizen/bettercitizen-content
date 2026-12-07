# Content review — 2026-11-04

A full review of `bettercitizen-content`: every pack and lesson, every assessment, and the reference collections. Nine parallel reviewers each covered one cluster against the same rubric (accuracy, currency, neutrality, depth/level, history, psychology, pedagogy, sourcing, mechanics); I ran the corpus-wide measurements and verified the headline claims. The reviewers' knowledge runs to mid-2026, so post-June 2026 facts below were checked with targeted web searches (sources are in each cluster's notes). Re-confirm them as you edit.

**Line numbers refer to the `mdx` branch (b9a4506)** unless marked otherwise, because that's where the current lessons live (see §1).

---

## 0. Bottom line

The writing is strong. At its best (socialism, libertarianism, emergency-powers, dark-money, taxes, federal-budget, reading-the-numbers, electoral-college) it is seminar-grade: sourced, steel-manned, and built around real political-science literature. Answer keys are clean: across roughly 600 questions the reviewers found no key marking the wrong answer.

Six things stand between this and a superb K-12-through-graduate curriculum, in this order:

1. **The best content isn't in `main`.** Most of the newest work sits on an unpushed local branch.
2. **There is no ladder.** Every editorial lesson reads at college level. Middle school and high school have nothing written for them.
3. **Neutrality is uneven in ways a critic would screenshot.** The worst example: 21 of the 22 "Hyperbolic" person badges are on right-of-center figures.
4. **Currency.** Major 2026 Supreme Court decisions are described as pending, and the Nov 3 results aren't in yet.
5. **Assessments are gameable.** The correct answer is the longest choice in 92% of multiple-choice questions.
6. **Political psychology is almost absent.** History is uneven, with no chronological spine.

---

## 1. Where the content actually is

| Location | Packs | Lessons | Words | Assessed lessons | Questions | Lessons using components |
|---|---|---|---|---|---|---|
| `origin/main` (what CI validates, what this checkout shows) | 30 | 111 | 186k | 29 (26%) | 143 | 0 |
| **`mdx` (local only, never pushed)** | **40** | **149** | **373k** | **120 (81%)** | **596** | **149 (100%)** |
| `origin/claude/history-packs-national-concepts-*` | +8 new | +16 | +15k | 16 | — | 0 (.md) |
| `origin/claude/banking-federal-regulation-pack-*` | +1 new | +3 | +5.5k | 3 | — | 0 (.md) |

- **`mdx` exists only on this laptop.** It holds 4 commits and about 46k inserted lines: MDX conversion, the component catalog, STYLE.md, COMPONENTS.md, check scripts, assessments for every regular lesson, 10 new packs, and full-length rewrites of both books. The app side already depends on it: the vendored components are in `src/components/lesson-mdx/`, and code comments assume 149 lessons. The project's own notes record a machine crash from disk exhaustion. Back this branch up first.
- **`mdx` is nearly mergeable.** It passes the app's `validate-content` except for `packs/wealth-and-power/pack.yaml:4`: an unquoted `: ` in `summary:` breaks YAML parsing, so the pack won't seed. Merging it onto `origin/main` conflicts in only two files, `README.md` and `.github/workflows/validate.yml`.
- **Don't merge the history and banking branches whole.** Both forked from `8bd0931`, before the June 11 "enhance content" commit. Merging them would revert about 7,800 lines of later improvements. Cherry-pick only their new `packs/<slug>/` directories, then convert those to MDX.
- **Smaller fixes:**
  - `origin/claude/pied-a-terre-tax-glossary-*` holds one glossary term; merge it.
  - On `main`, `README.md` still says SuperCitizen and points at `components/` and `COMPONENTS.md`, which exist only on `mdx`.
  - `.github/workflows/validate.yml` on `main` still checks out `SuperCitizen/supercitizen`. The CI fix landed on `origin/main` but not in this checkout's branch.

---

## 2. What's genuinely good (keep doing this)

- **STYLE.md is an excellent authoring standard.** It asks for a cold open, narrative over notes, a "scholar's lens," steel-manning, and a "what this doesn't settle" close. The best lessons follow it closely.
- **Several packs are a model for the rest.**
  - socialism L2: an honest "the record" section, giving famines with scholarly ranges.
  - libertarianism: an internal-critics map.
  - dark-money: careful doctrine (*CREW*, *Van Hollen*, T.D. 9898).
  - federal-budget: numerate, with component data that matches the prose.
  - reading-the-numbers: polling error, calibration, the replication crisis.
  - emergency-powers: argues with Schmitt, Rossiter, Ackerman, Posner and Vermeule.
- **The interactive components mostly teach.** `GerrymanderLab`, `Path270`, `ProcessFlow` for bill paths and zoning, `GuessTheShare` for misperception hooks, and `PerspectiveTabs` as "the bet" summaries after full prose steel-mans.
- **Issue-card framings are charitable.** In the reference layer, each side's own adherents would recognize the left, center and right framings.
- **The book packs became real books.** On `mdx` they're 33–35k words each, with candid data chapters: *Rank the Vote* concedes the Kimball & Anthony null turnout result. They're fit to ship as clearly labelled advocacy (conditions in §6).

---

## 3. Systemic issues, ranked

### 3.1 There is no middle-school or high-school rung

I estimated the reading grade (Flesch-Kincaid) for every lesson on `mdx`. **No editorial lesson scores below grade 11.8.** Pack averages run from 11.9 to 17.2, and the overall average is 14.1. The level labels don't track difficulty either. "Intro" packs read harder than the scholar pack:

| Pack | Label | Avg grade |
|---|---|---|
| voter-id-and-mail-ballots | intermediate | 17.2 |
| city-councils | intro | 16.8 |
| school-boards | intro | 16.6 |
| three-branches | intro | 16.6 |
| emergency-powers | scholar | 15.9 |

This is by design. STYLE.md sets the bar as "a chapter a college senior in a political science seminar would want to read," and says levels set "what the lesson may *assume*, not how smart it sounds — every rung keeps the same voice." So the four-rung `level` is a prerequisite ladder inside one college register. A 13-year-old has nothing written for them, and neither does PRD persona Riley, the 17-year-old high schooler.

The labels are also mostly too low:
- Nearly every "intermediate" lesson runs 2,600–3,600 words against STYLE's 2,400-word intermediate cap, and engages named literatures. They read as advanced.
- Most "intro" packs read as AP Gov or college-intro.
- The eight history packs (~950 words per lesson) are the reverse: middle-school surveys labelled intermediate.

**Recommendation:** treat reading audience as its own axis, separate from prerequisite depth.

1. Relabel honestly. Most current intro packs become intermediate; most intermediate packs become advanced.
2. Author audience editions for a core spine only, not all 40 packs:
   - Grades 6–8: 600–1,000 words, story-first, every term defined, one interactive, simple assessments.
   - Grades 9–12: AP-Gov-aligned, 1,200–1,800 words, document-based questions.
3. Add scholar capstones per cluster where they're missing.

The AI coach can adapt reading level on the fly for everything else. That isn't a substitute for authored, fact-checked editions of the core spine, because the assessments are static.

### 3.2 Neutrality asymmetries a critic would find in minutes

- **Person trait badges** render on `/people/[slug]` (`src/app/people/[slug]/page.tsx:43`).
  - `is_hyperbolic: true` is set on 22 people. 21 lean right; Cenk Uygur is the only one on the left. (Verified.)
  - `is_sensible: false` is set on 70 people. Clarence Thomas is the only justice marked that way.
  - Descriptor wording is uneven: Cruz's "filibuster theatrics" and Hawley's "raised fist" are pejorative, while Rogan and Summers ("prescient") read as flattering.
  - **Fix:** remove the badges, or apply them by a published, symmetric rubric. This is the single highest-risk item for a neutrality-first product.
- **Ideology packs: unequal accountability.** Socialism alone is held to its worst record and its strongest outside critics. The others mostly present themselves.
  - Conservatism never mentions race or civil rights: no Goldwater Civil Rights Act vote, no *National Review*'s "Why the South Must Prevail" editorial, no Southern Strategy debate.
  - Progressivism omits eugenics and *Buck v. Bell*, Wilson's resegregation of the federal civil service, the 1924 act, Japanese American internment and urban renewal.
  - Libertarianism omits the paleo strategy and the Ron Paul newsletters.
  - Communitarianism has no "whose community?" critique.
  - **Fix:** bring the other four up to socialism's standard. Don't soften socialism.
- **Issue packs don't steel-man the governing coalition.**
  - Climate's three camps all accept mitigation. The 2025–26 federal position (energy dominance, plus the legal argument over the endangerment finding) appears only as actions.
  - Healthcare's right is Cato only; there's no mainstream conservative reform position (block grants, ICHRA, site-neutral payment).
  - Housing has no local-control perspective.
  - Taxes lacks the populist-nationalist right that wrote the 2025 law.
  - Foreign policy has no "America First" or Colby-prioritizer tab.
  - The budget pack has no spending-restraint conservative position.
- **Money cluster camp counts.** Two reform positions face one "maximalist" free-speech position in citizens-united and pacs. The privacy side's empirical evidence is missing (La Raja 2014).
- **Narrator-voice editorializing.** A few examples; each cluster's notes have the rest.
  - "the honest framing of this pack is plutocracy" (wealth-and-power L1:110, :209)
  - "laundering" (money-101 L1)
  - "let Washington own the ambition vacuum" (climate L3:143)
  - "prices obscene" (housing L2:74)
  - "consent that … Texas or Missouri never gave" (gerrymandering L2:84)
- **Reference wording.**
  - Glossary: `judicial-activism` is defined as a left-wing philosophy; `qualified-immunity` gives only the critics' case; `citizens-united` uses "floodgates."
  - Issues: `gerrymandering` treats partisan map-drawing as right-wing; `executive-orders` has the left–right alignment reversed.
  - Several slugs adopt one side's vocabulary (`book-banning-in-schools`, `carried-interest-loophole`).

### 3.3 Currency: the corpus froze around June 2026

**Decided since the lessons were written, but still described as pending or absent:**

| Decision or event | Packs that need it |
|---|---|
| *Trump v. Slaughter* (June 29, 2026, 6–3) overruled *Humphrey's Executor* | the-administrative-state, throughout (A2 q2 is now false as worded); three-branches |
| *Trump v. Cook* (June 2026): Lisa Cook stays | admin-state, federal-banking-system |
| *NRSC v. FEC* (June 30, 2026, 6–3) struck party coordinated-spending limits | money-101, citizens-united, political-parties, free-speech |
| *Louisiana v. Callais* (April 29, 2026, 6–3) narrowed VRA §2 | voting-rights never mentions it and presents *Milligan* as intact, contradicting the gerrymandering pack on the same branch |
| *Trump v. Barbara* (June 30, 2026) held the birthright-citizenship order unconstitutional | immigration L3, history immigration pack |
| *Watson v. RNC* (late June 2026, 5–4) on mail-ballot receipt deadlines | voter-id |
| *Chiles v. Salazar* (March 2026) | free-speech |
| *Learning Resources* (Feb 20, 2026), plus the Section 122 surcharge and its successors | taxes, foreign-policy, emergency-powers |
| Venezuela operation (Jan 2026), Iran ceasefire collapse, New START expiry | foreign-policy |
| Missouri map sent to referendum (Sept 2026) | gerrymandering |
| NYC rent-freeze vote (June 25, 2026) | socialism L3 |
| ROAD to Housing Act (July 2026) | housing (medium confidence) |
| GENIUS Act; Warsh confirmed as Fed chair | federal-banking-system |

**Waiting on yesterday's election:** Alaska RCV repeal, Virginia felony-voting restoration amendment, Missouri map referendum, Chicago's first all-elected school board, marijuana ballot measures, House delegation counts, and every "under unified Republican government" phrase.

**Persons (stale roles):** Warsh is Fed chair; Noem was removed; Starmer resigned; Walz isn't running and Klobuchar is running for Minnesota governor; Marjorie Taylor Greene resigned; Pope Francis died; Charlie Kirk was assassinated; Mamdani replaced Eric Adams; Youngkin's term ended. In the ideology entries: Vance is listed as "U.S. senator," Podhoretz died, Orbán lost. A full post-election sweep of every officeholder is needed.

**Make staleness detectable.** Add a `last_reviewed` or `as_of` field to lessons and reference entries. Add a small shared facts registry for numbers several packs cite: same-day-registration turnout effects, the Heritage fraud count, SAVE Act status and *Callais* currently disagree across packs.

### 3.4 Assessments can be passed without reading

Measured on `mdx`, across 476 multiple-choice questions:

| Check | Result | Fair-chance baseline |
|---|---|---|
| Correct answer is the longest choice | 438 (92%) | ~25–33% |
| Correct answer is "b" | 262 (55%) | ~25% |
| Correct answer is "d" | 14 (3%) | ~25% |
| Correct answer is "a" in electoral-college | 12 of 16 | ~25% |

Neither the lesson UI nor `QuickCheck` shuffles choices. Several distractors are jokes ("UN complaint," "The Treaty of Paris"), which STYLE.md forbids. Several assessments reuse an in-lesson checkpoint almost verbatim.

**Fix:**
- *App:* shuffle choice order per render.
- *Content:* even out choice lengths, replace joke distractors with near-misses, and add one transfer scenario per assessment.

### 3.5 Political psychology is missing; history has no spine

- **Psychology is the weakest dimension in every cluster.** The average score was about 2.0 out of 5.
  - Across all 149 lessons there are zero mentions of Kahan, Nyhan & Reifler, Pennycook & Rand, motivated reasoning, the illusory-truth effect, affective polarization, Iyengar, Mason, Achen & Bartels, Converse, Kinder & Kalmoe, moral foundations, or Gibson & Caldeira.
  - media-literacy L1:97 describes the illusory-truth effect without naming it.
- **History is woven well inside some packs** (electoral-college, socialism, voting-rights), but there is no chronological spine.
  - Effectively missing as eras: Reconstruction (about 150 words total), the Progressive Era as politics, the Reagan era, the 1990s–2000s, and the polarization era.
  - The eight history packs are thematic. They have no historiography (Dunning → Du Bois → Foner; 1619 vs. 1776 vs. the historians' critiques) and four of them should be `contested: true`.
  - The founding compromises over slavery (three-fifths, 1808, fugitive slave clause) don't appear in constitution-basics.

### 3.6 Duplication

- **The money cluster teaches the same material four or five times.** The 501(c)(4)→Super PAC pipeline appears five times, the channel taxonomy four, the *Buckley*→*McCutcheon* line four, and the Musk $290M cold open three. The reviewer's consolidation plan (one spine, three tiers) cuts 25–30%.
- **Civics overlaps:** anticommandeering (3×), the drone scenario (3×), the 27th Amendment story (3×), veto statistics (3×), *Youngstown*/*Marbury*/*Chadha*/*Loper Bright* across three-branches, supreme-court, emergency-powers and admin-state.
- **Make these cross-links.** Each pack should go deeper rather than re-teach.

### 3.7 The reference layer is thin

- **Glossary.** 306 terms on `mdx`, but `body_md` is empty on every one, and only 23 have `related_term_slugs`.
  - 16 of the most basic civics terms are skeletal: checks-and-balances, commerce-clause, supremacy-clause, the three branches, veto-power.
  - Three duplicate pairs: `primary`/`primary-election`, `veto`/`veto-power`, `straw-man`/`strawman`.
- **Lesson concepts with no glossary entry.** Lessons tag 294 distinct `concepts:`; **157 have no entry.** About 120 are real gaps: enumerated powers, incorporation, war powers, npvic, quid pro quo, independent expenditure, and others. A prioritized list is in §7.
- **`ideologies/*.yaml`.** All 16 have empty `body_md`, no sources, and no critique or dark-chapter fields. There's no entry for socialism or communism itself.
- **Organizations.**
  - `main` has government agencies only; `mdx` adds 32 think tanks and 15 universities.
  - Still missing: parties, advocacy groups, unions, business associations, and several major think tanks (EPI, Urban Institute, CBPP, Roosevelt, Third Way, Bipartisan Policy Center, RAND, Manhattan Institute, Hudson, CFR). Lean skews right, 14 to 8.
  - 22 of the ideology `key_orgs` references don't resolve.
- **News sources.**
  - No wire services at all (AP and Reuters are missing).
  - 6 feeds are dead or broken: CNN, WSJ, WaPo, Telegraph, National Post, Public Integrity.
  - There's no field to say why a source got its lean label.
  - Public media is handled inconsistently: NPR and PBS are `unknown`, while BBC and DW are `center`.

---

## 4. Scorecard (`mdx` versions; 1–5)

Scores come from nine reviewers, so expect about ±0.5 calibration drift between clusters.

The column abbreviations are:
- **Acc** — accuracy
- **Cur** — currency
- **Neu** — neutrality
- **Dep** — depth
- **His** — history
- **Psy** — psychology
- **Ped** — pedagogy
- **Src** — sourcing

| Pack | Label → reads as | Acc | Cur | Neu | Dep | His | Psy | Ped | Src |
|---|---|---|---|---|---|---|---|---|---|
| constitution-basics | intro → college intro | 4 | 4 | 4 | 4 | 3 | 2 | 4 | 4 |
| bill-of-rights | intro → college intro / upper | 3 | 3 | 3 | 4 | 4 | 1 | 3 | 4 |
| three-branches | intro → college intro | 4 | 2 | 3 | 4 | 3 | 2 | 4 | 4 |
| federalism | intro → college / upper | 3 | 3 | 4 | 5 | 3 | 2 | 4 | 4 |
| how-bills-become-law | intro → HS / upper | 4 | 3 | 4 | 5 | 3 | 2 | 4 | 4 |
| city-councils | intro → HS / college | 3 | 3 | 3 | 4 | 3 | 4 | 4 | 3 |
| school-boards | intro → HS / college | 3 | 2 | 3 | 4 | 2 | 4 | 3 | 3 |
| supreme-court | intermediate ✓ | 4 | 2 | 4 | 3 | 3 | 2 | 4 | 4 |
| free-speech | intermediate ✓ | 4 | 3 | 4 | 4 | 3 | 1 | 4 | 4 |
| the-administrative-state | advanced ✓ | 4 | 2 | 4 | 4 | 3 | 3 | 4 | 4 |
| emergency-powers | scholar ✓ | 4 | 3 | 3 | 4 | 4 | 2 | 4 | 4 |
| electoral-college | intermediate ✓ | 4 | 4 | 5 | 4 | 5 | 2 | 4 | 4 |
| gerrymandering | intermediate → college intro | 4 | 2 | 4 | 4 | 4 | 1 | 4 | 4 |
| primaries-and-caucuses | intermediate → college intro | 4 | 3 | 5 | 4 | 3 | 2 | 4 | 4 |
| voter-id-and-mail-ballots | intermediate → advanced | 4 | 2 | 4 | 4 | 2 | 3 | 4 | 4 |
| voting-systems-overview | intermediate | 3 | 4 | 3 | 3 | 2 | 2 | 4 | 2 |
| voting-rights | intermediate | 4 | 1 | 4 | 4 | 4 | 2 | 4 | 3 |
| political-parties | intro → intermediate / advanced | 4 | 2 | 4 | 4 | 4 | 4 | 4 | 4 |
| money-in-politics-101 (core) | intermediate → college intro | 4 | 2 | 3 | 3 | 4 | 3 | 4 | 4 |
| citizens-united | intermediate → advanced | 4 | 2 | 4 | 5 | 3 | 2 | 5 | 4 |
| pacs-and-super-pacs | intermediate ✓ | 4 | 3 | 3 | 4 | 4 | 2 | 4 | 4 |
| dark-money | intermediate → advanced | 5 | 3 | 3 | 5 | 4 | 2 | 5 | 5 |
| lobbying | intermediate ✓ | 4 | 2 | 4 | 4 | 4 | 2 | 4 | 3 |
| wealth-and-power | advanced → scholar (**broken YAML**) | 3 | 3 | 3 | 5 | 3 | 1 | 4 | 4 |
| climate | intermediate → advanced | 4 | 3 | 3 | 4 | 3 | 1 | 4 | 4 |
| healthcare | intermediate → advanced | 4 | 3 | 3 | 4 | 3 | 1 | 4 | 4 |
| housing | intermediate → advanced | 4 | 2 | 3 | 4 | 2 | 2 | 4 | 3 |
| immigration | intermediate → advanced | 4 | 2 | 4 | 4 | 3 | 2 | 4 | 4 |
| taxes | intermediate → advanced / MPP | 4 | 3 | 4 | 4.5 | 3.5 | 2.5 | 4.5 | 4.5 |
| foreign-policy | intermediate → advanced | 4 | 2 | 3.5 | 3.5 | 3.5 | 1.5 | 4 | 3.5 |
| federal-budget | intermediate ✓ | 4 | 3 | 3.5 | 4 | 3 | 3 | 5 | 4.5 |
| american-conservatism | intermediate → advanced | 3 | 3 | 3 | 4 | 4 | 1 | 4 | 3 |
| american-progressivism | intermediate → intro / intermediate | 3 | 2 | 3 | 2 | 3 | 1 | 3 | 2 |
| libertarianism | intermediate → advanced | 5 | 4 | 4 | 5 | 4 | 1 | 5 | 4 |
| socialism | intermediate → advanced | 4 | 2 | 5 | 5 | 5 | 1 | 5 | 5 |
| communitarianism | intermediate ✓ | 3 | 3 | 3 | 3 | 2 | 1 | 4 | 2 |
| media-literacy | intro → intermediate | 4 | 4 | 4 | 4 | 4 | 2 | 4 | 4 |
| reading-the-numbers | advanced ✓ (over length) | 4 | 3 | 3.5 | 5 | 4 | 2 | 4.5 | 4 |
| federal-banking-system (branch) | intermediate | 4 | 2.5 | 4.5 | 3.5 | 3 | — | 2.5 | 3.5 |
| 8 history packs (branch, avg) | intermediate → middle school | 3.5 | 2.5 | 3 | 1.5 | — | 1 | 1.5 | 2.5 |

**Column averages (excluding branches):** Accuracy ≈3.8, Currency ≈2.7, Neutrality ≈3.6, Depth ≈4.0, History ≈3.3, **Psychology ≈2.0**, Pedagogy ≈4.1, Sourcing ≈3.8.

---

## 5. Where to spend the time (in order)

### Phase 0 — protect and land the work (hours)

1. Push `mdx`.
2. Quote `wealth-and-power/pack.yaml:4`.
3. Merge `mdx` onto `origin/main` and resolve the README and validate.yml conflicts.
4. Cherry-pick only the new pack directories from the history and banking branches; merge the pied-à-terre glossary term.
5. Remove or re-rubric the person badges.
6. Shuffle multiple-choice options in the app.
7. Scrub "SuperCitizen" from lesson bodies and the 38 `author:` fields.

### Phase 1 — accuracy and currency patch (about 1–2 weeks)

1. Fix the confirmed errors in §6.
2. Run the 2026 decisions sweep (§3.3).
3. Run the post-election sweep: results, officeholders, persons.
4. Add `last_reviewed` and the facts registry.

Assessment de-cueing can start in parallel: even out choice lengths and replace the joke distractors.

### Phase 2 — neutrality parity pass (about 1–2 weeks)

1. Give the ideology packs dark-chapter and outside-critic parity.
2. Add the missing governing-coalition steel-mans in climate, healthcare, housing, taxes, foreign policy, the budget and immigration.
3. Strip narrator editorializing.
4. Fix the one-sided reference wording.
5. Fix voting-systems-overview so it can referee the two books (§6).

### Phase 3 — build the ladder (the big one; this delivers the middle-school-to-master's vision)

1. Add an audience axis, separate from `level`, and relabel every pack honestly.
2. Write grades 6–8 and 9–12 editions of a core spine. I'd start with about 15 topics:
   - the Founding
   - the Constitution
   - the Bill of Rights
   - three branches
   - federalism
   - how laws are made
   - the Supreme Court
   - voting and elections
   - parties
   - the Electoral College
   - money in politics
   - media literacy
   - local government
   - civil rights
   - the federal budget
3. Add scholar capstones per cluster:
   - **Incorporation:** Fairman vs. Curtis vs. Lash.
   - **Judicial review:** Prakash–Yoo vs. Kramer.
   - **Social choice:** Arrow, Gibbard–Satterthwaite, Duverger.
   - **Policy literatures:** integrated assessment models and the social cost of carbon; RAND HIE and the Oregon experiment; Glaeser–Gyourko vs. Greaney; Card vs. Borjas.
   - **American political development:** Skowronek, Orren, Katznelson.
4. Split or trim packs that are over length: reading-the-numbers, emergency-powers L1–L2, taxes L1–L2, and wealth-and-power.

### Phase 4 — fill the curriculum gaps (new packs, prioritized)

1. **Political psychology and public opinion.** Lippmann and Converse; partisanship as identity; motivated reasoning; misinformation and the backfire replication saga; affective polarization; persuasion; values and personality, steel-manned as contested. Then one psychology section per existing pack.
2. **A chronological American political history spine, in 13 eras.** Founding → early republic → Jacksonian → sectional crisis and Civil War → Reconstruction → Gilded Age → Progressive Era → New Deal → WWII and Cold War → civil rights → Reagan era → 1990s–2000s → polarization era. Each era gets leveled versions, and the eight thematic packs become electives.
3. **The Founding.** Declaration, Articles of Confederation and Shays' Rebellion, the Convention compromises including slavery, Federalist vs. Anti-Federalist (Brutus).
4. **Reconstruction and the 14th Amendment.** Citizenship from *Dred Scott* to *Wong Kim Ark* to *Barbara*; equal protection and the tiers of scrutiny; the civil-rights era (*Brown*, 1964, 1965, *Shelby*).
5. **The presidency and Congress as institutions.** Executive orders, pardons, impoundment, immunity, removal; committees, the filibuster, appropriations and shutdowns, impeachment.
6. **States, counties, special districts, tribes, territories and D.C.**
7. **Rights in practice.** Criminal procedure (4th–8th Amendments), the Second Amendment (*Heller*/*Bruen*/*Rahimi*), the religion clauses.
8. **Issue packs.** Social Security and Medicare solvency, trade and tariffs, education, energy and permitting, poverty and the safety net, labor, tech and AI, criminal justice, abortion after *Dobbs*, disasters and insurance.
9. **Ideologies.** The founding liberal-republican synthesis (Hartz vs. Bailyn/Wood vs. Smith), Black political thought, populism left and right, national conservatism and post-liberalism, feminism, religious politics. Plus a shared "ideology in the American mind" lesson (Converse, Kinder & Kalmoe, Ellis & Stimson, Haidt with critiques, Mason).
10. **Elections.** Administration and certification (canvass → ECRA, risk-limiting audits), direct democracy, apportionment and the census, comparative electoral systems.

### Phase 5 — reference layer (ongoing, parallelizable)

- Write glossary bodies for the core terms.
- Add the ~120 missing concept terms and map alias tags.
- Merge the duplicate pairs.
- Add parties, advocacy groups, unions and left/center think tanks to organizations.
- Add a lean-basis field to organizations and news sources.
- Replace the dead feeds and add AP and Reuters.
- Add a scheduled feed-health check.

---

## 6. Confirmed errors to fix (high confidence unless noted)

### Blocker

- `wealth-and-power/pack.yaml:4`: unquoted `: ` in `summary:`, so the pack fails to parse and won't seed.

### Civics and law

- **bill-of-rights:** incorporation began with *Chicago, Burlington & Quincy* (1897), not 1925.
  - Wrong at `first-ten-amendments.mdx:141`, `02-incorporation.mdx:81`, `02-incorporation.mdx:120`, and `assessments/02-incorporation.yaml:31`. The pack's own A1 says 1897.
  - `02-incorporation.mdx:89`: *Stromberg* (May 1931) and *Fiske* (1927) came before *Near*.
  - `03-the-quiet-amendments.mdx:106` and `:135`: the Tenth Amendment didn't "sleep 150 years." *Hammer v. Dagenhart*, *Carter Coal*, *Butler*, *Usery* and *Garcia* all invoked it.
  - `first-ten-amendments.mdx:176`: the checkpoint has a civil suit, but the exclusionary rule applies only in criminal cases.
- **constitution-basics:**
  - `preamble-and-articles.mdx:96`: the Senate consents to treaties; the President ratifies them.
  - `:169`: "Four of the twelve amendments" should be "The twelve amendments."
  - `02-amending-the-constitution.mdx:136`: "advocates … supporters" pits two names for the same side against each other.
- **federalism:**
  - `federal-vs-state.mdx:79`: simple possession is a misdemeanor, not a "federal felony."
  - `:122` MatchUp: running federal elections is a delegated Elections Clause power, not a reserved one.
  - `03-…:130`: "mutability" isn't in Federalist No. 10; it comes from *Vices* and Federalist No. 62.
- **school-boards** `01-how-it-works.mdx:75`: "Washington has never run schools" is wrong; DoDEA and BIE schools are federally run.
- **city-councils** `01-how-it-works.mdx:77`: most New England towns use town meeting. The 5% figure is the national ICMA number.
- **three-branches** `01-overview.mdx:50`: says the Founders feared executives most, contradicting the lesson's own section naming the legislature.
- **supreme-court** `L3:52`: Barrett's confirmation took about 30 days, not an "eight-day sprint." `L3:46`: the 1866 Act shrank the Court by attrition, and the bench never actually got down to seven.
- **free-speech:**
  - `L2:113`: "independent expenditures by anyone" is overbroad (*Bluman* upheld the foreign-national ban).
  - `L1:53`: Holmes's phrase didn't include "crowded."
- **the-administrative-state:**
  - `L1:165`: the Congressional Review Act lookback resets each session, not each Congress.
  - `L1:72`: internally inconsistent "quietest year" claim.
  - `L2:128`: "every contested removal has been allowed to stand" is false (Cook).
  - `L2:88`: garbled first-person sentence.
- **emergency-powers:**
  - `L3:60`: "ten presidencies, and every hostage" is wrong on both counts.
  - `L3:108`: the 107th Congress wasn't "one week old" in 2001; it had been seated since January.
  - `L1:82`: "comitial safeguards" is the wrong term.

### Elections

- **electoral-college** `01-how-it-works.mdx:147`: one-fifth of each chamber *lodges* an objection; sustaining one takes a majority of both. `:117`: four faithless electors were fined, and three sued.
- **gerrymandering** `03:93`: the predominance test comes from *Miller v. Johnson* (1995), not *Shaw*.
- **primaries-and-caucuses** `01:52` and `:159`: *Mandate for Reform* was published in 1970, not 1971.
- **voter-id** `01:104`: "23 photo-ID states," but the table sums to 24.
- **voting-systems-overview** `02-tradeoffs-and-evidence.mdx:106`: the criteria table marks IRV "Holds" on favorite-betrayal. IRV fails it, and Burlington 2009 is the textbook case. `02:72` conflates monotonicity with favorite-betrayal. `02:46`: Arrow's RAND summer was 1949. The neutral referee pack has to be right before the two advocacy books ship beside it.

### Money

- **money-101:**
  - `L1:10` and `:184`: the unlimited channels weren't "post-2010 creations"; *Buckley* (1976), 501(c)(4)s and 527s all predate *Citizens United*.
  - `L1:142` and the table: 501(c)(4) donors aren't "never disclosed." *CREW v. FEC* requires disclosure of donors over $200 who give to further an independent expenditure.
- **citizens-united:**
  - `L1:96`: four of the five majority Justices joined the disclosure holding, not five; Thomas dissented.
  - `L4:63`, `L4:118` and `A-04` q1: the FEC regulation they describe was vacated in *CREW v. FEC*.
- **lobbying** `L2:79`: contribution bans get "closely drawn" scrutiny, not strict (*Preston v. Leake*).
- **wealth-and-power** `L3:78` and `:144`: the Warren bill authorizes $100 billion in IRS funding, not $100 million.

### Issues

- **taxes:**
  - `L1:211–212`: the SALT snap-back hits returns filed in April 2031, not 2030.
  - `L2:146`: the VAT quip is Larry Summers's.
  - The TaxBracketExplorer can't do what the text asks (it steps in $1,000 increments and tops out around $705K), and its component defaults still use 2025 brackets.
- **federal-budget** `01-where-the-money-goes.mdx:83`: on the lesson's own numbers (discretionary about $1.8T vs. a $1.775T deficit), zeroing discretionary spending roughly balances the budget. It wouldn't "still leave a deficit." `L3:139`: the Budget Control Act was signed on the X-date itself.
- **foreign-policy** `L3:124` and `A3`: the War Powers Resolution itself was enacted over Nixon's veto. `L1:138`: New START expired in February 2026.
- **climate:**
  - `L2:129`: the UK doesn't frack; its coal decline came from the carbon price floor and renewables.
  - `L3:121`: Ostrom wasn't the only political scientist to win the economics Nobel (Herbert Simon, 1978).
  - `L2:81`: the $190 social cost of carbon was withdrawn in 2025.
  - `A1 Q4`: ambiguous key; the IPCC treats carbon removal as mitigation.
- **healthcare** `L1:186`: Switzerland's cost-sharing is higher than the U.S.'s. The work-requirement start date is inconsistent between `L3:90`, `L3:118` and `L3:153`.
- **housing:**
  - `L2:110`: the Hsieh–Moretti/Greaney replication episode is mischaracterized (medium-high confidence).
  - `L3:104`: attributes Austin's 2023–24 rent drop to reforms that passed too late to cause it.
  - `L1:180`: the public-housing decline understates the loss (medium confidence).

### Ideologies

- **american-conservatism:**
  - `L1:95`: Kirk's Ten Principles do include "orders and classes."
  - `L1:120`: Burnham was a Trotskyist, never a Communist Party member.
  - `L2:148`: Burke's economics were laissez-faire.
- **american-progressivism:**
  - `L3:126`: the IRA got zero Republican votes; it wasn't bipartisan.
  - `L2:51`: Reed and *Jacobin* are socialists, not New Deal liberals.
  - `A1 q4`: the Social Security exclusion explanation is contested (DeWitt 2010).
- **socialism** `L3:72` and `A3 q5`: Mamdani had been in office six months by mid-2026, not "eighteen months." The rent freeze passed on June 25, 2026.
- **communitarianism** `L1:44`, `:128` and `A1 q2`: MacIntyre isn't "on the right." `L2:48` vs. `L2:176`: Reich is placed in two different streams.

### Methods

- **reading-the-numbers:**
  - `L2:135`: Broockman & Kalla 2016 was about transphobia, about 11 months after LaCour.
  - `L3:62`: Sam Wang tweeted his promise and ate the bug on air.
  - `L1:70`: "not a lead in any statistical sense" is discouraged by AAPOR and Pew.
  - `L2:107`: mixes up mediator bias and collider bias.
- **media-literacy** `L3:80`: the Open Science Collaboration sampled 100 studies from 2008 journal issues; they weren't "100 landmark findings."

### History branch (`.md` files)

- **slavery:** `L1:51`: seven states seceded before the inauguration and four after Fort Sumter. `L2:74`: the 1965 VRA *suspended* literacy tests in covered jurisdictions; the nationwide ban came in 1970.
- **labor:** `L1:57` and `L2:44`: the FLSA phased the work week down from 44 hours to 40 by 1940. `L1:59`: the CIO began in 1935 as a committee and became the Congress of Industrial Organizations in 1938.
- **war:** `L1:65`: the 1947 Act created the National Military Establishment, renamed DoD in 1949. `L2:37`: the Commissioner of Internal Revenue dates to 1862.
- **frontier** `L1:37`: the O'Sullivan quote comes from the Dec 27, 1845 editorial, not the "Annexation" essay, and its wording is altered.

### Book packs (conditions to ship as advocacy)

- Record the author's CC-BY-SA decision explicitly. The "all rights reserved" warning was dropped silently.
- Fix voting-systems-overview first so it can referee.
- Add "read the rebuttal" cross-links between the parallel chapters of the two books.
- Add peer-reviewed sources alongside the advocacy-group sources. The VSE chapter calls Smith's and Quinn's simulations "independent," but both authors are advocates.
- Rename or reframe "Where Score Voting Works": it has no public-election record, so the chapter is mostly about approval, Bucklin and straw polls.
- Mark the activism chapters as advocacy toolkits.

---

## 7. Highest-value glossary additions

1. **Constitutional structure:** enumerated-powers, implied-powers / necessary-and-proper, incorporation-doctrine, tenth-amendment / reserved-powers / concurrent-powers, amendment-process, fourteenth-amendment, establishment-clause, free-exercise-clause, apportionment.
2. **Congress and the presidency:** pocket-veto, veto-override, committee-system, war-powers, debt-ceiling, government-shutdown, impoundment, executive-privilege, pardon, unitary-executive, discharge-petition.
3. **Elections:** electors, faithless-electors, contingent-election, npvic, voting-rights-act / preclearance, top-two, approval-voting, star-voting, condorcet-criterion, spoiler-effect, strategic-voting, arrows-impossibility-theorem, proportional-representation, duvergers-law.
4. **Campaign finance:** independent-expenditure, quid-pro-quo, 501c4, feca, bcra, donor-disclosure.
5. **Courts:** certiorari, textualism, living-constitutionalism, judicial-restraint, nondelegation, major-questions-doctrine.
6. **Founding:** social-contract, natural-rights, consent-of-the-governed, articles-of-confederation, great-compromise, three-fifths-compromise, anti-federalists, dillons-rule / home-rule, hatch-act.
7. **Psychology and methods:** motivated-reasoning, illusory-truth-effect, affective-polarization, margin-of-error, regression-to-the-mean, confounding.
