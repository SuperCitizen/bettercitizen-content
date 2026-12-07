# Lesson 1 research: "What does Article II actually give the president?"

Compiled 2026-12-07. Pack: the American presidency (new). Content repo was read only, not edited.

**Labels:** Established = stated in the cited primary/official text. Derived = computed by me (arithmetic shown). Estimate = a source's approximate or self-reported figure. Contested = disputed or one side's characterization. PARAPHRASE ONLY = exact wording not confirmed from a primary text. UNVERIFIED = could not check (reason given).

**Local files.** All local paths are under `/private/tmp/claude-501/s/008298172571/scratchpad/src/`. Short source IDs are used in the sections below. Files marked "hard line breaks" are OCR or print layouts, so grep a short fragment, or use a whitespace-tolerant regex such as `cast\s+their\s+eyes`.

**URL check.** I ran `curl -sIL -A 'Mozilla/5.0'` on 2026-12-07. 200 means it loaded. 202-WAF means founders.archives.gov sent an AWS WAF challenge with an empty body; I opened those pages in the in-app browser instead and checked the quotations against the live page. 403-bot means the site refuses automated fetches, but the URL is the stable canonical one.

## Source register

| ID | Document | Canonical URL | Status | Local file |
|---|---|---|---|---|
| NARA-C | Constitution, National Archives transcription (spelling as on the parchment) | https://www.archives.gov/founding-docs/constitution-transcript | 200 | `archives-constitution/constitution-transcript.txt` (identical text in `constitution/archives-transcript.txt`) |
| NARA-A | Amendments XI–XXVII, National Archives | https://www.archives.gov/founding-docs/amendments-11-27 | 200 | `archives-constitution/amendments-11-27.txt` |
| LII-II | Art. II, Cornell LII (cross-check only) | https://www.law.cornell.edu/constitution/articleii | 200 | `constitution/cornell-articleii.txt` |
| CCG | Art. II, Constitution Annotated | https://constitution.congress.gov/constitution/article-2/ | 403-bot (Cloudflare); the saved file is the challenge page | not used for text |
| AV-mmdd | Madison's Notes, Avalon | https://avalon.law.yale.edu/18th_century/debates_601.asp; same pattern for `debates_602.asp`, `_604`, `_717`, `_719`, `_724`, `_726`, `_904`, `_906` | all 200 | `avalon/debates_601.txt` and the others; July 24 is new: `avalon-724/debates_724.txt` |
| AV-FED | Federalist 51, 69, 70, 72, 77, Avalon | https://avalon.law.yale.edu/18th_century/fed51.asp (`fed69`, `fed70`, `fed72`, `fed77`) | all 200 | `avalon/fed51.txt` and the others |
| AV-NEU | Neutrality Proclamation, Avalon | https://avalon.law.yale.edu/18th_century/neutra93.asp | 200 | `avalon/neutra93.txt` |
| FO-PAC | Hamilton, Pacificus No. I, Founders Online | https://founders.archives.gov/documents/Hamilton/01-15-02-0038 | 202-WAF, checked in browser | `founders-online-browser/pacificus1-and-neutrality-excerpts.txt` (new; excerpts) |
| FO-HEL | Madison, "Helvidius" No. 1, Founders Online | https://founders.archives.gov/documents/Madison/01-15-02-0056 | 202-WAF, re-checked in browser | `helvidius1/helvidius1-founders-online-excerpts.txt`; key lines also in the FO-PAC file |
| FO-NEU | Neutrality Proclamation, Papers of George Washington | https://founders.archives.gov/documents/Washington/05-12-02-0371 | 202-WAF, checked in browser | in the FO-PAC file |
| FC-PAC / FC-HEL | Founders' Constitution, Art. 2 §2 cl. 2–3, docs 14 and 15 | https://press-pubs.uchicago.edu/founders/documents/a2_2_2-3s14.html and `a2_2_2-3s15.html` | 200 | `founders-constitution/a2_2_2-3s14.txt`, `a2_2_2-3s15.txt` (hard line breaks) |
| FAR3 | Farrand, *Records of the Federal Convention*, vol. III (rev. ed. 1937, Yale) | https://archive.org/details/recordsofthefede009300mbp | 200 | `farrand/recordsofthefede009300mbp_djvu.txt` (hard line breaks, double spaces); 1911 ed.: https://archive.org/details/recordsfederalc00farrgoog, `farrand/recordsfederalc00farrgoog_djvu.txt` |
| TR-1913 | T. Roosevelt, *An Autobiography* (Macmillan, Nov. 1913), Cornell copy | https://archive.org/details/cu31924082454129 | 200 | `tr-autobiography-1913/cu31924082454129_djvu.txt` (new; hard line breaks; gives page numbers) |
| TR-G | Same book, Project Gutenberg #3335 (no page numbers) | https://www.gutenberg.org/ebooks/3335 | 200 | `tr-autobiography/pg3335.txt` |
| TAFT | W. H. Taft, *Our Chief Magistrate and His Powers* (Columbia UP, May 1916) | https://archive.org/details/ourchiefmagistra00taftuoft | 200 | `taft-chief-magistrate/taft_singlespace.txt` (hard line breaks) |
| WIL | W. Wilson, *Constitutional Government in the United States* (Columbia UP, May 1908), LOC copy | https://archive.org/details/constitutionalgo00wils | 200 | `wilson-constitutional-government/wilson_singlespace.txt` (hard line breaks) |
| OUT | *The Outlook*, vol. 91, no. 9, Feb. 27, 1909 | https://archive.org/details/sim_new-outlook_1909-02-27_91_9 (page: `/page/n21/mode/1up`) | 200 | `outlook-1909/sim_new-outlook_1909-02-27_91_9_djvu.txt`; page image `outlook-1909/leaf_n21.jpg` (new); `outlook-1909/page_numbers.json` (new) |
| NEU-IA | Neustadt, *Presidential Power* (1960), lending copy, cannot be read here | https://archive.org/details/presidentialpowe00neus | 200 (lending only) | `neustadt/presidentialpowe00neus_marc.xml` |
| ZV | J. Zvesper, "The Separation of Powers in American Politics…", *Government and Opposition* 34(1) (Cambridge) | https://www.cambridge.org/core/journals/government-and-opposition/article/abs/separation-of-powers-in-american-politics-why-we-fail-to-accentuate-the-positive/14392805A9267AC5F630C09ACBA2947C | 200 | `neustadt/cambridge-govopp-separation-of-powers.txt` |
| ED | G. C. Edwards, "Richard E. Neustadt", *PS* 37(1), 2004 (Cambridge) | https://www.cambridge.org/core/journals/ps-political-science-and-politics/article/richard-e-neustadt/05CC205D1F81A269AF3B4435098D6D23 | 200 | `neustadt/cambridge-05CC205D.txt` |
| JONES | C. O. Jones, *The Presidency in a Separated System*, 2nd ed. (Brookings, 2005), ch. 1, publisher's sample-chapter PDF | https://www.brookings.edu/wp-content/uploads/2016/07/presidencyinaseparatedsystem2_chapter.pdf | 200 (byte-identical to the saved file) | `neustadt/brookings-jones-separated-system-ch1.txt` |
| CRS | CRS R44334, *Separation of Powers: An Overview* (updated Jan. 8, 2016) | https://crsreports.congress.gov/product/pdf/R/R44334 | 403-bot | `neustadt/crs-R44334.txt` |
| PRO | I. F. Gellman, "Mr. President", *Prologue*, Fall 2015 (NARA) | https://www.archives.gov/publications/prologue/2015/fall/ike-presidency | 200 | `neustadt/prologue-ike-presidency.txt` |
| YT-USR | *Youngstown Sheet & Tube Co. v. Sawyer*, 343 U.S. 579 (1952), official U.S. Reports PDF (LOC) | https://tile.loc.gov/storage-services/service/ll/usrep/usrep343/usrep343579/usrep343579.pdf | 200 | `youngstown/usrep343579.txt` (pdftotext; pages split by form feeds; PDF p. 1 = 343 U.S. 579) |
| YT-LII / YT-J | Same case on LII and Justia | https://www.law.cornell.edu/supremecourt/text/343/579 · https://supreme.justia.com/cases/federal/us/343/579/ | 200 · 403-bot | `youngstown/343us579-lii.txt` |
| USC | 5 U.S.C. §101, U.S. Code 2025 ed. (GPO/govinfo) | https://www.govinfo.gov/content/pkg/USCODE-2025-title5/html/USCODE-2025-title5-partI-chap1-sec101.htm | 200 | `usc-5-101/govinfo-5usc101.html` (new); LII copy https://www.law.cornell.edu/uscode/text/5/101 → `usc-5-101/cornell-5usc101.txt` |
| OPM | OPM Federal Workforce Data (FWD), "Workforce Size & Composition" plus "Data Sources" | https://data.opm.gov/explore-data/analytics/workforce-size-and-composition · https://data.opm.gov/resources/data-sources | 405 to HEAD, 200 to GET | `opm/workforce-size-and-composition.html`, `opm/data-sources.html`, `opm/data-opm-home.html` (all new) |
| SAL1 | *U.S. Statutes at Large* vol. 1 (Acts of the 1st Congress), LOC | https://tile.loc.gov/storage-services/service/ll/llsl/llsl-c1/llsl-c1.pdf | 200 | `cabinet-1789/llsl-c1.pdf`, `cabinet-1789/llsl-c1-raw.txt` (new; OCR) |

---

## 1. The text of Article II (NARA-C)

All of the text below was adopted Sept. 17, 1787 and ratified 1788. Label: **Established**. Spelling and capitals are as on the parchment. "Line" means the line number in `archives-constitution/constitution-transcript.txt`.

| Clause | Verbatim | Line |
|---|---|---|
| Art. I §1 (for contrast) | "All legislative Powers herein granted shall be vested in a Congress of the United States, which shall consist of a Senate and House of Representatives." | 87 |
| Art. II §1 cl. 1, Vesting Clause | "The executive Power shall be vested in a President of the United States of America." (The sentence continues: "He shall hold his Office during the Term of four Years, and, together with the Vice President, chosen for the same Term, be elected, as follows") | 215 |
| §1 cl. 5, qualifications | "No Person except a natural born Citizen, or a Citizen of the United States, at the time of the Adoption of this Constitution, shall be eligible to the Office of President; neither shall any Person be eligible to that Office who shall not have attained to the Age of thirty five Years, and been fourteen Years a Resident within the United States." | 223 |
| §1 cl. 8, oath | "Before he enter on the Execution of his Office, he shall take the following Oath or Affirmation:—"I do solemnly swear (or affirm) that I will faithfully execute the Office of President of the United States, and will to the best of my Ability, preserve, protect and defend the Constitution of the United States."" | 229 |
| §2 cl. 1: Commander in Chief, Opinion Clause, pardons | "The President shall be Commander in Chief of the Army and Navy of the United States, and of the Militia of the several States, when called into the actual Service of the United States; he may require the Opinion, in writing, of the principal Officer in each of the executive Departments, upon any Subject relating to the Duties of their respective Offices, and he shall have Power to grant Reprieves and Pardons for Offences against the United States, except in Cases of Impeachment." | 233 |
| §2 cl. 2: treaties, appointments | "He shall have Power, by and with the Advice and Consent of the Senate, to make Treaties, provided two thirds of the Senators present concur; and he shall nominate, and by and with the Advice and Consent of the Senate, shall appoint Ambassadors, other public Ministers and Consuls, Judges of the supreme Court, and all other Officers of the United States, whose Appointments are not herein otherwise provided for, and which shall be established by Law: but the Congress may by Law vest the Appointment of such inferior Officers, as they think proper, in the President alone, in the Courts of Law, or in the Heads of Departments." | 235 |
| §2 cl. 3, recess appointments | "The President shall have Power to fill up all Vacancies that may happen during the Recess of the Senate, by granting Commissions which shall expire at the End of their next Session." | 237 |
| §3 (whole section) | "He shall from time to time give to the Congress Information of the State of the Union, and recommend to their Consideration such Measures as he shall judge necessary and expedient; he may, on extraordinary Occasions, convene both Houses, or either of them, and in Case of Disagreement between them, with Respect to the Time of Adjournment, he may adjourn them to such Time as he shall think proper; he shall receive Ambassadors and other public Ministers; he shall take Care that the Laws be faithfully executed, and shall Commission all the Officers of the United States." | 241 |
| §4, impeachment | "The President, Vice President and all civil Officers of the United States, shall be removed from Office on Impeachment for, and Conviction of, Treason, Bribery, or other high Crimes and Misdemeanors." | 245 |
| Art. I §7 cl. 2, presentment and veto | "Every Bill which shall have passed the House of Representatives and the Senate, shall, before it become a Law, be presented to the President of the United States; If he approve he shall sign it, but if not he shall return it, with his Objections to that House in which it shall have originated, who shall enter the Objections at large on their Journal, and proceed to reconsider it. If after such Reconsideration two thirds of that House shall agree to pass the Bill, it shall be sent, together with the Objections, to the other House, by which it shall likewise be reconsidered, and if approved by two thirds of that House, it shall become a Law. But in all such Cases the Votes of both Houses shall be determined by yeas and Nays, and the Names of the Persons voting for and against the Bill shall be entered on the Journal of each House respectively. If any Bill shall not be returned by the President within ten Days (Sundays excepted) after it shall have been presented to him, the Same shall be a Law, in like Manner as if he had signed it, unless the Congress by their Adjournment prevent its Return, in which Case it shall not be a Law." | 143 |
| Art. I §7 cl. 3, orders and resolutions | "Every Order, Resolution, or Vote to which the Concurrence of the Senate and House of Representatives may be necessary (except on a question of Adjournment) shall be presented to the President of the United States; and before the Same shall take Effect, shall be approved by him, or being disapproved by him, shall be repassed by two thirds of the Senate and House of Representatives, according to the Rules and Limitations prescribed in the Case of a Bill." | 145 |

Notes:
- Part of Art. II §1 was later superseded. NARA-A, Amendment XII (passed Dec. 9, 1803; ratified June 15, 1804), says: "Note: A portion of Article II, section 1 of the Constitution was superseded by the 12th amendment." The 25th Amendment also "affected" Art. II §1 (NARA-A note). **Established.**
- Words absent from Article II (**Derived**: regex word-boundary search of the Art. II block in NARA-C). "war" or "War": 0 times. "foreign": 0. "Cabinet": 0. "emergency": 0. "Removal" appears twice, both in the succession clause (removal *of the President*). There is no clause on removing other officers. "Departments" appears twice: "executive Departments" in the Opinion Clause and "Heads of Departments" in the Appointments Clause.

### Word counts of the original Constitution (Derived)

**Method.** I used the NARA-C transcription in `archives-constitution/constitution-transcript.txt`, which preserves the original text, including clauses later superseded. For each article I took the text from the line "Article. N." up to the next "Article." heading. I dropped the "Article. N." and "Section. N." heading lines and counted whitespace-separated tokens. That makes "Buildings;—And", "Affirmation:—"I" and "Rhode-Island" one token each. As a cross-check I also counted alphabetic word tokens, splitting at dashes. Scripts: `/private/tmp/claude-501/s/008298172571/scratchpad/scripts/wc.py` and an inline equivalent. Both copies of the NARA transcript give identical counts.

| Part | Sections | Paragraphs | Words (whitespace) | Words (alphabetic) | Share of the 4,315-word body |
|---|---|---|---|---|---|
| Preamble | — | 1 | 52 | — | 1.2% |
| Article I | 10 | 53 | **2,245** | 2,249 | 2,245 / 4,315 = **52.0%** |
| Article II | 4 | 13 | **1,014** | 1,015 | 1,014 / 4,315 = **23.5%** |
| Article III | 3 | 6 | 363 | 369 | 8.4% |
| Articles IV, V, VI, VII | — | — | 320, 143, 154, 24 | — | — |
| Body total (Preamble + Arts. I–VII; excludes the scribal note, the attestation, the "done in Convention" closing, and the signatures) | | | 52 + 2,245 + 1,014 + 363 + 320 + 143 + 154 + 24 = **4,315** | | |

- Article I is 2,245 / 1,014 = **2.2 times** as long as Article II.
- Inside Article II (whitespace words): §1 has 663 (41 + 59 + 287 + 30 + 62 + 83 + 48 + 53). §2 has 223 (83 + 108 + 32). §3 has 97. §4 has 31. Check: 663 + 223 + 97 + 31 = 1,014.
- The selection machinery (§1 cl. 2–4: 59 + 287 + 30 = **376 words, 37%**) is longer than all of the powers and duties in §§2–3 combined (223 + 97 = **320 words, 32%**). The single longest paragraph is the original electoral-vote clause at 287 words, and it was superseded by the 12th Amendment.

## 2. Madison's Notes on a single executive (AV)

| Day (1787) | Verbatim | Location | Label |
|---|---|---|---|
| June 1 | "Mr. WILSON moved that the Executive consist of a single person." Then: "Mr. C PINKNEY seconded the motion" | `avalon/debates_601.txt` lines 48, 50 | Established |
| June 1 | "Mr. SHERMAN said he considered the Executive magistracy as nothing more than an institution for carrying the will of the Legislature into effect, that the person or persons ought to be appointed by and accountable to the Legislature only, which was the depositary of the supreme will of the Society." | line 56 | Established |
| June 1 | "Mr. WILSON preferred a single magistrate, as giving most energy dispatch and responsibility to the office. … The only powers he conceived [FN2] strictly Executive were those of executing the laws, and appointing officers, not appertaining to and appointed by the Legislature." | line 58 | Established |
| June 1 (not June 2) | "Mr. RANDOLPH strenuously opposed a unity in the Executive magistracy. He regarded it as the foetus of monarchy." | line 60 | Established |
| June 1 | Wilson's reply: "Mr. WILSON said that unity in the Executive instead of being the fetus of monarchy would be the best safeguard against tyranny." The motion "was postponed by common consent". | line 62 | Established |
| June 2 | Randolph again, on the Rutledge and C. Pinckney motion for "one person": "Mr. RANDOLPH opposed it with great earnestness … He urged 1. that the permanent temper of the people was adverse to the very semblance of Monarchy." He "was in favor of three members of the Executive to be drawn from different portions of the Country." | `avalon/debates_602.txt` lines 101–103 | Established |
| June 4, vote | "On the question for a single Executive it was agreed to Massts. ay. Cont. ay. N. Y. no. Pena. ay. Del. no. Maryd. no. Virg. ay. [Mr. R. & Mr. Blair no-Docr. Mc.Cg. Mr. M. & Gen W. ay. Col. Mason being no, but not in house, Mr. Wythe ay but gone home]. N. C. ay. S. C. ay. Georga ay." | `avalon/debates_604.txt` line 56; FN5 (line 120) ends "…Georgia, aye-; New York, Delaware, Maryland, no-3." | Established |
| June 4, tally | **7 states to 3.** Ay: Mass., Conn., Pa., Va., N.C., S.C., Ga. = 7. No: N.Y., Del., Md. = 3. This was in Committee of the Whole. Inside the Virginia delegation, Washington voted ay and Randolph no. | same | Derived (count) |

**How the method of choosing the president changed** (Derived, counted from the Avalon days listed; votes are by state, ay–no–divided):
- June 2: Wilson's plan for district electors loses 2–8. Election "by the national Legislature for the term of seven years" carries 8–2. (`debates_602.txt` lines 56, 58)
- July 17: election "by the people" loses 1–9 (line 122). Electors chosen by state legislatures loses 2–8 (line 128). "to be chosen by the Nationl. Legislature" passes "unanimously" (line 130).
- July 19: switch to **electors**. "shall ye. Natl. Executive be appointed by Electors?" carries 6–3, with Massachusetts divided (FN13). The electors to be chosen by state legislatures carries 8–2 (FN15). (`debates_719.txt` lines 74, 76)
- July 24: switch **back** to the national legislature on Houston's motion, 7–4 (FN7). (`avalon-724/debates_724.txt` lines 54–56)
- July 26: the whole resolution passes 6–3–1 (FN8): chosen by the national legislature, seven years, "ineligible a 2d. time". Virginia was divided, with "Genl. Washington & Mr. Madison no". (`debates_726.txt` lines 56–58)
- Sept. 4: the Committee of Eleven (Brearly) proposes four-year terms and electors equal to each state's senators plus representatives. (`debates_904.txt` lines 44, 54)
- Sept. 6: appointment "by electors" carries 9–2 (lines 82–84). Eventual election moves to the House 7–3 (line 132).
- **Summary:** legislature → electors (July 19) → legislature (July 24, confirmed July 26) → electors (Sept. 4–6). That is **three reversals in seven weeks**.
- UNVERIFIED: the August votes (for example Aug. 24) were not fetched, so the count covers only the days listed.

## 3. Pierce Butler to Weedon Butler, May 5, 1788 (FAR3)

- **Dated** "Mary Villa, May ye 5th. 1788." The letter is Farrand vol. III, Appendix A, No. CCa ("PIERCE BUTLER TO WEEDON BUTLER"), pp. 301–302 (1937 rev. ed.). The quoted lines are on **p. 302**, the same page in the 1911 edition. Farrand's source note: "British Museum, Additional MSS. 16,603." **Established.**
- Verbatim (`farrand/recordsofthefede009300mbp_djvu.txt` about line 16140; hard line breaks; OCR hyphen "Gen- eral" joined here):
  > "Yet after all, My Dear Sir, I am free to acknowledge that His Powers are full great, and greater than I was disposed to make them. Nor, Entre Nous, do I believe they would have been so great had not many of the members cast their eyes towards General Washington as President; and shaped their Ideas of the Powers to be given to a President, by their opinions of his Virtue."
- The same paragraph, earlier, gives Butler's own contrast with the King: "The President of the United States is the Supreme Executive Officer. He has no separate legislative power whatever. He can't prevent a Bill from passing into a Law." The OCR has "Irnpeachable" for "Impeachable" nearby.
- Not in the Founders' Constitution: its Art. 2 §1 cl. 1 table of contents (`founders-constitution/toc_a2_1_1.txt`) does not list this letter.

## 4. The Federalist (AV-FED; Avalon's dates and attributions)

Paragraph numbers count from the first paragraph of the essay body. **Established** throughout.

| No. | Avalon header | Verbatim | Para. |
|---|---|---|---|
| 70 | "From the New York Packet. Tuesday, March 18, 1788." HAMILTON. (Avalon prints two versions; Version A used.) | "Energy in the Executive is a leading character in the definition of good government." | 1 of 22 |
| 70 | | "That unity is conducive to energy will not be disputed. Decision, activity, secrecy, and despatch will generally characterize the proceedings of one man in a much more eminent degree than the proceedings of any greater number; and in proportion as the number is increased, these qualities will be diminished." | 7 |
| 70 | | "But one of the weightiest objections to a plurality in the Executive, and which lies as much against the last as the first plan, is, that it tends to conceal faults and destroy responsibility." | 15 |
| 69 | "From the New York Packet. Friday, March 14, 1788." HAMILTON | "The President of the United States would be an officer elected by the people for FOUR years; the king of Great Britain is a perpetual and HEREDITARY prince." | 15 (last) |
| 69 | | "The one would have a QUALIFIED negative upon the acts of the legislative body; the other has an ABSOLUTE negative." | 15 |
| 69 | | "The one would have a right to command the military and naval forces of the nation; the other, in addition to this right, possesses that of DECLARING war, and of RAISING and REGULATING fleets and armies by his own authority." | 15 |
| 69 | | "The one would have a concurrent power with a branch of the legislature in the formation of treaties; the other is the SOLE POSSESSOR of the power of making treaties." | 15 |
| 69 | | "Secondly. The President is to be commander-in-chief of the army and navy of the United States. In this respect his authority would be nominally the same with that of the king of Great Britain, but in substance much inferior to it." It goes on: "It would amount to nothing more than the supreme command and direction of the military and naval forces, as first General and admiral of the Confederacy" | 8 |
| 51 | "From the New York Packet. Friday, February 8, 1788." Avalon credits "HAMILTON OR MADISON" | "Ambition must be made to counteract ambition. The interest of the man must be connected with the constitutional rights of the place." | 3 of 9 |
| 72 | "From the New York Packet. Friday, March 21, 1788." HAMILTON | "The persons, therefore, to whose immediate management these different matters are committed, ought to be considered as the assistants or deputies of the chief magistrate, and on this account, they ought to derive their offices from his appointment, at least from his nomination, and ought to be subject to his superintendence." | 1 of 14 |
| 77 | "From the New York Packet. Friday, April 4, 1788." HAMILTON | "The consent of that body would be necessary to displace as well as to appoint." ("that body" is the Senate) | 1 of 10 |

Dating caution: the Founders' Constitution (`founders-constitution/toc_a2_1_1.txt`) dates No. 70 "15 Mar. 1788" and No. 72 "19 Mar. 1788". Avalon dates them by the New York Packet printing (Mar. 18 and Mar. 21). Cite the printing you mean.

## 5. Pacificus vs. Helvidius, 1793

Context: Washington's proclamation is dated April 22, 1793. Its text never uses the word "neutral". **Derived**: a case-insensitive search of the proclamation body in `avalon/neutra93.txt` finds 0 hits. The operative words are: "the duty and interest of the United States require, that they should with sincerity and good faith adopt and pursue a conduct friendly and impartial toward the belligerent powers" (FO-NEU spelling; Avalon prints "belligerant").

**Pacificus No. I.** Hamilton, [Philadelphia, June 29, 1793], *Gazette of the United States*. Papers of Alexander Hamilton 15:33–43. **Established.** Verbatim from FO-PAC (`founders-online-browser/pacificus1-and-neutrality-excerpts.txt`); the same wording appears in FC-PAC, with hard line breaks:
> "The second Article of the Constitution of the UStates, section 1st, establishes this general Proposition, That "The Executive Power shall be vested in a President of the United States of America.""

> "The different mode of expression employed in the constitution in regard to the two powers the Legislative and the Executive serves to confirm this inference. In the article which grants the legislative powers of the Governt. the expressions are—"All Legislative powers herein granted shall be vested in a Congress of the UStates;" in that which grants the Executive Power the expressions are, as already quoted "The Executive Po⟨wer⟩ shall be vested in a President of the UStates of America.""

> "The general doctrine then of our constitution is, that the Executive Power of the Nation is vested in the President; subject only to the exceptions and qu[a]lifications which are expressed in the instrument."

Note that both editions print "qu[a]lifications" with an editorial bracket. The essay goes on (FC-PAC lines about 241–246): "With these exceptions the Executive Power of the Union is completely lodged in the President. This mode of construing the Constitution has indeed been recognized by Congress in formal acts, upon full consideration and debate. The power of removal from office is an important instance."

**"Helvidius" No. 1.** Madison, [24 August] 1793, *Gazette of the U.S.*, Aug. 24 and 28, 1793. Papers of James Madison 15:66–74. The series ran Aug. 24 to Sept. 14, 1793 (FC-HEL header). **Established.** Verbatim from FO-HEL, re-checked against the live page today:
> "The basis of the reasoning is, we perceive, the extraordinary doctrine, that the powers of making war and treaties, are in their nature executive; and therefore comprehended in the general grant of executive power, where not specially and strictly excepted out of the grant."

> "To say then that the power of making treaties which are confessedly laws, belongs naturally to the department which is to execute laws, is to say, that the executive department naturally includes a legislative power. In theory, this is an absurdity—in practice a tyranny."

> "The power of making treaties and the power of declaring war, are royal prerogatives in the British government, and are accordingly treated as Executive prerogatives by British commentators."

- Edition variant: FC-HEL, taken from Madison's *Writings* 6:138–77, reads "the powers of making war, and treaties, … where not especially and strictly excepted". Cite one edition consistently. Founders Online is the documentary edition.
- Irony worth teaching (Established, FC-HEL lines about 409–461; FO-HEL closing): Madison answers Hamilton with *The Federalist* itself. He quotes the passage "Though several writers on the subject of government place that power [of making treaties] in the class of executive authorities, yet this is evidently an arbitrary disposition…" ("Federalist, p. 418"; that is No. 75, which is Hamilton's). He concludes that it "is clear, consistent and confident, in deciding that the power is plainly and evidently not an executive power."

## 6. Theodore Roosevelt vs. William Howard Taft vs. Woodrow Wilson

**Roosevelt, the stewardship passage.** *An Autobiography* (Macmillan, "Published November, 1913"; "Copyright, 1913, by the Outlook Company"), ch. X, "The Presidency; Making an Old Party Progressive". The passage runs **pp. 388–389**: it begins on p. 388, and the "steward" sentence is on p. 389. TR-1913, line about 17805. The Gutenberg text (TR-G, line 12081 onward) has identical wording. **Established.**
> "The most important factor in getting the right spirit in my Administration, next to the insistence upon courage, honesty, and a genuine democracy of desire to serve the plain people, was my insistence upon the theory that the executive power was limited only by specific restrictions and prohibitions appearing in the Constitution or imposed by the Congress under its Constitutional powers. My view was that every executive officer, and above all every executive officer in high position, was a steward of the people bound actively and affirmatively to do all he could for the people, and not to content himself with the negative merit of keeping his talents undamaged in a napkin. I declined to adopt the view that what was imperatively necessary for the Nation could not be done by the President unless he could find some specific authorization to do it. My belief was that it was not only his right but his duty to do anything that the needs of the Nation demanded unless such action was forbidden by the Constitution or by the laws. Under this interpretation of executive power I did and caused to be done many things not previously done by the President and the heads of the departments. I did not usurp power, but I did greatly broaden the use of executive power."

- Also on pp. 394–395, same chapter: "…Other honorable and well-meaning Presidents, such as James Buchanan, took the opposite and, as it seems to me, narrowly legalistic view that the President is the servant of Congress rather than of the people…" and "My successor in office took this, the Buchanan, view of the President's powers and duties." TR-G lines 12248–12263.
- Also p. 504, ch. XIII, "Social and Industrial Justice": he names "the Jackson-Lincoln theory of the Presidency".

**Taft's reply.** *Our Chief Magistrate and His Powers* (Columbia University Press, "Published May, 1916"). These were the Blumenthal Lectures, delivered winter 1915–16. Ch. VI, "The Limitations of the President's Powers". **Established.** OCR hyphens joined.
- **pp. 139–140** (TAFT lines about 5180–5192):
  > "The true view of the Executive functions is, as I conceive it, that the President can exercise no power which cannot be fairly and reasonably traced to some specific grant of power or justly implied and included within such express grant as proper and necessary to its exercise. Such specific grant must be either in the Federal Constitution or in an act of Congress passed in pursuance thereof. There is no undefined residuum of power which he can exercise because it seems to him to be in the public interest"
- **p. 144** (lines about 5360–5375):
  > "My judgment is that the view of Mr. Garfield and Mr. Roosevelt, ascribing an undefined residuum of power to the President is an unsafe doctrine and that it might lead under emergencies to results of an arbitrary character, doing irremediable injustice to private right. The mainspring of such a view is that the Executive is charged with responsibility for the welfare of all the people in a general way, that he is to play the part of a Universal Providence and set all things right"
- Taft quotes Roosevelt's passage on pp. 143–144, citing his "Notes for a Possible Autobiography". His transcription differs in small ways from the 1913 book: "next to insistence", "I declined to adopt this view", "in whatever measure". On p. 144 he notes that TR "places himself in the Lincoln class of Presidents, and me in the Buchanan class."

**Wilson.** *Constitutional Government in the United States* (Columbia University Press, "Published May, 1908"; Blumenthal Lectures). Ch. III, "The President of the United States", pp. 54–81. **Established.**
- **p. 70** (WIL line 2870; the page header "70 CONSTITUTIONAL GOVERNMENT…" is at line 2841):
  > "The President is at liberty, both in law and conscience, to be as big a man as he can. His capacity will set the limit; and if Congress be overborne by him, it will be no fault of the makers of the Constitution, — it will be from no lack of constitutional powers on its part, but only because the President has the nation behind him, and Congress has not."
- **p. 69** (line 2821; the book's index also gives p. 69): "His office is anything he has the sagacity and force to make it." The OCR inserts stray marks "#/" after "force". The surrounding text calls the strict view "the Whig theory, the Newtonian theory".

## 7. "Bully pulpit" (OUT)

- **Established.** Lyman Abbott, "A Review of President Roosevelt's Administration: IV—Its Influence on Patriotism and Public Service," *The Outlook*, vol. 91, no. 9 (**Feb. 27, 1909**), **p. 430**. The article opens on that page. Page confirmed from the printed folio "430" in the page image `outlook-1909/leaf_n21.jpg` (archive.org leaf n21; `page_numbers.json` maps leaf 21 to 430). Verbatim from the page image:
  > "Half a dozen of us were with the President in his library. He was sitting at his desk reading to us his forthcoming Message. He had just finished a paragraph of a distinctly ethical character, when he suddenly stopped, swung round in his swivel chair, and said: "I suppose my critics will call that preaching, but I have got such a bully pulpit!""
- The djvu OCR misreads the start of the quotation as "T suppose" in one copy and "Y suppose" in the other, and splits "preach- ing" at the line break. The image shows "I suppose".
- Abbott continues: "I think there are two reasons for his enjoyment of his Presidential office: one, that it has enabled him to do things; the other, that it has given him a National platform from which to say things."
- It is reported speech: Abbott recalls TR, and the episode is undated beyond "his forthcoming Message". "Earliest documented" is **UNVERIFIED**. I found no earlier print use, but I did not search for one.

## 8. Neustadt, *Presidential Power* (1960)

| Item | Finding | Label |
|---|---|---|
| Publication | Neustadt, Richard E., *Presidential power, the politics of leadership*. New York, Wiley, [1960]. 224 p. LCCN 60009620. (MARC record, `neustadt/presidentialpowe00neus_marc.xml`.) PRO's bibliography agrees: "(New York: Wiley, 1960)". | Established |
| Later editions | ED (2004): the book "has been reissued four times (with additional chapters)" and "has sold over one million copies". It says four publishers rejected the manuscript "before David Truman persuaded John Wiley and Sons to publish it." CRS cites the 1990 Free Press edition, *Presidential Power and the Modern Presidents*. | Estimate (memorial essay's own claims) |
| "Presidential power is the power to persuade." | ED: "Perhaps the best known dictum regarding the American presidency is that "presidential power is the power to persuade."" No page is given. JONES (p. 24) paraphrases: "Presidential power, then, is the power to persuade and to bargain." | **PARAPHRASE ONLY**: not confirmed from the book; page UNVERIFIED |
| "separated institutions sharing powers" | ZV, footnote 27, quotes the formulation, splitting the quotation marks: 'a government of "separated powers"' … 'of the sort' … 'a government of separated institutions sharing powers', citing "Neustadt … New York, John Wiley & Sons, 1960, p. 33 … (original emphasis)". JONES (p. 24) has: "as Neustadt interpreted it "separated institutions sharing powers"". The two-word phrase is confirmed by two scholarly sources, one giving **p. 33** of the 1960 edition. The full three-sentence passage the existing pack uses ("…It did nothing of the sort. Rather, it created a government of separated institutions *sharing* powers") is **not confirmed verbatim** from the book in this pass. | Phrase: Established via secondary quotation with page. Full sentence: PARAPHRASE ONLY |
| Variant wording | CRS R44334 p. 10, n. 53: "what the Constitution created was "separate institutions sharing each other's power."" It cites the 1990 edition, p. x (the preface). | Established (CRS quotes it that way); note the variant |
| Truman on Eisenhower ("He'll sit here … 'Do this! Do that!' And nothing will happen.") | No saved file contains it. The archive.org scan is lending-only, so it can't be read or searched here. The Google Books snippet calls in `neustadt/gbooks_*.json` failed (HTTP 429 quota). The Simon & Schuster publisher page blocks automated fetches, and its excerpt could not be opened. | **UNVERIFIED / PARAPHRASE ONLY** |
| Neustadt on Eisenhower | PRO (Gellman, NARA, 2015) says Neustadt "used 160 pages of his 1960 book on presidential power to enumerate how poorly Eisenhower had governed." | Contested (the author's characterization, not a count) |

## 9. Jackson, concurring, *Youngstown Sheet & Tube Co. v. Sawyer*, 343 U.S. 579 (decided June 2, 1952) (YT-USR)

Pages come from the official U.S. Reports PDF: PDF page *n* = 343 U.S. 578 + *n*, and the PDF has 132 pages (579–710). Jackson's concurrence begins at **634**. **Established.**
- **343 U.S. 634** (PDF p. 56; LII paragraph 338):
  > "Just what our forefathers did envision, or would have envisioned had they foreseen modern conditions, must be divined from materials almost as enigmatic as the dreams Joseph was called upon to interpret for Pharaoh."
- **343 U.S. 635** (PDF p. 57; LII paragraph 339):
  > "While the Constitution diffuses power the better to secure liberty, it also contemplates that practice will integrate the dispersed powers into a workable government. It enjoins upon its branches separateness but interdependence, autonomy but reciprocity. Presidential powers are not fixed but fluctuate, depending upon their disjunction or conjunction with those of Congress."
- The sentence after "Pharaoh" crosses the page break from 634 to 635: "…yields no net result but only supplies more or less apt quotations from respected sources on each side of any question. They largely cancel each other."

## 10. Size of the modern executive

| Fact | Detail | Source and location | Label |
|---|---|---|---|
| Executive departments today | **15.** 5 U.S.C. §101: "The Executive departments are:" State; Treasury; Defense; Justice; Interior; Agriculture; Commerce; Labor; Health and Human Services; Housing and Urban Development; Transportation; Energy; Education; Veterans Affairs; Homeland Security. The last amendment to §101 is Pub. L. 109–241 (2006), which added Homeland Security. | USC (2025 ed.); the LII copy matches | Derived (count of a statutory list) |
| Civilian federal employees | **2,020,602** "Federal civilian employees are currently serving". The page says "Data as of October 2026" and "Source: OPM EHRI Status". The same page: "33.4% of federal employees work at the Department of War". | OPM, `opm/workforce-size-and-composition.html`; the site footer reads "Site last updated December 2, 2026" | Established (official figure), with the caveats below |
| What that figure leaves out | EHRI covers executive-branch civilians "except for": U.S. Postal Service, Postal Rate Commission, CIA, NSA, DIA, NGA, ODNI, White House Office, Office and Official Residence of the Vice President, Census temporary workers, State Department Foreign Service personnel, TVA, Federal Reserve Board. Uniformed military are not included. | `opm/data-sources.html` | Established |
| Data-quality warning on the site | "A change in Department of War (DOW) data processing continues to impact some components submitting September 2026 data… the October Payroll file from Department of Agriculture (DOA) is missing". | `opm/data-opm-home.html` banner | Established; the figure may be revised |
| Names don't match | OPM's site says "Department of War", but §101 (2025 ed.) still lists "The Department of Defense". | USC and OPM | UNVERIFIED whether any 2026 statute amended §101. uscode.house.gov (current through Pub. L. 119-149, Nov. 23, 2026) returned "Page Not Found" for §101, so I could not check the latest text |
| The 1789 departments | Department of Foreign Affairs: Act of July 27, 1789, ch. 4, 1 Stat. 28. Renamed by the Act of Sept. 15, 1789, ch. 14, 1 Stat. 68: "shall hereafter be denominated the Department of State, and the principal officer therein shall hereafter be called the Secretary of State." Department of War: Act of Aug. 7, 1789, ch. 7, 1 Stat. 49. Treasury: Act of Sept. 2, 1789, ch. 12, 1 Stat. 65 ("there shall be a Department of Treasury"). | SAL1, contents list (`cabinet-1789/llsl-c1-raw.txt` lines about 1125–1175; acts at lines about 31902, 34626, 36905, 37440) | Established |
| Attorney General, 1789 | Judiciary Act, Sept. 24, 1789, ch. 20, §35, 1 Stat. 73, at **93**: "And there shall also be appointed a meet person, learned in the law, to act as attorney-general for the United States, … to give his advice and opinion upon questions of law when required by the President of the United States, or when requested by the heads of any of the departments". OCR spacing fixed. The AG was not head of a department in 1789. | SAL1, raw text lines 41218–41229 | Established |
| Then vs. now | 3 departments plus the Attorney General in 1789, against 15 departments today. 15 / 3 = **5 times** as many departments. | — | Derived |
| Names of Washington's first secretaries (Jefferson, Hamilton, Knox, Randolph) | Not re-verified from a primary source in this pass. The LOC Senate Executive Journal URLs I tried returned 404. | — | UNVERIFIED |

## 11. Twenty-Second and Twenty-Fifth Amendments (NARA-A)

- **XXII.** NARA: "Passed by Congress March 21, 1947. Ratified February 27, 1951." **Established.** §1 verbatim:
  > "No person shall be elected to the office of the President more than twice, and no person who has held the office of President, or acted as President, for more than two years of a term to which some other person was elected President shall be elected to the office of the President more than once. But this Article shall not apply to any person holding the office of President when this Article was proposed by the Congress, and shall not prevent any person who may be holding the office of President, or acting as President, during the term within which this Article becomes operative from holding the office of President or acting as President during the remainder of such term."
- **XXV.** NARA: "Passed by Congress July 6, 1965. Ratified February 10, 1967." **Established.** One-sentence summary (my paraphrase): the Vice President becomes President if the President is removed, dies or resigns; a vacant vice presidency is filled by presidential nomination confirmed by both Houses; and presidential powers pass to the Vice President as Acting President when the President declares in writing that he is unable to serve, or when the Vice President and a majority of the principal officers of the executive departments declare it, with Congress deciding by two-thirds of both Houses if the President contests.

---

## What the existing three-branches pack already teaches (packs/three-branches/lessons/01-overview.mdx)

- **Proportions.** "Article I … takes up roughly half the original document. Article II, the presidency, runs about a quarter." This is consistent with my counts: 52.0% and 23.5%. The new lesson can give the exact figures (2,245 vs. 1,014 words) and the point that the longest part of Article II is election machinery.
- **Vesting clauses.** It quotes all three vesting clauses verbatim and already teaches the "herein granted" vs. "the executive Power" contrast as "one of the longest-running fights in constitutional law". It does not name Pacificus or Helvidius, Roosevelt or Taft, or Wilson. Lesson 1 should go deeper with those, not re-explain the contrast.
- **Art. II summary.** "carries out the laws … commands the armed forces, conducts foreign relations, and appoints the officers of government — many of them only with Senate approval". The panel lists "Commander in chief · pardons · appointments · foreign affairs" and "One person (4-year term; two-term limit since 1951)". The flashcard says "no limiting list — the wording that fuels the inherent-power debate."
- **Neustadt.** It quotes: "The Constitutional Convention of 1787 is supposed to have created a government of 'separated powers.' It did nothing of the sort. Rather, it created a government of separated institutions *sharing* powers." It cites the book only as "Ch. 3" and paraphrases "less command than persuasion". There is no page number, and the full sentence is not verified here (see §8). ZV gives p. 33 (1960 ed.) for the phrase.
- **Federalist quotes used.** No. 47 ("…the very definition of tyranny"; Montesquieu; "partial agency"). No. 48 ("parchment barriers", "impetuous vortex"). No. 51 ("In republican government, the legislative authority necessarily predominates"). The new lesson's Nos. 51 ("Ambition must be made…"), 69, 70, 72 and 77 do not overlap. Note that the pack credits No. 51 to Madison, while Avalon's header says "HAMILTON OR MADISON".
- **Growth of the executive.** "Two centuries inverted the expectation". It mentions the administrative state and *Loper Bright* (2024), and says "the executive branch employs millions of civilian and military personnel". The new OPM figure (2,020,602 civilians, October 2026, excluding USPS and the intelligence agencies) makes that precise.
- **Lesson 02 (checks-and-balances)** already covers *Youngstown*'s facts and Jackson's three-category framework, Federalist 73 and veto statistics. It does **not** quote Jackson's "dreams Joseph" or "separateness but interdependence" lines, so lesson 1 can use those without repeating it.
