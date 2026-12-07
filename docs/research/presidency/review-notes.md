# Review notes: The Presidency

What each lesson's writer could not fully verify, the facts taken from the research notes rather than `measures.md`, and (in each "Stage 4 fixes" section) how the adversarial review's findings were resolved. Lessons 3 and 6 had their Stage 3 notes compiled by the editor-side session after the writers' runs ended on a network failure.

## Review note: Lesson 1, "What does Article II actually give the president?"

Drafted December 7, 2026, against lesson spec 1.1.0 (`LESSON_SPEC.md`), `LECTURES.md`, `VIDEOS.md`, `COMPONENTS.md` and the pack brief. AI-drafted (Claude Opus 5.5); not yet reviewed by a person.

### Files

- `lessons/01-what-article-two-gives.mdx` (slug `what-article-two-gives`)
- `lectures/01-what-article-two-gives.md`
- `assessments/01-what-article-two-gives.yaml`
- `videos/01-what-article-two-gives.md`

### Word counts

| Part | Count | Band |
| --- | --- | --- |
| Reading version, words of prose (validator) | 2,295 | 1,900 to 2,400 asked; spec 1,400 to 2,400 |
| Listening version, spoken words | 2,651 (116 percent of the lesson's prose; about 20 minutes) | 1,900 to 2,700 asked; spec 1,800 to 2,800 |
| Video, spoken words | 359 (5 scenes, 4 key lines, 12 points, 2 stops) | 250 to 400 asked |

Reading version: 6 `##` sections (closing included), 4 checks (4 recall pairs, each counted once), 3 figures (DataBars of the word counts; a two-column table of the listed powers and their conditions; a two-column table of the four questions), 1 `<PerspectiveTabs>`, 6 cross-references (`term:federalist-papers`, `term:vesting-clause`, `term:advice-and-consent`, `term:take-care-clause`, `term:unitary-executive`, `term:bully-pulpit`), touchstone `ambition-must-be-made-to-counteract-ambition`. Flesch-Kincaid grade 9.7.

Listening version: 5 sections, 8 key lines, 3 think-pauses with `[long pause]` plus the steel-man pause with `[pause 5s]` (left unanswered), one recall prompt ("Earlier I gave you three readings…"), the gather (four things), what is not settled, the pointer to lesson 2, and the close back at the opening page. 9.8 words a sentence on average; 18.1 silences per 1,000 words.

Assessment: 4 multiple choice (correct letters b, d, a, c; no correct choice is the longest) and 1 free response with a `socratic_seed` that sets grading criteria and four follow-up probes. q1 and q2 are transfer scenarios. No check question is reused.

### Validator and checker results

- App validator (`pnpm -s validate-lesson … 01-what-article-two-gives.mdx`): **0 errors, 0 warnings**.
- `check-lectures.mjs --pack presidency`: passes, no warnings for this script.
- `check-videos.mjs --pack presidency --all`: passes, no warnings for this script.
- `check-lecture-facts.mjs --pack presidency`: **0 flags** for this lecture.
- `check-lecture-facts.mjs --videos --pack presidency`: **0 flags** for this video.
- `check-mdx.mjs`: all 6 draft lessons in the folder compile and conform (this lesson included).
- No warnings kept.

### Perspectives and named holders

Frontmatter and tabs: Unitary executive, Congressional primacy, Pragmatic functionalism, in that order, applied to how to read the Vesting Clause. Each tab has the same four parts (who holds it, what it protects, its strongest argument, its evidence) with the same verbs ("argue(s)", "argued"). Tab lengths 160 / 157 / 148 words; lecture turns 157 / 175 / 162; video turns 21 / 22 / 23 words, each with a point of its own.

- **Unitary executive:** Hamilton (Pacificus No. I, 1793; Federalist 70 and 72); Calabresi and Prakash, 104 Yale L.J. 541 (1994), paraphrased per M6.5; Scalia dissenting in *Morrison* (1988), M6.4. Prakash's *The Living Presidency* (2020) is named as arguing that this power is narrow over war, lawmaking and treaties (brief §3, "who does not fit").
- **Congressional primacy:** Madison (Helvidius No. 1, 1793); Mortenson, 119 Colum. L. Rev. 1169 (2019), abstract quotations per M6.7, with the note that his target is foreign affairs, not removal; Black for the Court in *Youngstown* (1952), M6.6; the Necessary and Proper Clause text, M6.6.
- **Pragmatic functionalism:** Jackson concurring in *Youngstown* (1952), M1.32; Neustadt, *Presidential Power* (1960), M1.33 (four-word phrase quoted, the persuasion argument paraphrased); Kagan dissenting in *Seila Law* (2020), M6.8.
- **Attributed objections (lesson only):** Helvidius against the unitary reading (M1.26); Scalia, *Morrison* at 733, against balancing (M6.10); Jackson's "Pharaoh" line against both text-and-history readings (M1.32). The lecture leaves this paragraph out for length; its perspective turns are balanced without it.
- **Taft** appears as a complication, not as a member of a camp: his 1916 "no undefined residuum" (M1.29) beside his *Myers* opinion (M6.4), used to separate two questions, how far the executive power reaches and who directs those who exercise it.

### Claims not verified from `measures.md`, and what I did

- **Pierce Butler as "one delegate":** `measures.md` gives the letter (M1.18) but does not call Butler a delegate. The letter's own words ("greater than I was disposed to make them", "many of the members") and its place in Farrand's *Records of the Federal Convention* (S12) support it. Kept; flag for the editor.
- **"The political scientist Richard Neustadt":** the descriptor is not in `measures.md`; it is the existing `three-branches` lesson's wording, and S20 is a memorial essay in *PS: Political Science & Politics*. Kept.
- **"No clause creates the departments"** (table row on the Opinion Clause): derived from the text, which names "executive Departments" without creating them (M1.6), and M1.34, which says the First Congress created them.
- **The delegates' first names** (Wilson, Sherman, Randolph) are not in `measures.md`, so the lesson uses surnames only and quotes Madison's "Mr. WILSON". The delegate is never called "James"; the president is always "Woodrow Wilson".
- **Party labels:** `measures.md` gives none for Hamilton, Madison, Roosevelt, Taft or Wilson, so none are used. Lesson 1 has no use or abuse of a power to pair across parties; the 1793 and 1908 to 1916 pairs are set against each other as opposite readings. The four-questions figure sets up question 4 ("Have presidents of both parties used it the same way?") for lessons 2 to 5.
- **Avoided, per `measures.md`:** Neustadt's full sentence and the "power to persuade" dictum in quotation marks (paraphrased instead); the Truman "Do this! Do that!" remark; any claim that *The Outlook* is the earliest "bully pulpit"; the names of Washington's first secretaries; the August 1787 votes (the lesson says "at least three times"); the Department of Defense or War naming in §101.

### Facts taken from `notes/` rather than `measures.md`

None. Every fact is from `measures.md` (M1.1 to M1.36 and M6.4 to M6.10). For the perspectives I used items in the Lesson 6 section of `measures.md`, which the writers of lessons 4 and 6 will also draw on: Scalia and Taft (M6.4), Calabresi and Prakash and *The Living Presidency* (M6.5), Black and the Necessary and Proper Clause (M6.6), Mortenson (M6.7), Kagan in *Seila Law* (M6.8), Scalia at 733 (M6.10).

### Arithmetic of my own

- "Five years after those essays appeared": *The Federalist* Nos. 69 and 70 (March 1788) to Pacificus and Helvidius (1793).
- "More than a century later": 1793 to Roosevelt (1913) and Taft (1916).
- The DataBars figure plots M1.1 and M1.2 as given (2,245; 1,014; 376; 320). The caption's "2.2 times" and the prose's "five times as many" (15 departments against 3) are in `measures.md` already.

### Quotation handling

- Pacificus is quoted with the editors' bracket, "qu[a]lifications", as M1.25 prints it. The lecture paraphrases that sentence, because a narrator cannot read a bracket.
- In the lecture, Federalist 69's "FOUR years … HEREDITARY prince" line is paraphrased without quotation marks and in lower case, so the narrator does not read the capitals as letters. The lesson quotes it exactly, with "(The capitals are as printed.)"
- Sherman (M1.13) and Butler (M1.18) are quoted in part; the rest of each sentence is paraphrased.
- Punctuation sits outside a closing quotation mark wherever the source sentence continues, so that no quotation adds a comma or a period the source does not have.

### For the editor

- `pack.yaml` was not touched (per the brief). Its `version` needs the usual minor bump when the pack is merged.
- The lesson points to "Lesson 4" (removal; *Myers* is mentioned in one paragraph only) and "Lesson 6" (each reading's full case) by number, as `emergency-powers` does.

### Stage 4 fixes

Made December 7, 2026, after the adversarial review (`research/adversarial-review.md` and the four reports in `research/adversarial/`), against the corrected `measures.md`. Files changed: the lesson, lecture, video, assessment and `videos/_intro.md`. Nothing else was touched. This section supersedes the Stage 3 sections above where they differ: Prakash's *The Living Presidency* has left the unitary tab, Scalia's "ad hoc judgment" line is gone from this lesson, and the Butler flag is closed.

**Totals.** 36 findings touched these files: 4 Must Fix, 20 Should Fix and 12 Editor Judgment. All 4 Must Fix and all 20 Should Fix are fixed. One Should Fix (Hat 3 S5) is fixed in part, because its first-name half needs a fact `measures.md` does not have. All 12 Editor Judgment proposals are adopted, three of them with changed wording, for the reasons given below. Ruling 1 conflicted with one Hat 3 Must Fix proposal (M2, keep Scalia in Lesson 1). Ruling 7 settled it, as recorded below.

#### Hat 1 (partisan)

- **S1 (Should Fix).** Scalia's "This is not analysis; it is ad hoc judgment" was cut as the objection to the pragmatists. In its place is the reviewer's own proposal for Lesson 1, from M6.10: Calabresi and Prakash's reply to Lessig and Sunstein, who "give dispositive weight to an incomplete rendition of the relevant history over the legal text itself". It answers this lesson's question, text against history, where Scalia's line was about balancing tests. Lessig and Sunstein are introduced in a paraphrase of M6.9. The *Morrison* citation now cites p. 705 only.
- **S5 (Should Fix).** The bar label now reads "Article II: the listed powers and duties (Secs. 2 and 3)". The lesson's hook reads "how an article this short became that office". The lecture asks "How did 1,014 words become that?" The intro's key line is "How did a 1,014-word article become the modern presidency?", its narration says "the powers and duties it lists", and its first scene is retitled "1,014 words". The new sentence after the figure also says "every power and duty the article lists".
- **S6 (Should Fix).** "He even quoted Hamilton's own Federalist 75 back at him" is gone. The whole Federalist 75 sentence was cut, for balance and for length (M1.27 is no longer used). Pacificus is now quoted from "The general doctrine then of our constitution is". In the lecture, the echo "An absurdity, and a tyranny." was deleted, and Pacificus gets a landing line instead ("A general grant, with exceptions."). The objection to the unitary reading is no longer Helvidius's "tyranny". It is the title of Mortenson's article, "Article II Vests the Executive Power, Not the Royal Prerogative" (M6.7), so Madison's charge appears once. I used Mortenson's title rather than the reviewer's suggestion, Black, because Black's line is already the congressional tab's evidence.
- **S7 (Should Fix).** The Take Care sentence uses the reviewer's wording, in both the lesson and the lecture. It no longer opens with "Even", and the lecture's "[beat] Congress." is gone.
- **E1 (Editor Judgment).** Adopted. The checkpoint answer now gives Wilson's "safeguard against tyranny", then Hamilton "writing after the vote", then Randolph's loss, 7 states to 3. Butler stays.
- **E2 (Editor Judgment).** Adopted. In the lecture, each of the three turns now has an echo ("[beat] All of it." was added to the unitary turn) and a "One caution": Prakash for the unitary turn, Mortenson's target for the congressional turn, and Howell and Moe (M6.9) for the pragmatic turn. In the lesson, all three cautions moved out of the tabs into one paragraph after the replies, so no tab carries a caveat that the others lack.

#### Hat 2 (facts, lessons 1 to 3)

- **M-1 (Must Fix).** The q4 stem now reads "In 1916, after leaving the presidency, William Howard Taft denied …".
- **S-1 (Should Fix).** The Neutrality Proclamation is now cited to Founders Online (S15, `Washington/05-12-02-0371`), whose text the lesson quotes.
- **S-2 (Should Fix).** Roosevelt's "duty" now attaches to the president, in both the lesson and the lecture. The lecture also now says Roosevelt called every executive officer, not "a president", a steward.
- **S-3 (Should Fix).** The video now says Roosevelt and Taft "divided over how far the office reaches". The lesson's closing says the same ("over the office's reach").
- **S-4 (Should Fix).** The video now gives OPM's count with its date (October 2026) and all three exclusions.
- **S-5 (Should Fix).** The *Myers* quotation now ends "executive officers", with the period outside the quotation mark.
- **EJ-1 (Editor Judgment).** Butler's status is confirmed and the Stage 3 flag is closed. The Farrand citation now notes the commission (M1.18 as corrected).
- **EJ-8 (Editor Judgment).** "Sitting as a committee of the whole, the delegates approved a single executive" now appears in the lesson, the lecture and the video, and in the June 4 source citation. The lecture's gather says "The delegates chose one person".
- **EJ-9 (Editor Judgment).** Federalist 70 is now "printed in the New York Packet on March 18, 1788".
- **EJ-10 (Editor Judgment).** Adopted, through Hat 3 S9's rewrite of q4, which goes further.
- **EJ-11 (Editor Judgment).** The q2 stem now reads "grants that power and nothing beyond it". The explanation for (c) was changed to match.
- **EJ-20 (Editor Judgment).** The Federalist 51 date ("New York Packet, February 8, 1788") came from `notes/` and was dropped from the citation, which now reads "accessed December 2026", so the Stage 3 claim of no facts from `notes/` is now true. The punctuation claim is now true too, after S-5.
- **Dossier correction M6.8.** Kagan is now "dissenting in part" in *Seila Law* in the lesson body and the lecture. The frontmatter already said so.

#### Hat 2 (facts, lessons 4 to 6 and the intro)

- **SF21 (Should Fix).** The intro now reads "By the government's count for October 2026, about two million civilian employees work beneath it, not counting the Postal Service, the intelligence agencies or the military". The finding also named lesson line 120 and lecture line 14. The lesson's cold open now carries M1.36's full wording, and its later mention was cut. The lecture's cold open gives the dated count, and the office section keeps the exclusions.

#### Hat 3 (pedagogy)

- **M2 (Must Fix, pack-wide).** Its proposal to keep Scalia in Lesson 1 conflicts with Hat 1 S1 and ruling 1, which allows the line in Lesson 6 and at most once elsewhere. Hat 1 M1 keeps it in Lesson 5, where the pragmatic tab really proposes weighing. Under ruling 7 I chose the objection specific to this lesson (Hat 1 S1), which also meets M2's own aim of an objection tied to each lesson's question. Jackson's "not fixed but fluctuate" stays here as its first use in the pack.
- **M3 (Must Fix).** The 1952 justice is now "Justice Robert Jackson" at his first mention in the lecture, and in the lesson's tab as well. No file of this lesson mentions Justice Ketanji Brown Jackson.
- **M4 (Must Fix).** The intro now says "what does Article Two actually give the president?"
- **S2 (Should Fix).** *The Living Presidency* moved out of the unitary tab into the paragraph on writers who complicate each school. The lecture's caution uses the reviewer's wording.
- **S4 (Should Fix, pack-wide).** Row 4 of the four-questions figure now begins with the shared label, "One use from each party: …", and the lecture's list says the same. Rows 1 to 3 already began with "Where does it come from?", "Who can undo it?" and "How often has it been used?".
- **S5 (Should Fix), fixed in part.** `measures.md` gives neither the delegate's first name nor his state (M1.12 has "Mr. WILSON" only), so "James Wilson of Pennsylvania" was not added. Instead, the lesson now says "Woodrow Wilson" at both of his mentions, and the lecture introduces him as "a different Wilson from the delegate of 1787". **Dossier request:** if the editor wants the first name, add the delegate's name and state to M1.12.
- **S6 (Should Fix).** Article I's opening sentence is now quoted in the lesson ("Keep those two words, "herein granted", in mind"). In the lecture it is quoted at the Pacificus turn, followed by "Herein granted. Granted here, in the document itself." I left out the reviewer's "and no others", because that phrase is Pacificus's reading, not a definition.
- **S7 (Should Fix).** The challenge that repeated the Federalist 69 example was replaced, in both the lesson and the lecture, with the reviewer's treaty count: 64 of 100 present fails, 62 of 90 present clears. The arithmetic is mine: two-thirds of 100 needs 67 votes, and two-thirds of 90 needs 60. The bridge sentence is now "The strings are exact enough to settle a vote count."
- **S8 (Should Fix).** Choice c now reads "Who can undo it, since the Senate must consent to his messages", and the explanation was changed to match. The correct choice is not the longest (63 characters; the others are 66, 62 and 65).
- **S9 (Should Fix).** The q4 stem now asks "What does the lesson conclude …". The explanation for (a) now says the lesson does not rest on whether Taft changed his mind. Choice (b) is now "Myers settled how far the power reaches beyond Article II's list", a different near miss from the reviewer's ("*Myers* rested on a statute"). The lesson never says what *Myers* rested on, so an explanation of the reviewer's choice would need a fact the lesson does not have. Choice lengths are 69, 64, 67 (correct) and 71.
- **S10 (Should Fix).** In the lecture, "A residuum is a leftover. Taft denied that any leftover power sat behind the list." was added. *Myers* is now "which the fourth lecture takes up" and *Youngstown* "which the next lecture takes up". I wrote "takes up" rather than "opens with" because Lecture 4 is being edited at the same time. The departments aside was split into two sentences.
- **S11 (Should Fix).** The key line, and the gather, now read: "The first sentence asks how far power reaches, and who directs the officers."
- **S12 (Should Fix).** The intro's lesson scene now has one point for lesson 1, one for lessons 2 to 4 together, one for lesson 5 and one for lesson 6. Its key line shows the four questions: "Where from? Who undoes it? How often? Both parties?" In video 1, the "first sentence" scene has the points "Hamilton: a general grant of power", "Madison: the power to carry out laws" and "Roosevelt against Taft: how far it reaches". The narration now names Pacificus and Helvidius, so the hand-off point is earned.
- **E1 (Editor Judgment).** Adopted. The steel-man pause stays in Lecture 1. "That is a contested question, not a settled one." was cut, because the paragraph before it already says what the record cannot settle.
- **E2 (Editor Judgment).** Adopted. The proposal keeps the full steel-man in Lesson 1's q5, so nothing changes. I added one probe to the q5 seed: if the learner treats the pragmatic reading as the safe middle, ask where Howell and Moe's use of the same method leads.
- **E6 (Editor Judgment).** Adopted, with two changes of wording. The cold open now says "it never says whether a president may fire the officers he appoints". The brief's "says nothing about firing anyone" would overlook Section 4's removal of civil officers on impeachment. A sentence after the DataBars now reads the figure: "Choosing the officeholder took more words than every power and duty the article lists." That wording follows Hat 1 S5, not "everything the officeholder may do".
- **E7 (Editor Judgment).** Adopted. The flood stem now says "No statute says anything about such bridges, one way or the other", so it no longer echoes "forbid". The recall checkpoint now asks how Roosevelt and Taft carried the 1793 quarrel on, so the challenge tests what the restatement covered. The lecture's think-pause was changed to match.

#### Pack-wide rulings, checked

- **1.** The "ad hoc judgment" line is absent from all five files. "Fluctuate" appears once in the lesson and once in the lecture.
- **2.** Neither monarchy charge appears.
- **3.** No divided decision is narrated. In the tabs, the unitary camp quotes a dissent (Scalia in *Morrison*), the pragmatic camp quotes a dissent (Kagan in *Seila Law*), and the congressional camp quotes a majority (Black in *Youngstown*).
- **4.** Not applicable: it governs lessons 2 to 5. This lesson introduces the four questions, with the shared labels.
- **5.** Only Robert Jackson appears.
- **6.** The spoken text of the lecture, the video and the intro has no Roman numerals and no "§". The video points keep "Article II", since points are shown, not spoken.

#### Facts in the new text, and where they come from

All new facts are from the corrected `measures.md`:

- the committee of the whole: M1.16;
- Butler's commission: M1.18;
- Pacificus's fuller sentence: M1.25;
- Mortenson's title: M6.7;
- Kagan "dissenting in part": M6.8;
- Lessig and Sunstein, and Howell and Moe (*Relic*, 2016), paraphrased: M6.9, S130 and S133;
- Calabresi and Prakash's reply: M6.10;
- "unitary inside its sphere": M6.5.

Two facts are derived:

- "after leaving the presidency" in q4, from M1.29 (president 1909 to 1913, writing in 1916);
- "writing after the vote", from the dates in M1.16 and M1.19.

Two items were cut for length:

- the 287-word electoral-vote clause and the Twelfth Amendment (M1.2), with that source entry;
- the sentence "The word "Cabinet" appears nowhere".

Sources were added for Lessig and Sunstein (S130) and Howell and Moe (S133). The Howell and Moe citation says the paraphrase follows the publisher's description (Hat 2b SF18).

#### For the editor

- **Lesson 6.** Lesson 1 no longer carries Scalia's "ad hoc judgment", so Lesson 6 must not point back to Lesson 1 for it ("you met this in Lesson 1", as Hat 3 M2 suggested).
- **Jackson's "fluctuate".** Lesson 1 keeps it as the first of the two uses ruling 1 allows, so it can appear in one other lesson only.
- **Calabresi and Prakash on Lessig and Sunstein (M6.10).** This objection is now used here. Hat 1 S1 also offered it for Lesson 2, so check that it is not used twice.
- **Lecture pointers.** Lecture 1 now says that the next lecture takes up *Youngstown* and the fourth takes up *Myers*. Both are true of the current drafts; check them after the other fixes land.

#### Word counts and check results after the fixes

| Part | Count | Band |
| --- | --- | --- |
| Reading version, words of prose (validator) | 2,392 | 1,400 to 2,400 |
| Listening version, spoken words | 2,773 (116 percent of the prose; about 21 minutes) | 1,800 to 2,800 |
| Video, spoken words | 393 (5 scenes, 4 key lines, 15 points, 2 stops) | 180 to 420 |
| Intro, spoken words | 189 (3 scenes, 2 key lines, 8 points) | 90 to 220 |

- **Tab lengths:** 146, 149 and 151 words.
- **Lecture turns:** 177, 181 and 193 words, including each turn's caution and key line.
- **Video turns:** 21, 22 and 23 words.
- **Lesson structure:** 6 sections, 4 recall pairs, 6 links, Flesch-Kincaid grade 9.8.

Check results:

- App validator (`pnpm -s validate-lesson … 01-what-article-two-gives.mdx`): **0 errors, 0 warnings**.
- `check-lectures.mjs --pack presidency`: passes, with no warning for this script.
- `check-videos.mjs --pack presidency --all`: passes, with no warning for `01-what-article-two-gives.md` or `_intro.md`.
- `check-lecture-facts.mjs --pack presidency`: **0 flags** for this lecture. The flags it prints are all in lectures 2 to 6, which other fixers are editing.
- `check-lecture-facts.mjs --videos --pack presidency`: **0 flags** for this video and the intro. The one flag it prints is in video 2.
- `check-mdx.mjs`: all 6 draft lessons compile and conform.

## Review note: lesson 2, "How much can a president do with an executive order?"

Files: `lessons/02-executive-orders.mdx`, `lectures/02-executive-orders.md`, `videos/02-executive-orders.md`, `assessments/02-executive-orders.yaml`. Slug `executive-orders`. Written to lesson spec 1.1.0, December 7, 2026. AI-drafted (Claude Opus 5.5); not yet reviewed by a person.

### Lengths

- Reading version: 2,380 words of prose (validator count), Flesch-Kincaid grade 10.1, 6 `##` sections (5 plus the closing), 3 checks (3 recall pairs), 8 cross-reference links, 2 figures (a `DataBars` of single-year counts and a two-column table of the four questions), one `<PerspectiveTabs>`.
- Listening version: 2,557 spoken words, 107 percent of the lesson's prose, about 20 minutes; 9.5 words a sentence; 7 key lines; 4 think-pauses by the checker's count (the memorandum case, the statute-conflict case and a recall prompt, each answered, plus the unanswered steel-man pause); 17.6 silences per 1,000 words.
- Video: 362 spoken words, 6 scenes, 3 key lines, 9 points, 3 stops (`q1` after the scene on sources, `q2` after the counts, `q3` after the three ways to undo).
- Assessment: 4 multiple choice (correct letters c, b, d, a; the correct choice is never the longest) and 1 free response with a graded `socratic_seed`. Transfer items: q1 (a successor and a memorandum), q3 (an invented closure order).

### Checks run

- App validator, `pnpm -s validate-lesson ../bettercitizen-content/drafts/presidency 02-executive-orders.mdx`: 0 errors, 0 warnings.
- `check-lectures.mjs --pack presidency`: passes, no warnings listed for this script.
- `check-videos.mjs --pack presidency --all`: passes.
- `check-lecture-facts.mjs --pack presidency`: 0 places to look in this script.
- `check-lecture-facts.mjs --videos --pack presidency`: 0 places to look in this script.
- `check-mdx.mjs`: all lessons compile and conform.
- No warnings kept.

### Perspectives and named holders

Frontmatter and tabs: Unitary executive, Congressional primacy, Pragmatic functionalism, in that order, applied to how far a president may act alone when Congress has not acted. Each tab has the same four parts with the same verbs ("Who holds it", "What it protects", "argues", "points to"). Tab lengths: 150, 145 and 136 words.

- Unitary executive: Hamilton (Federalist 70; Pacificus No. I, 1793); Calabresi and Prakash (104 Yale L.J. 541, 1994); Calabresi and Yoo, *The Unitary Executive* (2008); EO 14215 (2025). Its limit is stated from its own camp: Prakash, *The Living Presidency* (2020), narrow over war, lawmaking and treaties (brief §3, "who does not fit").
- Congressional primacy: Madison (Helvidius No. 1, 1793); Black for the Court in *Youngstown*; Mortenson (119 Colum. L. Rev. 1169, 2019); Schlesinger, *The Imperial Presidency* (1973); Brandeis dissenting in *Myers* for what it protects.
- Pragmatic functionalism: Jackson concurring in *Youngstown*; Kagan, "Presidential Administration" (2001); Howell and Moe, *Relic* (2016), flagged as reaching a pro-presidential conclusion by this method (brief §3).
- Attributed objections, one against each camp from another: Madison (Helvidius) against the unitary reading; Jackson ("practice will integrate…") against primacy; Scalia dissenting in *Morrison* ("This is not analysis; it is ad hoc judgment.") against the pragmatists.
- Jackson's three categories are named in one sentence, paraphrased with no quotation marks, and pointed to *The three branches* and *Emergency Powers*.

### Pairing across parties

- Heavy use: Roosevelt (D), 3,726 by term; Trump (R), 225 in 2025, stated as the most since 1942 with the comparison figures (77, 55, 54, 39; about 290 in 1942; 440 a year in FDR's first term) and no adjectives.
- Revocations: Trump's 111 by April 16, 2025 and Biden's 76 in 2021.
- Civil-rights orders: Truman's EO 9981 (D) and Eisenhower's EO 10730 (R).
- Struck or held unlawful in court: Truman's EO 10340 and the 2022 loan plan (D); the DACA rescission and EO 14160 (R). Upheld: Proclamation 9645 (R); `measures.md` has no matching Democratic order upheld by the Court, so none is given.
- Undone by Congress: EO 12806 (R, 1993) and EO 13492's closure (D, FY2011 law).
- Undone by a successor: EO 11246 (Johnson, D, revoked by Trump, R); EO 13492 §3 (Obama, D, revoked by Trump, R); the Mexico City policy in both directions.
- EO 9066 (Roosevelt, D) is the brief's dark chapter. The lesson gives no adjective of its own: the National Archives' "incarceration", Ford's (R) Proclamation 4417, and the Court's 2018 words on *Korematsu* carry it.

### Facts taken from `notes/` rather than `measures.md`

1. Jackson's three categories (height / uncertain / weakest), paraphrased: `notes/05-argument.md` §3(d) (343 U.S. at 635–638), and as taught in `emergency-powers` lesson 2 and `three-branches` lesson 2. No quotation marks used.
2. *Korematsu* described as "the wartime case that arose under the order": `notes/02a` §A3 ("On EO 9066's case"). `measures.md` M2.15 gives the quotation but not the link to EO 9066.
3. "The Trump administration's 2017 rescission" of DACA: `measures.md` M2.19 says "the 2017 rescission" without naming the administration; the attribution is from `notes/02a` §A3 (neutrality pairs) and brief §6.
4. Justice Black "writing for the Court" in *Youngstown*: `notes/02a` §A3 ("Black for the Court") and `notes/05` §2(a).
5. The 1942 count of about 290 is from the National Archives' disposition tables (`notes/02a` §A2); `measures.md` M2.6 gives the figure. The figure's source line names the tables.

### Claims I could not verify from `measures.md`, and what I did

- Reagan's 1984 announcement: written "In 1984 President Reagan announced", as `measures.md` instructs; no month and no text.
- The brief's cold open says "one policy, seven presidents". Reagan plus six reversals is seven steps by six different men (Trump twice), so the lesson says "six changes of party in the White House, six reversals" and does not count presidents.
- Whether the Guantánamo funding bans were renewed after FY2011: not said; the lesson says "that year's funds".
- Why EO 9981 is listed as revoked in 1962: not mentioned.
- FDR's 1933 count: not used; only "most in any president's first year since Roosevelt" and the first-term average, as M2.6 allows.
- Descriptors dropped because `measures.md` does not give them: "historian" for Schlesinger, "political scientists" for Howell and Moe, Jackson's first name, and that Kagan wrote before joining the Court. "Legal scholar" is used only for authors of the law-review articles cited.
- "Within days of an inauguration" follows the brief's wording (the memoranda are dated January 22 to 28).

### Arithmetic of my own

- Six reversals: 1993, 2001, 2009, 2017, 2021, 2025.
- "Thirty-four years to the day": February 19, 1942 to February 19, 1976.
- "The year before" (lecture): EO 12806, May 1992; Pub. L. 103-43, June 10, 1993.
- EO 14215 called "President Trump's": its number falls in 2025's range, EO 14147 to 14371 (M2.6), and M6.4 dates it February 18, 2025.
- The figure note "the last year above 225" for 1942: from M2.6, no calendar year from 1943 to 2024 reached 225.
- 2.9 times (225 ÷ 77) is `measures.md`'s own figure.

### For the editor

- Lesson 3 owns the veto, signing statements and impoundment. This lesson only says that Congress acts by a law needing both chambers and the president's signature or a veto override, and quotes the Appropriations Clause in the hand-off to lesson 3.
- Left out to stay under 2,400 words, all available in `measures.md` if an editor wants them: the 1907 numbering, the January 2025 pace (46 orders in twelve days), EO 14440, the full Pacificus sentence, and *Regents*' "We do not decide whether DACA or its rescission are sound policies."

### Stage 4 fixes

Made December 7, 2026, after the adversarial review (`adversarial-review.md` and the four reports in `adversarial/`). This section supersedes the lengths, perspective details and check results above where they differ. Only the four lesson files and this note were edited.

#### Hat 1 (partisan)

- **S1** (Scalia recycled). Fixed. Scalia's "ad hoc judgment" is gone from the lesson, lecture and `Morrison` source. The objection to the pragmatists is now Chief Justice Roberts in *Seila Law* (M6.4, at 224): the Constitution's strategy is to "divide power everywhere except for the Presidency". It answers the pragmatic tab's own strongest argument ("shares powers more than it separates them") and keeps the rotation in which each camp objects once and is objected to once. Not Hat 1's options: Calabresi and Prakash's line attacks Lessig and Sunstein's history, which brief §3 says supports congressional primacy, so it misfires against the pragmatists; Thomas in *Cook* is about the Fed and is Lesson 6's. *Seila Law* added to `sources:`.
- **S8** (tab values). Fixed. Unitary "What it protects" is now Hamilton's "tends to conceal faults and destroy responsibility" (M1.19); EO 14215 moved to "Its evidence" as an order that acts on the theory, without "President Trump's". Congressional "What it protects" is now Black in *Youngstown* at 589, "entrusted the lawmaking power to the Congress alone in both good and bad times" (M6.6). Brandeis's "autocracy" line is gone. His "not to promote efficiency but to preclude the exercise of arbitrary power" (M6.6) is now the objection to the unitary camp. It answers "energy" directly, and it replaces Madison's recycled "natural province" line (Hat 3 M2).
- **S10** (lecture lists only the two lowest Democratic totals; video ratio). Fixed. The lesson and lecture give the range of recent term totals, Reagan's 381 down to Biden's 162, with both Trump terms (220, 294). Every recent total falls inside that range, and the range has a Republican at the top and a Democrat at the bottom. The video drops "2.9 times" and adds Roosevelt's first-term 440 a year.
- **S11** (rubric probes only the unitary answer). Fixed. q5's seed now presses all three camps: the contractor question for the unitary camp; EO 9981 against "nothing to execute" for congressional primacy; and for the pragmatists, how Congress's silence should be read and what keeps that reading from becoming a judge's own policy choice. Scalia is not used, because of ruling 1. A party-reversal probe is added.
- **E2** (caveats uneven). Adopted. Neither caveat is now inside a tab. A new paragraph after the objections names the two holders who fit no single tab: Prakash's *The Living Presidency* and Howell and Moe. The lecture drops both caveated holders.
- **E3** (Korematsu without the dissent). Adopted: "the Court's majority wrote". The dissent's comparison is not in `measures.md`.
- **E4** ("both parties hold a record"). Adopted. The lesson sentence is cut. The key line is now "Roosevelt signed the most orders. 2025 had the most in a year since 1942." The gather becomes "Read a count against the right comparison."
- **E17**. Kept. EO 9066 stays paired with Nixon's chapters elsewhere.

#### Hat 2 (facts, lessons 1–3)

- **M-3**. Fixed: "children born in the United States to parents…". The lecture now states the holding the same way.
- **S-6**. Fixed: the caption now reads "first calendar year in office (from January 20)".
- **S-7**. Fixed. The National Archives 1942 disposition table is added to `sources:` (the URL from `notes/02a` §A2, HTTP 200 in `scripts/url-status.txt`).
- **S-8**. Fixed: "replaced, first by EO 13780 and then by Proclamation 9645".
- **S-9**. Fixed: "concurred in the judgment on statutory grounds … and dissented in part". The lecture adds "He also dissented in part."
- **S-10**, plus Hat 2 (4–6) **SF11**. Fixed: "Granting the government partial stays, the Court said such injunctions 'likely exceed the equitable authority that Congress has granted to federal courts.'" This is the opinion's wording, per corrected M2.17.
- **S-11**. Fixed. The closing now says courts, Congress and successors have each "acted against" orders, with no claim that Congress undid EO 13492. The video says "blocking". The checkpoint answer says "void it by law or bar the money".
- **S-12**. Fixed. q2(d) now reads "every earlier president's total for a full term", and the explanation notes that 225 does exceed Biden's 162 and Trump's 220.
- **S-13**. Fixed. The lecture now says "By the American Presidency Project's count … 111 earlier presidential orders".
- **S-14**. Fixed: "Relic (Basic Books, 2016), Open Library record".
- **S-15**. Fixed: the three periods now sit outside the quotation marks. Against the saved sources I also moved four more that the source continues past: the Take Care Clause, "§1182(f)", Kavanaugh's "federal statute", and "general applicability and legal effect". The same fixes are made in the lecture.
- **EJ-2**. Adopted: "the wartime case that arose from exclusions under the order".
- **EJ-3, EJ-4, EJ-5**. No change needed.
- Guantánamo spelling: this lesson keeps `measures.md`'s "Guantánamo". Lesson 3's paraphrase uses "Guantanamo".

#### Hat 3 (pedagogy)

- **M1** (four questions). Fixed.
  - The lecture now asks the four questions as a set once, just before the gather.
  - The lesson introduces the figure ("Put the order to the pack's four questions…") and reads it afterward.
  - The prose answers all four: source in section 1, counts in section 2, each party in section 3, undoers in section 4.
  - The video's closing scene adds the point "Four questions, answered in a table".
  - q5 now opens by putting the four questions to a new order.
- **M2** (recycled objections). Fixed, for the Scalia, Madison and Jackson "fluctuate" lines.
  - Scalia and Madison: see Hat 1 S1 and S8.
  - The pragmatic tab now quotes Jackson's "enjoins upon its branches separateness but interdependence, autonomy but reciprocity" (M1.32), not "not fixed but fluctuate". That keeps Lesson 2 out of ruling 1's two allowed uses, which Lessons 1 and 6 are the natural homes for.
  - Declined: Hat 3's own rewrite. Brandeis's "autocracy" is the charged line Hat 1 S8 asks to remove. The *Youngstown* majority's rule would have congressional primacy object twice and the unitary camp never, which is Hat 1's structural complaint. Robert Jackson also joined that judgment, so it does not divide the camps.
- **M3**. Fixed. "Justice Robert Jackson" is used at first mention in the lesson and lecture, and in the QuickCheck explanation and q5 seed. Lesson 2 never names Justice Ketanji Brown Jackson.
- **M4**. Nothing to fix: no Roman numerals are spoken in lecture 2 or video 2. The on-screen point "Article II" stays, as Hat 3 allows.
- **S2**. Fixed: Prakash moved out of the tab into the new paragraph after the objections, and cut from the lecture.
- **S3**. Fixed: the universal injunction is defined, using the *CASA* opinion's own description (slip op. 1), and the paragraph says what *CASA* narrowed.
- **S4**. Already met: the four labels match the pack set.
- **S13**. Fixed. Truman, Eisenhower, Washington, Lincoln and the Clinton, Bush and Obama totals are cut from the lesson's count paragraph, which now has 6 counts instead of 13. The lecture now gives 6 numbers there instead of 9, and the key line changed. I kept a Republican-to-Democrat range rather than Hat 3's Obama/Biden/Trump list, because Hat 1 S10 shows that list tilts. q2's explanation now uses only the lesson's figures.
- **S14**. Fixed: "(CRS)".
- **S15**. Fixed.
  - The paragraph opens "Not every presidential action that reaches court is an order."
  - DACA is glossed as "a policy deferring deportation for some people brought to the United States as children". The memo's own text says "deferred action" and preventing removal.
  - "Arbitrary and capricious" is glossed as "the department had not adequately explained its decision". The *Regents* syllabus says Duke "failed to supply the requisite 'reasoned analysis'".
  - The same changes are made in the lecture.
- **S16**. Fixed: the figure is now introduced and read.
- **S17**. Fixed: "Four lawyers"; c reworded to "First see what Congress has done on federal buying, then decide"; d is now the Federalist 70 near miss. Lengths are 52, 54, 63 and 67, so the correct answer is not the longest.
- **S18**. Fixed.
  - q3 now uses Hat 3's headquarters-move case with "Override the order by a two-thirds vote in each chamber" as (b).
  - (d) now matches the lesson: "Bar funds for the move in an enacted law, such as a defense bill". This also resolves Hat 3's note to Hat 2.
  - q4(a) now reads "Truman's seizure of the steel mills in April 1952".
- **S19**. Fixed: "the government's official daily journal" (added to the lesson too, for parity), and "when hostilities ended".
- **E1**. Adopted for this lecture. The steel-man now reads "What is its best case, and which piece of evidence from this lecture would it lean on hardest?" The stock sentence is replaced by "Youngstown settled where an order's power must come from. It did not settle the middle case."
- **E2**. Adopted. q5 leads with the four questions applied to a new order, and the steel-man is dropped from the assessment (the lecture keeps the spec's one steel-man pause). q5's expected match is EO 11246 on federal contractors, revoked by EO 14173, a cross-party pair already in the lesson.
- **E3**. Adopted for q2: the correct answer is no longer the shortest by a wide margin (57 against 53, 61 and 63). No new "not settled" trap item was added. The new count QuickCheck's answer is not a hedged option.
- **E8**. Adopted. A QuickCheck on what order counts leave out (memoranda) now follows the count section. The first QuickCheck's bridge no longer states its answer.
- **E12**. Adopted: the lecture says "an order", not "Executive Order 9066", and the challenge asks "and why, on this lesson's test?".
- **E14**. Adopted: the lecture says "nearly three times", and the video drops the ratio. The reading version and q2's explanation keep 2.9.

#### Declined, in whole or part

- Hat 3 M2's specific rewrite and Hat 1 S1's specific options. The reasons are above, and the problem each named is fixed.
- Hat 3 S13's three-president list in the lesson and lecture, for Hat 1 S10's reason, as above.
- Ruling 3 cannot be fully met inside `measures.md`. Lesson 2 narrates six divided decisions (*Youngstown*, *Hawaii*, *CASA*, *Barbara*, *Nebraska*, *Regents*), and the dossier quotes none of their dissents. The lesson quotes each holding or rule, not a majority's rhetoric. The one rhetorical majority line (Korematsu) is now attributed to "the Court's majority". Kavanaugh's line in *Barbara* comes from the opinion that also dissented in part. Quoting dissents at matching length needs a dossier change (below).

#### For the dossier (I did not edit `measures.md`)

- **M2.6:** add the 1942 disposition-table URL, `https://www.archives.gov/federal-register/executive-orders/1942.html`, as a source.
- **M2.17:** add the opinion's description of universal injunctions: "district courts asserting the power to prohibit enforcement of a law or policy against anyone".
- **M2.19:** add the DACA memo's "deferred action" and the *Regents* syllabus's "reasoned analysis", which support the two glosses.
- **Ruling 5:** M1.32 should say "Justice Robert Jackson".
- **Ruling 3:** if the editor wants it met, add dissent text for lesson 2's divided cases, starting with the *Trump v. Hawaii* dissent's Korematsu comparison (Hat 1 E3).

#### For the editor

- Brandeis's "not to promote efficiency…" now appears in Lessons 2, 4 and 6, and "conceal faults" in Lessons 1 and 2. Neither is capped by ruling 1, but you may want to vary them.
- The reading version is at 2,380 of 2,400 words, so any later addition needs a matching cut.

#### Lengths after the fixes

- **Reading:** 2,380 words of prose (validator), grade 10.4, 6 sections, 4 checks (3 recall pairs plus the new count QuickCheck), 8 links. Tabs are 144, 144 and 140 words.
- **Listening:** 2,724 spoken words, 114 percent of the prose, about 21 minutes, 9.6 words a sentence, 7 key lines, 4 think-pauses, 18.4 silences per 1,000 words.
- **Video:** 375 spoken words, 6 scenes, 3 key lines, 11 points, 3 stops.
- **Assessment:** 4 multiple choice (correct c, b, d, a; none is the longest choice) and 1 free response.

#### Checks after the fixes

- `validate-lesson … 02-executive-orders.mdx`: 0 errors, 0 warnings.
- `check-lectures.mjs --pack presidency`: passes, and there are no warnings for this script.
- `check-videos.mjs --pack presidency --all`: passes.
- `check-lecture-facts.mjs --pack presidency` and `check-lecture-facts.mjs --videos --pack presidency`: 0 places to look in this lesson's scripts.
- `check-mdx.mjs`: all six lessons compile and conform.

## 03 · How does a president fight Congress over laws and money?

Written by the lesson writer; this note was compiled by the editor-side session from the files and the checks, because the writer's run ended (a network failure) before it wrote its own note. The files themselves were complete.

- **Validator (December 7, 2026):** 0 errors, 0 warnings. Reading 2,385 words of prose, 6 sections, 2 recall pairs, 2 figures, 7 links. Listening 2,627 spoken words (about 20 minutes), 7 key lines, 4 think-pauses. Video 386 spoken words, 6 scenes, 3 stops. Assessment 4 multiple choice and 1 free response.
- **Checkers:** check-lectures, check-videos, check-mdx pass; lecture-facts and video-facts flag nothing.
- **Perspectives and named holders:** Unitary executive (Vought, Paoletta and Shapiro); Congressional primacy (GAO, Rehnquist's 1969 OLC memo, Kavanaugh in *In re Aiken County*); Pragmatic functionalism (Jackson in *Youngstown*, Kagan dissenting in *Seila Law*, Cameron). Tab lengths about 125, 123 and 140 words.
- **For the reviewers to check:** that every quotation matches `measures.md` M3; that the pragmatic tab's use of Rehnquist's "permits but does not require" is attributed fairly (the same memo is the congressional-primacy tab's evidence); that the unitary tab's "let the August withholding stand for now" describes the September 26, 2025 stay accurately (it rested on who may sue, not the merits); and whether any fact came from `notes/` rather than `measures.md`. The writer's own list of such facts was not recorded.

### Stage 4 fixes

December 7, 2026. Every finding in the four reports that touches the lesson, lecture, video or assessment of lesson 3 is listed below by report and ID, with what was done. Default under ruling 8: Editor Judgment proposals adopted unless a reason is given.

#### Hat 1 (`adversarial/hat1-partisan.md`)

- **M3, fixed.** The unitary tab is rebuilt on the camp's spending holders and its own arguments. Who holds it: Mark Paoletta and Daniel Shapiro (2024), "on spending"; Vought, at his confirmation hearing, said he agreed the Act is unconstitutional (paraphrased). Strongest argument: Paoletta and Shapiro's "Since the Founding, it has been understood that Article II vests the President with authority to decline to spend the full amount of an appropriated fund" and their "ceiling … not a floor". Evidence: Jefferson's gunboat money and the years before 1974, with Paoletta's 2021 testimony, "The ICA overthrew 200 years of how the executive and legislative branches worked together." "The Nixon-era withholdings" and the 2025 stay are gone from the camp's evidence. Vought's own sentence now serves as the objection to the pragmatists' 1974 bargain (see Hat 1 S1). The lecture follows the tab, and the video says "as Mark Paoletta and Daniel Shapiro make it". **Declined in part:** the proposed sentence "Not every unitarian accepts an impoundment power; Rehnquist's 1969 memo … rejected one." No source in the dossier or notes calls Rehnquist a unitarian. "On spending," limits the tab's scope instead.
- **S1, fixed.** Scalia's "ad hoc judgment" is gone from the lesson, the lecture and the q5 seed. The objection to the pragmatists is Vought's "The President ran on a notion that the Impoundment Control Act is unconstitutional. I agree with that."
- **S4 (pack-wide, quote both sides alike), applied to the 2025 stay.** The majority's sentence is quoted whole (M3.26) and Kagan's at similar length ("is to allow the Executive to cease obligating $4 billion … intended recipients"), in both the lesson and the lecture. The video now quotes neither side.
- **S12, fixed.** "GAO has ruled on holds by both parties' administrations" (lesson and lecture).
- **S13, fixed.** "The first was the Act's own procedure" (lesson and lecture).
- **S14, fixed by removal.** The panel's "14 decisions, 9 violations" count is gone, and it was not moved to prose. Reasons: the dossier has no comparison count for earlier administrations, and the prose sat at the 2,400-word cap. The GAO table and the OMB May 2025 letter are no longer cited in the frontmatter.
- **S15, fixed.** The video gives both sides: "The Solicitor General answers that it follows from the Act's timing and from the deadlines Congress itself sets." That is a paraphrase of both halves of M3.24.
- **E5, adopted.** "Presidents have also held back money a law provides, a practice whose lawfulness is still argued." The lecture has "Whether they may is still argued."
- **E6, adopted** as proposed: "What that shows is disputed", and the Congressional Research Service is introduced as "Congress's research arm". "Presidents have left money unspent since the early republic" is cut.
- **E7, adopted in part.** The majority is quoted whole, and "That same day" is gone: each 2026 event now carries its own date, with no linking words. **Declined:** giving "the administration's stated basis" for the September 2026 message. Notes §10 says the message itself "states no legal theory". The Solicitor General's 2025 reasoning stays in the lesson as the government's position.
- **E8, moot.** The "admission" sentence is gone, because the objection to congressional primacy is now Kavanaugh's footnote 3 (see Hat 3 M2).
- **E17, kept.** The Nixon paragraph stays.

#### Hat 2 (`adversarial/hat2-facts-1-3.md`)

- **M-2, fixed.** The Humphrey quotation is gone. The lesson now says: "Political estimates of the money withheld ran from more than $10 billion to $18 billion, about 5 to 10 percent of fiscal 1971 outlays" (M3.16, corrected). This also fixes S-18.
- **M-4, fixed.** The congressional tab and the lecture read: "Kavanaugh, who wrote that when a president has policy reasons for spending less, 'even the President does not have unilateral authority to refuse to spend the funds.'" Footnote 3 (M3.30, corrected) is quoted whole as the objection to congressional primacy, and the q5 seed probes it.
- **S-16, fixed.** The Solicitor General's sentence is quoted whole in the lesson and the lecture. The lecture adds "Listen for the two halves" and the echo "The president's timing, and Congress's own deadline."
- **S-17, fixed.** "the House voted 221 to 206 to override, short of two-thirds, so the veto stood" (lesson and lecture).
- **S-18, fixed** (see M-2).
- **S-19, fixed.** The injunction "covered about $4 billion of those funds" (lesson and lecture).
- **S-20, fixed.** The unitary evidence is rebuilt (see Hat 1 M3). The stay no longer appears as the camp's evidence.
- **S-21, fixed.** The closing section reads: "Interim, and now spent: the stay of September 26, 2025, which decided no merits." The stay section says it was to last until the appeal was decided, and that the appeal was dropped on February 18, 2026.
- **S-22, fixed.** The video and the q4 explanation now read "no court has held the Act unconstitutional" and "on the merits".
- **S-23, fixed.** The checkpoint now ends: "no court has decided it on the merits."
- **S-24, fixed.** The video no longer gives Vought the "ceiling" line.
- **S-25, fixed.** The video's pragmatic line now reads "following Justice Robert Jackson's method". Kagan is out of the pragmatic tab (see EJ-12).
- **S-26, fixed.** The lecture and the video both say "If Congress's adjournment prevents the president from returning the bill".
- **S-27, fixed.** The q2 stem adds "the adjournment prevents the president from returning the bill", and the explanation says so.
- **S-28, fixed.** The comma is moved outside the Art. I §7 quotation. The *Seila Law* source left the frontmatter along with Kagan's *Seila Law* line. *Morrison* left with Scalia, and the Bank veto source left with the Bank veto.
- **EJ-6, adopted by removal.** The pragmatic tab no longer quotes "permits but does not require". The line appears once, in the Nixon paragraph, attributed to Rehnquist, and again in the q5 seed.
- **EJ-7, answered.** Facts taken from `notes/` rather than `measures.md`, and descriptors found in neither, as the files now stand:
  - Order of September 26, 2025: "reflected its preliminary view" (order, p. 1; notes 02b §8d).
  - *The Pocket Veto Case* date, May 27, 1929 (frontmatter; notes 02a).
  - B-330828's "data as of February 28, 2020" (frontmatter).
  - The OMB figures $7,903 million and $1,070 million (frontmatter; notes 02b §8b).
  - The California complaint's case number and URL (frontmatter; notes 02b §9; EJ-14).
  - Paoletta and Shapiro's "Since the Founding, it has been understood that Article II vests the President with authority to decline to spend the full amount of an appropriated fund." Notes 02b §10; checked against `src/cra-paoletta-impoundment/cra-page.txt` l. 72.
  - Paoletta's 2021 testimony, "The ICA overthrew 200 years of how the executive and legislative branches worked together." Notes 02b §10; checked against `src/chrg-117hhrg44771/h.txt` l. 676.
  - The Senate table's footnote 1, which records disputed intra-session pocket vetoes (notes 02a B2). It is the basis for "apart from disputes over which adjournments allow a pocket veto".
  - Descriptors in neither file: "the political scientist Charles Cameron" (EJ-15); "the Solicitor General, the government's lawyer in the Supreme Court"; the Congressional Research Service as "Congress's research arm"; Justice Robert Jackson's concurrence "measured a president's power by where Congress stood", a paraphrase of M1.32's "fluctuate, depending upon their disjunction or conjunction with those of Congress".
- **EJ-12, adopted.** Kagan's *Seila Law* line is out of the pragmatic tab. Her one opinion on point, the 2025 dissent, is quoted in the stay account.
- **EJ-13, adopted by removal.** The Bank veto sentence and its unsourced lead-in, "A veto needs no constitutional reason", are cut. Hat 3 E5 asked for the same cut.
- **EJ-14, disclosed** above.
- **EJ-15, disclosed** above. The descriptor stays: it is accurate, and LECTURES.md asks that people be introduced by what they are.
- **EJ-16, adopted** (see S-20).
- **EJ-17, adopted.** "The veto's answers are settled, apart from disputes over which adjournments allow a pocket veto." The Senate source citation now names footnote 1.
- **EJ-18, adopted.** "the House voted 248 to 177 and 236 to 188 in favor of overriding them" in the lesson and the video. The lecture has "248 members vote to override, and 177 vote no", and the q1 explanation follows suit.
- **EJ-19, adopted.** q4 (a) now reads "It was an interim stay on whether the grantees could bring this suit, not a merits ruling", and the lesson says "the stay turned on whether the grantees could sue under that law". The distractors were lengthened so the right answer is not the longest choice.
- **Cross-lesson spelling, fixed.** "Guantánamo" outside quotations, to match lesson 2.

#### Hat 3 (`adversarial/hat3-pedagogy.md`)

- **M1, fixed.** The lecture asks the four questions as a set once, just before the gather, and answers them for the veto and for withholding using only facts from the lecture. q5 asks for the four questions for withholding, and the seed adds the grading line ("Does the answer put all four questions to the power, with a dated count and a matched pair?"). The video's last scene adds the point "Four questions: in the lesson's figure".
- **M2, fixed, with one departure.** Scalia's line and Jackson's "fluctuate" are gone from the lesson and the lecture. The objections now come from this lesson's own material: Rehnquist against the unitary answer, Kavanaugh's footnote 3 against congressional primacy, and Vought against the pragmatists' bargain. **Departure:** both reviewers proposed Rehnquist's second sentence as the objection to congressional primacy. I used Kavanaugh's footnote 3 instead, for three reasons: it gives three objections from three different people; it is the passage Hat 2 M-4 asked the lesson to stop hiding; and it removes the "admission" framing Hat 1 E8 flagged. Rehnquist's second sentence stays in the Nixon paragraph and in the q5 seed.
- **M3, fixed.** "Justice Robert Jackson" appears in the lesson tab, the lecture, the video and the seed. None of the files names Justice Ketanji Brown Jackson: the 2025 dissenters are "the three dissenters".
- **M4, checked.** Lecture 3 and video 3 contain no Roman numerals. Paoletta and Shapiro's sentence containing "Article II" is paraphrased in the lecture with "Article Two", so the narrator never reads the numeral.
- **S4, fixed.** Each tab now gives each label its own paragraph. The figure uses the standard four labels: "Where does it come from?", "Who can undo it?", "How often has it been used?", "One use from each party."
- **S20, fixed.** The lesson now explains "often called the ICA" and "a rescission, a cancellation of money already appropriated".
- **S21, fixed.** The lesson adds "In other words, the stay turned on whether the grantees could sue under that law, not on whether the withholding was lawful." The lecture adds "Put another way, the order was about whether the grantees could sue under that law."
- **S22, fixed by removal** (see Hat 1 S14).
- **S23, fixed.** "Its opening section neither asserts nor concedes either branch's constitutional powers."
- **S24, fixed:**
  - The lecture gives only "about 284". **Declined:** the proposed "Neither override came close", which is a characterization the lesson does not make.
  - "about 7 percent of the regular vetoes, the ones returned to Congress" (also E14).
  - "This time, both houses overrode him", in place of the proposed "by wide margins". The lesson also dropped the tallies, for length.
  - The Rehnquist sentence is split in two, and "on the same page" is gone.
  - The Solicitor General is glossed as "the government's lawyer in the Supreme Court".
  - The injunction is glossed as "a lower court's order".
- **S25, fixed:**
  - "Now look at what the order did not do".
  - The key line is now "The 2025 stay was interim. It did not decide whether pocket rescissions are lawful." (lecture, gather and video).
  - The objections use names, not ordinals.
  - The recall now asks "what it ruled out", answered "A president cannot enact, amend or repeal a statute on his own."
- **S26, fixed.** The video spells out "The Government Accountability Office, GAO". The point now reads "Pocket rescission: money expires before a vote".
- **E1, adopted.** The steel-man pause now asks "Pick the side you find least convincing. Which piece of this evidence would it lean on hardest?" The stock sentence "That is a contested question, not a settled one" is cut.
- **E2, adopted.** q5 is now a transfer task: a new case (a $300 million rail grant withheld in March for a policy reason, with no special message). The learner answers the four questions for withholding, then says how each position would judge the case and what would change their own mind.
- **E3, adopted for this lesson.** q3 (c) is now a "not settled" trap ("Unclear until a court rules on whether the Act is valid"), and the explanation says the 45-day rule is settled text.
- **E5, adopted in part.** Tyler's first override and the Bank veto are cut. **Declined:** cutting *The Pocket Veto Case*. The end-of-session rule needs its source, and q2 rests on it.
- **E9, adopted in part.** The bill names are out of the lecture's cold open, and out of the lesson's, for length. The pragmatic holders are rebuilt around who argues this question: Robert Jackson's method, the *Train* Court as the model on money, and Cameron. **Declined:** the brief's handles, "a water pipeline in Colorado and a land bill in Florida". Neither `measures.md` nor the notes state them.
- **E14, adopted** ("about 7 percent").
- **Noted for Hat 2, fixed.** "On the same page" is out of the lecture (S24).

#### Pack-wide rulings

- **1.** Scalia's line appears 0 times in lesson 3's files, and Jackson's "fluctuate" 0 times.
- **2.** Not applicable.
- **3.** Applied to the stay (see Hat 1 S4).
- **4.** The lecture asks the four questions as a set once. The figure answers them for the veto and for withholding, and the prose covers each answer.
- **5.** Applied (see Hat 3 M3).
- **6.** Applied: "Article One", "section seven" and "Article Two" in the lecture.
- **9.** Every fact is in the corrected `measures.md` or disclosed under EJ-7 above. The lecture, video and assessment use only the lesson's facts, and both fact checkers flag nothing.

#### Cut for the 2,400-word cap

The added text came to about 370 words: whole quotations, definitions, the stay's term and the rebuilt tabs. These items were cut to make room:

- Tyler's first override (1845) and Jackson's Bank veto, both from the brief's "Covers" list.
- The 1,533 / 1,066 split.
- The Trump override tallies (322 to 87, 81 to 13).
- *Clinton*'s first quotation ("The constitutional return is of the entire bill…").
- The *Train* dollar figures.
- The Rescissions Act's $7.9 billion / $1.1 billion breakdown, now "most of it foreign assistance"; the OMB source stays in the frontmatter.
- "reports withholdings no one reported".
- The CRS attribution for the two forms of a veto threat; the source stays in the frontmatter.
- The bill names in the cold open.
- The pointer to *The three branches*.

#### Dossier changes this lesson needs (not made; `measures.md` was not edited)

- M3.29: add Paoletta and Shapiro's "Since the Founding…" sentence and Paoletta's 2021 "The ICA overthrew 200 years…". Both are verbatim in notes §10 and were checked against the saved sources. Notes §4 also has their answer to Rehnquist ("based solely in ipse dixit"), which was not used.
- M3.2 or M3.5: add the Senate table's footnote 1 on disputed intra-session pocket vetoes, the basis for EJ-17.
- M3.9: add "political scientist" for Cameron (EJ-15).
- M3.23: if the 2025–26 GAO count returns to any lesson, it needs a comparison figure. Notes 02b §7 lists earlier-administration decisions (B-307122, 2006, violation; B-320091, 2010, none; B-335747, 2024, none). The presidents there are inferred from the dates.
- M3.6: the brief's Colorado and Florida handles need a source before any file can use them.

#### For the editor to decide

1. Kavanaugh's footnote 3 as the objection to congressional primacy, not Rehnquist's second sentence as both reviewers proposed (see Hat 3 M2).
2. The GAO 2025–26 count is removed, not moved to prose (Hat 1 S14, Hat 3 S22).
3. Brief "Covers" items now out of the lesson for the cap: Tyler's first override and Jackson's Bank veto. Restoring them means cutting something else.
4. q5 changed from a steel-man to a four-questions transfer (Hat 3 E2). Whether lessons 2 to 5 should match is a pack-level choice.
5. The lecture is at 2,794 words, six under the 2,800 aim, so any later addition needs a cut.

#### Word counts and checks after the fixes

- **Reading:** 2,391 words of prose (band 1,400 to 2,400), grade 8.4, 6 sections, 2 recall pairs, 2 figures, 7 links. Tabs: unitary 153, congressional 137, pragmatic 140.
- **Listening:** 2,794 spoken words (band 1,800 to 2,800; 117 percent of the prose), 7 key lines (one per perspective), 4 think-pauses, 19.3 silences per 1,000 words.
- **Video:** 416 spoken words (band 180 to 420), 6 scenes, 3 key lines, 11 points, 3 stops.
- **Assessment:** 4 multiple choice and 1 free response. No right answer is the longest choice.
- **`pnpm validate-lesson … 03-the-veto-and-the-purse.mdx`:** 0 errors, 0 warnings.
- **`check-lectures`:** pass, no warning for lecture 3. The one warning in the run is lecture 6's length, which belongs to another fixer.
- **`check-videos --all`:** pass, no warning for video 3.
- **`check-lecture-facts`:** nothing flagged for lecture 3.
- **`check-lecture-facts --videos`:** nothing flagged for video 3.
- **`check-mdx`:** all 6 lessons compile and conform.

## Review note: lesson 4, "Whom can a president hire, fire and pardon?"

Drafted December 7, 2026, against lesson spec 1.1.0 (`LESSON_SPEC.md`), `LECTURES.md`, `VIDEOS.md`, `COMPONENTS.md`, `STYLE.md` and the pack brief (§3, §4, §5 lesson 4, §6, §7). AI-drafted (Claude Opus 5.5); not yet reviewed by a person.

### Files

- `lessons/04-hire-fire-pardon.mdx` (slug `hire-fire-pardon`)
- `lectures/04-hire-fire-pardon.md`
- `assessments/04-hire-fire-pardon.yaml`
- `videos/04-hire-fire-pardon.md`

### Word counts

| Part | Count | Band |
| --- | --- | --- |
| Reading version, words of prose (validator) | 2,384 | 1,900 to 2,400 asked |
| Listening version, spoken words | 2,670 (112 percent of the lesson's prose; about 20 minutes) | 1,900 to 2,700 asked |
| Video, spoken words | 346 (6 scenes, 4 key lines, 12 points, 3 stops) | 250 to 400 asked |

Reading version by section (my own count, a few words under the validator's): open 161, hiring 270, firing 450, the 2026 decisions 768, pardons 493, closing 215. Removal carries about half the prose, pardons about a fifth, appointments the least, as the brief asks. Flesch-Kincaid grade 11.7.

Reading version: 5 `##` sections (closing included); 4 checks by the validator's count (6 components, 2 recall pairs each counted once): a QuickCheck after hiring, a recall pair after firing (restate, then a QuickCheck on a new single-director agency), a QuickCheck on a *Cook* headline after the 2026 section, and a recall pair after pardons (restate, then a QuickCheck on four things a pardon might reach). Never back to back, never last. Figures: a `Timeline` of the removal answers from 1789 to October 2026, tagged Congress / Ruling / Interim / Since so interim orders are marked apart from merits rulings; and a `Panels` figure answering the brief's four questions for hire, fire and pardon. One `<PerspectiveTabs>`. Seven cross-references: `org:federal-trade-commission`, `term:advice-and-consent`, `term:recess-appointment`, `term:removal-power`, `org:federal-reserve-system`, `term:unitary-executive`, `term:pardon`. Touchstone `the-buck-stops-here` (the *Slaughter* "Chief Magistrate" line, M6.4).

Listening version: 5 sections, 8 key lines (each 14 words or fewer; one for each perspective, attributed), 4 think-pauses by the checker's count: the recall prompt ("A few minutes ago, I gave you two cases… Can you still say which way each one cut?", `[long pause]`, answered), the *Cook* headline (`[long pause]`, answered), the four things a pardon might reach (`[long pause]`, answered), and the steel-man pause (`[pause 5s]`, unanswered). Gather of four things, what is not settled, pointer to "What can stop a president?", close back at Portland in 1920. 11.0 words a sentence; 13.9 silences per 1,000 words.

Assessment: 4 multiple choice (correct letters c, a, d, b; the correct choice is never the longest) and 1 free response whose `socratic_seed` sets four grading criteria and five probes. Transfer items: q1 (an invented hearing examiner), q3 (a 2027 for-cause removal of a Fed governor), q4 (one official facing a state charge, a federal charge and impeachment). No check question is reused; q3 tests the same distinction as the lesson's *Cook* headline check from a different direction.

### Validator and checker results

- App validator (`CONTENT_LOCAL_PATH=../bettercitizen-content pnpm -s validate-lesson ../bettercitizen-content/drafts/presidency 04-hire-fire-pardon.mdx`): **0 errors, 0 warnings** (lesson, lecture and assessment).
- `check-lectures.mjs --pack presidency`: passes; no warnings for this script.
- `check-videos.mjs --pack presidency --all`: passes; no warnings for this script.
- `check-lecture-facts.mjs --pack presidency`: **0 flags** for this lecture.
- `check-lecture-facts.mjs --videos --pack presidency`: **0 flags** for this video.
- `check-mdx.mjs`: all draft lessons in the folder compile and conform, this one included.
- I sanity-tested the facts checker on a scratch copy of this lecture with an invented number and quotation; it flagged both, so the 0 is real. The checker's name test did not catch two names (James, Justice Department) that I then checked by hand: "James" was cut from the lecture, and "the Justice Department's Office of Legal Counsel" now appears in the lesson's pardon paragraph.
- No warnings kept.

### Perspectives and named people

Frontmatter and tabs: Unitary executive, Congressional primacy, Pragmatic functionalism, in that order, applied to whether Congress may protect officials from being fired at will. Each tab has the same four labels (Who holds it, What it protects, Its argument, Its evidence) and the same verb for evidence ("it points to"). Tab lengths 104 / 115 / 111 words; lecture turns 114 / 120 / 119 ("holds it", "protects", "argues", "points to" for each); video turns 17 / 15 / 17 words, each with a point of its own.

- **Unitary executive:** Taft in *Myers* (M6.4), Scalia dissenting in *Morrison* (M4.13, M6.4), Roberts in *Seila Law* and *Slaughter* (brief §3), Calabresi, Prakash and Bamzai (M6.5). Quotes: *Slaughter*'s "a “Chief Magistrate” with whom the buck stops" (M6.4); Bamzai and Prakash's abstract (M6.5). Evidence: Madison's chain of dependence (M4.8, quoted only through *Myers*).
- **Congressional primacy:** Brandeis dissenting in *Myers*, Sutherland in *Humphrey's Executor*, Sotomayor dissenting in *Slaughter* (M6.6); Shugerman, Chabot, Nelson (M6.7). Quotes: Brandeis (M6.6), Nelson (M6.7), Chabot's abstract (M6.7), Shugerman's abstract (M4.9).
- **Pragmatic functionalism:** Jackson in *Youngstown* (brief §3), the *Morrison* majority (M6.8, Rehnquist; I did not call him Chief Justice, which `measures.md` does not say), Strauss (named only, no claim attributed, M6.9), Kagan in "Presidential Administration" (2001) and her *Seila Law* dissent (M6.8, M6.9), Kavanaugh concurring in *Cook* (M6.8). Quotes: *Morrison* at 691, Kagan at 283, Kavanaugh at 561 (all M6.8).
- **Objections, one to each and one from each:** Sotomayor against the unitary view (M6.6); Kagan's 2001 article, as the *Slaughter* majority quoted it, against congressional primacy (M6.10); Scalia's "This is not analysis; it is ad hoc judgment" against pragmatic functionalism (M6.10).
- **Not the middle:** Barrett's *Cook* dissent is presented as a dissent on scope ("How can history support both a categorical rule and a carveout?"). Kavanaugh's concurrence is the line that "marked the limit" of *Cook*. Gorsuch's *Slaughter* concurrence appears once, as a warning from inside the majority (M4.17).

Pairs across parties (brief §6): withdrawals (Daschle under Obama; Gaetz under Trump); acting officials faulted (*SW General*, Obama; GAO 2018, Trump); removals Congress tried to limit (Wilson and F. Roosevelt, Eisenhower, Biden's OLC opinion, Trump in 2025); mass clemency (Carter's 1977 proclamation and Biden's 2024–25 commutations; Trump's two 2025 proclamations); associates and family (Ford, G. H. W. Bush and Trump; Clinton and Biden), with the same verbs ("pardoned", "commuted") and party named the same way for each. The Ford–Nixon and Biden–Hunter pardons are paired on their identical operative words. The lecture drops Trump's first-term grants for length and keeps two and two in the associates pair.

### Claims I could not verify from `measures.md`, and what I did

- **"No law responding to *Slaughter*":** `measures.md` (M4.19) marks this "not exhaustively checked". Written as "no law answering *Slaughter* has been found."
- **Pardon amendments "had not passed a chamber as of December 2026":** M4.29 says "None has passed a chamber" with "status not exhaustively checked". Kept as written; the editor may want "as far as the introduced texts show".
- **The January 6 proclamation's size:** never counted, per the "Not verified" list. The lesson says "a group the proclamation does not count".
- **Madison's 1789 speech:** quoted only as *Myers* quotes it (M4.8).
- Not used at all, per the "Not verified" list: the *Slaughter* remand, the Election Assistance Commission removals, Cook's rescheduled hearing, any count of positions under EO 14410, the post-*Slaughter* status of the inspectors-general and civil-service suits.

### Facts taken from `notes/` rather than `measures.md`

- "For principal officers it cannot be skipped" (the Senate's consent): `notes/03-people.md` §A1, "Principal officers: Must be nominated by the President and confirmed by the Senate", labeled Established (from *Edmond*). It also follows from the clause text in M1.7.
- Nothing else. Every number, date, holding and quotation is from `measures.md`.

### Arithmetic and inference of my own

- "Four boards and commissions" removed in 2025 (Panels figure and lecture): NLRB, MSPB, Consumer Product Safety Commission and FTC, counted from M4.15, M4.16 and M4.21.
- *Morrison*: "over Justice Scalia's dissent", "dissented alone" follows from 7 to 1 with Scalia dissenting (M4.13).
- *Cook*: Kavanaugh "joined the majority" is read from the lineup in M4.18.
- "Two firings, a century apart" (lecture and video): 1920 and 2025, rounded.
- The hiring QuickCheck's reasoning that pro forma sessions every third day cut a twelve-day absence into breaks of about three days, each under the ten-day presumption (M4.5).
- "Ford's pardon and Biden's describe what they cover in the same words": both texts in M4.27 contain "has committed or may have committed or taken part in".
- The pardon QuickCheck's (d), that a crime not yet committed is out of reach, is read from *Garland*'s "at any time after its commission" (M4.24).

### Notes for the editor

- **`packs/the-administrative-state` lessons 2 and 3 and *Slaughter*.** When this draft began (about 13:50 on December 7, 2026), lesson 2's body still said "*Humphrey's Executor* has not been overruled", that the decision was due by the end of the term, and its timeline ended "Undecided as of mid-June 2026"; lesson 3 called *Slaughter* pending in its unitary-executive paragraph, reform table and closing (`notes/03-people.md` §D lists each line). Commit f48dc05 ("add Slaughter, Cook and GAO's 2026 impoundment findings", 14:04 the same day) has since rewritten both. As of my last check, neither lesson describes *Slaughter* as pending: both say it overruled *Humphrey's Executor* on June 29, 2026 and that *Cook* set the Fed apart. I did not edit either file. Two details in the updated lesson 2 are not in this pack's `measures.md` and are not repeated here: that the President cited "allegations of mortgage fraud" against Cook, and that the FTC administers "some 80 statutes". This lesson points readers to *The Administrative State* for agencies and rulemaking, so an editor may want to read the two side by side.
- The 2013 and 2017 cloture changes and the September 2025 en bloc rule (M4.7) were cut from the reading version to hold the length band; appointments get the least space, as the brief asks. If an editor wants them back, the hiring section has about 15 words of room under the 2,400 cap.
- The Tenure of Office Act and *Free Enterprise Fund* appear only in the timeline, not in the prose, for the same reason.

### Stage 4 fixes

Made December 7, 2026, against `research/adversarial-review.md` (rulings 1 to 9), the four reports in `research/adversarial/`, and the corrected `measures.md`. Only this lesson's five files were edited. Where this section and the Stage 3 notes above differ (counts, objections, perspectives), this section is current.

#### Pack-wide rulings, as applied here

- **Ruling 1 (vary the objections).** Scalia's "This is not analysis; it is ad hoc judgment" is gone from the lesson and the lecture. The objections are now drawn from this lesson's own material, one to each camp and one from each: Shugerman's count of the 1789 House against the unitary reading (M6.7); Kagan's 2001 line, as the *Slaughter* majority quoted it, against congressional primacy (M6.10); Justice Barrett's carve-out question in *Cook* against the pragmatists' Federal Reserve evidence (M4.18, M6.10). Jackson's "not fixed but fluctuate" does not appear.
- **Ruling 2 (monarchy charges).** Sotomayor's "English Crown" line appears once in the lesson and once in the lecture, in the narration of *Slaughter*, directly after the majority's "exercises executive power—no ifs, ands, or quasis about it." It is no longer the objection to the unitary camp.
- **Ruling 3 (symmetric quotation).** *Slaughter*: the majority's three quotations (about 34 quoted words) are matched by the dissent's two (about 28): "a power unknown even to the English Crown" and "a duty to take care that the laws be faithfully executed into a license to act in defiance of those very laws" (M6.6). *Cook*: the majority and Kavanaugh's concurrence are matched by Thomas's dissent ("the President may remove executive officers at will", M4.18), and Barrett's dissent is quoted in the objections paragraph.
- **Ruling 4 (four questions).** The lecture now asks the four questions as a set once, at the end of the pardons section, and answers them for hiring, firing and pardons with a dated count and a matched pair each. The lesson's figure answers all four for all three powers under the label set Hat 3 S4 asks for.
- **Ruling 5 (two Justices Jackson).** Lesson: "Robert Jackson in *Youngstown* (1952)" in the pragmatic tab, "Justices Kagan and Ketanji Brown Jackson" in *Slaughter*, and the same in the three source citations. Lecture: "Justice Ketanji Brown Jackson" (first mention) and "Justice Robert Jackson" (first mention). The video and assessment name neither.
- **Ruling 6 (nothing the narrator misreads).** No Roman numerals or name suffixes in the lecture or video ("Article Two"; G. H. W. Bush and "Article III" no longer appear in either).
- **Ruling 8.** Each Editor Judgment item is listed below as adopted, adapted or declined.

#### Findings and changes

**hat2-facts-4-6.md**

- **MF1** ("for another day" pinned to the Fed). Lesson: the majority said its opinion "should not be read" to decide the Federal Reserve's status, and left tenure protections for courts outside Article III, such as the Tax Court, "for another day" (corrected M4.16). Lecture: "the majority said its opinion should not be read to decide the Federal Reserve" (no "another day"). Assessment q2 explanation corrected the same way.
- **SF1** (principal officers "cannot be skipped"). Now "a permanent appointment to one needs the Senate."
- **SF2** ("no recess at all"). QuickCheck explanation: "there is no recess long enough to count." Lecture: "takes only short breaks, too short to count."
- **SF3** (committee of inquiry makes no removal decisions). Lesson: "The President set up a White House "committee of inquiry" on Cook on October 7, 2026, and had made no removal decision." Lecture: "the president had made no decision to remove Cook."
- **SF4** (pardon amendments hedge). Now "had not passed a chamber, as far as the introduced texts show."
- **SF5** (lecture overstated *Cook* footnote 6). Now "The Court called the Fed's protection constitutional for the Fed as it is built today, in an interim ruling."
- **SF6** (lecture dropped the date and source of Kagan's line). Now "Kagan wrote in 2001, in words the Slaughter majority quoted."
- **SF22** (dossier). M4.16 was already corrected by the editor; nothing further for this lesson.
- **EJ1** (*Edmond*). No change needed once SF1 was fixed.
- **EJ3** (OLC 1974 sentence is the headnote). Adapted: lesson and lecture now say OLC "summed up its view:" rather than "concluded". I did not write "headnote" or "published summary", because `measures.md` M4.25 does not characterize the sentence that way. Dossier request below.
- **EJ4** (q3 key depends on interim weight). Adopted: the q3 stem now asks which question Justice Kavanaugh wrote that *Cook* had not decided, keeping the 2027 transfer scenario, so (b) is no longer defensible. The explanation's quotation that was not in the lesson ("failed to afford Cook the procedural protections…", also Hat 3's note for Hat 2) is gone.
- **EJ5** (closing treats the Fed's structure as settled). Adopted: "Settled only for now: Lisa Cook's seat and the Fed's protection, on an interim ruling", and the courts outside Article III are added to "still argued".
- **EJ6** ("people close to them"). Adopted through Hat 1 S17's regrouping; Fauci, Milley and the January 6 Committee moved out of the associates group, and Marc Rich was cut.

**hat1-partisan.md**

- **S1** (recycled Scalia objection). Fixed as above, with Barrett, as Hat 1 proposed. Conflict with Hat 3 M2, which proposed Roberts's "no ifs, ands, or quasis" as the objection to the pragmatists: I chose Barrett, because the "quasi" categories are *Humphrey's*, whose author (Sutherland) this lesson lists under congressional primacy, so the quasis line is a weak objection to the pragmatists; and because ruling 2 needs that line as the majority's answer beside the Crown line.
- **S2** (Crown line repeated). Applied as ruling 2 directs: kept once, beside the majority's line. Hat 1's proposal to remove it from Lesson 4 is overridden by ruling 2; its proposed replacement objection, Shugerman's count, is adopted.
- **S3** (open questions end on the dissent's warning). Lesson: "how far *Slaughter* reaches below agency heads, to inferior officers and the civil service, which no case has decided." Lecture: "Whether Slaughter reaches inferior officers and the civil service, no case has decided." Sotomayor's "Inferior officers…" quotation is no longer used.
- **S4** (dissenters named, majority quoted). Fixed as under ruling 3, in lesson and lecture.
- **S16** (removal pairing). Lesson and lecture: "at very different scales"; OLC "advised" Biden; and the September 2025 ruling that the inspector-general firings violated the Inspector General Act, with reinstatement denied (M4.20). Hat 1's researcher note (state Biden's 2021 removal as an act) cannot be done from `measures.md`; dossier request below.
- **S17** (pardon categories). Lesson, lecture, video and gather now use three groups: whole classes of people (Carter 1977; Biden's commutations); the president's own political fights (Trump's January 6 and elector proclamations, the latter's "does not apply to the President"; Biden's preemptive pardons of Fauci, Milley and the January 6 Committee); associates and family (Ford and Nixon, Trump and Flynn and Manafort; Clinton and Roger Clinton, Biden and Hunter Biden). "Presidents of both parties have used it three ways" became "Presidents have used it three ways", because the first group has only Democratic examples in `measures.md`.
- **S18** (pardon counts without the exclusion). The figure caption now says clemency counts leave out mass proclamations, such as January 6, which gives no count; the row is dated; the lecture's four-questions pass gives both counts with the exclusion.
- **E9** (firing "How often" is Trump-only). Adopted: "Removals Congress had limited reached the Court in 1926, 1935 and 1958; in 2025 alone, four boards and commissions and 17 inspectors general."
- **E10** (Prakash paraphrased, Shugerman quoted). Adopted: both are paraphrased in the 1789 paragraph (Shugerman's abstract, M4.9, "retreated to ambiguity in order to compromise", is now "a deliberately ambiguous compromise").

**hat3-pedagogy.md**

- **M1** (four questions). Lecture pass added (ruling 4). Assessment q5 now opens by putting the four questions to the removal power for the office chosen, and the seed's first criterion grades it ("Does the answer put all four questions to the power, with a dated count and a matched pair?"). Video: the last scene adds "the four questions put to all three powers" and a point.
- **M2** (recycled objection). Fixed under ruling 1 and Hat 1 S1; Scalia's wolf line is also gone (S28).
- **M3** (two Jacksons). Fixed under ruling 5.
- **M4** (Roman numerals). No instance in this lesson's lecture or video; checked.
- **M5** ("for cause", "principal officer" undefined). Lesson: for cause is defined on the invented ground ("meaning for misconduct or neglect of duty, not over policy"); principal officers are "such as department heads, [who] answer only to the president". Lecture: the same two definitions, before the first key line and in the mayor scene.
- **M6** (video "Cook: stay denied"). Now "- Cook keeps her seat for now: 5–4".
- **S4** (formats drift). Each tab now has one paragraph per label. The four-questions figure uses "Where does it come from? / Who can undo it? / How often has it been used? / One use from each party" for all three powers. It is now three two-column tables (one per power), the format lessons 2 and 6 use for their four-questions figures, in place of Panels.
- **S27** (recess QuickCheck). "Pro forma sessions" glossed ("brief meetings at which no business is planned"); the ten-day presumption stated in the body; choice (b) reworded so it no longer quotes the holding ("No: each break between sessions is too short to count"); an "In your own words" Checkpoint added before it, making a recall pair.
- **S28** (undefined terms; the wolf). "Quasi legislative or quasi judicial agencies" glossed ("bodies that act partly like a legislature and partly like a court"); independent counsel glossed ("a prosecutor appointed to investigate high officials"); Scalia's "But this wolf comes as a wolf" cut from lesson and lecture; the lecture's 29-word *Seila Law* sentence split.
- **S29** (Timeline not introduced or read). Lead-in ("The swings are easier to see on one line.") and a reading after it naming the Tenure of Office Act of 1867 in prose; the *Free Enterprise Fund* row now explains "two layers of for-cause protection".
- **S30** (Seila QuickCheck teaches ahead). Choice (d) is now "Invalid: Morrison upheld protection for officers like her", with its explanation.
- **S31** (stay/stays pun). The lesson now uses the lecture's explanation of the stay and ends "so Governor Lisa Cook keeps her seat for now"; the Timeline row too. (The `lectures/06` part of S31 belongs to the lesson 6 fixer.)
- **S32** (orphaned *Cook* QuickCheck). Moved to follow the *Cook* section, after an "In your own words" Checkpoint on why *Slaughter* and *Cook* came out differently; distractors (c) and (d) replaced with the two proposed near misses.
- **S33** (pardon list; clemency undefined). "Clemency covers pardons, which forgive an offense, and commutations, which shorten a sentence" added (lecture likewise). Cut: Weinberger's name, the count of 77, Marc Rich, G. H. W. Bush's Iran-Contra pardons, Roger Stone, Obama's count. Declined in part: the Fauci and Milley list stays, because Hat 1 S17 needs Biden's preemptive pardons as the matched pair in the political-fights group (ruling 7, the more neutral option).
- **S34** (q4 repeats the QuickCheck). q4 is now a transfer to *Garland*'s "not subject to legislative control": a signed statute letting two-thirds of both houses cancel a pardon. The lecture's think-pause drops impeachment and tests three cases.
- **S35** (Decision of 1789 told out of order). Lecture: the House first added the clause, then struck the words; "Why strike the words? Scholars still argue." follows at once; the later scholars paragraph is gone.
- **E1** (stock steel-man). Adopted in part: the lecture's steel-man now asks "Which piece of its evidence would it lean on hardest? Make its best case.", and the stock "contested question, not a settled one" line is replaced by what the record cannot settle. I kept the `[pause 5s]` steel-man itself, because `LESSON_SPEC.md` `listening.contested` requires one in every contested lecture.
- **E2** (free responses all steel-man). Adopted: q5 leads with the four questions; its argument part asks the student to answer the strongest objection the lesson gives to their view, not to steel-man the other side first.
- **E3** (interim is often the right answer). No change: q2 is already the counter-item (its correct answer is what *Slaughter* settled, and "Fed governors may now be removed at will" is the over-settling trap), and the lesson is at its four-check limit.
- **E5** (lesson at cap). Declined in part: the withdrawals (Daschle, Gaetz), the Vacancies Act findings (Obama 2017, Trump 2018) and *Wiener* stay, because they carry the cross-party pairs Hat 1 asked to keep and the brief requires. To make room for the fixes I cut instead: Gorsuch's concurrence, the *Wilcox* Fed quotation, Federalist 74, the *Trump v. United States* "conclusive and preclusive" line, the wolf line, "himself a former president", the political-appointee total, the January 6 "does not count" clause (now in the figure caption), and the pardon names under S33. Their sources were removed from the frontmatter where nothing else used them (Federalist 74, *Trump v. United States*, Proclamation 6518).
- **E10** (*Trump v. United States* cited early; *Wiener* has no handle). *Wiener* now has its handle ("removed a War Claims Commission member"). The "(Lesson 5)" pointer was not needed: the citation was cut for length.
- **Noted for Hat 2.** The q3 explanation's quotation not in the lesson is removed (see EJ4); the ten-day presumption is now in the lesson body (S27).

#### Counts

Findings that touch these files: 6 Must Fix (hat2 MF1; hat3 M1, M2, M3, M5, M6; M4 checked, no instance), 23 Should Fix (hat1 S1, S2, S3, S4, S16, S17, S18; hat2 SF1–SF6; hat3 S4, S27–S35), 12 Editor Judgment (hat1 E9, E10; hat2 EJ1, EJ3, EJ4, EJ5, EJ6; hat3 E1, E2, E3, E5, E10). All Must Fix and Should Fix items are fixed; S2 is applied as ruling 2 directs, and S33 is fixed with the Fauci and Milley names kept for S17. Editor Judgment: 7 adopted (hat1 E9, E10; hat2 EJ4, EJ5, EJ6; hat3 E2; EJ1 needed nothing), 4 adopted in part or adapted (hat2 EJ3; hat3 E1, E5, E10), 1 with no change (hat3 E3).

#### Word counts after the fixes

| Part | Count | Band |
| --- | --- | --- |
| Reading version, words of prose (validator) | 2,392 | 1,400 to 2,400 |
| Listening version, spoken words | 2,794 (117 percent of the prose; about 21 minutes) | 1,800 to 2,800 |
| Video, spoken words | 369 (6 scenes, 4 key lines, 14 points, 3 stops) | 180 to 420 |

Reading version by section (my count): open 152, hiring 316, firing 516, the 2026 decisions and the three positions 847, pardons 436, closing 125. Tabs 104 / 106 / 106 words. The validator does not count table text as prose: the four-questions figure's three tables hold another 173 words, which the 2,392 leaves out. Flesch-Kincaid grade 11.0. Checks: 4, each a recall pair (hiring, firing, the 2026 decisions, pardons).

#### Check results

- App validator (`validate-lesson … 04-hire-fire-pardon.mdx`): **0 errors, 0 warnings** (lesson, lecture and assessment). Reading 2,392 words, grade 11.0, 5 sections, 4 checks (4 recall pairs), 6 figures, 7 links. Listening 2,794 words, 10.9 words a sentence, 8 key lines, 4 think-pauses, 15.7 silences per 1,000 words.
- `check-lectures.mjs --pack presidency`: passes; no warning for this script.
- `check-videos.mjs --pack presidency --all`: passes; no warning for this script.
- `check-lecture-facts.mjs --pack presidency`: 0 flags for this lecture.
- `check-lecture-facts.mjs --videos --pack presidency`: 0 flags for this video.
- `check-mdx.mjs`: all six draft lessons compile and conform.
- Assessment choice lengths (characters, correct marked): q1 63/57/61*/50; q2 64*/61/62/65; q3 63/68/65/57*; q4 62*/57/59/64. The correct answer is never the longest.

#### For the editor

- **Dossier requests** (I did not edit `measures.md`): (1) M4.25: note that the quoted OLC sentence is the 1974 opinion's headnote and that the body is hedged ("it would seem"), per Hat 2 EJ3. (2) M4.21: if a primary source shows that Biden actually removed the Social Security commissioner in 2021, add it, so the pairing can state an act rather than advice (Hat 1 S16). (3) The glosses added for Hat 3 M5, S27, S28 and S33 are definitions, not dossier facts: for cause (misconduct or neglect of duty, not policy), principal officer (answers only to the president, such as department heads), pro forma session, "quasi legislative or quasi judicial" agencies, independent counsel, clemency and commutation, and the two layers of *Free Enterprise Fund*. The editor may want glossary entries for "for cause" and "principal officer", which the glossary inventory in the brief does not have.
- **The four-questions figure is now three tables.** That matches lessons 2 and 6 and Hat 3 S4's single label set, but it also moves about 170 words out of the prose count. Hat 3 M7 objected to lesson 5 using tables that way; here the content is the same figure that was in Panels before.
- **The first pardon group has only Democratic examples** (Carter, Biden), as in Hat 1 S17's own proposal, because `measures.md` has no Republican grant of that kind. If there is room, Washington's 1795 Whiskey Rebellion pardon (M4.27) would show the practice predates parties.
- **Cross-lesson.** Gorsuch's "have just been reassigned to the President" and "the independent agencies' powers" are no longer in Lesson 4, so Hat 3 S45's pointer to "Lesson 4's wording" for Lesson 6 no longer has a referent. Sotomayor's "Inferior officers…" line is also gone from Lesson 4. Lesson 6 may use either afresh.

## Review note: lesson 5, "What can stop a president?"

File `05-what-stops-a-president`, slug `what-stops-a-president`. Drafted December 7, 2026 by Claude (Opus 5.5) against lesson spec 1.1.0, `LECTURES.md`, `VIDEOS.md`, `COMPONENTS.md` and the pack brief. AI-drafted; not yet reviewed by a person.

### Files

- `lessons/05-what-stops-a-president.mdx`
- `lectures/05-what-stops-a-president.md`
- `assessments/05-what-stops-a-president.yaml`
- `videos/05-what-stops-a-president.md`

### Word counts

- Reading version: **2,388 words of prose** (app validator; band for an intermediate level 3 pack is 1,400 to 2,400, and the brief caps this lesson at 2,400). Flesch-Kincaid grade 9.1. Five `##` sections, three recall pairs (six check components), twelve figure components, six cross-reference links, one touchstone.
- Listening version: **2,667 spoken words** (validator), about 20 minutes, 112 percent of the lesson's prose. Average sentence 9.6 words. Eight key lines, four think-pauses (three `[long pause]`, one `[pause 5s]` steel-man), 13.9 silences per thousand words.
- Video: **337 spoken words**, six scenes, three key lines, twelve points, three stops (`q1`, `q3`, `q4`), about 2 minutes 40 seconds.

### Validator and checker results

- `pnpm -s validate-lesson ../bettercitizen-content/drafts/presidency 05-what-stops-a-president.mdx`: **pass, 0 errors, 0 warnings.**
- `check-lectures.mjs --pack presidency`: pass, no warnings listed for this script.
- `check-videos.mjs --pack presidency --all`: pass.
- `check-lecture-facts.mjs --pack presidency`: 0 places to look.
- `check-lecture-facts.mjs --videos --pack presidency`: 0 places to look.
- `check-mdx.mjs`: all lessons compile and conform.
- Own checks: every quotation in the lesson (34), lecture (23) and assessment was matched word for word against `measures.md`; every source URL in the frontmatter (51) appears verbatim in `measures.md`; every number in the four files is in `measures.md` except those listed under arithmetic below.

No warnings were kept.

### Perspectives and the people named

The frontmatter and `<PerspectiveTabs>` use exactly `Unitary executive`, `Congressional primacy`, `Pragmatic functionalism`, in that order. Each tab has the same four labeled parts (who holds it, what it protects, its strongest argument, its evidence) at similar length, and each is applied to the two questions the brief assigns: immunity for official acts, and the right check. Each position then meets one attributed objection in the paragraph after the tabs.

- **Unitary executive:** Hamilton (Federalist 70, M1.19); Justice Scalia, dissenting in *Morrison v. Olson* (M6.4, M6.10); Steven Calabresi and Saikrishna Prakash, 104 Yale L.J. 541 (M6.5); Chief Justice Roberts in *Seila Law* (M6.4) and *Trump v. United States* (M5.12). Objection against it: Sotomayor's dissent (M5.14).
- **Congressional primacy:** Madison as Helvidius (M1.26); Justice Black in *Youngstown* (M6.6); the 2024 dissenters, Justices Sotomayor and Ketanji Brown Jackson (M5.14). Objection against it: the majority's holding that Congress cannot act on core powers (M5.13), paraphrased.
- **Pragmatic functionalism:** Justice Robert Jackson concurring in *Youngstown* (M1.32); Justice White dissenting in *Chadha* (brief §3; M6.8); Richard Neustadt (M1.33, paraphrase only); Jack Goldsmith (M6.9). Objection against it: Scalia in *Morrison* (M6.10).

Two judgment calls for the editor:

1. No opinion in *Trump v. United States* (M5.12 to M5.14) states a pragmatic-functionalist position, so that tab's holders come from the brief. I did not put Justice Barrett there: her opinion concurring in part objects to the evidence rule, not to the method, and calling her a pragmatist would mislabel her. She appears only in the courts section, as joining all but Part III-C.
2. Justice Kagan joined Sotomayor's dissent in 2024, but the brief places her scholarship and *Seila Law* dissent with the pragmatic position. To avoid implying she holds two positions, the lesson names her only in the 2024 lineup and in no tab.

### Pairing across parties

Every vote in the impeachment table uses the same verbs ("impeached", "acquitted"). Paired examples: impeachment resolutions (G. W. Bush 2008, Biden 2023, Trump 2025–26); contempt votes (Holder, Barr and Ross, Garland); war powers (Obama's Libya vote 2011, Trump's vetoes 2019–20); civil immunity cases (*Nixon v. Fitzgerald*, *Clinton v. Jones*, *Trump v. Vance*); compliance (Truman 1952, Nixon 1974); defeats at the polls (Carter 1980, G. H. W. Bush 1992, in the figure); midterm losses (Obama 2010, Trump 2018, and in the bars F. Roosevelt and Obama beside Eisenhower, Ford and Trump); campaigns that did not move opinion (G. W. Bush 2005, Obama 2009). The *J.G.G.* contempt dispute has no counterpart from the other party; it is stated with both appellate outcomes and its pending status, without adjectives.

### Claims I could not verify from `measures.md`, and what I did

- **2026 midterm counts.** Uncertified (M5.19). The lesson uses the dossier's wording only: "Democrats won both chambers; final counts were not certified as of early December 2026." No seat numbers.
- **Gallup ending its approval series.** The announcement is unverified on Gallup's site. The lesson says only that "Gallup's published series ends with Trump at 36 percent in December 2025."
- **New York appeals.** Per the instructions, the lesson says only "appeals continue." The reported November 23, 2026 Second Circuit ruling is not used.
- **J.G.G. en banc and the No. 26-141 petition.** Both described as undecided as of December 2026.
- **Whether the Justice Department prosecuted any contempt referral; whether Nixon's tapes were produced.** Not stated. The lesson says Nixon "complied" and resigned.
- **Kernell and Tulis (PARAPHRASE ONLY).** Cut from the final draft to stay under the length cap.
- **The NBC News source for the House result** is named in `measures.md` (S223) without a URL, so the citation has none.
- **"The House can impeach by a bare majority."** `measures.md` does not state the House's threshold. The claim rests on the roll calls in M5.3 (for example 221 to 212 and 228 to 206), and the lesson says "the votes below show it."
- **"Justice Robert Jackson."** Measures says "Justice Jackson". The first name is added to tell him apart from Justice Ketanji Brown Jackson, as `three-branches` lesson 2 already does.
- **"The judicial power of Article III"** in the four-questions figure is the Constitution's structure (S1), not a quotation from `measures.md`.

### Facts taken from `notes/` rather than `measures.md` (all labeled Established there)

- Midterm House losses of **−41 (Trump, 2018)**, **−48 (Eisenhower, 1958)** and **−48 (Ford, 1974)**, from the American Presidency Project table in `notes/04-limits.md` §C2. The 2018 figure is also in the brief's pairing table (§6).
- The party splits on the 2025–26 tabling votes (`notes/04-limits.md` §A2b), used only for the figure caption: "each tabling vote in 2025 and 2026 drew yes votes from both parties" (yes votes to table: R 216, D 128 in June 2025; R 214, D 23 in December 2025; R 213, D 18 in September 2026).
- That the subpoena upheld in *United States v. Nixon* was for the tapes (`notes/04-limits.md` §B2; also the brief's cold open).
- The date of the 2011 Libya roll call, June 24, 2011, used only in a source citation (`notes/04-limits.md` §A4).

### Arithmetic of my own

- July 24, 1974 plus sixteen days is August 9, 1974, matching M5.4 and M5.9.
- July 24, 1974 to July 1, 2024 is 49 years and about 11 months, so "nearly fifty years later."
- 23 midterms with 3 gains means losses in 20 (the notes confirm 20). 1934 to 2022 is 88 years, so "nearly ninety years."
- Two-thirds of 98 is 65.33, so 66 votes are needed (assessment q1). 57 plus 10 is 67 (M5.3 states "10 short of 67").
- With Rehnquist out, 9 minus 1 is 8, so 8 to 0.
- "The two largest midterm House losses under presidents of each party": read from the notes' table. Democratic presidents: 1938 (−72) and 2010 (−63). Republican presidents: 1958 and 1974 (−48 each).

### Other notes for the editor

- **Length.** A full draft ran to 3,316 words of prose. To reach 2,388, the lesson keeps vote tallies in tables (which are not counted as prose): all four impeachments; House votes short of impeachment; the three tiers; the status of the cases after 2024. It also cut the McGrain and Mazars quotations beyond one line each, Barrett's quotation, *CASA*'s second quotation, the "POLITICAL" line of Federalist 65, and the 2026 war-powers vote counts. War powers get one paragraph and point to *Emergency Powers*; the purse points to lesson 3 by title.
- **Steel-man pause.** The brief puts the lecture's steel-man pause in lesson 6, but this assignment asked for one here. It is in the lecture's argument section, unanswered. Lesson 6's writer may want to know.
- **Recall prompt.** The lecture's recall prompt ("I gave you three tiers… Can you still name them?") is followed by `[pause]` rather than `[long pause]`. That keeps the think-pause count at four, the spec's maximum.
- **Touchstone.** `touchstone_slugs: [ambition-must-be-made-to-counteract-ambition]`, quoted once in the closing section (M1.23).
- **Cross-references (6):** `[[term:impeachment]]`, `[[term:executive-privilege]]`, `[[term:presidential-immunity]]`, `[[case:youngstown-sheet-and-tube-co-v-sawyer]]`, `[[term:midterm-elections]]`, `[[term:bully-pulpit]]`.

### Stage 4 fixes

Made December 7, 2026 by Claude (Opus 5.5) against `research/adversarial-review.md` and the four reports in `research/adversarial/`, with the corrected `measures.md` as the only source of facts. Only the four lesson 5 files and this note were edited. Where this section and the sections above disagree (word counts, figure count, the objection to congressional primacy "paraphrased", the war-powers pairing, Barrett, McGrain, the tabling-vote party splits and the Libya date), this section is current: those items were changed or cut as recorded below.

#### Hat 1 (partisan)

| ID | Change |
| --- | --- |
| M1 | Fixed. The objection paragraph (lesson and lecture) now quotes the majority as pointedly as the dissent, beside Sotomayor's "king above the law" (ruling 2): "The President is not above the law. But Congress may not criminalize the President's conduct in carrying out the responsibilities of the Executive Branch under the Constitution." Both sentences are quoted, attributed to the closing paragraph, never as its last words (Hat 2 SF10). |
| M2 | Fixed. The compliance passage now has two parts. First the matched pair in the narrator's voice: "Every ruling needs a president to comply, and the record pairs two who did" (Truman 1952, Nixon 1974). Then, as a separate and open question about the courts' power: "How far a court can enforce its orders against the executive." *CASA* is given in its stay posture ("granting the government partial stays", M5.16), and *J.G.G.* with its full appellate history, including the en banc vacatur. The lecture drops "The fights now are about enforcement." The court-ruling panel no longer mentions *J.G.G.*; it appears only in the open-questions section and the assessment seed, framed as an enforcement question. The *CASA* line "No one disputes that the Executive has a duty to follow the law…" was not added: ruling 3 would require a dissent quotation of matching length, and `measures.md` has none for *CASA*. |
| S1 | Fixed under ruling 1. Lesson 5 keeps Scalia's "This is not analysis; it is ad hoc judgment" as the pack's one use outside lesson 6, because S1 names lesson 5 as the place to keep it (its pragmatic tab really proposes weighing). Lesson 1 had already dropped it when I checked. Lessons 2–4 still carried it mid-edit; see "For the editor". |
| S2 | Fixed. "King above the law" appears once in the lesson (and once in the lecture), always beside the majority's reply. |
| S4 | Fixed. The narration of *Trump v. United States* no longer quotes the majority's rhetoric. The holding is paraphrased (middle tier, motives), and "The majority closed" is gone. The only majority and dissent quotations are in the paired objection paragraph and the tabs. |
| S19 | Fixed. Every Senate cell has the same frame: "(67 needed)", or "one vote short of two-thirds" for Johnson. "With 10 Republicans voting yes" is cut, not moved to prose: `measures.md` has no matching counts for 1998 and 2019. The lecture gives each trial its highest guilty vote against 67. Assessment q1 now cites "the trials of 1999 and 2021". |
| S20 | Fixed. The approval paragraph is Gallup's term averages only: Kennedy 70.1, Trump's first term 41.1, Biden 42.2. Gallup's 36 and Pew's 30 percent are cut from all four files, and so are their two sources. The lecture keeps Biden's 42.2. |
| S21 | Fixed. The unitary tab's evidence now ends on the opinion's own reasoning: "Congress cannot act on, and courts cannot examine…". The other limit, no immunity for unofficial acts, no longer stands as that camp's evidence. Federalist 65's "POLITICAL" was not added, to stay under 2,400 words. Tabs now run 147, 144 and 156 words. |
| E11 | Adopted. The cold open is kept, strictly on the legal link. The lecture and the video both state that link. |
| E12 | Adopted in substance through Hat 3 M7. The figure of "cases against Donald Trump" is deleted. The prose keeps only the matters that bear on immunity: the dismissal on the Justice Department's sitting-president position, and the Carroll petition, now in the open-questions section. The New York conviction is cut from the lesson and the lecture, and so are its two sources. |
| E13 | Adopted in substance through Hat 3 S42: a new challenge case with no approval figure. |
| E14 | Adopted. Video holders run across eras: Hamilton and Roberts; Madison and the two 2024 dissents; Robert Jackson and Neustadt. |
| E17 | Kept as ruled. Nixon stays in the cold open and in the committee-articles sentence. |

#### Hat 2 (facts, lessons 4–6)

| ID | Change |
| --- | --- |
| MF3 | Fixed: "Conviction removes; the Senate may also bar the person from future federal office." The lecture matches. |
| MF4 | Fixed. The lecture no longer quotes the syllabus. The bottom tier is stated without quotation ("For those, there is no immunity at all"). The syllabus sentence is also gone from the tiers figure caption, whose source now reads "opinion of the Court". |
| SF7 | Fixed. Lesson: "by a simple majority of those voting, since the Constitution sets no higher bar". The lecture and video match. |
| SF8 | Fixed by removal. Under Hat 3 M7 the House-votes table is now prose with no 2023 tally, so the one-tally-for-two-votes error is gone. |
| SF9 | Fixed by paraphrase. *Clinton v. Jones* "refused immunity for conduct before Bill Clinton took office", with no hardened quotation. |
| SF10 | Fixed (see Hat 1 M1 and S4). |
| SF11 | Fixed. *CASA* is now paraphrased with "granted" and no quotation marks. |
| SF12 | Fixed. One panel vacated the finding, a second ordered the proceedings ended, and the full court set that order aside, heard argument on September 29, 2026, and had not decided. The lecture matches. |
| SF13 | Fixed. "Theodore Roosevelt's phrase as Lyman Abbott recalled it in 1909" in the lesson, and "as Lyman Abbott recalled it" in the lecture. Abbott's *Outlook* article (S19) is added to the sources. |
| SF14 | Fixed. Each panel now answers all four questions, with "Who can block it?" in place of "Who can undo it?" (see Hat 3 M8). |
| SF15 | Fixed. Lesson and lecture: "the two 2024 dissents, by Justices Sotomayor and Ketanji Brown Jackson". Video: "by Justices Sotomayor and Ketanji Brown Jackson in their dissents". Kagan stays out of every tab. |
| SF18 | Fixed. Goldsmith is now "his book, whose publisher describes…" in the lesson and lecture. Assessment q4 now says "in its publisher's words". |
| EJ2 | Adopted. The bar label reads "1974, Ford (R), after Nixon resigned". |
| EJ8 | Declined as moot. Hat 3 M7 cut the war-powers paragraph to a pointer to the *Emergency Powers* pack, and its sources went with it, so there is no June vote left to qualify. |

#### Hat 3 (pedagogy)

| ID | Change |
| --- | --- |
| M1 | Fixed. The lecture asks the four questions as a set once, at the start of the argument section, and turns the second around ("who can block it?"). Assessment q5 now leads with the four questions for the check the learner ranks first, and its seed has the grading line. Video: point "Four questions for each check". |
| M2 | Fixed for lesson 5. Jackson's "not fixed but fluctuate" is dropped from the pragmatic tab, lecture, video and seed (ruling 1). In its place, the tab says what a pragmatist asks of this lesson's case: weigh a real executive interest against a specific need, as with the tapes and *Mazars*. The key line follows. Scalia's line is kept (see Hat 1 S1; Hat 3 M2 itself allows the seed probe if the lesson keeps it). |
| M3 | Fixed. The lesson and lecture already used "Justice Robert Jackson" and "Justice Ketanji Brown Jackson". The video now names both in full, and so does the seed. |
| M4 | Fixed. The lecture says "Article Two", "Articles One and Two", "Article Three" and "George Edwards". The video says "George Edwards". |
| M7 | Fixed. Both tables are deleted. The House-votes table is now prose, paired by party, with no party-split claim. The cases table is now two sentences on what bears on immunity. War powers is cut to a pointer. Approval is cut to one sentence (see S41). Prose is 2,391 words. |
| M8 | Fixed (see Hat 2 SF14). The prose before the figure says the second question turns around for a check. A sentence after it reads the figure. |
| S3 | Partly declined. *CASA* is kept because brief §5 lists it for this lesson and the assignment asked for its stay posture. The other two problems are fixed: universal injunction is now defined, and *CASA* now sits under an explicit enforcement question instead of between "obeys" and "contempt". |
| S4 | Fixed. The panels use the spine's labels, with "Who can block it?" as the second, and the tabs keep one paragraph per label. |
| S36 | Fixed. Contempt is "a formal finding that they defied its subpoenas", in the lesson and the lecture. |
| S37 | Fixed. The table is read after it ("Only Johnson's trial came within one vote; every other fell at least ten short"). The lecture's tallies are cut to one guilty count per trial. |
| S38 | Fixed. Immunity is defined before *Fitzgerald*, and "conclusive and preclusive" is glossed before the tiers table. |
| S39 | Fixed. Probable cause and criminal contempt are both glossed, in the lesson and the lecture. |
| S40 | Fixed. The *Mazars* test is counted off in the lecture, with beats. |
| S41 | Declined in favor of Hat 1 S20 (ruling 7, the more neutral option). The paragraph is cut to two sentences as asked, but it keeps the cross-party Gallup averages, not the single Pew 30 percent. |
| S42 | Fixed. New challenge: a first-term president whose party has just lost the House. The lecture matches. |
| S43 | Fixed. Video point "Speeches rarely move opinion". |
| E1 | Adopted. The steel-man pause is varied ("What is the best case for it, built from a fact in this lecture?"), and "That is a contested question, and not a settled one" is cut. |
| E2 | Adopted. Q5 leads with the four questions. The steel-man is lighter, and a party-reversal probe is added. |
| E3 | Declined for this lesson. No lesson 5 item rewards "it's interim" or "it depends", and the assessment already has five questions. |
| E11 | Adopted. The Barrett sentence is cut. The lecture says "from Taft in 1912 to Trump in 2020". The video now narrates "on August 9" to match its point. |

#### Pack-wide rulings applied

Ruling 1: Scalia kept once (lesson 5 as the "elsewhere"), Jackson's "fluctuate" removed. Ruling 2: "king above the law" once, beside the majority's "not above the law… But Congress may not criminalize…". Ruling 3: narration paraphrases the 2024 majority, and the quotations appear only in paired places; *CASA* is paraphrased because the dossier has no dissent text. Ruling 4: the figure and the prose answer all four questions, and the lecture asks them as a set once. Ruling 5: every file that names both Justices Jackson gives their full names. Ruling 6: no Roman numerals or "III" in the lecture or video. Ruling 9: every fact is in the corrected `measures.md`, apart from the derivations below, and the lecture, video and assessment hold no number, name or quotation absent from the lesson.

#### Facts not stated in `measures.md` (arithmetic, structure, definitions)

- "(67 needed)" for the 2020 trial: 48 + 52 = 100 senators voting, so 67. The dossier states 67 for 1999 and 2021.
- "Every other fell at least ten short": 67 − 50 = 17 (1999), 67 − 48 = 19 (2020), 67 − 57 = 10 (2021).
- "More than a third of the senators present" can block a conviction: the converse of the two-thirds rule (M5.1).
- "A simple majority of those voting, since the Constitution sets no higher bar": Art. I §2 cl. 5 sets no threshold (S1; Hat 2 SF7's wording).
- "Against a sitting president in 1952, 1974, 1997 and 2020": a count of this lesson's own cases (*Youngstown*, *United States v. Nixon*, *Clinton v. Jones*, *Trump v. Vance*), not a census of all such rulings. The panel says so only by context; the lecture says "four rulings".
- "A higher court, or a president who will not comply" as who can block a ruling: the lesson's framing, from the appellate history of *J.G.G.* (M5.16) and the compliance pair.
- Definitions added at Hat 3's request: contempt of Congress, universal injunction, probable cause, criminal contempt.
- "First taken in 1973" for the Justice Department's position: M5.15 (OLC, 1973, reaffirmed 2000).
- The bar label "after Nixon resigned": Hat 2 EJ2, from the APP table note Hat 2 read.
- The video calls George Edwards "the scholar".

#### Sources changed

Removed because the body no longer uses them: *McGrain*; the War Powers Resolution, CRS R42699, the H. Con. Res. 86 roll calls, the OMB statement, the Libya roll call and the 116th Congress vote lists; *Trump v. New York* and *People v. Trump*; Gallup's Trump series and the October 2026 Pew report. Added: Lyman Abbott, *The Outlook* (S19). Edited: the *Trump v. United States* citation drops Barrett; the *CASA* citation states the stay posture; the en banc *J.G.G.* citation states the vacatur; the *Chadha* citation names White.

#### Word counts after the fixes

- Reading: **2,391 words of prose** (validator), grade 8.9, five `##` sections, three recall pairs, eight figure components, six links.
- Listening: **2,792 spoken words**, 117 percent of the prose, eight key lines, four think-pauses, 16.5 silences per thousand words.
- Video: **386 spoken words**, six scenes, three key lines, fourteen points, three stops (q1, q3, q4).
- Perspective tabs: 147, 144 and 156 words. Panels: 48, 56 and 56.

#### Check results (December 7, 2026, after the last edit)

- `pnpm -s validate-lesson ../bettercitizen-content/drafts/presidency 05-what-stops-a-president.mdx`: pass, 0 errors, 0 warnings.
- `check-lectures.mjs --pack presidency`: pass, no warning for lesson 5. Lessons 4 and 6 had length warnings at the time, from their own fixers.
- `check-videos.mjs --pack presidency --all`: pass, no warning for lesson 5.
- `check-lecture-facts.mjs --pack presidency`: 0 places to look.
- `check-lecture-facts.mjs --videos --pack presidency`: 0 places to look.
- `check-mdx.mjs`: all six lessons compile and conform.

#### For the editor

1. **Scalia's line.** Lesson 5 keeps it as ruling 1's one use outside lesson 6. When I checked, lessons 2, 3 and 4 still carried it (mid-edit), and lesson 1 did not. If any of them keeps it, one of us must drop it.
2. **The *CASA* majority line on enforcement** ("No one disputes that the Executive has a duty to follow the law…", Hat 1 M2) is left out, because ruling 3 would need a *CASA* dissent quotation and the dossier has none. Adding one to M5.16 would let a later edit use both.
3. **Dossier suggestions** (I did not edit `measures.md`): (a) M5.1 could state that the House threshold is unset, so a simple majority of those voting suffices, to anchor Hat 2 SF7's wording. (b) M5.5 could add the June 2023 referral tally (219 to 208, roll 285) from `notes/04-limits.md` §A2b, if the 2023 pairing should carry a tally again. (c) M5.16 could add the *CASA* lineup and a dissent sentence. (d) The four definitions above could go to the glossary.

## 06 · How strong should the presidency be?

Written by the lesson writer; this note was compiled by the editor-side session from the files and the checks, because the writer's run ended (a network failure) just before it wrote its own note. The writer's last log line recorded that the three perspectives were balanced within about 8 percent across the reading, lecture and video.

- **Validator (December 7, 2026):** 0 errors, 0 warnings. Reading 2,394 words of prose, 5 sections, 3 checks (2 recall pairs), 6 figures, 8 links. Listening 2,624 spoken words (about 21 minutes), 7 key lines, 4 think-pauses. Video 354 spoken words, 6 scenes, 2 stops. Assessment 4 multiple choice and 1 free response.
- **Checkers:** check-lectures, check-videos, check-mdx pass; lecture-facts and video-facts flag nothing.
- **Perspectives:** Unitary executive, Congressional primacy, Pragmatic functionalism; tab lengths about 289, 299 and 311 words. Named holders are listed in the tabs; the reviewers should confirm each is drawn from `measures.md` M6.4 to M6.13 and that each tab carries the strongest objection from each of the other two (M6.10).
- **For the reviewers to check:** the Pew figures against M6.1 and M6.2 (including the 2016 phone-era numbers, whose field dates are not verified); that Bauer and Goldsmith are not characterized; that the bridges (McConnell, Prakash's two books, Howell and Moe, Lessig and Sunstein) are described as the brief says; and whether any fact came from `notes/` rather than `measures.md`. The writer's own list of such facts was not recorded.

### Stage 4 fixes

Made on December 7, 2026 by the lesson 6 fixer, against the four reports in `adversarial/`, the rulings in `adversarial-review.md` and the corrected `measures.md`. Files changed: `lessons/`, `lectures/`, `videos/` and `assessments/06-how-strong-should-it-be.*`, and this note. No other file was edited.

#### Facts not taken directly from `measures.md`

These answer the questions the editor left above (Hat 2 SF20). The Pew figures were re-read by Hat 2 and match M6.1 and M6.2; the 2016 phone-era field dates remain unverified, and the figure's caption says to compare within pairs. Bauer and Goldsmith are not mentioned anywhere in lesson 6.

- **Derived from the dossier:** "13 to 21 points" at each handover (M6.2; Hat 2 recomputed it). "The three *Slaughter* dissenters joined that majority" (the *Cook* majority), from the lineups in M4.16 and M4.18. "Four boards and commissions" removed in 2025 (NLRB, MSPB, CPSC, FTC), from M4.15 and M4.21. "Wilson, Franklin Roosevelt and Eisenhower, in cases that reached the Court", from M4.21. "For the first time in 111 years" (M4.18). The earlier "August 2025" and "Only Roberts and Kavanaugh joined both 2026 majorities" are no longer in any lesson 6 file.
- **From `notes/`:** Lewis "ch. 8" in the source citation (`notes/05-argument.md` §4). "Chief Justice Rehnquist" in *Morrison* (M6.8 says "Rehnquist"; `notes/05-argument.md` §3 gives the title). The Lessig and Sunstein source is cited "as described by Calabresi and Prakash" (`notes/05-argument.md` §3), and the lesson paraphrases them.
- **Glosses the writer supplied, not in either file as definitions:** "the legislative veto, which let one or both chambers block an executive action by resolution, with no bill for the president to sign" (consistent with M5.8 and M6.8; the lesson does not state *Chadha*'s holding, which is only in `notes/04-limits.md` and `notes/05-argument.md`); "politicization", glossed as filling more of an agency's posts with a president's own appointees (the subject of Lewis's book; his own definition is not in the dossier).
- **Cross-pack pointers, checked against `packs/`:** *The Administrative State* (agencies, rulemaking and removal); *Emergency Powers* (Robert Jackson's categories); *The Supreme Court* (how the Court decides; it does not cover official acts, so the lesson no longer says it does); *Congress* (how the branch decides; it does not cover delegation or Chafetz's tools, so the lesson no longer says it does).

**Dossier changes the editor may want** (not made here): add *Chadha*'s holding to M5.8 or M6.8; add Lewis's own definition of politicization to M6.12; and say in M6.3 whether Pew asked its "more power than his predecessors" question about any earlier president. The lesson now says only that "this lesson has no matching question about an earlier president".

#### Hat 1 (partisan)

- **M4 (Must Fix), fixed.** The Trump-named 65 percent is now set against the 78 percent who said too risky of presidents in general (M6.1). The 69 percent poll is replaced by its partisan split (90 percent of Democrats, 49 percent of Republicans; M6.3), with the note that the lesson has no matching question about an earlier president to show whether that split would flip too. The lecture gives the 65 percent against presidents in general; it does not use the September 2025 poll.
- **S1, fixed under ruling 1.** Lesson 6 keeps Scalia's "ad hoc judgment", as the ruling allows, and the pragmatic tab also carries Thomas's *Cook* objection; the lecture now gives Thomas there too. To vary the pack's other recycled objection, Robert Jackson's "not fixed but fluctuate" is gone from lesson 6: congressional primacy's objection from the pragmatists is now Lessig and Sunstein (M6.9), who grant the founding history and still accept more presidential control today.
- **S2, fixed under ruling 2.** The "English Crown" line no longer appears in lesson 6. Pairing it with a majority reply inside the congressional tab would have given that tab alone a built-in rebuttal (the pattern Hat 1 faulted in S9), so the tab's argument from consequences is now Sotomayor's warning from the same dissent that "Inferior officers (and likely many employees within the civil service) wield some executive power" (M4.17). "A king above the law" appears once in the lesson and once in the lecture, each straight after the 2024 majority's "may not criminalize the President's conduct in carrying out the responsibilities of the Executive Branch under the Constitution" (M5.13), quoted as the unitary camp's reading of the same decision.
- **S3, fixed.** The closing no longer ends removal on the dissent's warning: "Whether the ruling reaches below agency heads, to inferior officers and the civil service, no case has decided." The lecture says the same in one clause.
- **S4, checked under ruling 3.** Not cited for lesson 6. In the live test, the 2024 majority (18 words) and Sotomayor's dissent (15 words) are now quoted side by side; *Slaughter*'s majority and dissent are each quoted; *Cook*'s concurrence and two dissents are quoted and its holding is given in the figure.
- **S9, fixed.** The unitary holders now name administrations of both parties: the Justice Department's 2021 advice that President Biden "may remove the Commissioner of Social Security at will" (M4.21) and President Trump's EO 14215. The narrator's "EO 14215 itself exempts the Fed's Board" is deleted. The order's real scope (monetary policy exempt, bank supervision covered; M6.11) is stated neutrally in the closing, and the q5 seed drops "even".
- **S22, fixed.** The four-question figure's "How often" row is now a cross-party record: removals of protected officers by Wilson, Franklin Roosevelt and Eisenhower that reached the Court; in 2025, removals at four boards and commissions and, for the first time in 111 years, an attempt on a Fed governor. The lecture mirrors it.
- **E15, adopted.** "Two studies are cited on every side. Both measure what political control costs; neither measures what it buys in responsiveness to voters." (lesson and lecture).
- **E16, adopted.** Congressional primacy now reads *Cook* as a partial vindication, since it called a protection Congress wrote constitutional and the three *Slaughter* dissenters joined that majority (lesson, lecture and video).
- **E17, kept as the ruling directs.** Lesson 6 has no dark chapter to pair.

#### Hat 2 (facts, lessons 4 to 6)

- **MF1, fixed.** The old assessment q3 and its "leaving the Federal Reserve 'for another day'" are gone. The figure now says the majority said its opinion "should not be read" to decide the Fed, and left courts outside Article III "for another day" (M4.16). The lecture drops "some courts" and uses "should not be read" for the Fed.
- **MF2, fixed.** See Hat 1 S9. The EO 14215 source citation now names the monetary-policy exemption and the coverage of bank supervision.
- **SF10, fixed.** "The majority opinion closes: 'The President is not above the law'" is gone from the lesson and the lecture. The 2024 majority is quoted from its closing paragraph with "may not criminalize…", introduced as what "the majority wrote", not as its last words.
- **SF16, fixed.** The figure and the lecture quote "conclusive and preclusive" as the opinion does, and give unofficial acts the opinion's own "no immunity", not the syllabus's sentence.
- **SF17, fixed.** Roberts's two lines are attributed to *Seila Law* and to *Slaughter* separately, in the lesson and the lecture. The *Slaughter* line now reads "to establish a hierarchy—a 'Chief Magistrate' with whom the buck stops" (M6.4).
- **SF18, fixed.** Howell and Moe ("a conclusion their publisher sums up as") and *The Living Presidency* ("as its publisher puts it") are now attributed to their publishers in the lesson, and Howell and Moe in the lecture. The Goldsmith publisher line, the *Imperial from the Beginning* line (and its source entry) and Chafetz's "numerous powerful tools" were cut for length, which also removes the attribution problem.
- **SF19, fixed.** "Where official acts end, the Court will decide case by case; *The Supreme Court* explains how it decides." The *Congress* pointer had the same fault (that pack covers neither delegation nor Chafetz's tools) and now reads "*Congress* shows how that branch decides". The lecture matches both.
- **SF20, fixed.** This note now lists the derived and `notes/` facts above.
- **EJ7, adopted.** The lecture's recall answer now says "For the Fed, Cook answered only for now, in an interim ruling."
- **M6.8 correction applied.** Kagan is described as "dissenting in part" in *Seila Law* (pragmatic tab and source citation).

#### Hat 3 (pedagogy)

- **M1, M4 and ruling 6, checked.** The lecture already asks the four questions as a set. Lecture 6 and video 6 have no Roman numerals and no name suffixes.
- **M2, fixed in part; one piece declined.** Scalia stays under ruling 1, and Robert Jackson's "fluctuate" is replaced (see Hat 1 S1). Declined: Hat 3's "you met this in Lesson 1". Ruling 1 lets one other lesson keep the Scalia line but does not say which, and lesson 1's fixer is working in parallel, so the cross-reference could become false.
- **M3 and ruling 5, fixed.** The lesson, lecture and video say "Justice Robert Jackson" at first mention, and the closing says "Robert Jackson's three categories". The source citations name "Justice Robert Jackson" (*Youngstown*) and "Ketanji Brown Jackson" (*Trump v. United States*, *Slaughter*). The q5 seed says "Robert Jackson".
- **S1, fixed.** The second recall pair's restatement now asks why the same 2026 decision can be a vindication for one camp and a warning for another. Assessment q3 no longer retests *Slaughter* and *Cook*: it applies the camps to a hypothetical 2028 final decision upholding the Fed governors' protection on the ground of tradition. Hat 3's proposed q3 ("Which reading … does the lesson attribute to pragmatic functionalism?") was not used, because its key could be matched against one sentence of the lesson.
- **S4 and S44, fixed.** The figure's second row now reads "Who can undo it?". The "How often" answer follows Hat 1 S22, not Hat 3's "In 2025 alone" count. Under ruling 7, the cross-party record is the more neutral choice, and Hat 1 E9 faults a Trump-only count in lesson 4's matching figure.
- **S31, fixed.** The figure and the lecture no longer use "stay" and "stays" together. They say the Court refused to let the firing take effect while the case goes on, "So she keeps her seat", and the caption keeps "a ruling on an application for a stay".
- **S45, fixed.** The lesson and the lecture define the legislative veto and politicization. "The fourth branch's powers" becomes "the independent agencies' powers". The lesson gives "the Federal Trade Commission (FTC)" at first mention, and the lecture gives it in full.
- **S46, fixed.** The evidence QuickCheck now asks which camp treats such a finding as bearing directly on design (key: pragmatic functionalism). Its choice lengths run 75 to 76 characters, and the key is not the longest.
- **S47, fixed.** q1 is now a transfer item, a 2029 change of party, with party-neutral choices. The stem no longer supplies the numbers, and the key does not repeat the key line.
- **S48, fixed with two departures.** The lecture now says "measure" for "record" and introduces Thomas before the evidence section. The lines on Chabot and Chafetz were cut, and lines 198–202 were rewritten. Departure 1: the *Slaughter* sentence says the opinion "should not be read" to decide the Fed, not Hat 3's "left the Federal Reserve 'for another day'", which Hat 2 MF1 shows is misattributed. Departure 2: the key line is "Slaughter: Congress may not shield the FTC. Cook: the Fed's shield holds, for now." Hat 3's "Cook: the Fed is open, for now" conflicts with Hat 2 EJ7, because *Cook* did answer for the Fed, for now. The new key line is used in the lecture, its gather and the video.
- **S49, fixed.** The video's live-test narration now states both votes and the overruling of *Humphrey's Executor*. It also gives each camp two readings, which q3 needs.
- **E1, adopted.** The stock sentence "That is a contested question, not a settled one." is cut. The steel-man pause stays, since lesson 6 is its home.
- **E2, no change.** Hat 3 keeps the full steel-man free response in lesson 6.
- **E3, addressed.** No "interim" or "it depends" key remains: q3's key is a camp's reading and q4's is a limit.
- **E4, declined.** The spine table ("Power | Who can undo it?" for seven powers) would bring in holdings from lessons 2 to 4, which five fixers are rewriting in parallel, so its parity cannot be checked this round. Its proposed synthesis question also has two defensible answers: the pack records no undoer for a pardon as well as for a pocket veto. Worth adding once lessons 2 to 4 settle.
- **E13, adopted.** "How much either study weighs depends on the camp."

#### Assessment

- **q1** is the Pew transfer item (Hat 3 S47). **q2** is unchanged and places an argument in a camp; one choice was reworded to balance lengths. **q3** applies the camps to a new case (Hat 3 S1). **q4** weighs evidence: a new twenty-country study, testing which named limit applies. It replaces the old q4, which recalled Lewis's limit. **q5** is the steel-man, with its seed corrected (Hat 1 S9, Hat 2 MF2, Hat 3 M3, and Lessig and Sunstein in place of Robert Jackson's "fluctuate").
- **Keys:** b, a, c, d. In no question is the key the longest choice: the lengths are q1 74–80 characters (key 75), q2 83–86 (key 85), q3 81–83 (key 82) and q4 79–81 (key 80). Every fact in the explanations is in the lesson. Video stops: q2 after the pragmatic scene and q3 after the live test, which now gives each camp its reading of both 2026 decisions.

#### Lengths and checks after the fixes

- **Reading:** 2,397 words of prose (band 1,400 to 2,400; it was 2,394). Tabs 303, 296 and 304 words, within 3 percent of each other. 5 sections, 3 checks (2 recall pairs), 6 figures, 8 links.
- **Listening:** 2,787 spoken words, about 22 minutes (band 1,800 to 2,800; 116 percent of the prose). 7 key lines, 4 think-pauses, 15.8 silences per 1,000 words.
- **Video:** 385 spoken words, 6 scenes, 5 key lines, 9 points, 2 stops.
- **Assessment:** 4 multiple choice and 1 free response.
- **Checks:** `validate-lesson`: 0 errors, 0 warnings. From the check root: `check-lectures` passes with no warning for lesson 6; `check-videos --all` passes; `check-lecture-facts` and `check-lecture-facts --videos` flag nothing; `check-mdx` passes.

