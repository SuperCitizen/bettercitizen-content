# Review notes: Civil Rights (`packs/civil-rights/`)

For https://github.com/SuperCitizen/bettercitizen.ai/issues/57, under the shared criteria in https://github.com/SuperCitizen/bettercitizen.ai/issues/52. Written December 26, 2026 against lesson spec 1.2.0 and the Pack Factory workflow. AI-drafted (Claude Opus 5.6). Its reviewers were AI models too. Chris gave the go-ahead to publish it on December 26, 2026; no line-by-line review by a person is recorded here. Stages 1 to 4 are finished: the pack has been researched, written, checked by script, and put through an adversarial review whose findings and fixes are in `adversarial-review.md`. It moved from `drafts/` to `packs/` when Chris asked for its covers. No lecture audio has been made.

## Where each lesson stands

| Lesson | Reading | Lecture | Validator |
|---|---|---|---|
| 1. What does "equal protection of the laws" actually require? | 2,000 words, 4 checks | about 19 minutes | 0 errors, 0 warnings |
| 2. How did "separate but equal" fall, and what replaced it? | 2,000 words, 4 checks | about 20 minutes | 0 errors, 0 warnings |
| 3. When may the law treat men and women differently? | 2,000 words, 4 checks | about 20 minutes | 0 errors, 0 warnings |
| 4. When may the law count race? | 2,000 words, 4 checks | about 21 minutes | 0 errors, 0 warnings |

Each also has a five-question assessment and a short video script, and the pack has an intro video script. All four readings stand exactly at the 2,000-word limit, so anything added needs something cut. The checks are counted as the lesson spec counts them: a page shows six, but the opening guess isn't counted and a recall pair counts as one.

**Checks.** The lesson validator, every part of `npm run check` (with `meta/concept-index.json` rebuilt), the video check and the app's `validate-content` all pass, with no errors, and with no warnings on this pack. The library that the apps read content with (`bettercitizen-core` 0.2.4, as built on December 25) also installs the pack and reads every lesson, lecture and video in it. Nobody had opened the pack in the running website or in an app before it was published. The lecture-facts check leaves one flag, in lecture 1, and it is a false alarm: the words "that harm, and not merely" are the narrator's own, between two short quotations that are both in the lesson.

**Reading level.** There is no `reading_level` field. The readings measure at grade 6.6 to 7.4.

**Balance, counted.** On contested points the four readings quote the liberal side 33 times, the conservative side 35 times and other voices 4 times. Eleven Justices are quoted for each side, not counting Harlan and Warren, whom both sides claim. Inside every set of tabs each view has the same number of quotations, and the views are within eight words of each other. The side that opens a set of tabs never also closes the exchange below it. Governments and challengers each win at least once in every lesson.

## Open items and decisions

- **Cover:** made on December 26, 2026 in all four sets, one picture for light and one for dark, each at the first try. It shows an empty lunch counter seen from one end: one long, straight counter, a single row of identical round stools, and the same plain cup and saucer at each place, with the counter's front edge in the gold light. It fits lesson 2, which opens at a Baltimore restaurant that refused Black students and has a section called *Congress opens the lunch counter*. Every view in the pack is for such a counter's being open to all. It looks down the counter's length because the covers of *Socialism* and *The Supreme Court* are front views of a bench. Two reviewers, one for the drawing and one for its meaning, said to keep both pictures. The far end of the row doesn't add up if somebody counts (11 stools and 9 cups in the dark one, 10 and 12 in the light one); ask for one cup a stool if either is ever made again.
- **No `core` flag**, as Chris decided for *Courts and the Law*.
- **Title of lesson 4.** The issue calls it *Affirmative action*. The lesson is called *When may the law count race?*, because every other title in the pack is a question, and because the phrase means different things to the two sides. The slug is still `affirmative-action`.
- **The disputed question in lesson 2** is not the lunch counter, where nobody of standing now defends the owner's right to refuse. It is whether a job rule can break the law when nobody means harm. The lunch counter's constitutional question is still told from both sides, with Goldberg, Hugo Black and Goldwater.
- **Lesson 3 has a second pair of tabs**, on the 2026 ruling about girls' teams. The issue asked for one set of views a lesson. This is the part of the subject that learners are most likely to be arguing about, and the Court's ruling is six months old. In the exchange below the tabs Justice Kavanaugh speaks twice and Justice Sotomayor once, as the brief planned: Kavanaugh's point comes first, Sotomayor answers it, and then Kavanaugh answers the question who should decide.
- **Sexual orientation and marriage** have one row in lesson 1's table and no section of their own. The row names *Romer* (1996) and *Obergefell* (2015). No published pack and no case page covers either ruling.
- **Glossary terms worth adding** (none were invented here): *Plessy v. Ferguson*, segregation, discrimination, quota, state action, strict scrutiny, intermediate scrutiny, rational basis, disparate impact, Title VII, Title IX, Equal Rights Amendment. Redlining and the NAACP are also missing.
- **For the app.** None of these is about this pack alone, and none has been changed.
  - The website shows learners each free response's `socratic_seed` as "Something to think about: …" (`src/app/learn/[pack]/[lesson]/page.tsx`). The lesson spec makes a seed a line of questioning for the coach, and these are written that way ("Ask what the learner would say …"), so they will read oddly there.
  - Explanations name choices by letter ("(b) tempts because …"), but the website and the Apple app print no letters beside the choices. The Android app does.
  - The narrator reads a quotation that opens with the word *A* as the letter (`speakable()` in `src/lib/pack-video-narration.ts`, and its copy in the `bettercitizen-core` repository, `crates/bettercitizen-core/src/lecture/speech.rs`; the two have to change together, because the apps find each audio file by a hash of the spoken words). Run over every published script, the app's own code does this in eight lectures and one video, and in five more lectures it does it to a title that opens with *A*, such as *A Theory of Justice*. This pack no longer has the fault: lecture 4 and video 4 now say *A farm boy from Idaho* just before the quotation starts. It mattered for publishing, because the website makes a lecture's or a video's audio the first time that somebody plays it.
- **People worth adding:** John Marshall Harlan, Thurgood Marshall, Ruth Bader Ginsburg, Antonin Scalia, Sandra Day O'Connor, Anthony Kennedy, John Paul Stevens, Stephen Breyer, William Brennan, Lewis Powell, Hugo Black, Earl Warren, Barry Goldwater. The lessons write their names plainly.

## Claims not confirmed in a primary source

**Lesson 1**

- That a version of the truck rule is still in force. This rests on the city's 311 help page, read December 26, 2026, because the city's online code would not open. The page confirms the ban and the exception for a firm's own business, and it says that exceptions may include taxis and other vehicles licensed by the city, some buses and some garbage trucks. Only the reason, that those would be on the streets anyway, rests on a court opinion of 2000.
- *Garrett* (the test for lines by disability). It was read on Cornell's site, not matched by the quotation script. It is paraphrased only.
- One point under *Let voters decide* is the pack's own inference: that Irvis's win under a State law is evidence for that view.
- That the Court has named no test for lines by sexual orientation. It rests on reading *Romer* and *Obergefell* and on finding no later ruling that names one.
- That some appeals courts use the easiest test when a State burdens noncitizens without green cards. One ruling was read (*Shen*, Eleventh Circuit, November 4, 2025), which cites the others. The point is contested: the Second Circuit uses the strictest test.
- Three everyday examples have no source of their own: voting age, tax rates and the license to pull teeth.

**Lesson 2**

- The date of the sit-in, the classmates that Robert Bell recruited, the hostess's words, and LouEllen Brown's age and words. All of it comes from one Associated Press story of 2013.
- That scholars disagree about what ended the two school systems. It rests on one law review note (*Virginia Law Review*, 2010).
- Who called the police at Hooper's. The Court says that the owner swore out the warrants, and the lesson follows it. Justice Hugo Black's dissent says that the manager did.
- What Commissioner Kotagal said about the EEOC's vote. It comes from a trade association's report (SHRM, December 9, 2026). Chair Lucas's reason, beside it, is in the agency's own release.
- The House vote by region. The pack counted it from Voteview's member files; the totals match the *Congressional Record*.
- The 6.1 percent for 1965–66. The pack worked it out from the table it cites (184,308 of 3,014,025 pupils).
- What New Haven was told about firefighter relatives. It comes from Justice Ginsburg's dissent, which cites the record. The source note says so.
- What is in the EEOC's rule of December 8, 2026. It is known from the agency's own release, because the rule had not been published by December 26.
- All nine Justices upheld the public-places part of the Act under Congress's power over trade. Justices Douglas and Goldberg would also have rested it on the Fourteenth Amendment, and the lesson doesn't say so.

**Lesson 3**

- Carolyn Whitener's store and her husband's part in it (a 1999 article in *Oklahoma Politics*).
- When Oklahoma raised the beer age. The 1989 law, with one age for everyone, is certain. The year of the change is not, so the lesson says "by 1989."
- That Washington and Colorado had no limits on girls' teams before their voters approved them on November 3, 2026. It comes from *Education Week* (December 23, 2026). The 27 States with such limits by June are the Court's own count.
- What the four Connecticut runners say. It is their claim, and the lesson says so. A judge let their suit go on in November 2024. Part of it was put on hold on August 28, 2025 to wait for the ruling in *B.P.J.*, and the docket showed it still open in September 2026.
- Sunu Chandy spoke of "LGBTQ students, including women and girls who are LGBTQ." The lesson narrows that to transgender students. The exchange was about testosterone in sports, and Chandy's next sentences name them.
- That the 2 percent in the beer case joins two offenses. The Court's own sentence says "arrested for that offense," drunk driving (429 U.S. at 201), and the dissent reads it the same way (225). The pack worked out from the two courts' figures that arrests for drunkenness are in it too (427 and 966 of 69,688 men). Drunk driving alone comes to 0.6 percent.
- The comparison of the beer counter with the 2026 ruling is the pack's own. The 2026 opinions do not cite the beer case.
- Why Howard Smith moved to add *sex* to the jobs law. The lesson says that it is disputed (Freeman, 1991).

**Lesson 4**

- That the number of Black and Hispanic students grew across the country. The pack gives no figure, and its source is the Student Clearinghouse's final report on spring 2026. The early count for fall 2026 shows growth too, and the final one is due in January 2027. The study of selective colleges is a working paper (January 2026), and its authors do not claim to prove that the ruling caused the change.
- The percentages in the three State votes of November 3, 2026 come from Ballotpedia. Wisconsin's result is certified (56.49 to 43.51). For Arizona and Vermont they are the final counts that Ballotpedia prints.
- That voters in seven States have passed bans on counting race. The list joins a 2022 brief with Wisconsin's vote. The lesson gives no total, because lawmakers in several more States have passed such laws, most lately in Utah (2024) and in Arkansas, Kentucky, Ohio, Tennessee and Wyoming (2025), and nobody has checked every State.
- Bakke's later career (an Associated Press story of 1988).
- Both accounts of the Montgomery County plan. They are the parents' and the school board's own, and no court has found the facts by trial. The 46 percent is an average for 2015 to 2017; in 2017 alone the share was 39 percent. That the lottery came with the pandemic is in the parents' own complaint as well as in the board's brief and the judge's ruling. That the lottery carried over a rule from 2019 is the parents' answer, and that the rule now counts only for entry is the board's. The lesson has both.
- The federal contract rules of 2025 and 2026. The lesson's one sentence is true, but it should not be stretched to "all contracts": the transportation rule also dropped a presumption for women, and the small-business rule covers only firms that individuals own.
- The 11.1 percent fall in Asian American admissions is the Court's reading. The dissent disputes its weight (349, n. 28), and the lesson says only "the Court said."
- The trial judge had other doubts about Kahlenberg's models, such as lower test scores, which the lesson leaves out.

## Invented examples

Most invented cases are set up as one, with *suppose*, *picture*, *imagine*, *change one fact* or *turn the case around*, or in the words "This example is invented." Three are not: the widow's rule in lesson 3's check, the mostly Black college in lesson 4's check (the lecture does say *suppose*), and the two applicants who open video 4, who come from Harvard's own statement.

- **Lesson 1.** The truck ban that covers only owners of Chinese ancestry, and in the video the same line turned round to help them. The caregivers put first for State jobs (*Feeney* turned round). In the quiz, the State that bars drivers over 80 at night and gives people over 65 free classes. The two trucks that pass each other at the start of the lecture are staged.
- **Lesson 2.** Hooper's as a members' club. In the quiz, the museum's sign, though its numbers are real. In the video, the company that asks for a diploma. The theft case is real (*McDonald v. Santa Fe*).
- **Lesson 3.** The 19-year-old twins, and in the lecture a second pair in 1989. The 60 young men in 100. The sister who asks for a job. The widow's rule "passed today," modelled on *Weinberger v. Wiesenfeld*. In the quiz, the State that lets athletes like B.P.J. play on girls' teams, the athlete who sues over it, and the State park that sends only men to a climbing course.
- **Lesson 4.** The sixteen places for students from poor families. The mostly Black college that gives white applicants a plus. In the quiz, the State that votes in 2015 to keep its programs, Maya and the two points for an essay, Ray and Nora (their numbers are real), and the two colleges of 1979. In the video, the two applicants at the start, from Harvard's statement. John and James are Justice Jackson's own.

## To check again on the day of publication

The pack was published on December 26, 2026, and every item below was checked again that day. No sentence in the lessons, lectures, quizzes or videos needed a change. The list stays here because these facts will move.

- New York's 311 page on truck rules (lesson 1).
- *United States v. Talbott*, No. 26-272, on transgender people in the military. The Justices considered it on December 4 and 11 and meet again on January 8, 2027; a trial is set for January 4 (lesson 1's table and lesson 3's closing, on the test for transgender status).
- *Plyler v. Doe*: bills against it have been brought in Ohio (H.B. 42, which lapses at the end of 2026 if it is not passed), New Jersey and, for the session that opens in January 2027, Texas (H.B. 1311) (lesson 1's table).
- *Soule v. Connecticut Association of Schools*, the four runners' suit, partly on hold (lesson 3's tab *Teams by sex*).
- The EEOC's vote of December 8, 2026: whether the rule has been published or is in force; and whether the federal agencies have still largely stopped using the effects rule (lesson 2).
- The Archivist and the Equal Rights Amendment (lesson 3). Supporters expect Arizona's lawmakers to vote on it in January 2027. If they approve it, the Timeline's count of 38 States changes.
- The Pentagon's study of women in ground combat, due in spring 2027. Quiz 3, question 3 rests on every combat job being open to women.
- No. 25-183, on school employees and Title IX, argued November 30, 2026 (lesson 3; not mentioned there).
- The federal suits over girls' teams against California (on appeal, Ninth Circuit No. 26-7078), Maine (which won on December 2, 2026) and Minnesota (argued September 28, 2026, no ruling yet). They are in lesson 3's Timeline.
- *K.M.K. v. Washington Interscholastic Activities Association*, No. 26A458. On December 15, 2026 the Court refused an emergency order without giving reasons. The same day the Ninth Circuit put the appeal, No. 26-5488, on hold until Washington's highest court has ruled on the State's measure, and the wrestler has asked it to undo that. The State measures on girls' teams, now on hold in Washington and Colorado in suits under State law (lesson 3's Timeline). Washington's may change first: its highest court was asked to lift the hold. The court's commissioner was due to take up the request on December 23, 2026, and to rule within a week or two; no ruling was found by December 26.
- The Protect College Sports Act (S. 4668), which both houses passed in December 2026 and which was waiting for the President's signature. Its text says nothing about transgender athletes, so no lesson mentions it.
- No. 26-12, the Montgomery County case. The school board's brief is due January 19, 2027 (lesson 4).
- The federal suit against Minnesota over hiring goals. A hearing is set for March 16, 2027 (lesson 4).
- The federal rules of July 6, August 11 and September 25, 2026 on affirmative action at work and in contracts, which may be challenged in court (lesson 4).
- The final national enrollment count for fall 2026, due in January 2027 (lesson 4).
- Which States have bans on counting race, and how many of them voters passed (lesson 4).
- *Rabiebna v. Higher Educational Aids Board* (Wisconsin, 2026), on which quiz 4 rests, and Executive Order 14281 on the effects rule (lesson 2's Timeline).

## Pages in the library that are now out of date

Found while researching and reviewing this pack, and fixed afterwards, on December 26, 2026; the list says what was wrong before. The new lessons link to none of the pages listed as wrong. The caption of lesson 2's Timeline does name the *Voting Rights* pack, as the issue asks, and one lesson of that pack is on the list; so the caption also sends readers to the *Gerrymandering* pack, which has the ruling of 2026 right. The lessons link to six pages that are listed as incomplete: `glossary/equal-protection.yaml` (lessons 1 and 3), `glossary/jim-crow.yaml` (lesson 2), `persons/clarence-thomas.yaml` (lessons 1, 2 and 4), `persons/brett-kavanaugh.yaml` (lesson 3), and `glossary/affirmative-action.yaml` and `cases/louisiana-v-callais.yaml` (lesson 4).

**Wrong now**

- `issues/transgender-athletes-policy.yaml` says that the Supreme Court has not decisively ruled. It ruled on June 30, 2026 (*West Virginia v. B.P.J.*). The 2023 proposal that the page calls current was withdrawn in December 2024.
- `issues/title-ix-enforcement.yaml` says that the 2024 rule was partly blocked, and `issues/campus-due-process.yaml` that parts of it have been challenged in court. It was struck down everywhere, and the 2020 rule is in force.
- `issues/legacy-admissions.yaml` says that California only makes private colleges report. Since September 1, 2025 it bars legacy and donor preferences at private colleges that take State student aid. Maryland and Illinois are missing.
- `packs/voting-rights/lessons/02-the-voting-rights-act.mdx` says that Section 2 claims about district lines "remain exactly as strong as they were." It also calls Section 2 "a serious weapon against discriminatory *district lines*" and says that it "survives" in full. Its lecture and its quiz (question 4) say much the same. *Louisiana v. Callais* narrowed such claims on April 29, 2026, and the *Gerrymandering* pack already has it right.
- `issues/voting-rights-act-restoration.yaml` is written as if *Callais* had not happened.
- `issues/environmental-justice.yaml` calls environmental justice "now formally recognized in federal policy." The 1994 order was revoked on January 21, 2025.
- `packs/the-american-home/lessons/04-the-postwar-boom.mdx` and its lecture misquote the federal housing manual of 1938. It says "the same social and racial classes," not "groups" (section 937). Lesson 3 of the same pack has it right.

**Incomplete**

- `issues/transgender-rights.yaml` (names none of the rulings of 2025 and 2026), `issues/birthright-citizenship.yaml` (the ruling of June 30, 2026 and the second order), `cases/trump-v-barbara.yaml` (the second order, of August 6, 2026), `issues/lgbtq-protections.yaml` (the Equality Act passed the House in 2019 and 2021, not in this Congress), `issues/affirmative-action.yaml` and `issues/dei-programs.yaml` (nothing after 2023 and 2025), `issues/reparations.yaml` (Evanston and San Francisco are both in court).
- `cases/louisiana-v-callais.yaml`, `cases/shelby-county-v-holder.yaml`, `cases/rucho-v-common-cause.yaml` and `packs/gerrymandering/lessons/03-where-the-courts-have-landed.mdx`, where lesson 4 sends its readers, still print "608 U.S. ___." The page is 85.
- `glossary/affirmative-action.yaml` says that President Kennedy coined the phrase in 1961. A federal labor law used it in 1935. Its definition also covers only policies that weigh race, gender or income, which leaves out wider recruiting, the first kind in lesson 4, and the order of 1961 itself.
- `glossary/equal-protection.yaml` gives same-sex marriage as an equal protection case. *Obergefell* rested on due process and equal protection together.
- `persons/brett-kavanaugh.yaml` says that he was nominated "after his retirement" from the appeals court. He was still a judge there. `persons/clarence-thomas.yaml` says that he is known for "silence during oral arguments." He has asked questions regularly since 2020.
- `packs/constitution-basics-2/lessons/02-why-so-hard-to-change.mdx` says that five States voted to take back their votes for the Equal Rights Amendment, and so do its lecture and its quiz. That count joins two different acts: four voted to withdraw, and South Dakota said in 1979 that its vote had lapsed. North Dakota said the same in 2021. The new lesson 3 keeps them apart.
- `glossary/jim-crow.yaml` says as a fact that the effects of Jim Crow "persist in wealth gaps, housing segregation, and criminal justice disparities today." Lesson 4 tells the losses under Jim Crow as fact and gives their link to today's gap in wealth as one side's argument. Lesson 2 links to the page.
- `packs/federalism-2/lessons/02-can-washington-make-a-state-go-along.mdx` and `packs/federalism-1/lessons/03-when-they-disagree.mdx` cite *Cooper v. Aaron* as decided on September 29, 1958. That is the date of the opinion; the Court ruled on September 12.
- `docs/benchmarks/crash-course.md`, a list for authors: its rows for episodes 11–12 and 14 still treat the presidency as a gap, though `packs/presidency` covers it, and its row for 44–45 points to `free-speech` 03, where the lesson on platforms is now 04.
- `packs/courts-and-the-law/lessons/03-how-judges-decide.mdx` cites *Brown* with a Cornell page that is only a list of cases. The opinion is at https://tile.loc.gov/storage-services/service/ll/usrep/usrep347/usrep347483/usrep347483.pdf.

## Crash Course episodes this pack answers

No characters, jokes, names or script text were used. All four episodes are from 2015. For the pull request description:

- ***US Government and Politics* 29, Equal Protection, is answered by lessons 1 and 2.** It says that the Court *initially* applied the clause only to the States; it still does. It says that any protected class sets off strict scrutiny; lines by sex get the middle test, and lines by age or disability the easiest. It gives strict scrutiny five steps, one of them best known from the test for abortion laws that was overruled in 2022; there are two questions. It says that under the easiest test the government must show a good enough reason; the challenger must rule out every sensible one. It does not say what the middle test asks, or what happens when a rule names no group. It says that Topeka's Black and white schools were unequal; for Topeka the court had found them about equal, though in the other three cases lower courts had found the Black schools worse, and the Supreme Court took buildings and pay as equal or being made equal, which is what forced the real question.
- ***US Government and Politics* 30, Sex Discrimination, is answered by lessons 2 and 3.** It says that the law protects groups, the largest being women; it protects each person, men included. It gives as the Court's reason for the middle test that women aren't a minority; that was Justice Scalia's argument in dissent. It says that the 1964 Act banned sex discrimination in restaurants and hotels; sex is only in the jobs part. It runs the two ways of breaking the jobs law into one. It leaves out every constitutional case on sex, the Equal Rights Amendment and Title IX, and it predates *Bostock* (2020).
- ***US Government and Politics* 31, Discrimination, is answered in part by lessons 1 and 3.** It says that the Amendment is mainly for small minorities; it protects "any person." It never says which test each group's case gets, and lesson 1's table does. Its account of gay and transgender workers has been out of date since 2020. This pack doesn't cover its stretches on Native nations, disability law or language, and gives marriage one line in lesson 1's table.
- ***US Government and Politics* 32, Affirmative Action, is answered by lesson 4.** It dates *Bakke* to 1973; it was 1978. It says that affirmative action began with President Johnson; Kennedy's order came first, in 1961. It says that the Court in 1978 rejected repair and accepted diversity; that was Justice Powell alone, and diversity won five votes in 2003. It says that colleges may still weigh race; that ended on June 29, 2023. Its one case from outside colleges, *Adarand*, is about contracts, so it names none about hiring workers, and it does not mention Asian American applicants or graduates' children.

`docs/benchmarks/crash-course.md` has been changed to match: its row for episodes 29 to 32 names this pack and not *Gap*, and its rows for episodes 18 to 22 name *Courts and the Law*.

## Sources and review

Facts, labels and links are in `measures.md`, and the case list is in `cases.md`. The reviewers' findings and fixes are in `adversarial-review.md`. Every quotation in the lessons, lectures, quizzes and videos was matched by script, word for word, against a fetched copy of its source. One passage differs on purpose: in Justice Ginsburg's paragraph in lesson 3 the citations are left out, and the lesson says so.
