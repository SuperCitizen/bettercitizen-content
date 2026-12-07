# Adversarial review: The Presidency

Stage 4 of the pack factory, run December 7, 2026, after every lesson passed the Stage 3 checks (the app validator, check-lectures, check-videos, check-mdx, and the lecture-facts and video-facts checks). Four reviewers worked in fresh contexts. None had written any of the pack, and none edited a lesson file. Their full reports, with file, line, the exact text, the source and a proposed rewrite for every finding, are in `adversarial/`:

| Report | Hat | Scope | Must Fix | Should Fix | Editor Judgment |
| --- | --- | --- | --- | --- | --- |
| `adversarial/hat1-partisan.md` | Hostile partisan, left and right lenses | All six lessons and the intro | 4 | 22 | 17 |
| `adversarial/hat2-facts-1-3.md` | Fact, source and parity (109 quotations checked against the primary texts) | Lessons 1–3 | 4 | 28 | 20 |
| `adversarial/hat2-facts-4-6.md` | Fact, source and parity (91 quotations checked) | Lessons 4–6 and the intro | 4 | 22 | 8 |
| `adversarial/hat3-pedagogy.md` | Pedagogy, assessment and ear | All six lessons and the intro | 8 | 49 | 14 |

## Dossier corrections made first

Ten findings traced back to `measures.md`. They were corrected there before any lesson was touched, so a later writer cannot copy them back in:

- M1.18: Butler's status as a delegate.
- M1.24 and S15: the Neutrality Proclamation's text is Founders Online's; Avalon spells "belligerant Powers".
- M2.17 and M5.16: *CASA* was a ruling on stay applications, and the opinion says "granted", not "given".
- M3.8: in "221 to 206", 221 voted to override.
- M3.16: the "$10 billion" clause is CRS's summary of Humphrey, not his words.
- M3.24: the Solicitor General's sentence is quoted whole.
- M3.26: the stay covered about $4 billion, rested on who may sue, and ended when the appeal was dropped on February 18, 2026.
- M3.30: Kavanaugh's *Aiken County* line keeps its "policy reasons" limit, and his footnote 3 is added.
- M4.16: *Slaughter*'s "another day" belongs to non-Article III courts, not to the Fed.
- M5.1: disqualification is optional after conviction.
- M5.12 and M5.13: the "no immunity for unofficial acts" sentence is the syllabus's; the closing paragraph is quoted whole.
- M6.8: Kagan dissented in part.
- M6.11: EO 14215 exempts monetary policy, not the Board.

## Pack-wide rulings

Several findings recur across lessons. One ruling covers every instance:

1. **Vary the objections.** Scalia's "This is not analysis; it is ad hoc judgment" appears at most twice in the pack: in lesson 6, and at most once elsewhere. Jackson's "not fixed but fluctuate" appears at most twice. Each lesson draws its objections to each camp from its own material and from M6.10. (Hat 1 S1; Hat 3)
2. **The monarchy charges.** Sotomayor's "king above the law" appears in lesson 5, and at most once more as a recap in lesson 6. Her "English Crown" line appears in lesson 4, and at most once more in lesson 6. Wherever either appears, the majority gets an equally pointed line of its own quoted beside it. For *Slaughter*: "neither Congress nor the courts may saddle him…" or "no ifs, ands, or quasis". For *Trump v. United States*: "But Congress may not criminalize…" or "That immunity applies equally to all occupants of the Oval Office, regardless of politics, policy, or party." (Hat 1 S2, M1)
3. **Quote both sides of a divided decision alike.** When the narration quotes a majority, it quotes the dissent at similar length, and the reverse. (Hat 1 S4)
4. **Keep the four questions running.** Each of lessons 2–5 answers all four questions for each power or check it teaches, in its figure and in prose. Each of lectures 2–5 asks them as a set once. (Hat 3)
5. **Two Justices Jackson.** In any file that mentions both, call them "Justice Robert Jackson" (1952) and "Justice Ketanji Brown Jackson" at their first mention in that file. (Hat 3)
6. **Nothing the narrator misreads.** Lectures and videos say "Article Two", "section three" and "George Edwards", with no Roman numerals or name suffixes. Reading versions keep "Article II". (Hat 3)
7. **Severity.** Every Must Fix and Should Fix item is fixed. If two findings conflict, the fixer chooses the more accurate and more neutral option and records why. If a fix would break a length band, something else is cut.
8. **Editor Judgment.** The reviewer's proposal is adopted by default. Where a fixer declines one, the review note records why. Hat 1 E17 (dark chapters are paired) is kept as written.
9. **After every fix,** the lesson's facts stay inside the corrected `measures.md`. The lecture, video and assessment stay in parity with the reading version. All checks are re-run.

## Resolution

Six fixers, one per lesson (lesson 1's fixer also took the pack introduction), fixed every finding in their files. Each lesson's "Stage 4 fixes" section in `review-notes.md` lists the findings by report and ID, what changed, and anything declined and why. The editor then checked the pack-wide rulings across all six lessons and made the fixes no single lesson could see.

**Every Must Fix finding is fixed.** Among them:

- the Taft date in lesson 1's quiz;
- Humphrey's words;
- the *Barbara* holding;
- Kavanaugh's "policy reasons" limit;
- the Fed's "another day";
- EO 14215's Fed exemption;
- optional disqualification;
- the syllabus sentence in *Trump v. United States*;
- the majority quoted beside "king above the law";
- the compliance passage rebuilt as a cross-party pair;
- the unitary impoundment tab rebuilt on its own advocates;
- the lesson 6 poll paired with its partisan split;
- the four questions carried through lessons 2 to 5;
- the two Justices Jackson told apart;
- lesson 5's tables cut;
- "for cause" and "principal officer" defined in lesson 4.

**Should Fix and Editor Judgment items** were fixed or adopted, except where a fixer declined with a recorded reason. Most declines came from two reviewers proposing opposite fixes, from the 2,400-word cap, or from a fix that needed a fact the dossier lacks.

**Pack-wide rulings, as checked after the fixes:**

- Scalia's "ad hoc judgment" appears in lessons 5 and 6 only.
- "King above the law" appears in lessons 5 and 6 only, beside the majority's "But Congress may not criminalize…" in both.
- The "English Crown" line appears in lesson 4 only, beside the majority's "no ifs, ands, or quasis".
- Jackson's "fluctuate" appears in lesson 1 only.
- Lectures 2 to 5 each ask the four questions as a set.

**Fixed by the editor across lessons:** lesson 4's class-wide pardons paired Carter's and Biden's grants with no Republican example. Trump's two 2025 proclamations are now named in that group too. The 2020-electors quotation there is completed to its full sentence. **Dossier:** `measures.md` was corrected before the fixes, and an addendum now lists every fact a lesson took from `notes/`.

**After the fixes, all checks pass:** the app validator (0 errors, 0 warnings in six lessons), check-lectures, check-videos (seven scripts), check-mdx, and the lecture-facts and video-facts checks (0 places to look).

## Open for the editor

1. **Symmetric quotation in lesson 2** (ruling 3) is met only in part. `measures.md` quotes no dissent from *Youngstown*, *Hawaii*, *CASA*, *Barbara*, *Nebraska* or *Regents*. The lesson therefore quotes each holding, not either side's rhetoric. Adding dissent quotations to the dossier would let a later edit quote both sides.
2. **Brandeis's "not to promote efficiency"** appears in lessons 2, 4 and 6. It is congressional primacy's own statement of its case, not an objection to another camp, so ruling 1 does not cap it. An editor may still want to vary it.
3. **Cut for length:**
   - Lesson 3: Tyler's first override, Jackson's Bank veto, and the 2025–26 GAO count (which lacked a comparison figure; one is now in the addendum, A.9).
   - Lesson 4: the 2013, 2017 and 2025 Senate confirmation-rule changes (M4.7).
   - Every reading version sits within a few words of 2,400.
4. **Lesson 6 drops the "English Crown" recap.** Its fixer judged that a built-in rebuttal inside one tab would tilt it.
5. **Not verified, and left out or hedged throughout** (see each section's "Not verified" list in `measures.md`):
   - Neustadt's exact sentences, apart from the four-word phrase;
   - any count of January 6 pardons;
   - final 2026 seat counts (uncertified as of December 7, 2026);
   - what has happened since early October 2026 in the 2026 impoundment suits and in the New York appeals;
   - the *J.G.G.* en banc decision, and No. 26-141, both pending.
6. **Dated content to refresh after:**
   - December 11, 2026: the No. 26-141 conference, and the FY2027 funding deadline;
   - December 12, 2026: the Louisiana runoffs;
   - January 3, 2027: the 120th Congress convenes;
   - any merits ruling on pocket rescissions or the Impoundment Control Act.
