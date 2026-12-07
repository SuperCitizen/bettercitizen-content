# Hat 3: Pedagogy, Assessment and Ear review of *The Presidency*

Reviewer: fresh-context Hat 3 (did not write the draft). Read on December 7, 2026: `docs/pack-factory/adversarial-review-brief.md`, `LESSON_SPEC.md` 1.1.0, `VIDEOS.md`, `research/brief.md`, the six `research/review-notes/*.md`, and every file under `lessons/`, `lectures/`, `videos/` and `assessments/`. No lesson file was edited.

Method: read each lesson for craft and load; measured every multiple-choice and QuickCheck choice length by script; grepped every quotation and case across the six lessons and lectures to measure cross-lesson repetition; read each lecture as a listener (sentence length by script, then by ear); read each video with the sound off (scene titles, key lines and `- ` points only).

Counts: **8 Must Fix**, **49 Should Fix**, **14 Editor Judgment**. A short list of items for Hat 2 is at the end.

Line numbers are the file's own (frontmatter included).

---

## Must Fix

### Pack-wide

**M1. The four-questions spine disappears from lectures 2 to 5 and is never assessed on a new power.**

- `lectures/01-what-article-two-gives.md:16`: "You will also have four questions to carry into every lecture that follows." and `:222` key line "Four questions: where from, who can undo it, how often, both parties?"
- `lectures/02-…`, `03-…`, `04-…`, `05-…`: none names or asks the four questions as a set (grep: no "four questions", "where does it come from", "how often has it been used"; Lecture 2 asks "who can undo an order?" at `:132` without tying it to the spine). Lecture 6 returns to them at `:50`.
- `videos/02` to `videos/05`: no mention.
- Assessments: no question in lessons 2 to 6 asks the learner to put the four questions to a power. Only `assessments/01…yaml` q5 asks for "at least one of the four questions", and `02…yaml` q5 asks "who could undo the order".

Problem: the brief's goal (§1) is a learner who "starts asking four questions of any presidential act". The reading versions carry the spine in a figure (lessons 2, 3, 4, 6, and three of four in lesson 5), but a listener is promised the questions and then never hears them again for four lectures, and no assessment checks whether the learner can use them on a case. The pack's central transferable skill is untaught by ear and untested.

Rewrite: add a short "four questions" pass to each of lectures 2 to 5, just before "Let's gather it up", using only facts already in that lecture:

- Lecture 2: "Now the four questions from the first lecture. Where does an order come from? Article Two, or a statute. [beat] Who can undo it? A court, Congress, or the next president. [beat] How often? Roosevelt signed 3,726. In 2025 alone, there were 225. [beat] And both parties? Truman's order on the armed forces, and Eisenhower's at Little Rock."
- Lecture 3: "Put both tools to the four questions. The veto comes from Article One. Two-thirds of each house can undo it, and nothing undoes a pocket veto. Of 2,599 vetoes, 112 were overridden. Biden's veto in 2023 stood. Trump's in 2020 was overridden. [beat] Withholding money has no clause of its own. Congress undoes it by letting 45 days pass without a rescission. And from each party: GAO faulted Trump's hold on Ukraine aid, and cleared Biden's border pause."
- Lecture 4: "Now the four questions, for all three powers. Hiring comes from the text, and the Senate can refuse. [beat] Firing comes from 1789 and the cases, and the courts undo a firing only where a protection still holds. [beat] Pardoning comes from the text, and Congress cannot undo it. [beat] Both parties have used all three: acting officials faulted under Obama and Trump, removals by Wilson and Eisenhower, pardons by Clinton and Ford."
- Lecture 5: "Ask the four questions of a check, and the second one turns around. Not who can undo it, but who can block it. [beat] Impeachment: more than a third of the senators present can block a conviction. [beat] A court ruling: a president who will not comply, which is what the contempt case is testing. [beat] The voters: the calendar. No election reaches a second-term president."

And make the spine assessable: in `assessments/03…yaml` q5 add "Then answer the four questions for withholding appropriated money"; in `04…yaml` q5 add "Answer the four questions for the removal protection of the office you chose"; in `05…yaml` q5 add "For the check you rank first, answer the four questions, asking 'who can block it?' in place of 'who can undo it?'". Add one grading line to each `socratic_seed` ("Does the answer put all four questions to the power, with a dated count and a matched pair?"). Optionally add a point "- Four questions: in the lesson's figure" to each of `videos/02`–`05` closing scenes.

**M2. The same quoted objection closes the perspectives in all six lessons; the tabs in lessons 2 to 5 recycle Lesson 1 instead of arguing each lesson's own question.**

Measured by grep across lesson bodies and lectures:

| Quotation | Lessons | Lectures |
| --- | --- | --- |
| Scalia, "This is not analysis; it is ad hoc judgment." | 6 of 6 | 5 of 6 |
| Jackson, "not fixed but fluctuate" | 5 of 6 | 5 of 6 |
| Madison, "The natural province of the executive magistrate…" | 4 of 6 | 4 of 6 |
| Mortenson, "empty vessel"; Black, "refutes the idea…" | L1 and L2 | L1 and L2 |

Exact instances of the Scalia line as the objection to the pragmatists: `lessons/01…mdx:266`, `02…mdx:301`, `03…mdx:282`, `04…mdx:279`, `05…mdx:399`, `06…mdx:259`; `lectures/02:246`, `03:188`, `04:136`, `05:190`, `06:124`.

Problem: the brief (§3) says "Each lesson applies them to its own question". A learner reading in order meets the identical objection to the pragmatists six times, aimed at "balancing tests" in general, never at executive orders, impoundment, removal or immunity. This is the clearest place the pack reads as a stack rather than a series, and it trains the learner to recognise a quotation, not to argue. Keep the Scalia line in Lesson 1 (first use) and Lesson 6 (synthesis, with "you met this in Lesson 1"); replace it in lessons 2 to 5 with an objection already in that lesson:

- `lessons/02-executive-orders.mdx:301`, rewrite: "Each answer draws an objection from the others. Against the unitary reading, Justice Brandeis: dividing power was meant "to save the people from autocracy." Against congressional primacy, Jackson: the Constitution "also contemplates that practice will integrate the dispersed powers into a workable government." Against the pragmatists, the *Youngstown* majority's rule, which asks only where a power comes from: it "must stem either from an act of Congress or from the Constitution itself."" Mirror in `lectures/02:240–246`.
- `lessons/03-the-veto-and-the-purse.mdx:282`, rewrite: "Each answer draws objections from the others. Against the unitary answer stands Rehnquist's "neither reason nor precedent." Against congressional primacy stands the same memo's admission that an appropriation, by itself, does not require spending. Against the pragmatists' 1974 bargain stands Vought's answer to the bargain itself: "The President ran on a notion that the Impoundment Control Act is unconstitutional. I agree with that."" Mirror in `lectures/03:188`, and change the pragmatic probe in `assessments/03…yaml` q5 from Scalia to Vought.
- `lessons/04-hire-fire-pardon.mdx:279`, replace the Scalia sentence with: "And against the functional categories the pragmatists rely on, Chief Justice Roberts in *Slaughter*: an agency that enforces the law "exercises executive power—no ifs, ands, or quasis about it."" Mirror in `lectures/04:136`.
- `lessons/05-what-stops-a-president.mdx:399`, replace the Scalia sentence with: "To the pragmatic answer, the majority's own design: fixed tiers rather than case-by-case weighing, and the rule that in sorting acts "courts may not inquire into the President’s motives."" Mirror in `lectures/05:190`; keep the Scalia probe in `assessments/05…yaml` q5 only if the lesson keeps the line.
- Also drop the repeated Jackson "fluctuate" quotation from the pragmatic tabs where it does no work for the lesson's question (`lessons/03…mdx:278`, `05…mdx:393`; `lectures/03:178`, `05:186`), and say instead what the pragmatist asks of that lesson's case (for Lesson 5: "weigh a real executive interest against a specific need, as the Court did with the tapes").

**M3. Two Justices Jackson are presented as one.**

- `lessons/04-hire-fire-pardon.mdx:259`: "Justices Sotomayor, Kagan and Jackson dissented." then `:275`: "**Who holds it:** Jackson in *Youngstown*, the *Morrison* majority, …"
- `lectures/04-hire-fire-pardon.md:94`: "Justices Sotomayor, Kagan and Jackson dissented." then `:130`: "Justice Jackson holds it, concurring in Youngstown, and so does the majority in Morrison."
- `lectures/06-how-strong-should-it-be.md:106`: "From pragmatic functionalism, Justice Jackson objects…" and `:112` "Justice Jackson, concurring in Youngstown, in 1952."
- `videos/06-how-strong-should-it-be.md:36`: "Justice Jackson argued that practice integrates the dispersed powers…"; `videos/03-the-veto-and-the-purse.md:67`: "held by Justice Jackson and Justice Kagan".

Problem: Robert H. Jackson (1952) and Ketanji Brown Jackson (2026) are a sentence apart in Lesson 4 and its lecture. A listener who hears "Jackson dissented" in *Slaughter* and then "Justice Jackson holds [pragmatic functionalism], concurring in Youngstown" will reasonably infer one justice did both, a factual misconception the pack itself creates. Lesson 5 and its lecture get it right ("Justice Robert Jackson", "Justice Ketanji Brown Jackson"); the rest of the pack must match.

Rewrite: everywhere the 2026 justice appears, "Justice Ketanji Brown Jackson" (`lessons/04:259`, `lectures/04:94`). Everywhere the 1952 justice appears in a lecture or video, "Justice Robert Jackson" at least on first mention in that file (`lectures/01:170`, `02:200`, `03:178`, `04:130`, `06:106` and `:112`; `videos/03:67`, `videos/06:36`), and in `lessons/04:275` "Robert Jackson in *Youngstown* (1952)".

**M4. Roman numerals in spoken narration.**

- `lectures/05-what-stops-a-president.md:174`: "Its strongest argument: Article II gives the executive power to one person"
- `lectures/05-what-stops-a-president.md:150`: "George C. Edwards III studied the polls in a book called On Deaf Ears."
- `videos/05-what-stops-a-president.md:46`: "George C. Edwards III studied the polls and found the strategy usually fails."
- `videos/_intro.md:23`: "Start with the first lesson: What does Article II actually give the president?"

Problem: `listening.numbers` says "No Roman numerals", and video narration follows the same narrator rules. The synthetic voice will read "Article eye-eye" or "Edwards eye-eye-eye". The checkers missed these.

Rewrite: "Article Two gives the executive power to one person"; "The political scientist George Edwards studied the polls in a book called On Deaf Ears." (and the same in the video); "Start with the first lesson: what does Article Two actually give the president?" (The screen title card can keep "Article II".)

### Lesson 4

**M5. The lesson's core terms, "for cause" and "principal officer", are never defined.**

- `lessons/04-hire-fire-pardon.mdx:214`: "later the council protects her from removal except for cause."
- `lessons/04-hire-fire-pardon.mdx:194`: "[[term:advice-and-consent]] is the Senate's half, and for principal officers it cannot be skipped."
- `lectures/04-hire-fire-pardon.md:48`: "Later, the council rules that she may be removed only for cause." and `:26` key line "For principal officers, the president nominates and the Senate consents."

Problem: the whole removal half of the lesson, *Humphrey's*, *Seila Law*, *Slaughter*, *Cook* ("removed for cause"), the assessment's q3 and q5, and Lesson 6's student-loan-board check all turn on the difference between removal at will and removal for cause. A learner who does not know that "for cause" means "for misconduct or neglect, not over policy" cannot follow the invented ground that is meant to teach it. "Principal officer" is used, and *Edmond* defines only its opposite.

Rewrite: `:214` "later the council protects her from removal except for cause, meaning for a reason such as misconduct or neglect of duty, not for disagreeing with the mayor over policy." `:194` "and for principal officers, those who answer to no one but the president, such as department heads, it cannot be skipped." In the lecture, `:48` "only for cause. That means for misconduct or neglect, not for disagreeing with him." and before `:26` "Principal officers are the top ones, who answer only to the president."

**M6. A video point says the opposite of what happened to Lisa Cook.**

- `videos/04-hire-fire-pardon.md:35`: "- Cook: stay denied, 5 to 4"

Problem: with the sound off, "Cook: stay denied" reads as "Cook was not allowed to stay". The scene's key line ("Cook was an interim ruling, not a decision on removal for cause.") does not say she kept her seat, so a sound-off viewer can leave believing the president won. `VIDEOS.md` requires that what must be kept is on the screen.

Rewrite: "- Cook keeps her seat for now, 5 to 4".

### Lesson 5

**M7. The lesson's overload is hidden in tables that do not teach; two figures are dumps, and one caption claims what its table cannot show.**

- `research/review-notes/05-what-stops-a-president.md:78`: "A full draft ran to 3,316 words of prose. To reach 2,388, the lesson keeps vote tallies in tables (which are not counted as prose)".
- `lessons/05-what-stops-a-president.mdx:212–223`, figure "House votes on presidents short of impeachment", caption: "Each tabling vote in 2025 and 2026 drew yes votes from both parties; each contempt vote split mostly by party."
- `lessons/05-what-stops-a-president.mdx:261–269`, figure "After Trump v. United States: the cases against Donald Trump".

Problem: the brief asks whether Lesson 5's figures teach or dump. Of its six figures, the impeachment table, the three tiers, the midterm bars and the four-questions panels teach. The other two exist to move about 900 words of content off the prose count. The House-votes table gives six rows of tallies ("237–140, 47 present; 232–147, 47 present") with no party breakdown, so it cannot show the bipartisan tabling its caption asserts; the reader must take the caption on trust. The status table teaches one point (immunity did not end the federal case; the Justice Department's policy on sitting presidents did) buried among sentencing details ("unconditional discharge", undefined). The real reading load of this lesson is well past the 2,400-word band.

Rewrite: delete both figures and replace with prose that teaches the point.

- For `:210–223`: "Short of impeachment, the House can send impeachment resolutions to committee, as it did with George W. Bush in 2008 and Joe Biden in 2023, or table them, which sets them aside, as it did with three against Trump in 2025 and 2026. It can also hold officials in contempt, a formal finding that they defied its subpoenas: Attorneys General Eric Holder in 2012, William Barr in 2019 and Merrick Garland in 2024."
- For `:259–271`: "Immunity did not end the federal election case against Trump. The Special Counsel dropped it in November 2024 because of the Justice Department's longstanding position that a sitting president cannot be indicted, a position its Office of Legal Counsel took in 1973 and reaffirmed in 2000, and which no court has ruled on. A petition asking whether his 2019 statements about E. Jean Carroll were immune official acts is pending."
- Also cut `:227` (war powers) to one sentence pointing to *Emergency Powers*, and `:317` (approval) to one sentence (see S41). That returns the lesson to a load a reader can carry.

**M8. Lesson 5's four-questions figure answers three questions, not four.**

- `lessons/05-what-stops-a-president.mdx:333`: "Ask the pack's four questions of the three checks." The Panels at `:335–365` give "Where it comes from", "How often it has worked" and "One from each party" for each check. "Who can undo it" is missing from all three panels.

Problem: this is the figure that is supposed to let a learner lay the checks beside the powers of lessons 2 to 4, and the prose promises four answers. The missing question is also the one that needs adapting for a check, which is the most interesting teaching move available.

Rewrite: add one line to the prose ("For a check, the second question turns around: who can block it?") and one line to each panel:

- Impeachment: "**Who can block it:** more than a third of the senators present."
- A court ruling: "**Who can block it:** a president who does not comply; the 2025 contempt case tests this."
- The voters: "**Who can block it:** the calendar; no election reaches a second-term president."

---

## Should Fix

### Pack-wide

**S1. Lesson 6 re-teaches Lesson 4's *Slaughter* and *Cook* instead of building on them, and its assessment duplicates Lesson 4's.**

- `lessons/06-how-strong-should-it-be.mdx:342–344`: "In your own words: what did Slaughter and Cook settle between them, and what did they leave open?"
- `assessments/06-how-strong-should-it-be.yaml` q3 ("Which statement about the Supreme Court's decisions of June 29, 2026 is accurate…") tests the same holdings as `assessments/04…yaml` q2 and q3 and the Lesson 4 headline QuickCheck.
- Lesson 6 and its lecture repeat Lesson 4's quotations ("no ifs, ands, or quasis", "for another day", "as currently structured", Barrett's "carveout", Gorsuch's "reassigned").

Problem: Lesson 6's new content is how each camp reads the same decisions as vindication or warning (`:334–340`). The recall pair and the assessment test the holdings again instead of that reading.

Rewrite: Checkpoint at `:342`: "In your own words: why can the same 2026 decision count as vindication for one camp and a warning for another?" Answer: "The camps agree on what *Slaughter* and *Cook* held. They part on who should design offices: the unitary camp welcomes a fixed rule for the president, so it cheers *Slaughter* and worries over *Cook*; pragmatists value arrangements both branches built, so they cheer *Cook* and worry over *Slaughter*." Replace q3 with: "Which reading of the 2026 decisions does the lesson attribute to pragmatic functionalism?" a "*Cook* as vindication: Kavanaugh left any change to the legislative process" (correct); b "*Slaughter* as vindication: it gave presidents one clear, workable rule"; c "Both as warnings: each took the question away from Congress"; d "Neither: pragmatists treat court rulings as policy, not law". Balance lengths before saving.

**S2. Prakash's *The Living Presidency* is dropped into the unitary tab's "evidence" without a signal that it complicates the position.**

- `lessons/01-what-article-two-gives.mdx:239`: "Prakash's *The Living Presidency* (2020) argues that this power is narrow over war, lawmaking and treaties."
- `lessons/02-executive-orders.mdx:279`: "It also marks a limit: Prakash's *The Living Presidency* (2020) argues for narrow presidential power over war, lawmaking and treaties."
- `lectures/01:154`: "One caution. Prakash's own book, The Living Presidency, argues that this power is narrow over war, lawmaking and treaties."; `lectures/02:214`.

Problem: a learner reading "Its evidence" expects support. A sentence saying the unitary camp's own scholar thinks "this power is narrow" reads as a contradiction ("which power?"). The brief (§3) says to flag Prakash as someone who does not fit. Lesson 6 (`:264`) does it well.

Rewrite (L1 and L2 lessons): move it out of the tab to the replies paragraph: "Prakash himself complicates the picture: *The Living Presidency* (2020) pairs a president who controls the officers with a narrow power over war, lawmaking and treaties." Lecture 1: "One caution. Prakash himself, in a later book called The Living Presidency, argues that a president's power over war, lawmaking and treaties is narrow. Control of officers is not the same as power over everything." Cut it from Lecture 2.

**S3. *Trump v. CASA* appears twice, undefined, and in Lesson 5 it is a non sequitur.**

- `lessons/02-executive-orders.mdx:238`: "While it was challenged, *Trump v. CASA* (June 27, 2025, 6 to 3) held that "Universal injunctions likely exceed the equitable authority that Congress has given to federal courts.""
- `lessons/05-what-stops-a-president.mdx:273`: the same quotation inside a paragraph about presidents obeying rulings.

Problem: "universal injunction" is never defined in either lesson, and neither says why the holding matters. In Lesson 5 it sits between Truman's compliance and the *J.G.G.* contempt finding with no connective. Lesson 2 is the right home: it is about how courts undo orders.

Rewrite: in Lesson 2, "While it was challenged, *Trump v. CASA* (June 27, 2025, 6 to 3) narrowed one of the courts' tools. A universal injunction is a lower court's order blocking a policy for everyone, not only the parties who sued; such injunctions, the Court held, "likely exceed the equitable authority that Congress has given to federal courts."" Delete the *CASA* sentence from Lesson 5.

**S4. The perspective tabs and the four-question figures change format from lesson to lesson, which works against laying powers side by side.**

- `lessons/03…mdx:272–278` and `lessons/04…mdx:268–276`: each perspective is one dense paragraph with inline bold labels. Lessons 1, 2, 5 and 6 give each label its own paragraph.
- Four-question labels drift: Lesson 2 "Who can undo it? / How often has it been used?"; Lesson 3 "**How often.**"; Lesson 4 "**Undone by:** / **How often:**" as bullets; Lesson 5 "**How often it has worked:**"; Lesson 6 "Who can limit it?".

Problem: the spine only works if the learner sees the same four labels each time. The single-paragraph tabs in lessons 3 and 4 are the hardest text in the pack to scan, on a phone especially.

Rewrite: one paragraph per label in every tab. One label set in every four-questions figure: "Where does it come from? / Who can undo it? / How often has it been used? / One use from each party", with Lesson 5's second label as "Who can block it?" (see M8).

### Lesson 1

**S5. Two Wilsons, one surname.**

- `lessons/01-what-article-two-gives.mdx:137`: "On June 1, 1787, Madison's notes record: "Mr. WILSON moved that the Executive consist of a single person.""; `:204` "Woodrow Wilson"
- `lectures/01:24`: "a delegate named Wilson moved"; `:30` "Wilson answered"; `:124` "And Woodrow Wilson, five years before he became president…"

Problem: the 1787 delegate (James Wilson) and the 1908 author (Woodrow Wilson) both appear as "Wilson". By ear especially, "as big a man as he can" can attach to the delegate who wanted a single executive.

Rewrite: lesson `:137` "On June 1, 1787, James Wilson of Pennsylvania moved for a single executive. Madison's notes record: "Mr. WILSON moved…"" (confirm the delegation against `measures.md`). Lecture `:24` "a Pennsylvania delegate named James Wilson moved". Lecture `:30` "James Wilson answered".

**S6. "Herein granted" carries the Pacificus argument, but Article I's sentence is never put in front of the reader.**

- `lessons/01-what-article-two-gives.mdx:163`: "The *Three branches* pack sets it beside Article I's legislative powers "herein granted"."
- `lectures/01:102`: "Article One gives Congress the legislative powers "herein granted"."

Problem: `:200` (Pacificus) and `:237` (the unitary tab) turn on the contrast, and "herein" is legal Latin to most readers and all listeners. A two-word fragment does not let the reader see the contrast for themselves (`reading.overturn`).

Rewrite: lesson: "Article I opens differently: "All legislative Powers herein granted shall be vested in a Congress of the United States." Keep those two words, "herein granted", in mind." Lecture: "Article One gives Congress only the legislative powers "herein granted". That means the powers granted in that document, and no others."

**S7. The second recall pair's challenge parrots the sentence before it.**

- `lessons/01-what-article-two-gives.mdx:192–194`: "Suppose an amendment let a president raise a new army regiment by proclamation, with no vote of Congress. By Federalist 69's own comparison, would that move the office toward the British king or away from him?"; `:184` quotes the king's power of "RAISING and REGULATING fleets and armies by his own authority."
- `lectures/01:86–90`, the same think-pause.

Problem: `checks.apply` forbids "parroting the last sentence". Raising an army regiment is the quoted example with one noun changed.

Rewrite (applies the "strings" table to a new case): "A treaty comes to a vote with all 100 senators present, and 64 vote yes. A month later a second treaty gets 62 votes with 90 senators present. Did either win the Senate's consent?" Answer: "Only the second. The string is two-thirds of the senators *present*: 67 of 100, so 64 falls short, but 60 of 90, so 62 clears it." Use the same case for the lecture think-pause.

**S8. A joke distractor in the four-questions QuickCheck.**

- `lessons/01-what-article-two-gives.mdx:298`: "{id: 'c', text: 'Who can undo it, since Section 4 lets Congress forbid speeches'}"

Problem: no reader believes Section 4 lets Congress forbid speeches; the item becomes a three-way choice.

Rewrite: "Who can undo it, since the Senate must consent to his messages" (a plausible over-application of the "strings" the section just taught).

**S9. Assessment q4 marks a contested historical reading as wrong, and has a joke distractor.**

- `assessments/01-what-article-two-gives.yaml:57`: a "Taft changed his view of the office after he joined the Supreme Court"; `:65` "Nothing in the record shows Taft reversing himself, so (a) reads a contradiction…"
- `:59`: b "The Vesting Clause itself was amended at some point between 1916 and 1926"

Problem: whether Taft's *Myers* opinion departs from his 1916 book is a live question among historians; the lesson itself says only that "Taft complicates any tidy sorting" (`lessons/01:206`). Marking (a) wrong as a matter of record asks the learner to accept an interpretation as fact. Choice (b) is a joke: no one thinks the Vesting Clause was amended.

Rewrite the stem: "…What does the lesson conclude from the two positions taken together?" Then (a) is wrong as the lesson's conclusion, not as history; revise its explanation to "The lesson does not rest on whether Taft changed his mind; it reads the two statements as answers to two different questions." Replace (b) with "*Myers* rested on a statute, so the Vesting Clause gives no control" (a real near miss: *Myers* rested on Article II).

**S10. Lecture 1: three ear snags.**

- `lectures/01:120`: "There is no undefined residuum of power which he can exercise…" Rewrite: add after the quotation, "A residuum is a leftover. Taft denied that any leftover power sat behind the list."
- `lectures/01:134`: "In 1926 he wrote the Court's opinion in a case called Myers." and `:158`: "Justice Black, writing for the Court in a 1952 case called Youngstown." Two case names with no handle. Rewrite: "a case called Myers, which the fourth lecture opens with" and "a 1952 case called Youngstown, which the next lecture takes up". (Do not add the postmaster or steel facts unless Lesson 1 carries them.)
- `lectures/01:196`: "the First Congress created three departments: Foreign Affairs, renamed State that September, then War, and the Treasury." An aside inside a list. Rewrite: "In 1789, the First Congress created three departments: Foreign Affairs, War, and the Treasury. Foreign Affairs was renamed State that September."

**S11. Lecture 1 key line that cannot stand alone.**

- `lectures/01:140`: "> The Vesting Clause raises two questions: how far, and who directs."

Problem: heard alone (and in the gather at `:240`), "how far, and who directs" has no object.

Rewrite: "> The first sentence asks how far power reaches, and who directs the officers." (13 words)

**S12. Videos: the pack intro and Lesson 1's "first sentence" scene fail the sound-off test.**

- `videos/_intro.md:15–19`, scene "Six lessons", whose only point is "- Tools, limits, and the argument". `VIDEOS.md` asks for one point per lesson here. Rewrite the points: "- 1: What Article II gives" / "- 2–4: orders; veto and purse; people" / "- 5: What can stop a president" / "- 6: How strong it should be".
- `videos/_intro.md:25`: "> Four questions for every power." With the sound off the viewer never sees the questions. Rewrite: "> Where from? Who undoes it? How often? Both parties?"
- `videos/01-what-article-two-gives.md:35–39`, scene "The first sentence", whose only point is "- 1793: Pacificus against Helvidius". Sound off, the viewer learns two pen names and not the disagreement. Add "- Hamilton: a general grant of power" and "- Madison: the power to carry out laws".

### Lesson 2

**S13. A paragraph of thirteen counts, and the same pile in the lecture.**

- `lessons/02-executive-orders.mdx:205`: "…George Washington signed 8 orders and Abraham Lincoln 48. Franklin Roosevelt signed 3,726, the most of any president; Harry Truman 907; Dwight Eisenhower 484. Among recent presidents, Ronald Reagan signed 381, Clinton 364, George W. Bush 291, Obama 276, Trump in his first term 220, Biden 162, and Trump in his second term 294 so far."
- `lectures/02:84–90`: 225, 77, 2.9, 1943, 2024, 225, 1942, about 290, 440 in five sentences.
- `lectures/02:94` key line: "Both parties hold a record: Roosevelt by term, Trump by year since 1942."

Problem: the section's lesson ("read a count against the right comparison") drowns in the counts. The figure already shows single years. By ear, nine numbers in under a minute cannot be held, and "Roosevelt by term" is cryptic as a key line.

Rewrite (lesson): "By the American Presidency Project's term totals, as of December 2026, Franklin Roosevelt signed 3,726 orders, the most of any president, against 8 for Washington and 48 for Lincoln. Recent presidents run in the hundreds: Obama 276, Biden 162, Trump 220 in his first term and 294 so far in his second. Totals before 1945 include unnumbered and lettered orders." (If Truman, Eisenhower and Reagan go, trim `assessments/02…yaml` q2's explanation to match.) Lecture `:84–90`: "Single years tell you more. In calendar 2025, President Trump signed 225 orders. That is nearly three times the 77 Biden signed in his first year. [beat] No year since 1942 had reached that many. One caution. It is not an all-time record. In his first term, Roosevelt averaged 440 a year." Key line: "> Most orders ever: Roosevelt. Most in a year since 1942: Trump."

**S14. "CRS" is used before it is introduced.**

- `lessons/02-executive-orders.mdx:179`: "Legal effect is the key. CRS again:"

Rewrite at `:177`: "as the [[org:congressional-research-service]] (CRS) puts it".

**S15. The two near misses sit inside "Courts", and DACA and "arbitrary and capricious" are never explained.**

- `lessons/02-executive-orders.mdx:240`: "Two near misses were not orders at all. … [[issue:daca-and-dreamers|DACA]] was a Homeland Security memorandum of June 15, 2012 … held the Trump administration's 2017 rescission "arbitrary and capricious under the APA" (the Administrative Procedure Act)."
- `lectures/02:154–158`: "DACA was a Homeland Security memorandum from 2012. In 2020, the Court held that the Trump administration's rescission of it was arbitrary and capricious."

Problem: placed under "**Courts**", the paragraph reads as a third court example, when its point is classification (these were not orders). A listener hears "DACA" with no expansion and "arbitrary and capricious" with no meaning.

Rewrite: open the paragraph with "Not every presidential action that reaches court is an order." In the lesson: "DACA, a policy deferring deportation for some people brought to the United States as children, was a Homeland Security memorandum…" and "…"arbitrary and capricious under the APA" (the Administrative Procedure Act), meaning the agency had not adequately explained its choice." Lecture: "DACA, the program that paused deportation for some people brought here as children, was a Homeland Security memorandum from 2012. In 2020, the Court held that the attempt to end it was arbitrary and capricious. That means the agency had not adequately explained its choice."

**S16. The four-questions figure is neither introduced nor read.**

- `lessons/02-executive-orders.mdx:246–255` follows the "next president" paragraph with no lead-in and is followed directly by a Checkpoint.

Problem: `reading.figures-are-content` requires introducing a figure in prose and reading its meaning afterward. This is the first time a lesson answers the four questions; the reader should be told so.

Rewrite: before: "Put the order to the four questions from Lesson 1, and the answers fit in a table." After: "The second row is the one this lesson adds: three undoers, on very different ground."

**S17. The pragmatic-functionalism QuickCheck counts its lawyers wrong, phrase-matches its own answer, and includes a non-position.**

- `lessons/02-executive-orders.mdx:310`: "Three lawyers respond. Which response argues as a pragmatic functionalist would?" followed by four choices.
- `:314`: c "It turns on what Congress has granted, refused or let be", echoing the Checkpoint answer six lines up ("it depends on what Congress has granted, refused or left alone").
- `:315`: d "It is valid as soon as it is printed in the Federal Register", which is no lawyer's position.

Rewrite: "Four lawyers respond." Reword c so it does not echo the model answer: "First look at what Congress has done on federal buying, then decide". Replace d with a real near miss: "It is valid because Federalist 70 calls for energy in the executive" (unitary reasoning dressed as practical).

**S18. Assessment q3 is the Guantánamo facts relabelled, with a joke distractor; q4's correct answer contains the word it is testing.**

- `assessments/02-executive-orders.yaml:61`: "A president orders a federal facility closed within a year." (`lessons/02:242`: Guantánamo "closed as soon as practicable, and no later than 1 year").
- `:69`: b "Issue its own executive order reversing the president's"
- `:94`: q4 a "The order to seize the steel mills in April 1952" for "Which of these was an executive order?"

Problem: q3 is recall in disguise; (b) is implausible (Congress does not issue executive orders). In q4 the only choice containing "order" is the answer.

Rewrite q3: "A president orders an agency to move its headquarters out of Washington within a year. A majority in Congress wants to stop the move without going to court. Which step, of the kind Congress used in 2011, would work?" Replace (b) with "Override the order by a two-thirds vote in each chamber" (the classic confusion with a veto override). q4 (a): "Truman's seizure of the steel mills in April 1952".

**S19. Lecture 2 ear snags.**

- `lectures/02:60`: "Orders and proclamations must appear in the Federal Register." Rewrite: "…in the Federal Register, the government's official daily journal."
- `lectures/02:122`: "had ended with the close of hostilities" ("close" reads two ways). Rewrite: "had ended with the end of hostilities".

### Lesson 3

**S20. "Rescission" is not defined in the lesson, and "ICA" is used without being introduced.**

- `lessons/03-the-veto-and-the-purse.mdx:201`: "To cancel money, a president sends Congress a special message proposing a rescission, and the money must be made available…"
- `:205`: "said in 2021 that it "did not violate the ICA""; also `:211` and `:275` inside quotations.

Problem: the lecture defines both (`lectures/03:92`: "often called the ICA… A rescission is a cancellation."); the reading version should not be weaker than the lecture.

Rewrite `:201`: "By then Congress had written a general rule, the Impoundment Control Act of July 12, 1974 (the ICA). To cancel money, a president sends Congress a special message proposing a rescission, a law cancelling money already appropriated. The money must be made available…"

**S21. The lesson never says what the 2025 stay turned on, but assessment q4's answer depends on it.**

- `lessons/03-the-veto-and-the-purse.mdx:213`: "the government had, "at this early stage," made "a sufficient showing" that the Impoundment Control Act barred the grantees' suit under the Administrative Procedure Act."
- `assessments/03…yaml:57`: correct choice "The order was an interim stay about who could sue, not a merits ruling".
- `lectures/03:128`: "The government, the majority said, had made a sufficient showing, at this early stage, that the Impoundment Control Act barred the grantees' suit." (two asides in one sentence)

Problem: "barred the grantees' suit under the APA" is opaque to a reader without legal training; the assessment rewards a translation ("who could sue") the lesson never makes.

Rewrite (lesson, after `:213`): "In other words, the stay turned on who could sue, not on whether the withholding was lawful." Lecture: "The majority gave one reason. At this early stage, it said, the government had made a sufficient showing on a single point: the Impoundment Control Act barred the grantees' suit. [beat] Put another way, the order was about who could sue. It was not about whether the money could be held."

**S22. A number appears only in the figure.**

- `lessons/03-the-veto-and-the-purse.mdx:260`: "Of 14 GAO decisions since May 2025, 9 found a violation."

Problem: a figure should show what the prose taught, not carry the only statement of a fact; most readers skim panels.

Rewrite: add to `:205`: "Since May 2025 GAO has issued 14 such decisions and found a violation in 9." Or drop it from the panel.

**S23. "Section 681" is unexplained.**

- `lessons/03…mdx:278`: "and its section 681 concedes neither branch's constitutional powers." `lectures/03:180` the same.

Rewrite: "and the Act says, in its opening section, that it concedes neither branch's constitutional powers."

**S24. Lecture 3: number piles and asides in the veto half.**

- `:16`: "That day, two-thirds meant about 284 votes on the first bill, and about 283 on the second." Rewrite: "That day, it meant about 284 votes. Neither override came close."
- `:38`: "That is 7.3 percent of the regular vetoes." "Regular" is undefined by ear. Rewrite: "That is about 7 percent of the regular vetoes, the ones returned to Congress."
- `:48`: "322 to 87 in the House, and 81 to 13 in the Senate." Rewrite: "This time Congress overrode him, by wide margins in both chambers."
- `:88` (31 words, with an appositive aside): rewrite as two sentences: "In 1969, William Rehnquist was head of the Justice Department's Office of Legal Counsel. He concluded that a constitutional power to decline to spend "is supported by neither reason nor precedent." [beat] But he also noted that…" (This also drops "on the same page"; see Hat 2 notes.)
- `:122`: "The Solicitor General answered…" Rewrite: "The Solicitor General, the government's lawyer before the Supreme Court, answered…"
- `:126`: "A lower court's injunction, won by foreign-aid grantees, covered those funds." Rewrite: "Foreign-aid grantees had won an injunction, a lower court's order protecting those funds."

**S25. Lecture 3: "read", a vague key line, and ordinals in place of names.**

- `:132`: "Now read the order for what it did not do" ("read" reads two ways). Rewrite: "Now look at what the order did not do".
- `:136`: "> The 2025 order was a stay. It did not decide the merits." ("the merits" is jargon; "the 2025 order" is vague heard alone; same line in `videos/03:51` and the gather at `:218`). Rewrite: "> The 2025 stay was interim. It did not decide whether pocket rescissions are lawful." (14 words)
- `:188`: "Against the first, … Against the second, … Against the third…" makes the listener remember the order (`listening.no-asides` rules out "the former" and "the latter" for the same reason). Rewrite with names: "Against the unitary case… Against congressional primacy… Against the pragmatists…"
- `:198`: "Earlier I gave you a sentence from Clinton v. City of New York… Can you still say it?" asks for a 21-word quotation from memory. Rewrite: "Can you still say what it ruled out?" Answer: "A president cannot enact, amend or repeal a statute on his own."

**S26. Video 3: an unexpanded abbreviation, and the pocket rescission never reaches the screen.**

- `videos/03-the-veto-and-the-purse.md:43`: "GAO says the Act does not allow it."; `:63`: "Congressional primacy, held by GAO". Rewrite the first: "The Government Accountability Office, Congress's auditor, says the Act does not allow it."
- `:45`: "- August 2025: $4.9 billion". With the sound off, dollar figures do not say what a pocket rescission is. Rewrite: "- Pocket rescission: money expires before a vote".

### Lesson 4

**S27. The recess-appointment QuickCheck hangs on a rule the lesson never states and gives away its answer by quotation.**

- `lessons/04-hire-fire-pardon.mdx:198`: "made during a three-day break between pro forma sessions" ("pro forma" undefined).
- `:203`: a "Yes: twelve days is longer than the ten-day line"; `:209` explanation: "a recess of fewer than ten days is presumptively too short." The ten-day rule appears in the lecture (`lectures/04:40`) but not in the lesson body.
- `:204`: b "No: the Senate is in session when it says it is", which is the holding quoted verbatim at `:198`.
- Section 1 has only this challenge, with no "In your own words" restatement before it.

Rewrite `:198`: "…made during a three-day break between pro forma sessions, brief meetings at which no business is planned, because "the Senate is in session…". The Court added that a recess of fewer than ten days is presumptively too short." Choice b: "No: a Senate that can do business at those sessions is not in recess". Add before the QuickCheck: `<Checkpoint question="In your own words: what two ways around the Senate's consent does a president have, and what limits each?">` with a two-sentence answer.

**S28. "Quasi legislative or quasi judicial" and "independent counsel" are undefined; Scalia's wolf has no context.**

- `lessons/04-hire-fire-pardon.mdx:218`: "because Congress may protect members of "quasi legislative or quasi judicial agencies." *Morrison v. Olson* (1988), 7 to 1, upheld protection for an independent counsel over Justice Scalia's dissent: "But this wolf comes as a wolf.""
- `lectures/04:70` and `:74` the same. `:74` also has a 29-word holding sentence.

Problem: *Humphrey's* line is what *Slaughter* overruled, so the learner needs to know what a "quasi" agency is to understand "no ifs, ands, or quasis". The wolf line is opaque out of context and by ear.

Rewrite: "…members of "quasi legislative or quasi judicial agencies," bodies that write rules somewhat like a legislature and decide cases somewhat like a court." "…upheld protection for an independent counsel, a prosecutor appointed by judges to investigate high officials." Cut the wolf quotation, or gloss it ("his point: the threat to the president's power was plain on the statute's face"). Lecture `:74`, split the last sentence: "In 2020, in Seila Law, the Court ruled five to four. An agency run by a single director, it held, must have a head the president can remove at will."

**S29. The removal Timeline is not introduced or read, and carries facts the prose never mentions.**

- `lessons/04-hire-fire-pardon.mdx:222–235`: ten events, including the Tenure of Office Act and Andrew Johnson's impeachment (`:225`) and *Free Enterprise Fund* (`:229`, "two layers of protection", unexplained), none of which is in the prose. It follows `:220` and is followed directly by a Checkpoint.

Rewrite: before: "The swings are easier to see on one line." After: "Read the tags: Congress gave the first answers, the Court moved the line toward Congress in 1935 and back toward the president from 2010, and the 2025 orders were interim, not final." Either add one sentence on the Tenure of Office Act to the prose (it sets up Lesson 5's Johnson impeachment) or drop that row; gloss "two layers of protection" or drop *Free Enterprise Fund*.

**S30. The Seila QuickCheck's explanation teaches ahead of the lesson.**

- `lessons/04-hire-fire-pardon.mdx:249`: d "It stands only after notice and a chance to respond"; `:252`: "Notice and a chance to respond (d) was the narrow ground in Trump v. Cook in 2026", which the reader meets only in the next section.

Rewrite d: "Invalid: *Morrison* upheld protection for officers like her" (a near miss the section did teach), and its explanation: "*Morrison* upheld protection for an independent counsel, an inferior officer; *Seila Law* dealt with the head of an agency."

**S31. "Stay" and "stays" in one sentence, and the logic is never spelled out.**

- `lessons/04-hire-fire-pardon.mdx:261`: "By 5 to 4 it denied the government's application for a stay, so Governor Lisa Cook stays in office while her case continues."
- `lectures/06:186`: "In Trump v. Cook, five to four, the Court ruled on a request for a stay. Governor Lisa Cook stays in office…"; `lessons/06…mdx:326` similar.

Problem: a reader who does not know what the government's stay would have done cannot see why denying it keeps Cook in office; the pun on "stay" makes it worse by ear. Lecture 4 (`:100`) already explains it well: "The government asked for a stay, which would have let the firing take effect while the case went on. By five to four, the Court said no. So Cook stays in office."

Rewrite: bring Lecture 4's wording into `lessons/04:261` and `lectures/06:186`, and end with "So Governor Cook keeps her seat for now."

**S32. The *Cook* headline QuickCheck is orphaned after the perspective tabs, with weak distractors.**

- `lessons/04-hire-fire-pardon.mdx:281–291` tests the *Cook* section (`:255–263`) but sits after the tabs and their objections, with no restatement before it.
- `:286`: c "The Court held the Fed's protection unconstitutional, too late"; `:287`: d "The Court ruled for the president, but Cook stays one more term", which the explanation itself says "invents a term limit".

Rewrite: move it to follow `:263`, preceded by `<Checkpoint question="In your own words: why did Slaughter and Cook, decided the same day, come out differently?">`. Replace c with "The Court held the Fed's protection unconstitutional but let Cook stay" and d with "The Court ruled Cook may be fired only with the Senate's consent" (the *Myers* confusion).

**S33. The pardon section is a list of names in prose, with "commute" and "clemency" undefined.**

- `lessons/04-hire-fire-pardon.mdx:297–301`: about twenty named recipients and five counts in three paragraphs; "commuted about 4,000 sentences" (`:297`) and "4,245 acts of clemency" (`:301`) are never explained. `lectures/04:162`: "commuted about 4,000 sentences".

Problem: the section's lessons (two written limits, *Garland*'s breadth, the pairing across parties, the open self-pardon question) are buried; a reader cannot tell a pardon from a commutation, which matters for reading the counts.

Rewrite: open the paragraph at `:297` with "Clemency covers pardons, which forgive an offense, and commutations, which shorten a sentence but leave the conviction." Keep one group example and one associates-or-family example per party, and cut the rest (Weinberger's name, the Fauci and Milley list, the November 2025 count of 77). Lecture `:162`: "commuted, meaning shortened, about 4,000 sentences".

**S34. Assessment q4 repeats the lesson's own pardon QuickCheck and the lecture's think-pause.**

- `assessments/04-hire-fire-pardon.yaml:54`: "a state charge of tax fraud, a federal charge of lying to Congress, and articles of impeachment…"
- `lessons/04:310–316`: a state conviction, a federal crime not yet charged, an impeachment, a future crime. `lectures/04:178`: the same four.

Problem: a learner who did the check has done the assessment; it is no longer a measure. The lecture's four-item list is also too long to hold by ear.

Rewrite q4 as a transfer to *Garland*'s "not subject to legislative control": "Congress passes, and the president signs, a law letting two-thirds of both houses cancel any pardon within 90 days. What is the law's problem?" a "The pardon power is "not subject to legislative control," so it would take an amendment" (correct); b "Nothing: Congress may limit any power by a two-thirds vote of both houses"; c "Only the courts, not Congress, may cancel a pardon once it is granted"; d "It is valid for federal crimes but not for cases of impeachment". Balance lengths. Lecture `:178`: drop impeachment and test three cases.

**S35. Lecture 4: the Decision of 1789 is told out of order and its paradox is never resolved.**

- `lectures/04:56`: "The House struck the words "removable by the President," thirty-one to nineteen. But first it added a clause that assumed the president had the power anyway."

Problem: the listener hears that the House struck a removal clause, then that it had assumed the power, with no reason; the two scholarly readings arrive eight lines later.

Rewrite: "The House first added a clause that assumed the president could fire the secretary. Then it struck the words "removable by the President," thirty-one to nineteen. [beat] Why strike them? Scholars still argue. Saikrishna Prakash reads the votes as saying the power came from the Constitution, not from this law. Jed Shugerman reads a Congress that "retreated to ambiguity in order to compromise."" Delete `:64`.

### Lesson 5

**S36. "Contempt" is never defined.**

- `lessons/05-what-stops-a-president.mdx:210`: "and it holds officials in contempt." `lectures/05:64`: "The House can also vote to hold officials in contempt."

Rewrite: "…a formal House finding that an official defied its subpoena." (included in the M7 rewrite).

**S37. The impeachment table is not read, and the lecture recites every tally.**

- `lessons/05-what-stops-a-president.mdx:197–206` is followed by "The nearest miss was never impeached." which adds a new fact rather than reading the table.
- `lectures/05:42–54`: 35, 19, 45, 55, 50, 50, 48, 52, 47, 53, 10, 57, 43, 67 in four paragraphs.

Rewrite (lesson, after the table): "Only Johnson's trial came within one vote of conviction. Every other vote fell at least ten short of two-thirds." Lecture: "Andrew Johnson was impeached in 1868. The Senate fell one vote short of convicting him. [beat] Bill Clinton was impeached in 1998. The Senate acquitted him on both articles, far short of two-thirds. [beat] Donald Trump was impeached in 2019 and acquitted in 2020, again far short. [beat] And Trump was impeached again in 2021. This time 57 senators voted guilty, ten short of the 67 needed."

**S38. "Absolute immunity" is used before immunity is defined, and "conclusive and preclusive" is never glossed.**

- `lessons/05-what-stops-a-president.mdx:243`: "gave presidents absolute immunity from damages suits"; `:245` then defines "[[term:presidential-immunity]] is protection from lawsuits or prosecution for official acts".
- `:251` table row and `:257`: "conclusive and preclusive" constitutional authority (also `lessons/04:295`).

Rewrite: move the definition sentence to open the `:243` paragraph. Before the tiers table: "The top tier covers powers the Constitution gives the president alone, which the Court called "conclusive and preclusive": Congress cannot act on them and courts cannot examine them."

**S39. The *J.G.G.* sentence is legal shorthand.**

- `lessons/05-what-stops-a-president.mdx:273`: "In *J.G.G. v. Trump* a district judge found probable cause of criminal contempt on April 16, 2025, over deportation flights to El Salvador. Two D.C. Circuit panels vacated his orders; the full court heard argument…"; `lectures/05:116` the same.

Rewrite (lecture; adapt for the lesson): "In April 2025, in a case about deportation flights to El Salvador, a federal judge found probable cause, enough reason to go forward, to hold officials in criminal contempt, the charge for defying a court's order. Two appeals panels set his orders aside. The full appeals court in Washington heard the case in September 2026, and as of December it had not decided."

**S40. Lecture 5: the *Mazars* test is a four-part list that is not counted off.**

- `lectures/05:62`: "But it added a test with four parts. Does the legislative purpose warrant… Is the subpoena… What evidence… And how heavy…"

Rewrite: "But it added a test with four parts. [beat] First, does the legislative purpose warrant involving the president at all? [beat] Second, is the subpoena no broader than reasonably necessary? [beat] Third, what evidence shows the purpose? [beat] And fourth, how heavy is the burden on the president?"

**S41. The approval paragraph is decoration, and the lecture never says whose approval.**

- `lessons/05-what-stops-a-president.mdx:317`: five numbers from two pollsters to make the point that approval "has no legal force".
- `lectures/05:146`: "from 70.1 percent for Kennedy down to 41.1 percent… In a Pew survey ending October 4, 2026, 30 percent approved."

Rewrite (lesson): "Approval polls track the mood between elections but have no legal force: Pew found 30 percent approving of President Trump in a survey ending October 4, 2026, and every power of the office stayed where it was." Lecture: "Gallup's averages for whole terms run from about 70 percent for Kennedy down to about 41 for Trump's first term. In a Pew survey ending October 4, 2026, 30 percent approved of President Trump."

**S42. The voters challenge is close to the real 2026 case the section just described.**

- `lessons/05-what-stops-a-president.mdx:327`: "A second-term president's approval falls to 30 percent a year before a midterm." The section has just given Pew's 30 percent for President Trump, a second-term president, in October 2026, a month before the 2026 midterm. `lectures/05:156` the same.

Problem: `checks.recall-pair` asks for "a case the section did not discuss"; this is that case with the name and one date changed, so the learner can answer by recall rather than by applying the calendar rule.

Rewrite: "A first-term president's party has just lost the House at the midterm, and the next presidential election is two years off. Which of the voters' checks has been used, and which is left?" Answer: "The midterm has been used: it reached him indirectly, by handing the House and its tools to the other party. Reelection is the check left, because a first-term president faces the voters again. Approval, however low, carries no legal force."

**S43. Video 5: the speeches finding never reaches the screen, but its stop tests it.**

- `videos/05-what-stops-a-president.md:46–52`: "And speeches rarely move opinion." has no point; `[check q4]` (`assessments/05…yaml` q4) asks about both the speech and the midterm.

Rewrite: add "- Speeches rarely move opinion" after that sentence.

### Lesson 6

**S44. The removal figure's third answer is not a count, and its second question is renamed.**

- `lessons/06-how-strong-should-it-be.mdx:211`: "| How often has it been used? | Against a Fed governor: first attempt in 111 years, August 2025 |"
- `:210`: "| Who can limit it? | …"; `lectures/06:52–54` the same.

Problem: after five lessons of "a dated count", the answer is a first-ever attempt; "limit" replaces "undo" in the lesson where the spine is supposed to pay off.

Rewrite: "| Who can undo it? | The courts, where a protection holds: yes under *Humphrey's* (1935), not for the FTC after *Slaughter* (2026) |" and "| How often has it been used? | In 2025 alone: members of four boards and commissions, and 17 inspectors general |" (Lesson 4's figure). Lecture `:52–54` to match.

**S45. Four undefined terms carry Lesson 6's evidence and its reading of the cases.**

- `lessons/06…mdx:257`: "The legislative veto, which White called "an important if not indispensable political invention""; `:251` "dissenting in *INS v. Chadha* (1983)". `lectures/06:112`, `:120`. Neither the legislative veto nor *Chadha* is explained anywhere in the pack (Lesson 5 `:227` also cites *Chadha* without a handle).
- `:286`: "that politicization hurts performance…"; `lectures/06:146`.
- `:340`: "the fourth branch's powers "have just been reassigned to the President.""; `lectures/06:210`.
- "FTC" is never expanded in Lesson 6 (`:210`, `:319`) or Lecture 6 (`:52` "Not for the FTC").

Rewrite: "the legislative veto, a provision letting one or both chambers block an executive action by resolution, with no law for the president to sign, which the Court struck down in *INS v. Chadha* (1983)" (check the holding's wording against `measures.md`). "politicization, filling more of an agency's posts with political appointees rather than career staff" (check Lewis's own definition in `measures.md`). "the independent agencies' powers" in place of "the fourth branch's powers" (Lesson 4's wording at `:259`). "the Federal Trade Commission" on first mention in Lesson 6 and Lecture 6.

**S46. The evidence QuickCheck can be passed by picking the only balanced answer.**

- `lessons/06-how-strong-should-it-be.mdx:297`: c "That control has a price and a payoff; which counts more is the dispute" against three absolute choices.

Problem: in a pack that never gives a verdict, a test-wise reader picks the "it's a trade-off" option without reading.

Rewrite as: "A new study finds that agencies whose heads serve at the president's pleasure adopt a new president's priorities within months, but score lower on management audits. Which camp treats this as weighing directly on how agencies should be built?" a "Pragmatic functionalism, since for it design is a matter of trade-offs" (correct); b "Unitary executive, since responsiveness is the value it puts first"; c "Congressional primacy, since the study shows a cost of presidential control"; d "All three equally, since all three accept the same record". Each distractor is a real near miss from `:286–290`.

**S47. Assessment q1 is the key line with numbers attached, and its answer is visibly the shortest.**

- `assessments/06-how-strong-should-it-be.yaml:18`: c "Each party's answer moved with the party in the White House", the verbatim key line of `lectures/06:16` and `videos/06:16`, 59 characters against distractors of 66 to 77.

Problem: anyone who watched the video picks it without understanding; the stem also supplies the numbers that show the flip.

Rewrite as a transfer: "Suppose the White House passes to the other party in 2029, and Pew asks the same question that year. If the pattern in this lesson holds, which result would you expect?" a "Democrats grow less worried about more power, Republicans more worried" (correct); b "Both parties grow less worried, since a new president means a fresh start"; c "The public's overall share saying too risky falls below half" (fails on the stable 73 to 78 percent); d "No change, since the earlier flips came from Pew's move online" (fails on the method note).

**S48. Lecture 6: names and terms the listener has not been given.**

- `:102`: "which Chabot found". Rewrite: "which the scholar Christine Chabot found".
- `:152`: "They record how well programs run… They do not record…" ("record" reads two ways in a pack where "the record" is a noun throughout). Rewrite: "They measure how well programs run… They do not measure…"
- `:160`: "Thomas treats policy arguments as arguments against the Constitution." Thomas is not introduced until `:196`. Rewrite: "Justice Clarence Thomas, dissenting in the Cook case, treats…"
- `:184`: "And it left the Federal Reserve, and some courts, "for another day."" ("some courts" means nothing by ear). Rewrite: "And it left the Federal Reserve "for another day.""
- `:190` key line: "> Slaughter settled the FTC. Cook left the Fed open, for now." (also `videos/06:53`, gather `:250`). Rewrite: "> Slaughter: Congress may not shield the FTC. Cook: the Fed is open, for now." (14 words)
- `:198–202`: "The majority opinion closes: "The President is not above the law." And the three dissenters in Slaughter also joined the majority in Cook." Heard after Sotomayor's 2024 dissent, "the majority opinion" has no clear referent, and the *Cook* sentence has no point. Rewrite: "The 2024 majority had ended with its own answer: "The President is not above the law." [pause] And in 2026, the three justices who dissented in Slaughter all joined the majority that kept Lisa Cook in office."
- `:256`: "the "numerous powerful tools" Chafetz describes". Rewrite: "the legal scholar Josh Chafetz".

**S49. Video 6 points carry facts the narration never says.**

- `videos/06-how-strong-should-it-be.md:48`: "- Slaughter: 6 to 3, Humphrey's overruled"; `:49`: "- Cook: 5 to 4, an interim ruling". The narration (`:46`) gives neither vote nor the overruling.

Problem: `VIDEOS.md`: a point is "never a new fact and never a sentence the narrator did not cover".

Rewrite `:46`: "In Trump v. Slaughter, six to three, it held that Congress may not protect FTC commissioners from removal, and overruled Humphrey's Executor. In Trump v. Cook, five to four, an interim ruling, it kept Governor Lisa Cook in office while her case goes on."

---

## Editor Judgment

**E1. The steel-man pause and its stock sentence close every lecture's argument.** `[pause 5s]` appears in all six lectures (`01:190`, `02:252`, `03:194`, `04:144`, `05:196`, `06:140`), and "That is a contested question, not a settled one." in all six (`01:186`, `02:254`, `03:190`, `04:140`, `05:198`, `06:168`). The spec allows one steel-man a lecture in a contested pack, and the brief places it in Lesson 6. By the fourth lecture the formula will sound automatic. Consider keeping the full steel-man pause in lectures 1 and 6, varying it in 2 to 5 (for example, "Which piece of evidence would the side you doubt lean on hardest?"), and cutting the stock sentence wherever the paragraph before it has already said what the evidence cannot settle.

**E2. All six free responses ask for the same move.** Each `q5` asks the learner to steel-man the position they find least convincing. That is good practice once or twice, but six times trains a ritual. With M1, consider making the free responses in lessons 2 to 5 lead with the four questions applied to a new case and keep the full steel-man for lessons 1 and 6.

**E3. "It's interim" or "it depends" is often the right answer.** Correct choices that are the qualified or not-yet-settled option: `assessments/02…yaml` q2 ("since 1942"), `03…yaml` q4 ("interim stay"), `06…yaml` q3 ("Cook, an interim ruling"); QuickChecks at `lessons/02:314`, `04:285`, `06:297`. The pack does counter it once (`06…yaml` q3 b, "Both were interim stay orders", is wrong). Add one or two more items where "not settled" is the trap, for example a question on what *Slaughter* did settle. On length: no correct answer in the pack is the longest (good), and the correct answer is the strict shortest in 7 of 24 multiple-choice questions, near chance; the two clear cases are `02…yaml` q2 (50 characters against 60 to 70) and `06…yaml` q1 (see S47).

**E4. Lesson 6 could make the spine pay off across the whole pack.** Its four-questions figure covers only removal. A two-column table, "Power | Who can undo it?", with one row each for the executive order, the regular veto, the pocket veto, withholding money, appointment, removal and the pardon (all answers already in lessons 2 to 4), would show at a glance that the pack's powers differ most on the second question, which is where the three camps part. If added, a synthesis question fits: "Which of these, once used, does the pack record as having no undoer at all?" (pocket veto).

**E5. Lessons 3 and 4 are at the cap with two subjects each.** Both sit at about 2,385 words of prose, with the real reading load (tabs, figures, checks) near 2,900 and 3,450 words. Lesson 3 could drop Tyler's first override, the Bank veto quotation and the *Pocket Veto Case* holding (keep the rule, cut the case) without losing a mechanism. Lesson 4 could cut the Tower, Daschle and Gaetz paragraph (`:196`), the Vacancies Act cases (`:198`, last two sentences) and *Wiener*.

**E6. Lesson 1's cold open and first figure.** `lessons/01:118`, "and apart from impeachment it has no clause on removing any officer but the president", is a double exception in a cold open; the brief's "it says nothing about firing anyone" is cleaner. The word-count DataBars (`:122–133`) sit between the cold open and the first section and are never read in prose; one sentence after them ("Choosing the officeholder took more words than everything the officeholder may do.") would do it.

**E7. Lesson 1's flood QuickCheck and its third recall pair.** `lessons/01:215` stem ("and no statute forbids it") echoes Roosevelt's "unless such action was forbidden"; option b then repeats it. The restatement at `:208` is Pacificus against Helvidius, while the challenge at `:214` tests Roosevelt against Taft; the bridge sentence carries it, but a reader who mastered 1793 is tested on 1913.

**E8. Lesson 2 runs two sections without a check.** "What the count of orders shows" and "The same pen" (`:203–232`) have no check; the count section's real skill (reading a number against the right comparison) is tested only in the assessment. A short QuickCheck on a headline ("most orders ever") would fit after `:224`. The first QuickCheck's bridge sentence (`:189`, "a title sounds like a rank") all but states its answer.

**E9. Lesson 3's lecture cold open and pragmatic tab.** "Finish the Arkansas Valley Conduit Act" and "Miccosukee Reserved Area Amendments Act" (`lectures/03:8`) are a mouthful and a likely mispronunciation; the brief's own handles ("a water pipeline in Colorado and a land bill in Florida") would serve the ear. Separately, the pragmatic tab's holders on impoundment (`lessons/03:278`: Jackson, Kagan in *Seila Law*, Cameron) never wrote about withholding money, so a learner cannot name who holds that view on this question; Hat 1 may want to weigh in.

**E10. Lesson 4 small items.** `:295` cites *Trump v. United States* ("conclusive and preclusive") a lesson before it is taught; a "(Lesson 5)" pointer would help. *Wiener* (`:220`) has no handle.

**E11. Lesson 5 small items.** `:257`, "Justice Amy Coney Barrett joined all but the part that limits evidence of official acts at trial", refers to a part the lesson never describes; cut or explain. The six-president list in `lectures/05:132` could become "six have been, from Taft in 1912 to Trump in 2020". The video's point "- Resigned August 9, 1974" (`videos/05:11`) gives a date the narration does not say.

**E12. Lecture 2's EO number and Lesson 2's challenge.** "Executive Order 9066" (`lectures/02:116`) may be read as "nine thousand sixty-six"; consider "the order known as ninety sixty-six" or "Roosevelt's order of February 1942". The undoers challenge (`lessons/02:263`) asks which undoer has "the firmest ground", a judgment the answer argues well, but say so in the question ("and why, on this lesson's test").

**E13. Lesson 6's ambiguous antecedent.** `:290`, "Its weight depends on the camp.", follows a sentence about the Alesina and Summers correlation; it means both studies. Rewrite: "How much either study weighs depends on the camp."

**E14. Decimals by ear.** Round where the decimal is not the point: "2.9 times" (`lectures/02:86`, `videos/02:32`) to "nearly three times"; "7.3 percent" (`lectures/03:38`) to "about 7 percent" (see S24); "4.9 billion dollars" can stay.

---

## Noted for Hat 2 (fact and parity), not scored here

- `lectures/03:88`: "But on the same page, he noted…". The lesson (`:199`) says only "while noting"; "the same page" is a new claim (removed by the S24 rewrite).
- `assessments/04…yaml` q3 explanation quotes "failed to afford Cook the procedural protections to which she was entitled by statute", which is not in the lesson body.
- `assessments/02…yaml` q3 d, "Bar funds for the closure in an enacted defense law"; the lesson says the act barred funds "for moving detainees into the United States or building facilities to hold them", not funds for the closure.
- If S13 cuts Truman, Eisenhower and Reagan from `lessons/02:205`, `assessments/02…yaml` q2's explanation must drop them too.
- `lectures/04:40` states the ten-day presumption that the lesson body lacks (fixed by S27).

---

## What works well

- **Cold opens.** All six open on something concrete and surprising: the arithmetic of Article II, one policy reversed six times by memorandum, a majority that lost twice, two firings a century apart, eight to nothing then sixteen days, and the Pew flip. Lessons 4 and 6 are model cold opens.
- **Interim versus final.** The pack teaches, and then tests, the difference between a stay and a merits ruling (the 2025 impoundment stay, *Wilcox* and *Boyle*, *Cook*). The headline-correction items (`lessons/04:281`, `assessments/03…yaml` q4) are real media-literacy transfer, and the Timeline's Ruling/Interim tags make the distinction visible.
- **Closings.** Every lesson separates what is settled, what is settled for now, and what is argued, then hands off by the next lesson's title. The brief's three layers survive intact.
- **Transfer items with arithmetic.** `assessments/03…yaml` q1 (260 of 420 voting), `05…yaml` q1 (two-thirds of 98 present), `04…yaml` q1 (the hearing examiner as an inferior officer) and `05…yaml` q2 (motive in sorting acts) make the learner apply a rule to new numbers or facts. No correct answer is the longest choice, answer positions are well spread, and nearly every explanation says why each near miss fails.
- **Socratic seeds.** Each gives the coach concrete grading criteria, the named holders to expect, targeted probes and the party-reversal test, and tells the coach never to say which side is right.
- **Invented ground.** The mayor and the parks commissioner (`lessons/04:214`), the product made abroad (`lessons/02:310`), the ethics-bill diaries (`lessons/05:235`) and the student-loan rate board (`lessons/06:348`) teach fought-over mechanisms on ground nobody owns, as the spec asks.
- **Bridges between sections.** Lesson 3's signed-bill QuickCheck ("three projects… will not be built") lands on "none of them", then hands straight to impoundment. Lesson 1's Taft paragraph points forward to Lesson 4.
- **Lecture craft.** Every lecture has a promise and a map, think-pauses answerable from what was said, a recall prompt, a counted gather and a close that returns to the opening image. Lecture 4's close ("the chain of dependence… is still being argued, link by link") is the best in the pack, and its explanation of the *Cook* stay is clearer than the lesson's.
- **Lesson 6's evidence section.** Naming each study's limit ("management scores… not how closely they follow what voters chose"; "a correlation across sixteen countries, not proof of cause") and the line "Evidence can price political control. It cannot say whether the price is worth paying." teaches the reader what evidence can and cannot do in a values fight.
- **Videos.** Every contested video gives each perspective its own point with parallel verbs, and the stops sit after the scene that teaches what they test.
