# Hat 2: Fact, Source and Parity Verifier, lessons 1 to 3

Reviewer: fresh-context adversarial reviewer (Claude Opus 5.5), December 7, 2026. No lesson file was edited.

Scope: `01-what-article-two-gives`, `02-executive-orders`, `03-the-veto-and-the-purse` (lesson, lecture, video, assessment, review note for each), checked against `research/measures.md`, `research/notes/01-article-two.md`, `02a-orders-and-vetoes.md`, `02b-impoundment.md` and the saved primary sources under `/private/tmp/claude-501/s/008298172571/scratchpad/src/` (written `src/` below).

Method: every number, date, vote and holding in the four files of each lesson was matched to `measures.md` (or to `notes/`). 109 quotations were then checked against the saved primary text with a whitespace-, hyphenation- and curly-quote-tolerant matcher (script and input at `/private/tmp/claude-501/s/008298172571/scratchpad/hat2/verify.py` and `/private/tmp/claude-501/s/008298172571/scratchpad/hat2/checks.tsv`), and each miss was opened by hand. The Article I and II word counts, the Federal Register yearly counts, the American Presidency Project term totals and the Senate veto table were recomputed from the saved files. All source URLs in the three lessons' frontmatter match `measures.md` exactly, except one notes-sourced URL (see EJ-14). No banned domain appears.

**Counts: Must Fix 4 · Should Fix 28 · Editor Judgment 20.**

Two of the Must Fix items (M-2 from M3.16, M-4 from M3.30) and four Should Fix items (S-1 from M1.24 and S15, S-10 from M2.17, S-16 from M3.24, S-17 from M3.8) start in `measures.md` itself. Fix the dossier entry as well as the lesson, so the next writer doesn't copy the error back in.

---

## Must Fix

### M-1. Lesson 1 assessment says Taft wrote "as president" what he wrote after leaving office

- **File:** `assessments/01-what-article-two-gives.yaml`, line 54 (q4 stem).
- **Text:** "As president, William Howard Taft denied that a president holds any \"undefined residuum\" of power."
- **Source:** Taft's sentence is in *Our Chief Magistrate and His Powers* (Columbia UP, "Published May, 1916"; the Blumenthal Lectures of winter 1915–16), pp. 139–140 (`notes/01-article-two.md` §6; `src/taft-chief-magistrate/taft_singlespace.txt` about line 5180). M1.29 says Taft "served as president 1909 to 1913". The lesson itself (line 204) says "William Howard Taft, president from 1909 to 1913 … answered in 1916". The assessment contradicts the lesson.
- **Correct to:** "In 1916, three years after leaving the presidency, William Howard Taft denied that a president holds any \"undefined residuum\" of power. As Chief Justice, he wrote in Myers v. United States (1926) …"

### M-2. Lesson 3 quotes CRS's own narration as Senator Humphrey's words

- **File:** `lessons/03-the-veto-and-the-purse.mdx`, line 199. The lecture (line 86) paraphrases without quotation marks, so it is fine.
- **Text:** "In 1971 Senator Humphrey said the administration had \"frozen more than $10 billion in appropriated funds\""
- **Source:** CRS R48432, p. 2 (`src/crs-r48432/R48432.2.txt`, lines 182–186): "Senator Hubert Humphrey introduced S. 2604 (92nd Congress), stating that the Nixon Administration had frozen more than $10 billion in appropriated funds⁹ “without informing the public or the Congress. His administration has not disclosed the extent of the freeze or told Congress exactly what programs have been frozen.”" CRS's quotation marks open at "without". The "$10 billion" clause is CRS's summary, not Humphrey's words. The error started in `notes/02b-impoundment.md` §3 (line 52) and was carried into M3.16.
- **Correct to:** "In 1971 Senator Hubert Humphrey charged, as the Congressional Research Service summarizes him, that the Nixon administration had frozen more than $10 billion in appropriated funds \"without informing the public or the Congress.\"" Or drop the quotation marks. Fix M3.16 the same way.

### M-3. Lesson 2 states the *Barbara* holding without "born in the United States"

- **File:** `lessons/02-executive-orders.mdx`, line 238.
- **Text:** "*Trump v. Barbara* struck the order down, 6 to 3: children of parents \"unlawfully or temporarily present\" are \"citizens at birth under the Fourteenth Amendment’s Citizenship Clause.\""
- **Source:** M2.16. Slip opinion syllabus (`src/barbara/25-365.txt`, lines 42–45): "Held: Children born in the United States to parents unlawfully or temporarily present are “subject to the jurisdiction” of the United States and are citizens at birth under the Fourteenth Amendment’s Citizenship Clause." Read literally, the lesson's sentence covers children born abroad, who are not citizens under the Clause. Birth in the United States is the core of the holding.
- **Correct to:** "… struck the order down, 6 to 3: children born in the United States to parents \"unlawfully or temporarily present\" are \"citizens at birth under the Fourteenth Amendment’s Citizenship Clause.\""

### M-4. Lesson 3 quotes Kavanaugh in *Aiken County* without his limit, "for policy reasons"

- **Files:** `lessons/03-the-veto-and-the-purse.mdx`, line 275 (congressional-primacy tab); `lectures/03-the-veto-and-the-purse.md`, line 174.
- **Text:** "It points to … Kavanaugh: \"even the President does not have unilateral authority to refuse to spend the funds.\""
- **Source:** *In re Aiken County*, 725 F.3d 255, footnote 1 (`src/cadc-aiken-county/11-1271-1451347.txt`, about lines 306–320): "Like the Commission here, a President sometimes has policy reasons (as distinct from constitutional reasons, cf. infra note 3) for wanting to spend less than the full amount appropriated by Congress for a particular project or program. But in those circumstances, even the President does not have unilateral authority to refuse to spend the funds." Footnote 3, in Part III, which Kavanaugh wrote and joined alone (line 364), says: "In declining to follow a statutory mandate that the President independently concludes is unconstitutional, the President generally may decline to expend funds on that unconstitutional program, at least unless and until a final Court order rules otherwise." The lesson's question is whether a president may decline to spend, and the unitary tab answers on constitutional grounds (Vought: the ICA "is unconstitutional"). Without the "policy reasons" limit, the quotation reads as Kavanaugh rejecting that argument, but his own footnote leaves room for it. M3.30 drops the same limit.
- **Correct to:** "… and to Kavanaugh, who wrote that when a president has policy reasons for spending less, \"even the President does not have unilateral authority to refuse to spend the funds.\"" Make the same change in the lecture, and add the limit, plus a note on footnote 3, to M3.30.

---

## Should Fix

### Lesson 1

**S-1. The quoted Neutrality Proclamation spelling does not match the source the lesson cites.**
- **Where:** `lessons/01-what-article-two-gives.mdx`, line 198 (and frontmatter lines 50–52). The lecture repeats it at line 96.
- **Text:** "\"a conduct friendly and impartial toward the belligerent powers\"", cited to Avalon.
- **Source:** Avalon (`src/avalon/neutra93.txt`, line 39) prints "a conduct friendly and impartial toward the belligerant Powers". The lesson's wording is the Founders Online text (Papers of George Washington, `founders.archives.gov/documents/Washington/05-12-02-0371`; `notes/01` §5). M1.24 and S15 have the same mismatch.
- **Fix:** cite Founders Online for the proclamation, or quote Avalon exactly ("belligerant Powers").

**S-2. The "duty" Roosevelt gave the President is attached to every executive officer.**
- **Where:** lesson 1, line 204.
- **Text:** "Theodore Roosevelt wrote in 1913 that every executive officer, above all those in high position, was \"a steward of the people\", with the \"duty to do anything that the needs of the Nation demanded …\""
- **Source:** *An Autobiography*, pp. 388–389 (`notes/01` §6): "…every executive officer … was a steward of the people … I declined to adopt the view that what was imperatively necessary for the Nation could not be done by the President unless he could find some specific authorization to do it. My belief was that it was not only his right but his duty to do anything that the needs of the Nation demanded…". In the source, "his" is the President.
- **Correct to:** "Theodore Roosevelt wrote in 1913 that every executive officer, above all those in high position, was \"a steward of the people\", and that the President had the \"duty to do anything that the needs of the Nation demanded unless such action was forbidden by the Constitution or by the laws.\""

**S-3. The video hardens how Roosevelt and Taft line up with 1793.**
- **Where:** `videos/01-what-article-two-gives.md`, line 37.
- **Text:** "More than a century later, Theodore Roosevelt and William Howard Taft split the same way."
- **Source:** the lesson says the question "divided presidents" (line 204), then "Taft complicates any tidy sorting" (line 206), because he denied a residuum but affirmed control of officers. "The same way" maps Taft onto Madison, which the lesson explicitly refuses to do.
- **Correct to:** "More than a century later, Theodore Roosevelt and William Howard Taft divided over how far the office reaches."

**S-4. The video drops the date and two of the exclusions from the OPM figure.**
- **Where:** video 1, line 61.
- **Text:** "As of December 2026, federal law lists 15 executive departments. The Office of Personnel Management counted about two million civilian employees, not counting the military."
- **Source:** M1.36 prescribes the wording: "about two million civilian employees, by OPM's count for October 2026, not counting the Postal Service, the intelligence agencies or the military." The lesson (line 270) and the lecture (line 200) keep all of it. In the video, the "December 2026" date now seems to apply to the OPM figure too.
- **Correct to:** "… counted about two million civilian employees in October 2026, not counting the Postal Service, the intelligence agencies or the military."

**S-5. One quotation adds a period inside the quotation mark where the source sentence goes on.**
- **Where:** lesson 1, line 206 (*Myers*): "…removal of executive officers."
- **Source:** 272 U.S. at 163–164 (`src/myers/usrep272052.txt`, lines 4412–4416) continues "—a conclusion confirmed by his obligation to take care…". The lesson 1 review note (line 70) says this never happens. The same small slip appears in lesson 2 (S-15).
- **Fix:** move the period outside the quotation mark.

### Lesson 2

**S-6. The figure caption says "first full year in office".**
- **Where:** `lessons/02-executive-orders.mdx`, line 209.
- **Text:** "each recent president's first full year in office"
- **Source:** the bars are calendar 2001, 2009, 2017, 2021 and 2025. Each is the inauguration year, which starts January 20, so none is a full year in office (M2.6; `src/fr-eo/by-year/`).
- **Correct to:** "each recent president's first calendar year in office (from January 20)".

**S-7. The figure's 1942 source is not in the frontmatter.**
- **Where:** lesson 2, line 209, the `source=` attribute: "for 1942, the National Archives' executive order disposition tables (about 290)".
- **Source:** the review note discloses that this comes from `notes/02a` §A2, but the frontmatter `sources:` list has no entry for it.
- **Fix:** add the National Archives 1942 disposition table, https://www.archives.gov/federal-register/executive-orders/1942.html (the URL given in `notes/02a`, line 103).

**S-8. EO 13780 is skipped.**
- **Where:** lesson 2, line 236.
- **Text:** "Trump's 2017 entry order, EO 13769, was enjoined and replaced by Proclamation 9645"
- **Source:** M2.15: "enjoined; replaced by EO 13780 and then Proclamation 9645".
- **Correct to:** "…was enjoined and replaced, first by EO 13780 and then by Proclamation 9645…"

**S-9. Kavanaugh's opinion in *Barbara* is misdescribed.**
- **Where:** lesson 2, line 238.
- **Text:** "Justice Kavanaugh concurred on statutory grounds"
- **Source:** the slip opinion (`src/barbara/25-365.txt`, lines 220–222 and 2163) says "KAVANAUGH, J., filed an opinion concurring in the judgment and dissenting in part." M2.16 says the same. A concurrence in the judgment is not a concurrence.
- **Correct to:** "Justice Kavanaugh concurred in the judgment on statutory grounds, and dissented in part". The lecture's "joined the judgment on statutory grounds" (line 150) is acceptable.

**S-10. *CASA* is presented as an ordinary holding, but the Court was ruling on a stay.**
- **Where:** lesson 2, line 238.
- **Text:** "*Trump v. CASA* (June 27, 2025, 6 to 3) held that \"Universal injunctions likely exceed …\""
- **Source:** `src/trump-v-casa/24a884.txt`, line 19: "ON APPLICATION FOR PARTIAL STAY"; line 250: "Applications for partial stays granted." Brief §8 says: "Interim is not final. A stay … is described as exactly that." The quoted "likely" is the stay standard. Lesson 3 is careful on this point and lesson 2 should be too. M2.17 leaves out the posture.
- **Correct to:** "*Trump v. CASA* (June 27, 2025, 6 to 3), granting the government partial stays, said that \"Universal injunctions likely exceed …\""

**S-11. Congress is said to have "undone" Obama's Guantánamo order. The dossier says it blocked it.**
- **Where:** lesson 2, line 323.
- **Text:** "Courts, Congress and successors have each undone orders of presidents from both parties: … G. H. W. Bush's EO 12806 and Obama's Guantánamo order in Congress"
- **Source:** M2.21 heads the item "Congress blocks an order". The FY2011 act barred that year's funds for transfers into the United States and for new facilities (§§1032, 1034). It did not void EO 13492. Trump's EO 13823 revoked §3, the closure order, in 2018. The dossier also says not to claim the bans were renewed. The lesson's own line 242 describes this correctly.
- **Correct to:** "…G. H. W. Bush's EO 12806 voided by Congress and Obama's Guantánamo closure blocked by its funding bars…"

**S-12. Assessment q2's choice (d) can be read as true.**
- **Where:** `assessments/02-executive-orders.yaml`, lines 42–55.
- **Text:** choice (d): "They exceeded the total any earlier president signed in a full term"; explanation: "(d) fails against the term totals … Roosevelt signed 3,726, Truman 907, Eisenhower 484 and Reagan 381."
- **Source:** M2.5. The 225 orders of 2025 do exceed the full-term totals of Washington (8), Lincoln (48), Biden (162) and Trump's first term (220). If "any" is read as "some", (d) is true. A careful student loses the point.
- **Correct to:** choice (d) "They exceeded every earlier president's total for a full term". The explanation can add that 225 does exceed Biden's 162 and Trump's first-term 220.

**S-13. The lecture drops the attribution of the revocation count.**
- **Where:** `lectures/02-executive-orders.md`, line 96.
- **Text:** "By April 16, 2025, Trump had revoked 111 earlier orders, all but five of them from Biden's term."
- **Source:** M2.8 is labeled "Established (APP's count)", and the lesson (line 224) says "By the Project's count". The count is the Project's own, and it covers "presidential orders" of all kinds (`src/app-100days/trumps-first-100-days-2025.txt`, line 155).
- **Correct to:** "By the American Presidency Project's count, by April 16, 2025, Trump had revoked 111 earlier presidential orders…"

**S-14. The Howell and Moe source line doesn't match its URL.**
- **Where:** lesson 2, frontmatter lines 155–157.
- **Text:** "Howell and Moe, *Relic: How Our Constitution Undermines Effective Government, and Why We Need a More Powerful Presidency* (Basic Books, 2016), publisher's description", with an openlibrary.org URL.
- **Source:** S133 gives the openlibrary.org record, which is not the publisher's page. The long subtitle is not in `measures.md`.
- **Fix:** "(Basic Books, 2016), Open Library record", or cite the publisher's page if one is verified.

**S-15. Three quotations in lesson 2 add punctuation the source doesn't have.**
- Line 230: "\"was gravely wrong the day it was decided.\"". The source continues with a comma: "…decided, has been overruled in the court of history…" (`src/trump-v-hawaii/cornell-17-965.txt`, line 203).
- Line 277: "\"the Executive Power of the Nation is vested in the President.\"". The source has a semicolon: "…in the President; subject only to…" (M1.25).
- Line 293: "\"advances core values of accountability and effectiveness.\"". The source continues "…effectiveness, given notable features…" (`src/arg-works/kagan-hlr.txt`, line 70).
- **Fix:** put the period outside the closing quotation mark.

### Lesson 3

**S-16. The Solicitor General's sentence is cut in half without an ellipsis.**
- **Where:** `lessons/03-the-veto-and-the-purse.mdx`, line 211; `lectures/03-the-veto-and-the-purse.md`, line 122.
- **Text:** "a pocket rescission is \"simply the consequence of the ICA's permitting the President to propose rescissions late in the fiscal year\"."
- **Source:** SG application, September 8, 2025 (`src/scotus-25a269/sg-application-2025-09-08.txt`): "This type of rescission is accordingly sometimes called a “pocket rescission,” and it is simply the consequence of the ICA’s permitting the President to propose rescissions late in the fiscal year and Congress’s decision to place a limit on the funds’ period of availability in the underlying appropriation." The second half, that the expiry date is Congress's own choice, is half of the government's argument. M3.24 has the same truncation.
- **Correct to:** "…\"simply the consequence of the ICA's permitting the President to propose rescissions late in the fiscal year and Congress's decision to place a limit on the funds' period of availability in the underlying appropriation.\""

**S-17. "Sustained the veto, 221 to 206" reads as if 221 members voted to sustain.**
- **Where:** lesson 3, line 169; lecture 3, line 46.
- **Text:** "Biden vetoed it, and the House sustained the veto, 221 to 206."
- **Source:** the Senate's Biden veto page (`src/senate-vetoes/BidenJR.txt`, line 78): "The House sustained the veto on Jun 21 by vote No. 277 (221-206)". The same page format records the January 8, 2026 votes as "(248-177)", where 248 voted to override. So 221 voted to override and fell short of two-thirds. The lesson's cold open is built on this exact distinction, so the ambiguity matters here.
- **Correct to:** "Biden vetoed it; the House voted 221 to 206 to override, short of two-thirds, so the veto stood."

**S-18. The "5 to 10 percent" is attached to the $18 billion estimate alone.**
- **Where:** lesson 3, line 199.
- **Text:** "other political estimates reached $18 billion, about 5 to 10 percent of fiscal 1971 outlays."
- **Source:** CRS R48432 n. 9 (`src/crs-r48432/R48432.2.txt`, lines 210–212): "Other estimates of impoundments reached as high as $18 billion, making the level of impoundment approximately 5%-10% of total outlays in FY1971." The 5 to 10 percent is the range from $10 billion to $18 billion. $18 billion alone is the top of the range.
- **Correct to:** "…other estimates reached $18 billion; the range put impoundments at about 5 to 10 percent of fiscal 1971 outlays."

**S-19. The injunction did not cover all $4.9 billion.**
- **Where:** lesson 3, line 213; lecture 3, line 126.
- **Text:** "On August 28, 2025, the president proposed 15 rescissions \"totaling $4.9 billion\" … A lower court's injunction, won by foreign-aid grantees, covered those funds."
- **Source:** the order (`src/scotus-25a269/25a269.txt`, p. 1): "Of that $10.5 billion, $4 billion was proposed to be rescinded in a 'special message'". Kagan says "$4 billion" (M3.26). The injunction reached about $4 billion of the $4.9 billion.
- **Correct to:** "A lower court's injunction, won by foreign-aid grantees, covered about $4 billion of those funds."

**S-20. The ruling on the unitary tab's "let the August withholding stand for now".**
The editor asked for a ruling on this phrase.
- **Where:** lesson 3, line 272; lecture 3, line 164.
- **Text:** "Its evidence. It points to Jefferson's gunboat money, to the Nixon-era withholdings, and to the 2025 stay, which let the August withholding stand for now."
- **Ruling: misleading as written.** The phrase fairly describes what the stay did in practice: the government did not have to obligate about $4 billion before September 30, 2025, and the Court called the order its "preliminary view, consistent with the standards for interim relief" (order, p. 1). Three problems remain.
  1. **What the stay rested on.** It held only that "the Impoundment Control Act precludes respondents' suit, brought pursuant to the Administrative Procedure Act". It added that mandamus was unavailable and that the harms balanced in the government's favor. Its first ground assumes the Act operates. So it is no evidence for the unitary claim that appropriations are ceilings or that the Act is unconstitutional. Nothing in `measures.md` shows Vought or Paoletta and Shapiro citing it; both of their statements came before it.
  2. **"For now" undersells the effect.** The lesson itself quotes Kagan that the money "will now never reach its intended recipients" (line 213). But the district court's ruling of September 25, 2026 (`src/ddc-ghc-2026/op-2026-09-25.txt`, pp. 12–13 and 27) held that the grantees' claims to those funds are not moot, because courts may suspend a lapse under 31 U.S.C. §1502(b). So the fate of the money is open, not on hold.
  3. **The stay itself is spent.** It ran "pending the disposition of the Government's appeal … and disposition of a petition for a writ of certiorari". The government dismissed that appeal on February 18, 2026 (same opinion, p. 7). See S-21.
- **Correct to:** "Its evidence. It points to Jefferson's gunboat money and to presidents' long practice of withholding before 1974. It can also note that the September 2025 stay let about $4 billion of the August funds go unspent before they expired, though the Court ruled only that the grantees likely could not sue under the APA, and decided nothing on the merits." Drop "Nixon-era withholdings" unless a source shows this camp relying on them (EJ-16).

**S-21. The stay is listed as "settled only for now".**
- **Where:** lesson 3, line 286.
- **Text:** "Settled only for now: the stay of September 26, 2025."
- **Source:** the stay was "pending the disposition of the Government's appeal" (order, p. 2). The government dismissed that appeal "before review on the merits" on February 18, 2026 (D.D.C. opinion of September 25, 2026, p. 7). As of December 2026 the stay has run its course, and it settled no question, even for now.
- **Correct to:** "Interim, and now spent: the stay of September 26, 2025, which decided no merits; the government later dropped its appeal, and the grantees' claims are going forward in the district court."

**S-22. The video and the assessment change the dossier's "no court has held the Act unconstitutional".**
- **Where:** `videos/03-the-veto-and-the-purse.md`, line 57; `assessments/03-the-veto-and-the-purse.yaml`, line 65.
- **Text (video):** "As of December 2026, no court has decided whether pocket rescissions are lawful, or whether the Act is constitutional."
- **Text (assessment q4):** "As of December 2026, no court has decided either question."
- **Source:** M3.28, a negative finding from searches: "no court has held the Impoundment Control Act unconstitutional, and no court has decided on the merits whether pocket rescissions are lawful." "No court has decided whether the Act is constitutional" is a broader claim the dossier does not make, and "on the merits" has been dropped. The lesson (line 286) and the lecture (line 222) word it correctly.
- **Correct to (video):** "As of December 2026, no court has held the Act unconstitutional, and none has decided on the merits whether pocket rescissions are lawful."
- **Correct to (q4):** "As of December 2026, no court has held the Act unconstitutional or decided on the merits whether pocket rescissions are lawful."

**S-23. The lesson's checkpoint drops "on the merits".**
- **Where:** lesson 3, line 220.
- **Text:** "as of December 2026, no court has decided."
- **Correct to:** "as of December 2026, no court has decided it on the merits." (M3.28)

**S-24. The video attributes Paoletta and Shapiro's "ceiling, not a floor" to Vought.**
- **Where:** video 3, line 59.
- **Text:** "The unitary executive position, held by Russell Vought, argues that an appropriation is a ceiling on spending, not a floor."
- **Source:** "ceiling … not a floor" is Paoletta and Shapiro's (M3.29). Vought's quoted words are that the ICA is unconstitutional. The lesson keeps the two apart (line 272).
- **Correct to:** "The unitary executive position, held by Russell Vought and argued by Mark Paoletta and Daniel Shapiro, treats an appropriation as a ceiling on spending, not a floor."

**S-25. The video gives Jackson and Kagan an argument about the 1974 Act.**
- **Where:** video 3, line 67.
- **Text:** "Pragmatic functionalism, held by Justice Jackson and Justice Kagan, argues that the question is statutory, settled by the 1974 bargain."
- **Source:** the quotations from Jackson (1952) and Kagan (*Seila Law*, 2020) in the lesson are about presidential power and agency structure generally. Neither addresses the ICA. In the one impoundment text Kagan did write, her 2025 dissent (M3.26), she says spending decisions belong to Congress (see EJ-12). The lesson's tab gives the "statutory bargain" argument to the position, with Cameron among its holders. The video drops Cameron and hands the argument to the two justices.
- **Correct to:** "Pragmatic functionalism, in the tradition of Justice Jackson's Youngstown concurrence, treats the question as statutory, settled by the 1974 bargain."

**S-26. The lecture and video say any adjournment kills an unsigned bill.**
- **Where:** lecture 3, line 34: "If Congress has adjourned, there is no one to return the bill to, and it dies." Video 3, line 18: "if Congress has adjourned when the president would return a bill, the bill dies by pocket veto."
- **Source:** Art. I §7: "unless the Congress by their Adjournment prevent its Return". The 1929 Court made the test whether an adjournment "prevents" a return (`notes/02a` B5, quoting 279 U.S. at 680). The House Historian page in the lesson's own sources says the branches "have clashed over the use of the pocket veto, debating the term 'adjournment'" (`src/house-vetoes/history-house.txt`, line 166). The Senate table's footnote 1 records disputed intra-session pocket vetoes that became law. The lesson (line 163) keeps "can prevent".
- **Correct to (lecture):** "If Congress's adjournment prevents the president from returning the bill, it dies."
- **Correct to (video):** "And if Congress's adjournment prevents the president from returning a bill, the bill dies by pocket veto."

**S-27. Assessment q2 states as certain what the 1929 case says "can" happen.**
- **Where:** `assessments/03-the-veto-and-the-purse.yaml`, lines 22–33.
- **Text:** the stem has Congress adjourn at the end of its first session; the keyed answer (b) is "It dies by pocket veto".
- **Source:** M3.5 and the lesson (line 163) say an end-of-session adjournment "can prevent" a return. Whether it does is the inter-branch dispute described in S-26. Since the 1980s Congress has often named agents to receive vetoes during adjournments. The explanation keeps "can do that" while the key is categorical.
- **Fix:** add to the stem "and has left no one authorized to receive a returned bill", or reword (b) as "It can die by pocket veto under the 1929 ruling, and then there is nothing to override."

**S-28. Two small fidelity points in lesson 3.**
- Line 163: "\"If he approve he shall sign it, but if not he shall return it, with his Objections,\"". The source has no comma after "Objections"; it continues "to that House in which it shall have originated" (`src/archives-constitution/constitution-transcript.txt`, Art. I §7). **Fix:** move the comma outside the quotation mark.
- Frontmatter line 145: "Seila Law … Kagan, J., dissenting, at 261". Kagan's opinion is "concurring in the judgment with respect to severability and dissenting in part" (`src/seila/19-7_n6io.txt`, lines 2688–2690). Lesson 1's frontmatter (line 88) says "dissenting in part". **Fix:** use "dissenting in part" in lesson 3 too.
---

## Editor Judgment

**EJ-1. Ruling on lesson 1's Pierce Butler, "one delegate": confirmed. Keep it.**
- Lesson 1, line 141; lecture 1, line 46.
- Farrand vol. III, Appendix B, "Attendance of Delegates" (begins about p. 587), lists "BUTLER, PIERCE, of South Carolina. Attended as early as May 25." (`src/farrand/recordsofthefede009300mbp_djvu.txt`, about line 31330).
- The same volume prints South Carolina's commission "To the Honorable Pierce Butler Esquire … as one of the Deputies appointed from this State … to assemble in Convention at the City of Philadelphia" (about line 31105). It also prints the 1788 South Carolina debate calling him "Maj. Pierce Butler (one of the delegates of the Federal Convention)" (line 13517).
- Madison's Notes record "Mr. BUTLER contended strongly for a single magistrate" on June 2 (`src/avalon/debates_602.txt`, line 105) and speaking on the executive on June 4 (`debates_604.txt`, lines 80 and 90).
- Add Butler's delegate status to M1.18 with the Farrand Appendix B citation. The review note's flag can then be closed.

**EJ-2. Ruling on lesson 2's *Korematsu* as "the wartime case that arose under the order": supported. Acceptable.**
- Lesson 2, line 230; lecture 2, line 124.
- *Trump v. Hawaii*: the majority calls the policy at issue in *Korematsu* "that morally repugnant order", and Sotomayor's dissent refers to "the executive order at issue in Korematsu" (`src/trump-v-hawaii/cornell-17-965.txt`, lines 202 and 363).
- Strictly, Korematsu was convicted of violating Civilian Exclusion Order No. 34, issued under EO 9066's authority. For precision, write "the wartime case that arose from exclusions under the order". The review note discloses the source in `notes/02a`.

**EJ-3. Ruling on lesson 2's "the Trump administration's 2017 rescission" of DACA: supported.**
- Lesson 2, line 240; lecture 2, line 158.
- The *Regents* syllabus (`src/dhs-v-regents/18-587.txt`, lines 58–62): in September 2017 the Attorney General advised Acting Secretary of Homeland Security Elaine C. Duke, and "The next day, Duke acted on that advice." Disclosed in the review note. No change needed.

**EJ-4. Ruling on lesson 2's Black "writing for the Court" in *Youngstown*: supported.**
- 343 U.S. at 582: "MR. JUSTICE BLACK delivered the opinion of the Court." (`src/youngstown/usrep343579.txt`, line 141).
- `notes/02a` §A3 gives the lineup as 6 to 3. Lesson 1 (line 244) says the same, sourced to M6.6. No change needed.

**EJ-5. Ruling on lesson 2's paraphrase of Jackson's three categories: faithful.**
- Lesson 2, line 269; lecture 2, line 202.
- 343 U.S. at 635–638 (`src/youngstown/usrep343579.txt`):
  - "his authority is at its maximum";
  - "a zone of twilight in which he and Congress may have concurrent authority, or in which its distribution is uncertain";
  - "his power is at its lowest ebb".
- The lesson's "height / uncertain / weakest" carries no quotation marks and follows the source. It is disclosed, and it points to the other packs as the brief asks.

**EJ-6. Ruling on lesson 3's pragmatic tab using Rehnquist's "permits but does not require": fair in substance, but name him.**
- Lesson 3, line 278; lecture 3, line 180.
- The memo calls the sentence "basically a rule of construction" that gives way where a statute, "fairly construed, requires such action" (`notes/02b` §4). The tab's "unless its statute says more" is faithful to that.
- But the words appear in the tab in quotation marks with no attribution. The same memo is also the congressional tab's evidence and the closing paragraph's objection to that tab (line 282). Using it three ways is defensible, but the reader should be told whose words they are.
- **Suggest:** "As Rehnquist's 1969 memo itself put it, an appropriation \"permits but does not require\" spending unless its statute says more…"

**EJ-7. Answers to lesson 3's review note, line 8 ("For the reviewers to check").**
1. *Quotations against M3.* Every quotation in lesson 3 matches `measures.md` word for word. Four problems come from the dossier itself: the Humphrey phrase (M-2), the Kavanaugh limit (M-4), the SG truncation (S-16), and the comma in Art. I §7 (S-28).
2. *Rehnquist in the pragmatic tab.* See EJ-6.
3. *"Let the August withholding stand for now".* See S-20: misleading as written.
4. *Facts from `notes/` rather than `measures.md`.* The writer did not record these. I found the following, all verified against primary text. The note should list them.
   - "which the Court said reflected its preliminary view" (line 215; lecture line 132). Verified in the order, p. 1: "The relief granted by the Court today reflects our preliminary view, consistent with the standards for interim relief."
   - The Pocket Veto Case date, "May 27, 1929" (frontmatter line 34; `src/pocket-veto-case/cornell-279-655.txt`, line 69).
   - B-330828 "data as of February 28, 2020" (frontmatter line 82; `src/gao-b330828/`, line 27).
   - The OMB figures "$7,903 million … $1,070 million" (frontmatter line 103; `src/omb-2025-08-01-letter/letter.txt`, lines 64 and 85).
   - The California complaint's case number and URL (frontmatter lines 129–131; `notes/02b` §9).
   - Three items are in neither the dossier nor the notes: "the political scientist Charles Cameron" (EJ-15), "A veto needs no constitutional reason" (EJ-13), and the unitary camp "points to … the Nixon-era withholdings" (EJ-16).

**EJ-8. Lesson 1 omits that the June 4 vote was in Committee of the Whole, and the lecture calls it "the Convention".**
- Lesson 1, line 137: "On June 4 the single executive carried, 7 states to 3." Lecture 1, line 232: "The Convention chose one person, by seven states to three." Video 1, line 22: "In 1787 the Convention chose one person for the job, seven states to three."
- M1.16 and `notes/01` §2 say the vote was "in Committee of the Whole". "The Convention chose" is a slight overstatement of a committee vote.
- **Suggest:** "On June 4, voting as a committee of the whole, the delegates approved a single executive, 7 states to 3."

**EJ-9. Federalist 70 was first printed March 15, not March 18.**
- Lesson 1, line 141: "Federalist 70, printed March 18, 1788".
- `notes/01` §4 warns that the Founders' Constitution dates No. 70 "15 Mar. 1788" (the *Independent Journal*). Avalon dates it by the *New York Packet* printing of March 18. "Printed March 18" reads like the first printing.
- **Suggest:** "printed in the New York Packet on March 18, 1788". The frontmatter already names the Packet.

**EJ-10. The q4 explanation asserts something the lesson never establishes.**
- `assessments/01`, line 65: "Nothing in the record shows Taft reversing himself".
- **Suggest:** "The lesson gives no sign that Taft reversed himself."

**EJ-11. The q2 stem overstates Mortenson.**
- `assessments/01`, line 22: "A historian argues … so the Vesting Clause adds nothing to the list that follows it."
- Mortenson's thesis (M6.7) is that the clause vests a real but narrow power, the power to execute law. It does not add nothing.
- **Suggest:** "…so the Vesting Clause grants only the power to carry out the laws, and nothing beyond it."

**EJ-12. Kagan is placed in the pragmatic tab on impoundment, while her one on-point opinion is left out.**
- Lesson 3, line 278; lecture 3, line 178; video 3, line 67.
- On the lesson's exact question, Kagan wrote in the 2025 stay dissent (M3.26): "But that is just the price of living under a Constitution that gives Congress the power to make spending decisions through the enactment of appropriations laws." That reads as congressional primacy.
- Placing her as a pragmatic holder, using a 2020 quotation about agency structure, may misrepresent her view on impoundment. Hat 1 may want to weigh this too. At minimum, say the tab uses her general method, not her view on spending.

**EJ-13. "A veto needs no constitutional reason" has no dossier source.**
- Lesson 3, line 165.
- The claim is defensible from the text (Art. I §7 asks only for "his Objections"), and `notes/02a` B3 labels Jackson's "rich and powerful" sentence "Policy grounds". But no source in `measures.md` states it.
- Either source it, or soften to: "Jackson's 1832 veto of the national bank argued policy as well as the Constitution: …"

**EJ-14. One lesson 3 source URL is in the notes but not in `measures.md`.**
- Frontmatter lines 129–131: the California complaint, https://oag.ca.gov/system/files/attachments/press-docs/1-complaint.pdf.
- It appears only in `notes/02b` §9 (M3.27 cites "notes §9"). It is a primary court filing from a state attorney general, so it is acceptable. Disclose it in the review note.

**EJ-15. The "political scientist" descriptor for Cameron is not in the dossier.**
- Lesson 3, line 169; lecture 3, line 42.
- It is accurate (the book appears in Cambridge's Political Economy of Institutions and Decisions series, per `notes/02a` B5), but neither `measures.md` nor the notes state it.
- Lesson 2's writer dropped similar descriptors for this reason, and lesson 1 disclosed its one. Disclose it for consistency.

**EJ-16. No source shows the unitary camp pointing to the Nixon-era withholdings.**
- Lesson 3, line 272: the unitary camp "points to … the Nixon-era withholdings".
- Nothing in `measures.md` shows Vought or Paoletta and Shapiro citing Nixon. Their saved essay argues from long pre-1974 practice generally.
- Either source it, or say "to presidents' practice before 1974" (see S-20).

**EJ-17. "Every answer on the veto's side is settled" overstates.**
- Lesson 3, line 268.
- The text and the counts are settled. The scope of the pocket veto during adjournments is still disputed between the branches: the Senate table's footnote 1 records disputed intra-session pocket vetoes that became law, and the House Historian says the branches "have clashed". See S-26.
- **Suggest:** "The veto's answers are settled, apart from old quarrels over which adjournments allow a pocket veto."

**EJ-18. "The House voted to override them" describes a failed motion.**
- Lesson 3, line 159; video 3, line 8.
- The Senate records each January 8 vote as "The House sustained the veto … (248-177)". The House as a body did not vote to override; a majority did.
- **Suggest:** "the House voted 248 to 177 and 236 to 188 in favor of overriding them".

**EJ-19. Assessment q4's choice (a) narrows the stay's grounds to "who could sue".**
- `assessments/03`, line 57: "The order was an interim stay about who could sue, not a merits ruling".
- The order's grounds were that the ICA likely precludes an APA suit to enforce the appropriations, that mandamus was unavailable, and that the balance of harms favored the government. "Who could sue" sounds like standing; the actual question was the route of suit (cause of action).
- **Suggest:** "The order was an interim stay, mainly on whether the grantees could sue under the APA, not a merits ruling".

**EJ-20. The lesson 1 review note slightly overstates its own care.**
- Line 57 says no facts came from `notes/`. The frontmatter's Federalist 51 date, "New York Packet, February 8, 1788" (lesson 1, line 46), is from `notes/01` §4, not `measures.md`.
- Line 70 claims punctuation always sits outside the quotation mark when the source continues; *Myers* at line 206 does not (S-5).
- Both are small. Correct the note.

---

## Arithmetic recomputed

| Claim | Where | Recomputed | Result |
| --- | --- | --- | --- |
| Article I 2,245 words; Article II 1,014; 2.2 times | L1 lines 118 and 122 | Independent count of `src/archives-constitution/constitution-transcript.txt`, headings excluded: 2,245 and 1,014; ratio 2.214 | OK |
| §1 cl. 2–4 = 376 (37%); §§2–3 = 320 (32%); longest paragraph 287 | L1 lines 118 and 139 | 59 + 287 + 30 = 376 (37.1%); 223 + 97 = 320 (31.6%); paragraph lengths [41, 59, 287, 30, 62, 83, 48, 53, 83, 108, 32, 97, 31] | OK |
| 15 departments is five times three | L1 line 270 | 15 ÷ 3 = 5 | OK |
| "More than a century"; "five years after"; "five years before" | L1 line 204 and lecture 1 | 1793 → 1913 is 120 years; 1788 → 1793 is 5; 1908 → March 1913 is about 5 | OK |
| FDR 3,726; Truman 907; Eisenhower 484; Reagan 381; Clinton 364; G. W. Bush 291; Obama 276; Trump I 220; Biden 162; Trump II 294 | L2 line 205 | APP table (`src/app-eo-table/executive-orders.txt`, last updated December 4, 2026) | OK |
| 225 in 2025 (EO 14147 to 14371); 69 in 2026; 225 + 69 = 294 | L2 line 207 | 14371 − 14147 + 1 = 225. The Federal Register has 68 unique 2026 numbers through EO 14439, plus EO 14440 from APP, for 69. 294 matches APP. | OK |
| First-year counts 2001: 54, 2009: 39, 2017: 55, 2021: 77 | L2 line 207 and figure | Federal Register by-year files, split by president: 54; 40 documents but 39 unique numbers (EO 13526 appears twice); 55; 77 | OK |
| 225 is 2.9 times 77 | L2 line 207 | 2.92 | OK |
| "Thirty-four years to the day" | L2 line 230 | February 19, 1942 to February 19, 1976 | OK |
| 2,599 vetoes = 1,533 + 1,066; 112 overrides = 7.3% of regular vetoes; FDR 635 | L3 line 165 | Senate table total row "1533 1066 2599 112"; 112 ÷ 1,533 = 7.31%; FDR 372 / 263 / 635 / 9 | OK |
| Override thresholds about 284 and 283 | L3 line 159 | 2/3 × 425 = 283.3, so 284; 2/3 × 424 = 282.7, so 283 | OK |
| q1: 2/3 of 420 = 280 | A3 q1 | 280 | OK |
| 461 of 1,212 = 38.0% | L3 line 203 | 38.04% | OK |
| $7.9 billion + $1.1 billion = $9.0 billion; 21 of 22 proposals | L3 line 209 | $7,903 million + $1,070 million = $8,973 million (OMB letter); 22 − 1 = 21 (`notes/02b` §8b) | OK |
| "about 5 to 10 percent" | L3 line 199 | It is the range for $10 billion to $18 billion, not for $18 billion alone | See S-18 |
| "covered those funds" | L3 line 213 | About $4 billion of the $4.9 billion | See S-19 |
| Mexico City dates: 1/22/1993, 1/22/2001, 1/23/2009, 1/23/2017, 1/28/2021, 1/24/2025 | L2 line 173 | Each confirmed in `src/mexico-city/` | OK |

Cross-lesson consistency:
- Black for the Court, and the *Youngstown* 6 to 3 vote, agree across lessons 1 and 2.
- The FY2011 act's §1032 is described consistently in lesson 2 (funding bars) and lesson 3 (Obama's signing statement).
- Lesson 2 spells it "Guantánamo"; lesson 3's paraphrase spells it "Guantanamo" (Obama's own spelling, used in its quotation). Style only: pick one form for prose outside quotation marks.
- The *Seila Law* opinion is labeled differently in the two frontmatters (S-28).
- No numeric contradiction between lessons 1 and 3.

---

## Quotations spot-checked against the saved primary text (109)

Method: whitespace, curly quotes and OCR hyphenation normalized; exact substring match; every miss checked by hand. "Verbatim" means word for word. Punctuation notes refer to S-5, S-15 and S-28.

### Lesson 1 (45 checked)

**Verbatim:**
- Madison's Notes, June 1 (`avalon/debates_601.txt`): Wilson's motion; Sherman's "nothing more than an institution…"; Randolph's "regarded it as the foetus of monarchy."; Wilson's "that unity in the Executive … best safeguard against tyranny."
- Federalist 70 (`avalon/fed70.txt`): "Energy in the Executive…"; "tends to conceal faults and destroy responsibility."
- Butler (Farrand III): "full great, and greater than I was disposed to make them."; "they would have been so great had not many of the members cast their eyes towards General Washington as President".
- Constitution (NARA transcript): the Vesting Clause; "when called into the actual Service of the United States"; "Offences against the United States, except in Cases of Impeachment"; "provided two thirds of the Senators present concur"; "expire at the End of their next Session"; "on extraordinary Occasions"; "take Care that the Laws be faithfully executed"; "such Measures as he shall judge necessary and expedient"; "Treason, Bribery, or other high Crimes and Misdemeanors"; "in any Department or Officer thereof".
- Federalist 69: "The President of the United States would be an officer elected by the people for FOUR years…"; "possesses that of DECLARING war…".
- Pacificus (Founders Online excerpt): "the Executive Power of the Nation is vested … qu[a]lifications which are expressed in the instrument."
- Helvidius (Founders Online excerpt): "the extraordinary doctrine…"; "is to say, that the executive department naturally includes a legislative power. In theory, this is an absurdity—in practice a tyranny."; "The natural province of the executive magistrate…".
- Helvidius quoting Federalist 75: "is evidently an arbitrary disposition". Not in the Founders Online excerpt file; found in the Founders' Constitution edition (`founders-constitution/a2_2_2-3s15.txt`, line 426). OK.
- Roosevelt (1913): "a steward of the people"; "duty to do anything…by the laws." Words verbatim; referent problem in S-2.
- Taft (1916): "There is no undefined residuum…"; "fairly and reasonably traced … justly implied" (matched across the page break at pp. 139–140); "an unsafe doctrine".
- Wilson (1908): "The President is at liberty…".
- *Myers*: "the general administrative control … executive officers". Verbatim; period S-5.
- *Morrison*: "this does not mean some of the executive power, but all of the executive power."; "This is not analysis; it is ad hoc judgment."
- Federalist 72: "the assistants or deputies of the chief magistrate".
- Mortenson abstract: "referred unambiguously … the power to execute law" (a soft hyphen in the source); "conceptually an empty vessel…".
- *Youngstown*: Black's "refutes the idea that he is to be a lawmaker."; Jackson's "Presidential powers are not fixed but fluctuate…"; Jackson's "must be divined … for Pharaoh." (matched across a line-break hyphen).
- *Seila Law*: Kagan's "Throughout the Nation’s history…".
- *The Outlook*: "I suppose my critics will call that preaching, but I have got such a bully pulpit!" Both OCR copies misread "I" as "T" or "Y". The researcher confirmed "I" from the page image (`notes/01` §7). The rest is verbatim.
- Federalist 51: "Ambition must be made to counteract ambition."

**Mismatch:**
- Neutrality Proclamation, "a conduct friendly and impartial toward the belligerent powers": it does **not** match Avalon, the source cited ("belligerant Powers"). It matches Founders Online. See S-1.

### Lesson 2 (31 checked)

**Verbatim:**
- CRS R46738: "is accepted as an inherent aspect … various considerations." (two-column layout); "To have legal effect … from Congress."; "there is no clear substantive distinction … (other than the way they are titled)"; "general applicability and legal effect"; "can, generally, revoke or modify…".
- National Archives "About Executive Orders" definition.
- Take Care Clause.
- EO 9981's text and the National Archives' "When Southern Senators…" (`eo-9981/nara-milestone.txt`).
- The National Archives' EO 9066 phrase "resulting in the incarceration of Japanese Americans."
- *Youngstown*: "The President's power, if any…"; Black at 587; Jackson's "also contemplates that practice will integrate…".
- *Trump v. Hawaii*: "the broad discretion granted to him under §1182(f)".
- *CASA*: "Universal injunctions likely exceed…".
- *Barbara*: "unlawfully or temporarily present"; "citizens at birth under the Fourteenth Amendment’s Citizenship Clause." (matched across a hyphen); "the Order does contravene a federal statute".
- *Biden v. Nebraska* syllabus: "does not allow the Secretary to rewrite … principal." (matched across a hyphen).
- The DACA memorandum: "Only the Congress…".
- *Regents*: "arbitrary and capricious under the APA".
- Pub. L. 103-43: "shall not have any legal effect."
- EO 13492: "closed as soon as practicable…".
- CRS RS20846: "less than 4% of executive orders have been modified by Congress."
- EO 14215: "officials who wield vast executive power…".
- Brandeis in *Myers*: "to save the people from autocracy."
- Mortenson: "the power to execute law".
- The Appropriations Clause.

**Verbatim, punctuation altered (S-15):**
- *Trump v. Hawaii*: "was gravely wrong the day it was decided."
- Pacificus: "…vested in the President."
- Kagan, 2001: "advances core values of accountability and effectiveness."

**Mexico City memoranda:** all six dates confirmed in the saved texts.

### Lesson 3 (33 checked)

**Verbatim:**
- Art. I §7: "unless the Congress by their Adjournment…".
- Jackson's Bank veto: "the rich and powerful too often bend…".
- The two Statements of Administration Policy (H.J. Res. 45 and H.R. 6395).
- Bush's 2005 and Obama's 2011 signing statements.
- *Clinton v. City of New York*: both sentences.
- Jefferson: "remains unexpended" (Avalon).
- Rehnquist: "is supported by neither reason nor precedent"; "an appropriation act permits but does not require…".
- *Train*: "We cannot believe…".
- 2 U.S.C. §683(b): "unless, within the prescribed 45-day period…".
- GAO: B-331564, "Faithful execution…"; B-333110, "are programmatic delays, not impoundments."; B-330330, "the ICA does not permit the withholding…".
- OMB's 2021 letter: "did not violate the ICA".
- The August 2025 special message (Federal Register): "totaling $4.9 billion" (split across columns).
- The September 26, 2025 order: "at this early stage"; "a sufficient showing"; "This order should not be read as a final determination on the merits."; "preliminary view"; Kagan's "will now never reach its intended recipients."
- The September 25, 2026 message: "totaling $810 million".
- B-338788: "The President may not force the expiration…"; "Congress did not cede this important power through the ICA."
- Vought: "The President ran on a notion…" (S. Hrg. 119-4, printed p. 12, confirmed).
- Paoletta and Shapiro: "the power of appropriation has always been understood … not a floor." (their own words, not quoted from someone else).
- Kagan in *Seila Law*: "to Congress and the President, acting through legislation they both agree to."
- Vote tallies against the Senate pages: 248–177 and 236–188 (`TrumpDJ2`); 221–206 (`BidenJR`); 322–87 and 81–13 (`TrumpDJ`). The veto totals row (`vetoCounts`, fetched December 7, 2026). The House Historian's dates and its pocket-veto sentence.

**Verbatim, with a context or punctuation problem:**
- Art. I §7: "If he approve … with his Objections". Verbatim, but a comma is added (S-28).
- Solicitor General: "simply the consequence…". Verbatim, but cut mid-sentence (S-16).
- *Aiken County*: "even the President does not have unilateral authority to refuse to spend the funds." Verbatim, but its "policy reasons" limit is dropped (M-4).

**Misattributed:**
- "frozen more than $10 billion in appropriated funds" is CRS's narration, not Humphrey's quoted words (M-2).
