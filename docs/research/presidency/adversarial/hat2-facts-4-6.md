# Hat 2 · Fact, source and parity review: lessons 4, 5, 6 and the pack intro

Reviewer: fresh-context Hat 2 (Claude Opus 5.5), December 7, 2026. I wrote none of the files reviewed and edited none. Scope: `04-hire-fire-pardon`, `05-what-stops-a-president`, `06-how-strong-should-it-be` (lesson, lecture, video, assessment, review note for each) and `videos/_intro.md`.

Method: every number, date, tally and holding was checked against `research/measures.md`, then against `notes/03-people.md`, `notes/04-limits.md` and `notes/05-argument.md` where a writer went past the dossier. Quotations were checked against `measures.md` and then string-matched (line breaks, hyphenation and curly quotes normalized) against the saved primary texts under `/private/tmp/claude-501/s/008298172571/scratchpad/src/`. Vote tallies were re-read from the saved Clerk XML and Senate vote pages; the Pew trend was re-read from Pew's chart image and the 2025 topline; the Trump second-term clemency count was recounted from the DOJ list. Cross-references to other packs were checked against `packs/`.

Counts: **4 Must Fix, 22 Should Fix, 8 Editor Judgment.** 91 quotations spot-checked (list at the end).

---

## Must Fix

### MF1. *Slaughter*'s "for another day" is pinned to the Federal Reserve, but in the opinion it closes the paragraph on non-Article III courts

- `lessons/04-hire-fire-pardon.mdx` line 259: "The majority left the Federal Reserve "for another day.""
- `lectures/04-hire-fire-pardon.md` line 94: "And the majority left the Federal Reserve "for another day.""
- `assessments/04-hire-fire-pardon.yaml` line 33 (q2 explanation): "(b) is wrong because the majority left the Federal Reserve "for another day,""
- `assessments/06-how-strong-should-it-be.yaml` line 86 (q3 explanation): "leaving the Federal Reserve "for another day.""

**What the source says.** *Trump v. Slaughter*, slip op. 27–28 (609 U.S. at 456), `src/slaughter/25-332.txt` lines 1377–1403. The Fed paragraph ends: "Our prior cases do not necessarily implicate the constitutionality of such arrangements. Our opinion today should not be read to do so either." A new paragraph then begins "Nor do we determine the fate of officials not before us," discusses "non-Article III courts," such as the Tax Court and the Court of Federal Claims, and ends: "We leave those questions for another day." Only the Reporter's syllabus (line 259) folds both into one sentence ("The Court leaves those questions for another day"), and the syllabus is not the opinion. `measures.md` M4.16 runs the two sentences together, which is probably where this came from. The substance (the Fed was left open) is right; the quoted words belong to the other question. The lesson 4 files also never mention the non-Article III courts, which the brief asks to be stated.

**Corrected text (lesson 4 line 259):** "The majority said its opinion "should not be read" to decide the Federal Reserve's status, and it left the judges of non-Article III courts, such as the Tax Court, "for another day.""
Lecture 4 line 94: "And the majority said its ruling should not be read to decide the Federal Reserve, and left some other courts for another day."
Assessment 4 q2 and assessment 6 q3: replace "left the Federal Reserve "for another day"" with "said its opinion "should not be read" to decide the Federal Reserve's status".
(Lesson 6's figure, line 321, and lecture 6 line 184 attach the phrase to the Fed *and* the courts together. That matches the syllabus and is acceptable, though "said the opinion should not be read to decide the Fed, and left courts outside Article III for another day" would be exact.)

### MF2. Executive Order 14215 does not exempt the Fed's Board; it exempts only monetary policy and expressly covers the Board's bank supervision

- `lessons/06-how-strong-should-it-be.mdx` line 233: "EO 14215 itself exempts the Fed's Board."

**What the source says.** EO 14215, 90 Fed. Reg. 10447 (`src/eo14215/fr-2025-03063.txt`), in both the definitions section and the amended EO 12866 definition: "This order shall not apply to the Board of Governors of the Federal Reserve System or to the Federal Open Market Committee in its conduct of monetary policy. This order shall apply to the Board of Governors of the Federal Reserve System only in connection with its conduct and authorities directly related to its supervision and regulation of financial institutions." `measures.md` M6.11 quotes the first sentence and drops the second, so the dossier itself needs the fix.

**Corrected text:** "EO 14215 itself exempts the Fed's monetary policy, though not its supervision of banks."
Also adjust `assessments/06-how-strong-should-it-be.yaml` lines 144–145 (q5 seed), "the Fed exception that even Executive Order 14215 makes", to "the monetary-policy exception that even Executive Order 14215 makes". Add the second sentence to M6.11.

### MF3. Conviction does not bring disqualification automatically

- `lessons/05-what-stops-a-president.mdx` line 193: "Conviction means removal and disqualification from office."

**What the source says.** Art. II §4: officers "shall be removed from Office on Impeachment for, and Conviction of" the listed offenses. Art. I §3 cl. 7 (M5.1; `notes/04-limits.md` §A1): "Judgment in Cases of Impeachment shall not extend further than to removal from Office, and disqualification to hold and enjoy any Office of honor, Trust or Profit under the United States". That sentence sets a ceiling on the judgment. Removal follows conviction; disqualification is a further judgment the Senate may add, and is not automatic.

**Corrected text:** "Conviction means removal from office, and the Senate may also bar the person from holding federal office again."

### MF4. Syllabus wording quoted "in the Court's words"

- `lectures/05-what-stops-a-president.md` line 104: "The bottom tier is unofficial acts. In the Court's words, "There is no immunity for unofficial acts.""

**What the source says.** That exact sentence appears only in the Syllabus of *Trump v. United States* (`src/trump-v-us/23-939.txt` line 42, inside "Held: …"). The Syllabus "constitutes no part of the opinion of the Court." The opinion of the Court says, in Part II-C (slip op. 15, the page Jackson's dissent cites as "Ante, at 15"): "As for a President's unofficial acts, there is no immunity." Its closing paragraph says: "The President enjoys no immunity for his unofficial acts". `measures.md` M5.12 labels the syllabus paragraph "Holding" without saying it is the syllabus; `notes/04-limits.md` §B4 does say "Syllabus, p. 1". The same syllabus wording also appears without the "Court's words" claim in lesson 6 and lecture 6 (Should Fix SF15).

**Corrected text:** "In the Court's words, "As for a President's unofficial acts, there is no immunity.""

---

## Should Fix

### Lesson 4: hire, fire, pardon

**SF1. "Cannot be skipped" conflicts with the recess appointments and acting officials taught in the next paragraph.** `lessons/04-hire-fire-pardon.mdx` line 194: "[[term:advice-and-consent]] is the Senate's half, and for principal officers it cannot be skipped." The Recess Appointments Clause (M1.8) reaches "all Vacancies", principal offices included, and the Vacancies Act lets acting officials serve without consent (M4.6). The lesson goes on to call both "a way around the wait". This is the *Edmond* point the writer took from `notes/03-people.md` §A1 (disclosed). **Corrected:** "…and for a permanent appointment to a principal office it cannot be skipped."

**SF2. "No recess at all" contradicts *Noel Canning*.** `lessons/04-hire-fire-pardon.mdx` line 209 (QuickCheck explanation): "(c) fails for the same reason: there is no recess at all." `lectures/04-hire-fire-pardon.md` line 40: "And a Senate that meets briefly every third day is not in recess at all." The Court called the gap a recess, but one too short to count: "the President made the recess appointments at issue during a 3-day recess. Three days is too short a time to bring a recess within the scope of the Clause" (syllabus; opinion text at `src/noel-canning/cornell-12-1281.txt` lines 72, 156). **Corrected (lesson):** "(c) fails for the same reason: there is no recess long enough to count." **(Lecture):** "And a Senate that meets briefly every third day takes only short recesses, too short to count."

**SF3. The committee of inquiry does not make removal decisions.** `lessons/04-hire-fire-pardon.mdx` line 263: "a White House "committee of inquiry" on Cook, set up October 7, 2026, has made no removal decision". `lectures/04-hire-fire-pardon.md` line 112: "a White House committee of inquiry on Cook has made no removal decision." M4.19: the committee is to "report … whether there is 'cause'"; the President decides, and "no removal decision has been made." **Corrected:** "a White House "committee of inquiry" on Cook was set up October 7, 2026, and no removal decision had been made".

**SF4. A hedge on the pardon amendments has hardened.** `lessons/04-hire-fire-pardon.mdx` line 301: "Proposed amendments … had not passed a chamber as of December 2026." M4.29 says "status not exhaustively checked". `notes/03-people.md` §C7 is stronger: "current status not checked, because congress.gov blocks automated access." The review note flags this. **Corrected:** "…had not passed a chamber, as far as the introduced texts show."

**SF5. The lecture's open-questions list overstates *Cook*'s footnote 6.** `lectures/04-hire-fire-pardon.md` line 204: "The Fed's protection holds for the Fed as it is built today, and no further." Footnote 6 (`src/cook/25a312.txt`; 609 U.S. at 555 n.6) reserves the question rather than deciding it: "we do not suggest that Congress could assign the Federal Reserve additional regulatory powers that are attenuated from monetary policy". And this comes from an interim ruling. The sentence also sits under "Here is what is not settled" while stating a settled rule. **Corrected:** "The Court called the Fed's protection constitutional for the Fed as it is built today, in an interim ruling, and did not say what would follow if the Fed changed."

**SF6. The lecture drops the date and source of Kagan's 2001 line.** `lectures/04-hire-fire-pardon.md` line 136: "Kagan wrote that insulating agencies "will tend to enhance Congress's own authority."" The lesson (line 279) correctly says "Kagan wrote in 2001, as the *Slaughter* majority quoted her". Without the date, a listener will take it as Justice Kagan's current view, and the lecture has just placed her in the pragmatic camp. **Corrected:** "Kagan wrote in 2001, in words the Slaughter majority quoted, that insulating agencies "will tend to enhance Congress's own authority.""

### Lesson 5: what stops a president

**SF7. Ruling on "bare majority".** `lessons/05-what-stops-a-president.mdx` line 193: "the votes below show it can act by a bare majority". `lectures/05-what-stops-a-president.md` line 26: "the House can do it by a bare majority." `videos/05-what-stops-a-president.md` line 19: "The House can impeach a president by a bare majority." The Constitution sets no threshold for the House (Art. I §2 cl. 5), so a simple majority of those voting suffices. The roll calls (re-read: 228–206, 221–212, 230–197–1, 229–198–1, 232–197, 126–47) show simple majorities, and only one (221–212) is near "bare". "Bare majority" can be read as "218 of 435", which is wrong, or as "the narrowest possible margin", which the votes do not show. The lecture and video drop even the lesson's "the votes below show" hedge. **Corrected (lesson):** "The Constitution sets no special threshold, so a simple majority of those voting is enough, as every vote below shows." **(Lecture, video):** "…and a simple majority is enough." Lines 30, 204 and 403 ("by a majority") are already accurate.

**SF8. The 2023 Biden row gives one tally for two votes.** `lessons/05-what-stops-a-president.mdx` line 217: "2023, Joe Biden | Resolution sent to committee; formal impeachment inquiry opened, 221–212". The saved Clerk XML shows the 221–212 vote was H.Res. 918, December 13, 2023 (the inquiry). The referral was by H.Res. 529, June 22, 2023, 219–208 (`src/house-votes/2023-roll285.xml`; `notes/04-limits.md` §A2b). **Corrected:** "Resolution sent to committee, 219–208 (June); formal impeachment inquiry opened, 221–212 (December)". If the second tally is added, disclose it in the review note as taken from `notes/`.

**SF9. A *Clinton v. Jones* quotation is hardened.** `lessons/05-what-stops-a-president.mdx` line 243: "refused immunity for conduct before Bill Clinton took office: none "extends beyond the scope of any action taken in an official capacity."" The source (520 U.S. at 694; `notes/04-limits.md` §B3): "But we have never suggested that the President, or any other official, has an immunity that extends beyond the scope of any action taken in an official capacity." Writing "none" turns "we have never suggested" into a flat rule. **Corrected:** "…the Court said it had "never suggested that the President, or any other official, has an immunity that extends beyond the scope of any action taken in an official capacity.""

**SF10. "The majority closed / ended with" "The President is not above the law".** `lessons/05-what-stops-a-president.mdx` line 257: "The majority closed: "The President is not above the law."" `lectures/05-what-stops-a-president.md` line 108: "And the majority ended with this: "The President is not above the law."" `lessons/06-how-strong-should-it-be.mdx` line 336 and `lectures/06-how-strong-should-it-be.md` line 202: "the majority opinion closes: "The President is not above the law."" The opinion's closing paragraph (slip op. 42–43; `src/trump-v-us/23-939.txt` lines 2016–2028) continues: "The President is not above the law. But Congress may not criminalize the President's conduct in carrying out the responsibilities of the Executive Branch under the Constitution." It ends: "That immunity applies equally to all occupants of the Oval Office, regardless of politics, policy, or party." So the lecture's "ended with this" is literally wrong. Quoting only the first sentence also drops the qualification that follows it. `measures.md` M5.13 calls the passage "The close". **Corrected (lesson 5):** "In its closing paragraph the majority wrote: "The President is not above the law. But Congress may not criminalize the President's conduct in carrying out the responsibilities of the Executive Branch under the Constitution."" Use the same wording in lecture 5 line 108, lesson 6 line 336 and lecture 6 line 202. The second sentence is verbatim in the saved slip opinion and should be added to M5.13.

**SF11. The *CASA* quotation is the syllabus's wording, not the opinion's.** `lessons/05-what-stops-a-president.mdx` line 273: "*Trump v. CASA* … held that universal injunctions "likely exceed the equitable authority that Congress has given to federal courts."" The opinion of the Court (`src/trump-v-casa/24a884.txt`, opinion p. 1–2) reads "likely exceed the equitable authority that Congress has granted to federal courts." "Given" appears only in the Syllabus's "Held:" line. M2.17 and M5.16 carry the syllabus wording. Lesson 2 uses the same quotation, so this overlaps the lessons 1–3 review. **Corrected:** "…"likely exceed the equitable authority that Congress has granted to federal courts."" Also correct M2.17 and M5.16.

**SF12. *J.G.G.*: the full court vacated the second panel's order.** `lessons/05-what-stops-a-president.mdx` line 273: "Two D.C. Circuit panels vacated his orders; the full court heard argument on September 29, 2026". `lectures/05-what-stops-a-president.md` line 116: "Appeals panels vacated his orders." The June 22, 2026 en banc order "ORDERED that the court's order filed on April 14, 2026, be vacated" (`notes/04-limits.md` §B6, `src/jgg-contempt/cadc-25-5452-CCEN-2026-06.txt`). The first panel's August 2025 vacatur stands, since rehearing was denied on November 14, 2025. The second panel's does not. As written, both vacaturs read as in force. M5.16 omits this. **Corrected:** "Two D.C. Circuit panels vacated his orders; the full court then set aside the second panel's order, heard argument on September 29, 2026, and as of December 7 had not decided."

**SF13. "Bully pulpit" is hardened into Roosevelt's own coinage, out of step with lesson 1.** `lessons/05-what-stops-a-president.mdx` line 319: "[[term:bully-pulpit]] was Theodore Roosevelt's name for the office as a platform for moving that mood." `lectures/05-what-stops-a-president.md` line 150: "Theodore Roosevelt called the office a bully pulpit." M1.31: the phrase comes to us through Lyman Abbott's recollection ("Established (that Abbott printed it)"), and lesson 1 line 272 says "Lyman Abbott recalled…". **Corrected (lesson):** "[[term:bully-pulpit]], Theodore Roosevelt's phrase as Lyman Abbott recalled it, names the office as a platform for moving that mood." **(Lecture):** "Theodore Roosevelt, as a friend recalled it, called the office a bully pulpit."

**SF14. The figure promises four questions and shows three.** `lessons/05-what-stops-a-president.mdx` line 335: the caption "Three checks on a president, asked the pack's four questions" sits over panels with only three labels (where it comes from, how often it has worked, one from each party). "Who can undo it?" is missing. Either add a fourth line to each panel ("Who can undo it" or "Who can block it": the Senate's two-thirds; a president who will not comply; nothing until the next election) or change the caption to "asked three of the pack's four questions."

**SF15. "The 2024 dissenters" are named as two; there were three.** `lessons/05-what-stops-a-president.mdx` line 380 and `lectures/05-what-stops-a-president.md` line 178: "the 2024 dissenters, Justices Sotomayor and Ketanji Brown Jackson". M5.12: Sotomayor dissented, joined by Kagan and Jackson; Jackson also dissented. The lesson gives that full lineup itself at line 245. The video goes the other way: `videos/05-what-stops-a-president.md` line 62, "held by the 2024 dissenters", takes in Kagan, whom the review note (§Perspectives, item 2) says was deliberately kept out of every tab. **Corrected (lesson, lecture):** "the two 2024 dissents, by Justices Sotomayor and Ketanji Brown Jackson". **(Video):** "held by Justices Sotomayor and Jackson in their 2024 dissents".

### Lesson 6: how strong should it be

**SF16. The three tiers are quoted from the syllabus as what the case "settled".** `lessons/06-how-strong-should-it-be.mdx` line 312: "…acts within his "conclusive and preclusive constitutional authority," … and "no immunity for unofficial acts."" `lectures/06-how-strong-should-it-be.md` line 176 is the same. Both quoted strings are the Syllabus's wording (see MF4). In the opinion, "conclusive and preclusive" carries its own inner quotation marks ("within his "conclusive and preclusive" constitutional authority"), and the unofficial-acts sentence reads "As for a President's unofficial acts, there is no immunity." **Corrected:** "…acts within his "conclusive and preclusive" constitutional authority, at least presumptive immunity for his other official acts, and, for unofficial acts, "no immunity."" Alternatively, add "(syllabus)" to the figure source, as lesson 5's figure already does at line 247.

**SF17. Two Roberts opinions, six years apart, are spliced into one sentence.** `lessons/06-how-strong-should-it-be.mdx` line 229: "From structure, Roberts argues that the Framers chose to "divide power everywhere except for the Presidency," leaving "a 'Chief Magistrate' with whom the buck stops."" The first quotation is *Seila Law*, 591 U.S. at 224. The second is *Slaughter*, 609 U.S. at 433 (M6.4). As written it reads as one passage. Lecture 6 line 82 separates them correctly ("What that leaves, in the Slaughter opinion, is…"). **Corrected:** "From structure, Roberts argued in *Seila Law* that the Framers chose to "divide power everywhere except for the Presidency," and in *Slaughter* that the result is "a 'Chief Magistrate' with whom the buck stops.""

**SF18. Publishers' descriptions quoted as the authors' own words (lessons 5 and 6, lectures, one assessment).** Each quotation is verbatim, but from a publisher's page, not from the book.
- `lessons/05-what-stops-a-president.mdx` line 395 and `lectures/05-what-stops-a-president.md` line 186: "Goldsmith's account of post-9/11 powers met by "thousands of barely visible legal and political constraints"". This is Norton's description (`src/arg-works/goldsmith-norton.html`; M6.9 "publisher").
- `lessons/06-how-strong-should-it-be.mdx` line 257: "in his publisher's summary of Goldsmith's account". This is attributed correctly, but "his" grammatically points back to Kavanaugh in the same sentence.
- `lessons/06-how-strong-should-it-be.mdx` line 264 and `lectures/06-how-strong-should-it-be.md` line 128: Howell and Moe "reason as pragmatists to the conclusion that the key is "to expand the powers of the president."" This is the publisher's line ("The key, they argue, is…"; M6.9; `notes/05-argument.md` line 222).
- `lessons/06-how-strong-should-it-be.mdx` line 264: Prakash's *The Living Presidency* "argues that originalism "can rein in the 'living presidency'"". This is Harvard University Press's description (M6.5). On the same line, "*Imperial from the Beginning* … reads the office as monarchical from the start" shifts Yale's wording ("was seen as monarchical from its inception").
- `lessons/06-how-strong-should-it-be.mdx` line 354 and `lectures/06-how-strong-should-it-be.md` line 256: "the "numerous powerful tools" Chafetz describes". This is Yale University Press's description (M6.7).
- `assessments/05-what-stops-a-president.yaml` line 65 (q4): "George C. Edwards III's study of the polls found that going to the public 'usually fails'". These are Yale's words; lesson 5 line 319 itself says "in its publisher's words".

**Corrected:** add "in its publisher's words" (or "as its publisher puts it") to each. Lesson 6 line 257: "in the publisher's summary of Goldsmith's book". Line 264: "*Imperial from the Beginning* (2015), in its publisher's words, shows the office "was seen as monarchical from its inception"".

**SF19. The pointer to *The Supreme Court* pack promises coverage that pack does not have.** `lessons/06-how-strong-should-it-be.mdx` line 354: "Where do official acts end? *The Supreme Court* follows that question." `lectures/06-how-strong-should-it-be.md` line 256: "To the Court that will draw the line on official acts, in The Supreme Court." A search of `packs/supreme-court/lessons/` (01 how the Court works, 02 judicial review, 03 reform) finds no mention of *Trump v. United States*, immunity, official acts or Nixon. The `notes/04-limits.md` §D inventory says the same ("No presidential-accountability cases"). The brief does direct a pointer to that pack, so keep the pointer and change the claim. **Corrected:** "Where do official acts end? The Court will draw that line case by case; *The Supreme Court* explains how it decides such questions." The `the-administrative-state` claim at line 286 ("walks through his data") is accurate: that pack's lesson 3 covers Lewis.

**SF20. The lesson 6 review note does not answer its own open questions or disclose derived facts.** `research/review-notes/06-how-strong-should-it-be.md` lines 7–8 leave these for reviewers. My answers:
- **Pew figures.** All match M6.1 and M6.2, and I re-read them from Pew's chart (`src/pew-power/chart3.png`: 2016 R82/D66, 2017 R65/D87, 2018 R70/D83, 2019 R58/D87, 2020 R60/D84, 2021 R81/D71, 2024 R79/D72, 2025 R66/D89) and the topline (`src/arg-pew/topline-2025.txt`: 73, 73, 74, 74, 78 too risky for 2019–2025; 65 for the Trump-named form). The 2016 points are phone-era with unverified field dates. The figure's caption on comparing within pairs handles this honestly.
- **Bauer and Goldsmith's *After Trump*.** Not mentioned in any lesson 6 file. Clean.
- **Bridges.** McConnell, Prakash's two books, Howell and Moe, and Lessig and Sunstein are described as the brief asks, apart from the publisher-wording issue in SF18.
- **Facts not in `measures.md` that the note should list:** "August 2025" as the month of the attempted firing (lesson line 211, lecture line 54), derived from *Cook*'s "Last August" in a June 2026 opinion; "13 to 21 points" (line 163; my recomputation: 2016→17 R −17, D +21; 2020→21 R +21, D −13; 2024→25 R −13, D +17; correct); "Only Roberts and Kavanaugh joined both 2026 majorities" and "The three *Slaughter* dissenters also joined the *Cook* majority" (both derived from the M4.16 and M4.18 lineups; correct); Lewis "ch. 8" in the source citation (from `notes/05-argument.md`); "Chief Justice Rehnquist" (correct, he was Chief Justice in 1988, though M6.8 says only "Rehnquist"); and the two cross-pack claims (SF19).

### The pack intro

**SF21. The intro drops the OPM count's vintage and its exclusions.** `videos/_intro.md` line 8: "As of December 2026, that office sits atop fifteen executive departments and about two million civilian employees." M1.36 says to write: "about two million civilian employees, by OPM's count for October 2026, not counting the Postal Service, the intelligence agencies or the military". The intro moves the count to December and drops every exclusion. Lesson 1's own opening (line 120) and lecture 1 (line 14) do the same, which is for the lessons 1–3 reviewer; lesson 1 restores the caveat at line 270. **Corrected:** "…fifteen executive departments and, by the government's October 2026 count, about two million civilian employees, not counting the military." The "320 words" on the same line is accurate for §§2 and 3 (M1.2). "The powers and duties it lists" is slightly broader than that, which the editor may let stand.

### Cross-lesson

**SF22. Corrections the dossier needs so these errors do not recur.** `measures.md` M4.16 (the two "another day" sentences joined; MF1), M5.12 (syllabus labeled "Holding"; MF4), M5.13 ("The close" leaves out the sentence after it; SF10), M2.17 and M5.16 (*CASA* "given" is the syllabus's wording, the opinion's is "granted"; SF11), M5.16 (the en banc vacatur of April 14, 2026; SF12), M6.11 (EO 14215's second sentence; MF2). Also `notes/03-people.md` §A1 attributes "Having a superior officer is necessary for inferior officer status, but not sufficient to establish it" to *Edmond*'s Court. It is from Justice Souter's opinion concurring in part (`src/edmond/cornell-520us651.txt`: Souter's opinion begins at line 111, the sentence is at line 117). No lesson uses it.

---

## Editor Judgment

**EJ1. *Edmond* point (lesson 4): accurate apart from SF1.** "*Edmond v. United States* (1997) defined them as officers supervised by Senate-confirmed appointees" (line 194) matches the majority's "officers whose work is directed and supervised at some level by others who were appointed by presidential nomination with the advice and consent of the Senate" (`src/edmond/cornell-520us651.txt` line 87). "Defined" is a fair compression. Assessment 4 q1 ("defines inferior officers as those supervised by Senate-confirmed appointees") is the same.

**EJ2. Midterm losses for 1958, 1974 and 2018 (lesson 5): verified.** In the saved APP table (`src/app-midterms/midterm-seats-3.txt`): 1958 Eisenhower −48; 1974 "Gerald R. Ford (Nixon)" −48, with APP's note that the election came three months after Nixon resigned; 2018 Trump −41. "The two largest … under presidents of each party" is right (D: 1938 −72, 2010 −63; R: 1958 and 1974, −48 each). I also recomputed the 23-midterm mean: −621/23 = −27.0, with 3 gains and 20 losses and no zero years. The use is disclosed in review note 05. No change needed. The editor may want the bar labeled "1974, Ford (R), after Nixon's resignation".

**EJ3. The 1974 self-pardon sentence is OLC's published headnote; the memo body is hedged.** Lesson 4 line 301 ("The Justice Department's Office of Legal Counsel concluded in 1974: "Under the fundamental rule that no one may be a judge in his own case, the President cannot pardon himself."") and lecture 4 line 176 ("answered"). The quoted sentence is verbatim, but it is the headnote (`src/olc-1974/memo.txt` lines 1–3). The memo itself, which calls itself "an outline", says: "Under the fundamental rule that no one may be a judge in his own case, it would seem that the question should be answered in the negative" (lines 26–28). M4.25 allows the headnote. Consider: "…the Office of Legal Counsel's published summary of a 1974 memo reads: "…the President cannot pardon himself.""

**EJ4. Assessment 4 q3's key depends on how much weight an interim ruling carries.** `assessments/04-hire-fire-pardon.yaml` lines 38–49. Distractor (b), "Whether the governors' protection fits the Constitution as now built", is called answered because the Court said so (footnote 6: "In upholding the constitutionality of the Federal Reserve as currently structured…"). But Barrett's dissent says "the constitutional status of the Federal Reserve is entirely outside the scope of this case", and the lesson's own closing calls Cook's seat "Settled only for now". A careful student could defend (b). Rewriting the stem as "Which question did Justice Kavanaugh's concurrence say Cook did not decide?" would leave (d) as the only defensible answer.

**EJ5. Lesson 4's closing treats the Fed's current structure as settled.** Line 354, "Still argued: the Fed beyond its current structure", implies the current structure is settled, but that rests on an interim ruling (see EJ4). Consider "the Fed's status, which Cook addressed only in an interim ruling". Add "and the judges of non-Article III courts" to the list, per MF1.

**EJ6. "People close to them" is loose for some of the people listed.** Lesson 4 line 299 groups Marc Rich, Anthony Fauci, Mark Milley and the January 6 Committee under "people close to them"; lecture 4 line 168 says "associates and family". Rich was a fugitive financier, and Fauci, Milley and the committee received preemptive pardons as officials, not as associates. The brief's own pairing table uses "associates or family". This is Hat 1's territory as much as mine. A neutral fix is "for associates, officials and family".

**EJ7. Lecture 6 says *Cook* left "both" questions open for the Fed.** `lectures/06-how-strong-should-it-be.md` line 218: "For the Fed, Cook left both open, for now." Lesson 6's figure (line 326) puts the Court's statement that the governors' protection is constitutional under "Settled, for now". The two can be read together, since both are interim, but a listener may hear a contradiction. Consider "For the Fed, Cook answered only for now, in an interim ruling."

**EJ8. Lesson 5's war-powers paragraph stops at June.** Line 227 says the Iran resolution "passed both chambers in June 2026" and leaves out that the later Senate attempts failed (September 24, 49–50; November 19, 48–51; M5.8). That is within the brief's one-paragraph limit and not wrong. The editor may want "…though later attempts failed in the Senate" so the paragraph does not read as Congress's last word.

---

## Items the brief asked me to rule on

| Item | Ruling |
| --- | --- |
| "by a bare majority" (lesson 5, lecture, video) | Should Fix (SF7). A simple majority of those voting is the rule, because the Constitution sets no threshold. "Bare" overstates what the votes show, and the lecture and video drop the hedge. |
| Midterm losses 1958, 1974, 2018 from `notes/` | Verified against the saved APP table and disclosed. No change (EJ2). |
| *Edmond* point (lesson 4) | The definition is accurate (EJ1). "For principal officers it cannot be skipped" needs "for a permanent appointment" (SF1). |
| *Trump v. Cook* | Every file describes it as a denial of a stay that decided nothing final about cause. One overstatement in lecture 4 line 204 (SF5). |
| *Slaughter* left the Fed and non-Article III courts open | The Fed: stated, but with the wrong quotation (MF1). Non-Article III courts: missing in lesson 4; present in lesson 6 and lecture 6. |
| *Trump v. United States* tiers; Barrett's partial concurrence | Tiers stated correctly everywhere. Barrett's joining all but Part III-C is stated in lesson 5 line 257. Syllabus wording attributed to the Court (MF4, SF16). |
| *Wilcox* and *Boyle* as interim orders | Correct in all files. |
| Lineups, votes, dissent versus concurrence | All correct. Recounted: Slaughter 6–3 (Thomas except III-B); Cook 5–4 with Kavanaugh and Jackson concurring and Thomas, Alito (with Gorsuch) and Barrett dissenting; "only Roberts and Kavanaugh joined both" correct. One misstatement: "the 2024 dissenters" (SF15). |
| 2026 midterm uncertified | Correct (lesson 5 line 297, lecture 5 line 140). No seat counts anywhere. |
| *J.G.G.* en banc and No. 26-141 pending | Both described as pending. The *J.G.G.* panel history needs one clause (SF12). |
| New York appeals | "appeals continue" only. Correct. |
| January 6 pardon count | Never given; "a group the proclamation does not count". Correct. |
| Gallup | "Gallup's published series ends with Trump at 36 percent in December 2025". Correct. |
| Clemency arithmetic | 232 = 201 pardons + 31 commutations, recounted from `src/doj-pardon/trump2-grants.txt` (2025: 75 + 14; 2026: 126 + 17; two "(Amended)" entries excluded). Correct. Biden's "about 4,000" = 1,499 + 2,490 (+37 = 4,026). Correct. |
| Vote thresholds | 2/3 × 98 = 65.3, so 66 needed (assessment 5 q1); 57 + 10 = 67. Correct. |
| The Pew flip | 13 to 21 points at each handover. Correct (SF20). |
| Sources frontmatter | Every URL matches `measures.md`, apart from notes-sourced additions that are disclosed. No banned domain (`meta/banned-sources.yaml`). The NBC News citation has no URL (disclosed). Plum Book committee checked: HSGAC, S. Prt. 118-27. |

---

## Quotations spot-checked against saved primary texts

Result codes: **exact** = verbatim after normalizing line breaks, hyphens and curly quotes. **Exact, but** = verbatim, with a problem of context or attribution (finding cited).

| # | Quotation (file) | Saved source | Result |
| --- | --- | --- | --- |
| 1 | "We hold that such protection from removal is contrary to the separation of powers enshrined in the Constitution." (L4) | slaughter/25-332.txt | exact (opinion) |
| 2 | "If anything more is left of Humphrey's, we overrule it." (L4) | same | exact |
| 3 | "exercises executive power—no ifs, ands, or quasis about it." (L4, L6) | same | exact |
| 4 | "have just been reassigned to the President." (L4, L6) | same (Gorsuch) | exact |
| 5 | "for another day" applied to the Fed (L4, lecture 4, A4, A6) | same, lines 1395–1403 | exact, but attached to the wrong paragraph (MF1) |
| 6 | "a power unknown even to the English Crown against which the Founders revolted" (L4, L6) | same (Sotomayor) | exact |
| 7 | "Inferior officers (and likely many employees within the civil service) wield some executive power." (L4, L6) | same | exact |
| 8 | "will tend to enhance Congress's own authority over the insulated activities." (L4, L6) | same | exact (majority quoting Kagan) |
| 9 | "a "Chief Magistrate" with whom the buck stops" (L4, L6) | same | exact |
| 10 | "a result in search of a rationale" (L6) | same | exact |
| 11 | "for the first time in the Federal Reserve's 111-year history" (L4) | cook/25a312.txt | exact |
| 12 | "the Federal Reserve as currently structured and with its existing enforcement authorities" (L4) | same, fn. 6 | exact |
| 13 | "today's interim ruling does not decide whether the President may lawfully remove Governor Cook for cause." (L4, A4) | same (Kavanaugh) | exact |
| 14 | "How can history support both a categorical rule and a carveout?" (L4, L6) | same (Barrett) | exact |
| 15 | "follows in a distinct historical tradition of central bank independence that has long coexisted with Article II." (L4, L6) | same (Kavanaugh) | exact |
| 16 | "the President failed to afford Cook the procedural protections to which she was entitled by statute" (A4) | same | exact |
| 17 | "If the Federal Reserve's for-cause removal protections are to be eliminated, that change must occur through the legislative process." (L6) | same | exact |
| 18 | "the President may remove executive officers at will" (L6) | same (Thomas) | exact |
| 19 | "are ultimately arguments against the Constitution" (L6) | same (Thomas) | exact |
| 20 | "in violation of the Constitution, and invalid." (L4) | myers/usrep272052.txt | exact |
| 21 | "the chain of dependence" / "will depend, as they ought, on the President, and the President on the community." (L4) | same (Madison via 1 Annals 499) | exact |
| 22 | "not to promote efficiency but to preclude the exercise of arbitrary power." (L4, L6) | same (Brandeis) | exact |
| 23 | "the general administrative control of those executing the laws, including the power of appointment and removal of executive officers" (L6) | same (Taft) | exact |
| 24 | "removable by the President"; votes 31–19, 29–22, Senate tie | myers/cornell-272us52.txt | exact; tallies confirmed (Benson amendment 30–18) |
| 25 | "But this wolf comes as a wolf." (L4) | morrison/usrep487654.txt | exact |
| 26 | "This is not analysis; it is ad hoc judgment." (L4, L5, L6) | same | exact |
| 27 | "whether the removal restrictions are of such a nature that they impede the President's ability to perform his constitutional duty" (L4) | same | exact |
| 28 | "this does not mean some of the executive power, but all of the executive power." (L6) | same | exact |
| 29 | "trade-offs are endemic to the enterprise" / "No mathematical formula governs institutional design" (L4, L6) | seila/19-7_n6io.txt | exact |
| 30 | "stops a President trying to win a second term from manipulating interest rates" (L6) | same | exact |
| 31 | "this Court has left most decisions about how to structure the Executive Branch …" (L6) | same | exact |
| 32 | "one for the political branches to debate—and then debate again as times change" (L6) | same | exact |
| 33 | "divide power everywhere except for the Presidency" (L6) | same | exact, but spliced with #9 (SF17) |
| 34 | "render the President directly accountable to the people through regular elections" (L5) | same | exact |
| 35 | "quasi legislative or quasi judicial agencies" / "cannot well be doubted" (L4, L6) | humphreys/cornell-295us602.txt | exact |
| 36 | "is a uniquely structured, quasi-private entity" (L4) | wilcox/24a966_1b8e.txt | exact |
| 37 | "every offence known to the law" / "may be exercised at any time after its commission, …" / "not subject to legislative control" (L4) | garland/cornell-71us333.txt | exact |
| 38 | "as little as possible fettered or embarrassed" (L4) | federalist74/fed74.txt | exact |
| 39 | "the Senate is in session when it says it is, provided that, under its own rules, it retains the capacity to transact Senate business." (L4) | noel-canning/cornell-12-1281.txt | exact (but see SF2 on "no recess at all") |
| 40 | "no longer than 210 days" (L4) | fvra/5usc3346.txt | exact |
| 41 | "may remove the Commissioner of Social Security at will notwithstanding the statutory limitation on removal" (L4) | olc-2021-ssa/page.html | exact |
| 42 | "Under the fundamental rule that no one may be a judge in his own case, the President cannot pardon himself." (L4) | olc-1974/memo.txt | exact (headnote; body hedged, EJ3) |
| 43 | "conclusive and preclusive" (pardon) (L4, L5) | trump-v-us/23-939.txt line 658 | exact |
| 44 | Edmond's inferior-officer sentence (paraphrased in L4, A4) | edmond/cornell-520us651.txt line 87 | exact (majority) |
| 45 | Appointments Clause, inferior-officers clause, Pardon Clause fragments (L4, lecture, A4) | archives-constitution/constitution-transcript.txt | exact |
| 46 | "the Madisonian view that the 'executive power' encompassed authority to remove executive officials at pleasure" (L4, L6) | arg-works/bamzai-prakash-amar.txt line 63 | exact (nesting of quote marks normalized) |
| 47 | Nelson, "lets Congress make these judgment calls as it enacts particular statutes that structure particular agencies" (L4, L6) | arg-works/nelson-democracyproject.txt | exact |
| 48 | Chabot, "pervaded regulatory statutes passed into law by the First Federal Congress and President George Washington" (L4, L6) | arg-works/chabot-nd.txt | exact |
| 49 | Shugerman, "retreated to ambiguity in order to compromise" (L4) | decision-1789/shugerman-fordham.txt | exact |
| 50 | Shugerman, "Only nine of fifty-four participating representatives explicitly endorsed the presidentialist view" (L6) | same | exact |
| 51 | Ford, "has committed or may have committed or taken part in" (L4) | presidency/proclamation-4311-…txt | exact |
| 52 | Biden for Hunter, same words (L4) | doj-pardon/biden-pardons.txt | exact |
| 53 | Proclamation 10887, "all other individuals convicted of offenses related to events that occurred at or near the United States Capitol on January 6, 2021" (L4) | proclamations/fr-10887.txt | exact |
| 54 | Proclamation 10989, "all United States citizens" (L4) | doj-pardon/2020-election-proclamation.txt | exact |
| 55 | "fundamental to the operation of Government" (L5) | us-v-nixon/418us683-lii.txt | exact |
| 56 | "The generalized assertion of privilege must yield to the demonstrated, specific need for evidence in a pending criminal trial." (L5, A5) | same | exact |
| 57 | "outer perimeter" (L5) | nixon-v-fitzgerald/457us731-lii.txt | exact |
| 58 | "extends beyond the scope of any action taken in an official capacity" (L5) | clinton-v-jones/520us681-lii.txt | exact fragment; framing hardened (SF9) |
| 59 | "Congress cannot act on, and courts cannot examine, the President's actions on subjects within his "conclusive and preclusive" constitutional authority." (L5) | trump-v-us/23-939.txt | exact (opinion) |
| 60 | "dangers of intrusion on the authority and functions of the Executive Branch." (L5, A5) | same | exact |
| 61 | "courts may not inquire into the President's motives." (L5, A5) | same | exact |
| 62 | "The President is not above the law." (L5, L6) | same, line 2018 | exact, but not the opinion's close (SF10) |
| 63 | "There is no immunity for unofficial acts." (L5 caption, lecture 5, L6) | same, line 42 (syllabus) | exact in the syllabus only (MF4, SF16) |
| 64 | "In every use of official power, the President is now a king above the law." (L5, L6) | same (Sotomayor) | exact |
| 65 | "America has traditionally relied on the law to keep its Presidents in line" (L5) | same (Jackson) | exact |
| 66 | "there will always be the greatest danger that the decision will be regulated more by the comparative strength of parties, than by the real demonstrations of innocence or guilt." (L5) | fed65/fed65.txt | exact |
| 67 | "I immediately ordered that Government possession of the mills be relinquished." (L5) | youngstown/truman-1952-06-10-special-message.txt | exact |
| 68 | "likely exceed the equitable authority that Congress has given to federal courts" (L5) | trump-v-casa/24a884.txt | exact in the syllabus; the opinion says "granted" (SF11) |
| 69 | "an essential and appropriate auxiliary to the legislative function" (L5) | mcgrain/273us135-lii.txt | exact |
| 70 | "because of the Department of Justice's longstanding position that the Constitution forbids the federal indictment and prosecution of a sitting President" (L5) | smith-report/smith-report-vol1.txt | exact |
| 71 | "the sole Power of Impeachment" / "the sole Power to try all Impeachments" / "no Person shall be convicted without the Concurrence of two thirds of the Members present" / "liable and subject to Indictment" (L5, A5) | archives-constitution/constitution-transcript.txt | exact |
| 72 | "No person shall be elected to the office of the President more than twice"; ratified February 27, 1951 (L5) | archives-constitution/amendments-11-27.txt | exact |
| 73 | "analyzes hundreds of public opinion polls and finds that this strategy usually fails." (L5) | books/yale-on-deaf-ears-pb.html | exact (publisher; attributed correctly in L5, not in A5 q4) |
| 74 | "has tumbled to 46%" (L5) | megaphone/pew-2005-03-02-…txt | exact |
| 75 | "does not appear to have materially increased support for the plan" (L5) | megaphone/gallup-122969-healthcare.txt | exact |
| 76 | "Decision, activity, secrecy, and despatch" (L5) | federalist70/fed70.txt | exact |
| 77 | "tends to conceal faults and destroy responsibility" (L6) | same | exact |
| 78 | "The natural province of the executive magistrate is to execute laws, as that of the legislature is to make laws." (L5, L6) | helvidius1/…excerpts.txt | exact |
| 79 | "Presidential powers are not fixed but fluctuate, depending upon their disjunction or conjunction with those of Congress." (L5, L6) | youngstown/usrep343579.txt | exact |
| 80 | "must be divined from materials almost as enigmatic as the dreams Joseph was called upon to interpret for Pharaoh" / "contemplates that practice will integrate the dispersed powers into a workable government" (L6) | same | exact |
| 81 | "refutes the idea that he is to be a lawmaker" (L6) | same (Black) | exact |
| 82 | "constitutionally suspect" (L5) | crs-r42699/R42699.17.txt | exact |
| 83 | "lack the force of law" (L5) | war-powers-2026/SAP-Senate-HCR86.txt | exact |
| 84 | "thousands of barely visible legal and political constraints" (L5, L6) | arg-works/goldsmith-norton.html | exact; publisher's text (SF18) |
| 85 | "an important if not indispensable political invention" (L6) | chadha/cornell-462-919.txt | exact |
| 86 | Mortenson, "the power to execute law" (L6) | arg-works/mortenson-clr.txt | exact |
| 87 | Lewis, both quotations (L6, A6) | arg-books/lewis-jstor-excerpts.txt | exact |
| 88 | Alesina and Summers, "politically controlled central banks …" / "little evidence" (L6) | arg-works/alesina-summers-repec.txt | exact (abstract says "sixteen OECD countries") |
| 89 | McConnell, "a powerful, unitary, independent chief executive officer" / "the bulk of governing authority would be held by the legislative branch" (L6, A6) | arg-books/mcconnell-jstor-excerpts.txt | exact (from the book) |
| 90 | Prakash, "can rein in the 'living presidency'"; Howell and Moe, "to expand the powers of the president"; Chafetz, "numerous powerful tools" (L6) | arg-works/prakash-living-hup.txt; arg-books/ol-OL20024954W.json; arg-books/chafetz-yup.txt | exact; publishers' text (SF18) |
| 91 | EO 14215, "This order shall not apply to the Board of Governors …" (L6 paraphrase) | eo14215/fr-2025-03063.txt | exact, but the next sentence limits it (MF2) |

Vote tallies re-read from saved roll calls, all matching the lessons: House 1998 rolls 543/545 (228–206, 221–212); 2019 rolls 695/696 (230–197–1, 229–198–1); 2021 roll 17 (232–197); 2008 roll 401 (251–166); 2023 rolls 285 (219–208) and 720 (221–212); 2025 rolls 175 (344–79) and 322 (237–140–47); 2026 rolls 298 (232–147–47) and 199 (215–208); 2012 roll 441 (255–67); 2019 roll 489 (230–198); 2024 roll 260 (216–207); 2011 roll 493 (123–295). Senate: 106-1-17/18 (45–55, 50–50); 116-2-33/34 (48–52, 47–53); 117-1-59 (57–43); 119-2-184 (50–48). The party splits behind lesson 5's caption, "each tabling vote … drew yes votes from both parties", are confirmed: D yes votes 128, 23 and 18.
