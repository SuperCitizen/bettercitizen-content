# 02b: Impoundment (presidential refusal to spend appropriated money)

Research for the American-presidency pack, lesson on presidents acting without or against Congress. Researched **December 7, 2026**.

**How to read this file**
- **Labels:** Established (primary text says it) / Estimate / Contested / Derived (arithmetic or inference shown) / PARAPHRASE ONLY / UNVERIFIED.
- **Local paths:** `SRC` = `/private/tmp/claude-501/s/008298172571/scratchpad/src`. Quotations were copied from the text file named. Page numbers are the document's printed page numbers unless "PDF p." is stated.
- **URL checks** used `curl -sIL -A 'Mozilla/5.0'` on Dec 7, 2026. Several sites refuse automated requests:
  - **gao.gov** returns HTTP 403 to curl. Its pages did load through the WebFetch tool, as noted item by item.
  - **congress.gov** and **constitution.congress.gov** return 403.
  - **courtlistener.com** returns 403 (CloudFront), and its API requires login.
  - **founders.archives.gov** returned 202 with an empty body.
  - For these sites the stable canonical URL is given.
- **Checksums:** where a saved PDF's MD5 matched the live URL, the entry says "MD5 match".

---

## 1. Constitutional text in play

Each clause below is labeled Established. Verbatim text and capitalization come from the National Archives transcription. Source: https://www.archives.gov/founding-docs/constitution-transcript (200), saved at `SRC/archives-constitution/constitution-transcript.txt`. LII (https://www.law.cornell.edu/constitution/articlei and `/articleii`, both 200) modernizes the capitalization. The canonical constitution.congress.gov pages return 403: https://constitution.congress.gov/browse/article-1/section-9/clause-7/, `/article-1/section-8/clause-1/`, `/article-2/section-3/`.

| Clause | Verbatim | Line in saved file |
|---|---|---|
| Appropriations Clause, Art. I §9 cl. 7 | "No Money shall be drawn from the Treasury, but in Consequence of Appropriations made by Law; and a regular Statement and Account of the Receipts and Expenditures of all public Money shall be published from time to time." | l. 199 |
| Spending (Taxing) Clause, Art. I §8 cl. 1 | "The Congress shall have Power To lay and collect Taxes, Duties, Imposts and Excises, to pay the Debts and provide for the common Defence and general Welfare of the United States; but all Duties, Imposts and Excises shall be uniform throughout the United States;" | l. 149 |
| Take Care Clause, Art. II §3 (excerpt) | "he shall take Care that the Laws be faithfully executed, and shall Commission all the Officers of the United States." | l. 241 |

**Why these clauses matter (Contested):** both sides rely on the same text.
- GAO and the ICA's defenders read Art. I §9 and the Take Care Clause as requiring the President to carry out spending laws as written. See §7 below and B-331564, p. 5.
- Paoletta and Shapiro read the Appropriations Clause as a ceiling, not a floor. See §10 below.

---

## 2. Early practice: Jefferson's gunboat money, 1803

- **Fact (Established):** In his Third Annual Message of **Oct. 17, 1803**, Jefferson told Congress that $50,000 appropriated for gunboats remained unspent because events on the Mississippi made it unnecessary to spend it right away.
- **Verbatim (Avalon Project transcription):** "The sum of fifty thousand dollars appropriated by Congress for providing gun-boats, remains unexpended. The favorable and peaceful turn of affairs on the Mississippi rendered an immediate execution of that law unnecessary, and time was desirable in order that the institution of that branch of our force might begin on models the most approved by experience. The same issue of events dispensed with a resort to the appropriation of a million and a half of dollars contemplated for purposes which were effected by happier means."
  - Saved at `SRC/jefferson-1803/avalon.txt`, l. 57.
  - URL: https://avalon.law.yale.edu/19th_century/jeffmes3.asp (200). This is a Yale Law School transcription, not a government site.
- **The wording differs between transcriptions:**
  - CRS R48432 (p. 1) prints it as "The sum of $50,000 appropriated by Congress for providing gunboats remains unexpended. The favorable and peaceable turn of affairs on the Mississippi …" Saved at `SRC/crs-r48432/R48432.2.txt`, ll. 119–124.
  - Founders Online (National Archives; likely https://founders.archives.gov/documents/Jefferson/01-41-02-0399) would carry the manuscript text. It could not be fetched (202, empty body). **UNVERIFIED** which wording is the manuscript's.
  - **Recommendation:** quote no more than "remains unexpended", or paraphrase.
- **Contested framing:** Paoletta's 2021 written testimony (n. 24) says Jefferson refused "for more than a year" and "did subsequently spend the funds the following year." Saved at `SRC/paoletta-testimony-2021/…txt`, ll. 713–715. This is an advocate's claim and **UNVERIFIED** against a primary source.
- **How each side uses it:** CRS treats such early impoundments as mostly routine savings made with Congress's acquiescence (R48432 p. 1). Impoundment-power advocates cite Jefferson as precedent for a constitutional power.

---

## 3. The Nixon era and *Train v. City of New York*

**Scale of Nixon's impoundments (Estimate)**
- CRS R48432 (Feb. 25, 2025), p. 2: Sen. Humphrey stated that "the Nixon Administration had frozen more than $10 billion in appropriated funds" (Cong. Rec., Sept. 29, 1971).
- CRS n. 9 adds: "Other estimates of impoundments reached as high as $18 billion, making the level of impoundment approximately 5%-10% of total outlays in FY1971."
- Saved at `SRC/crs-r48432/R48432.2.txt`, ll. 183–184 and 210–212.
- **Caveat:** these are contemporaneous political estimates. CRS gives no source for the $18 billion figure.
- URL: https://www.congress.gov/crs-product/R48432 (403 to curl).

***Train v. City of New York*, 420 U.S. 35** (argued Nov. 12, 1974; decided **Feb. 18, 1975**)
- **Vote (Established):** unanimous. Justice White wrote for the Court, and "Mr. Justice DOUGLAS concurs in the result."
- **The dispute (Established):** the President directed EPA to allot "no more than $2 billion of the $5 billion authorized for fiscal year 1973 and no more than $3 billion of the $6 billion authorized for fiscal year 1974."
  - **Derived:** $6 billion of $11 billion was withheld ((5−2)+(6−3) = 6).
- **Holding (Established, statutory only):** the Federal Water Pollution Control Act Amendments of 1972 did not permit allotting less than the full §207 amounts. Court's words: "We hold that the Act does not permit such action and affirm the Court of Appeals."
- **The Court did not decide** any constitutional question. Footnote 8 notes that the ICA took effect July 12, 1974, while the case was pending.
- **Key verbatim sentence:** "We cannot believe that Congress at the last minute scuttled the entire effort by providing the Executive with the seemingly limitless power to withhold funds from allotment and obligation."
- **Source:** LII, https://www.law.cornell.edu/supremecourt/text/420/35 (200), saved at `SRC/train-v-nyc/cornell.txt`. Sentences at l. 163 (holding), l. 187 (quote), l. 211 (Douglas). LII's HTML shows no U.S. Reports page numbers.
  - **UNVERIFIED:** the U.S. Reports pin cite for the quote. Justice Kagan's 2025 dissent cites "420 U. S. 35, 42–46" for the holding.
- **Wider litigation:** Kagan's 2025 dissent says suits against Nixon impoundments numbered "more than 60 of them by Congress's careful count." Saved at `SRC/scotus-25a269/25a269.txt`, slip op. p. 7.

---

## 4. Rehnquist OLC memorandum, Dec. 1, 1969

- **Title:** "Presidential Authority to Impound Funds Appropriated for Assistance to Federally Impacted Schools," **1 Supp. Op. O.L.C. 303 (1969)**. Signed by William H. Rehnquist, Assistant Attorney General, OLC.
- **Verbatim, p. 309 (Established):** "With respect to the suggestion that the President has a constitutional power to decline to spend appropriated funds, we must conclude that existence of such a broad power is supported by neither reason nor precedent."
- **Nuance for neutrality, same page:** "There is, of course, no question that an appropriation act permits but does not require the Executive Branch to spend funds." The memo then calls this "basically a rule of construction" that does not settle cases where the statute, "fairly construed, requires such action."
- **Source:** https://www.justice.gov/olc/opinion/presidential-authority-impound-funds-appropriated-assistance-federally-impacted-schools (200). The PDF at https://www.justice.gov/file/147706/dl?inline is an MD5 match to `SRC/olc-rehnquist-1969/rehnquist-1969.pdf`; text at `…/rehnquist-1969.txt`, ll. 322–330.
- **Discrepancy to note:**
  - OLC's published heading addresses the memo "for the General Counsel, Bureau of the Budget."
  - *In re Aiken County* (D.C. Cir. 2013) cites a Rehnquist memo of the same date "to Edward L. Morgan, Deputy Counsel to the President," as reprinted in 1971 Senate hearings.
  - The quoted sentence is the same in both.
- **The other side:** Paoletta and Shapiro (2024) dismiss the memo as "based solely in ipse dixit." Saved at `SRC/cra-paoletta-impoundment/cra-page.txt`, para. 83 of the de-blanked text.

---

## 5. Impoundment Control Act of 1974

**Enactment and citation (Established):** Title X of Pub. L. 93-344, the Congressional Budget and Impoundment Control Act of 1974. Approved and effective **July 12, 1974**; 88 Stat. 297, Title X at 88 Stat. 332. Codified at 2 U.S.C. §§681–688.
- LII URLs, all 200: https://www.law.cornell.edu/uscode/text/2/681 through `/688`.
- Saved at `SRC/uscode-ica/2usc681.txt` … `2usc688.txt`.

| Provision | Verbatim key phrase (Established) | Label and note |
|---|---|---|
| §681, the disclaimers | (1) "asserting or conceding the constitutional powers or limitations of either the Congress or the President"; (3) "affecting in any way the claims or defenses of any party to litigation concerning any impoundment"; (4) "superseding any provision of law which requires the obligation of budget authority or the making of outlays thereunder" | Established. Each follows "Nothing contained in this Act … shall be construed as—". The 2025 Kagan dissent rests on (3). GAO calls (4) "the fourth disclaimer." |
| §682(3), definition of rescission bill | Congress must complete action "before the end of the first period of 45 calendar days of continuous session of the Congress after the date on which the President's message is received by the Congress" | Established. Under §682(5), days of adjournment of more than 3 days do not count, so 45 days can take longer than 45 calendar days. |
| §683(a), rescission special message | "Whenever the President determines that all or part of any budget authority will not be required to carry out the full objectives or scope of programs for which it is provided or that such budget authority should be rescinded for fiscal policy or other reasons … the President shall transmit to both Houses of Congress a special message" | Established |
| §683(b), the 45-day rule | "Any amount of budget authority proposed to be rescinded or that is to be reserved as set forth in such special message shall be made available for obligation unless, within the prescribed 45-day period, the Congress has completed action on a rescission bill rescinding all or part of the amount proposed to be rescinded or that is to be reserved." | Established. A 1987 amendment added "Funds made available for obligation under this procedure may not be proposed for rescission again." |
| §684(b), limits on deferrals (as amended 1987) | "Deferrals shall be permissible only— (1) to provide for contingencies; (2) to achieve savings made possible by or through changes in requirements or greater efficiency of operations; or (3) as specifically provided by law. No officer or employee of the United States may defer any budget authority for any other purpose." §684(a) adds: "A deferral may not be proposed for any period of time extending beyond the end of the fiscal year in which the special message proposing the deferral is transmitted" | Established. See the 1987 history below this table. |
| §685(b), Comptroller General reviews messages | "the Comptroller General shall review each such message and inform the House of Representatives and the Senate" | Established |
| §686(a), unreported impoundments | If the President has failed to send a required message, "the Comptroller General shall make a report on such reserve or deferral … to both Houses of Congress", and that report is treated "as if such report of the Comptroller General were a special message" | Established |
| §687, Comptroller General may sue | "the Comptroller General is hereby expressly empowered, through attorneys of his own selection, to bring a civil action in the United States District Court for the District of Columbia to require such budget authority to be made available for obligation". No suit until "25 calendar days of continuous session" after the Comptroller General files an explanatory statement with Congress. | Established. CRS R48432 p. 4 n. 17 says the only such suit, *Staats v. Ford* (1975), was dismissed at both parties' request. Reagan's 1987 signing statement argued that §687 violates the separation of powers (same note). |

**The 1987 deferral amendment (Established)**
- The text change: Pub. L. 100-119, §206(a), Sept. 29, 1987, 101 Stat. 785. LII's amendment note shows that the old §684(b) let "either House" disapprove a deferral.
- CRS R48432 p. 5: *City of New Haven v. United States*, 809 F.2d 900 (D.C. Cir. 1987), "also struck down the statutory authority of the President to make 'policy' deferrals as inseverable from the unconstitutional legislative veto."
- GAO B-331564 p. 6: "The ICA does not permit deferrals for policy reasons."

---

## 6. How often rescission requests have worked

**Source:** GAO **B-330828**, "Updated Rescission Statistics, Fiscal Years 1974–2020," dated July 16, 2020, with data **as of Feb. 28, 2020**.
- Product page: https://www.gao.gov/products/b-330828. gao.gov returns 403 to curl; WebFetch confirmed the title and date.
- Saved at `SRC/gao-b330828/b-330828_708190.txt`. Enclosure II "Rescissions by Presidential Administration" is on pp. 6–9. GAO's "Percent Accepted" column counts proposals, not dollars.

| President | Proposed (number) | $ proposed | Accepted (number) | $ enacted | % accepted, by number (GAO) | % of dollars (Derived) |
|---|---|---|---|---|---|---|
| Ford | 152 | $7,935,013,000 | 52 | $1,252,226,370 | 34 | 15.8 |
| Carter | 122* | $5,750,816,000 | 50 | $2,116,050,446 | 41 | 36.8 |
| Reagan | 602 | $43,436,587,000 | 214 | $15,656,758,550 | 36 | 36.0 |
| G.H.W. Bush | 169 | $13,292,982,690 | 34 | $2,353,965,000 | 20 | 17.7 |
| Clinton | 166 | $6,749,315,000 | 111 | $3,627,704,351 | 67 | 53.7 |
| G.W. Bush | 0 | $0 | 0 | $0 | — | — |
| Obama | 0 | $0 | 0 | $0 | — | — |
| Trump, 1st term (through 2/28/2020) | 34 | $14,833,974,722 | 0 | $0 | 0 | 0 |

**Grand total, 1974–2020 (GAO Enclosure I, p. 3):** 1,212 proposals totaling $90,856,324,412. Congress accepted 461 of them, totaling $25,006,704,717.
- **Derived:** 38.0% accepted by number; 27.5% by dollars.
- \*Carter's 122 includes 33 FY1981 proposals ($1,142,364,000) that Reagan converted to deferrals. Enclosure I leaves them out.
  - **Derived:** 1,245 − 33 = 1,212, and $91,998,688,412 − $1,142,364,000 = $90,856,324,412. This reconciles the per-president rows with the grand total.

**Updates after Feb. 28, 2020**

| President and message | Proposed | Enacted | Label | Source |
|---|---|---|---|---|
| Trump 2018 (inside the table above) | 38 accounts, $15.349B; revised to 34 accounts, $14.833B | 0. H.R. 3 passed the House 210–206; the Senate discharge motion "failed, 48-50" | Established | B-330828 n. 2; CRS R48432 p. 11 |
| Biden | 0 | n/a | Established as of Feb. 25, 2025 | CRS R48432 n. 45, p. 11: "Presidents George W. Bush, Barack Obama, and Joe Biden did not submit any rescission requests pursuant to the ICA." |
| Trump, message dated May 28, 2025, transmitted **June 3, 2025** | 22 proposals, **$9.4B** | **21 of 22**, about **$8.97B**, in Pub. L. 119-28 | Derived (see §8) | 90 Fed. Reg. 24298 (June 9, 2025); Pub. L. 119-28 |
| Trump, **Aug. 28, 2025** (pocket rescission) | 15 proposals, **$4.9B** | 0 | Established | 90 Fed. Reg. 42613 (Sept. 3, 2025); GAO B-337805 |
| Trump, **Sept. 25, 2026** (pocket rescission) | 11 proposals, **$810M** | 0 as of Dec. 7, 2026 | Derived: no rescission bill for this message found on govinfo | See §9 |

- **Most recent prior success:** CRS LSB11374 (Sept. 25, 2025), p. 1, says the 2025 Act "marks the first time since 1992 that a President has successfully invoked the Impoundment Control Act of 1974 (ICA) to secure passage of a rescission bill."
- **1992 benchmark:** CRS R48432 p. 9 says President G.H.W. Bush sent "special messages proposing 128 rescissions, totaling almost $7.9 billion."
- **Older summary (GAO, July 30, 1999):** "Since 1974, the Congress has approved about 39 percent of Presidential rescission proposals, totaling about 33 percent of the budget authority proposed for rescission." This is GAO/T-OGC-99-56, https://www.gao.gov/products/t-ogc-99-56 (WebFetch-confirmed), saved at `SRC/gao-t-ogc-99-56/t-ogc-99-56.txt`, ll. 199–201. It is superseded by B-330828.

---

## 7. Two matched GAO decisions: Trump 2019–20 and Biden 2021

| | **B-331564** (Trump administration) | **B-333110** (Biden administration) |
|---|---|---|
| Date | **Jan. 16, 2020** | **June 15, 2021** |
| Matter | OMB withheld about $214 million in Defense Department Ukraine Security Assistance Initiative funds in summer 2019 | Biden's Jan. 20, 2021 proclamation paused border-barrier construction and obligation of the funds |
| Holding | **Violation**: a policy deferral not permitted by the ICA | **No violation**: "programmatic delays, not impoundments" |
| Verbatim | "Faithful execution of the law does not permit the President to substitute his own policy priorities for those that Congress has enacted into law. OMB withheld funds for a policy reason, which is not permitted under the Impoundment Control Act (ICA). The withholding was not a programmatic delay. Therefore, we conclude that OMB violated the ICA." (Digest, p. 1; the first sentence repeats in the body at p. 7) | "We conclude that delays in the obligation and expenditure of DHS's appropriations are programmatic delays, not impoundments. … because the delay here is precipitated by legal requirements, the delay is distinguishable from the withholding of Ukraine security assistance funds." (Digest, p. 1) |
| URL (gao.gov returns 403 to curl; both listed on GAO's ICA page via WebFetch) | https://www.gao.gov/products/b-331564 | https://www.gao.gov/products/b-333110 |
| Local file | `SRC/gao-b331564/b-331564.txt`, ll. 23–27 and 295–296 | `SRC/gao-b333110/b-333110.txt`, ll. 27–33 |

**Contested: each side charged the other with inconsistency.**
- **OMB, Jan. 19, 2021, on B-331564 (letter signed by Mark R. Paoletta):** "Despite these assertions, OMB did not violate the ICA. OMB's actions were entirely consistent with Federal law and the President's duties under the Constitution." (p. 1; the OCR renders "OMB" as "0MB").
  - URL: https://trumpwhitehouse.archives.gov/wp-content/uploads/2021/01/OMB-Response-RE-B-331564.pdf (200, MD5 match to `SRC/omb-response-b331564-2021/OMB-Response-RE-B-331564.pdf`).
- **Paoletta's oral testimony to the House Budget Committee, Apr. 29, 2021:** "Based on GAO's opinion on funding for Ukraine, President Biden's hold is clearly illegal and a violation of the Impoundment Control Act."
  - Serial No. 117-2, printed p. 32 (PDF p. 36). https://www.govinfo.gov/content/pkg/CHRG-117hhrg44771/pdf/CHRG-117hhrg44771.pdf (200). Saved at `SRC/chrg-117hhrg44771/h.txt`, ll. 621–623.

**More matched examples by administration.** These come from GAO's ICA decisions table via WebFetch. Presidents are inferred from the dates (Derived).

| Decision | Date | Administration | Result |
|---|---|---|---|
| B-307122 | Mar. 2, 2006 | G.W. Bush | Violation |
| B-320091 | July 23, 2010 | Obama | No Violation |
| B-329092 | Dec. 12, 2017 | Trump | Violation |
| B-329739 | Dec. 19, 2018 | Trump | Violation |
| B-335747 | Apr. 22, 2024 | Biden (border barrier) | No Violation |

---

## 8. 2025

### 8a. GAO impoundment decisions, 2025–2026

**Source:** https://www.gao.gov/legal/appropriations-law/impoundment-control-act. gao.gov returns 403 to curl; the table pages `?page=0` and `?page=1` were read via WebFetch on Dec. 7, 2026. Decisions are listed newest first.

| B-number | Date | Agency / program | GAO result |
|---|---|---|---|
| **B-337137** | **May 22, 2025** | DOT/FHWA, National Electric Vehicle Infrastructure (NEVI) Formula Program | Violation |
| B-337142.1 | June 16, 2025 | DOE, wind-energy memorandum | No Violation |
| B-337375 | June 16, 2025 | Institute of Museum and Library Services | Violation |
| B-337233 | July 23, 2025 | Interior, Large-Scale Water Recycling | No Violation |
| B-337202 | July 23, 2025 | HHS, Head Start | Violation |
| B-337366 | July 31, 2025 | DHS, reductions in force at civil-rights and ombudsman offices | No Violation |
| B-337208 | July 31, 2025 | DOE, Renew America's Schools | Both Violation and No Violation |
| B-337209 | Aug. 5, 2025 | USDA, EQIP (Inflation Reduction Act funds) | No Violation |
| B-337203 | Aug. 5, 2025 | HHS/NIH grants | Violation |
| B-337204.1 | Sept. 15, 2025 | DHS/FEMA, FY2025 Federal Assistance | Both Violation and No Violation |
| B-337204.2 | Sept. 29, 2025 | DHS/FEMA, prior-year Federal Assistance | Violation |
| **B-337485** | **Oct. 7, 2026** | EPA, Community Change Grants | Violation |
| **B-337872** | **Oct. 7, 2026** | HHS, Agency for Healthcare Research and Quality grants | Violation |
| B-337813 | Oct. 7, 2026 | Education, Child Care Access Means Parents in School | No Violation |

**Count as of Dec. 7, 2026 (Derived from the table above)**
- 14 decisions since May 2025: **7 "Violation," 2 "Both," 5 "No Violation"**, so **9 decisions found at least one violation**.
- Calendar 2025: 11 decisions, 7 with at least one violation (5 Violation and 2 Both).
- Calendar 2026: 3 decisions, 2 violations.
- Count by date:
  - **6 by Sept. 15, 2025.**
  - **7 by Sept. 29, 2025.**
  - **None between Sept. 29, 2025 and Oct. 7, 2026.**
- A news lead (Ueland nomination coverage, Nov. 2026) cites "12 GAO reports finding Impoundment Control Act violations." That figure is **UNVERIFIED**. It may include the special-message letters B-337805 and B-338788, which are not in GAO's decisions table.

**The first 2025 violation finding: NEVI, B-337137 (May 22, 2025)**
- **Verbatim (p. 2):** "FHWA's February 6, 2025 memorandum has resulted in DOT withholding appropriations for the NEVI Formula Program from expenditure, and this withholding is a deferral under the Impoundment Control Act (ICA). … We conclude that the NEVI Formula Program is covered by the fourth disclaimer. Therefore, DOT is not authorized to withhold these funds from expenditure".
- Saved at `SRC/gao-b337137/b-337137_877916.txt`, ll. 44–53. URL: https://www.gao.gov/products/b-337137.

**2026 decisions, verbatim** (PDFs saved; the product pages are listed on GAO's ICA page)
- **B-337485, EPA, p. 1:** "We find that EPA violated the ICA when the agency, without submitting a special message to Congress: (1) withheld funds from expenditure for the CCG Program after deciding to terminate the program; and (2) withheld funds from obligation by terminating the CCGs."
  - Saved at `SRC/gao-b337485/b-337485_890759.txt`. URL: https://www.gao.gov/products/b-337485.
- **B-337872, AHRQ, p. 2:** "We find that HHS violated the ICA when the agency, without submitting a special message to Congress, withheld funds from obligation and expenditure following the RIF of AHRQ personnel responsible for grant administration."
  - Saved at `SRC/gao-b337872/b-337872_890779.txt`. URL: https://www.gao.gov/products/b-337872.

**OMB's reply to GAO (May 30, 2025, letter signed by General Counsel Mark R. Paoletta), p. 1:** "OMB is in full compliance with the ICA, as none of its actions constituted a withholding subject to the ICA's special message requirements. All of OMB's actions have been consistent with the President's authorities under the Constitution and laws."
- URL: https://www.whitehouse.gov/wp-content/uploads/2025/08/OMB-OGC-Response-to-GAO-letter-on-ICA.pdf (200, MD5 match to `SRC/omb-paoletta-letter-to-gao-2025/…pdf`).

### 8b. Rescissions Act of 2025, Pub. L. 119-28 (H.R. 4)

- **Signed July 24, 2025** (Established). 139 Stat. 467–470.
  - House passed it June 12. The Senate passed it with an amendment on "July 15, 16". The House concurred July 17.
  - Source: the law's legislative-history note. https://www.govinfo.gov/content/pkg/PLAW-119publ28/pdf/PLAW-119publ28.pdf (200, MD5 match to `SRC/plaw-119-28/PLAW-119publ28.pdf`).
- **Two components:**
  1. **Foreign assistance:** 19 rescissions of stated amounts that sum to **$7,903,000,001** (Derived by summing the Act's figures).
  2. **Corporation for Public Broadcasting:** §2(b)(20) rescinds the FY2026 and FY2027 advance appropriations without stating a dollar figure.
- **Total (Established for the components, Derived for the sum):** OMB's Aug. 1, 2025 report scores the foreign-aid part at **$7,903 million** and adds: "Both OMB and CBO score additional rescissions of $1,070 million with $535 million in FY 2026 and $535 million in FY 2027 from advance appropriations provided in prior appropriations Acts for the Corporation for Public Broadcasting."
  - Source: OMB "Seven-Day-After" report, Table 1 n. 2. https://www.whitehouse.gov/wp-content/uploads/2025/08/8.1.2025-Letter-to-the-Honorable-Mike-Johnson.pdf (200). Saved at `SRC/omb-2025-08-01-letter/letter.txt`.
  - **Derived total:** $7,903M + $1,070M = **$8,973M, about $9.0 billion**.
- **Proposed vs. enacted (Derived):** proposed $9.4B in 22 proposals (90 Fed. Reg. 24298, June 9, 2025).
  - R25-6, $400,000,000 for State Department Global Health Programs, has no counterpart in the Act. Saved at `SRC/fr-2025-10377/2025-10377.raw.txt`, ll. 489–512.
  - $8,973M + $400M = $9,373M ≈ $9.4B. So **21 of 22 proposals were enacted**.
- **Dates:** the President's letter is dated May 28, 2025, but the message was transmitted June 3, 2025 (per the Act and the Federal Register). CRS LSB11374 calls it a "May 2025 transmission."
- **GAO review of that message:** B-337581, June 17, 2025, https://www.gao.gov/products/b-337581 (WebFetch-confirmed). It found all 22 proposals properly classified as rescissions.

### 8c. The August 2025 pocket rescission

**The message (Established):** dated **Aug. 28, 2025**, proposing 15 rescissions "totaling $4.9 billion" of State Department, USAID and international assistance funds.
- Federal Register: 90 Fed. Reg. 42613–42617 (Sept. 3, 2025), FR Doc. 2025-16851.
- URL: https://www.federalregister.gov/documents/2025/09/03/2025-16851/rescissions-proposals-pursuant-to-the-congressional-budget-and-impoundment-control-act-of-1974 (200). Saved at `SRC/fr-2025-16851/2025-16851.raw.txt`, ll. 270–274.
- GAO notes it reached the House Aug. 28 (Cong. Rec. H3715, Aug. 29) and the Senate only on Sept. 8.

**What GAO has said about pocket rescissions, and where**
- **B-330330, Dec. 10, 2018, p. 1:** "we conclude that the ICA does not permit the withholding of funds through their date of expiration."
  - At p. 10 GAO reverses its own 1975–76 opinions: "in light of Supreme Court precedent and subsequent amendments to the ICA, we overrule these prior opinions."
  - The Solicitor General's 2025 application relies on those older GAO opinions as the contemporaneous reading of the ICA.
  - Source: https://www.gao.gov/products/b-330330; saved at `SRC/gao-b330330/b-330330.txt`, ll. 32–33 and 465–467.
- **B-337805, Sept. 12, 2025, p. 3:** "The 45-day period for congressional consideration is scheduled to run until October 23, 2025, after the end of fiscal year 2025. GAO has previously concluded that the ICA does not permit the withholding of funds past their date of expiration, even if the 45-day period for congressional consideration has not passed."
  - Source: https://www.gao.gov/products/b-337805 (WebFetch timed out; the URL pattern matches GAO's other product pages). Saved at `SRC/gao-b337805/b-337805_881423.txt`.
- **B-338788, Sept. 29, 2026:** see §9.

### 8d. Supreme Court, *Department of State v. AIDS Vaccine Advocacy Coalition*, No. 25A269, order of Sept. 26, 2025

The order is cited as 606 U.S. ___ (2025). The 2026 district-court opinion cites it as **146 S. Ct. 19**.

**What the Court decided (Established)**
- It **granted the Government's application to stay** the district court's Sept. 3, 2025 preliminary injunction, "as to the funding subject to the President's August 28 special message."
- The stay lasts until the D.C. Circuit appeal is decided and any timely cert petition is disposed of.
- **Vote: 6–3.** Justice Kagan dissented, joined by Justices Sotomayor and Jackson.
- The full Court acted after a partial administrative stay by the Chief Justice on Sept. 9, 2025 (docket).

**Verbatim from the order (p. 1)**
- "Of that $10.5 billion, $4 billion was proposed to be rescinded in a 'special message' transmitted pursuant to the Impoundment Control Act."
- "The Government, at this early stage, has made a sufficient showing that the Impoundment Control Act precludes respondents' suit, brought pursuant to the Administrative Procedure Act, to enforce the appropriations at issue here."
- "This order should not be read as a final determination on the merits. The relief granted by the Court today reflects our preliminary view, consistent with the standards for interim relief."

**Verbatim from the Kagan dissent**
- p. 2: "Deciding the question presented thus requires the Court to work in uncharted territory."
- p. 8: "But that is just the price of living under a Constitution that gives Congress the power to make spending decisions through the enactment of appropriations laws."
- p. 9: "But the effect of its ruling is to allow the Executive to cease obligating $4 billion in funds that Congress appropriated for foreign aid, and that will now never reach its intended recipients."

**Precision note:** the order held only that the ICA likely bars private **APA suits to enforce the appropriations**. It did **not** decide whether pocket rescissions are lawful or whether the ICA is constitutional.

**Sources**
- Order: https://www.supremecourt.gov/opinions/24pdf/25a269_bp7c.pdf (200, MD5 match; the `25pdf` path returns 404). Saved at `SRC/scotus-25a269/25a269.txt`.
- Docket: https://www.supremecourt.gov/search.aspx?filename=/docket/docketfiles/html/public/25a269.html (200). Re-fetched Dec. 7, 2026: **no entries after Sept. 26, 2025.** Saved at `SRC/scotus-25a269-2026/docket.html`.
- SG application: https://www.supremecourt.gov/DocketPDF/25/25A269/373945/20250908080903468_GHC_Application_9.8_Final.pdf (200, MD5 match).

### 8e. *Global Health Council v. Trump*, D.C. Circuit No. 25-5097, 153 F.4th 1

**One line:** on **Aug. 13, 2025** (reissued as amended **Aug. 28, 2025**), a divided panel (Henderson and Katsas; Pan dissenting) vacated the impoundment part of the preliminary injunction because the aid grantees lacked a cause of action. They could not bring a freestanding constitutional claim, an APA suit to enforce the ICA, or an ultra vires claim. The amended opinion expressly left open APA suits to enforce the appropriations acts themselves.

- **Verbatim, amended opinion, p. 5:** "the grantees lack a cause of action to press their claims. They may not bring a freestanding constitutional claim if the underlying alleged violation and claimed authority are statutory. Nor do the grantees have a cause of action to enforce the Impoundment Control Act (ICA) through the APA, because the ICA precludes such review."
- **Verbatim, n. 17, p. 29:** "we need not and do not decide whether the ICA precludes suits under the APA to enforce appropriations acts."
- **What the amendment changed (Derived, by word-diff of the two saved opinions):** the Aug. 28 version drops "Instead, the Comptroller General may bring suit as authorized by the ICA" and adds n. 17.
- **Sources** (both 200, MD5 matches):
  - https://media.cadc.uscourts.gov/opinions/docs/2025/08/25-5097-2129854.pdf (Aug. 13)
  - https://media.cadc.uscourts.gov/opinions/docs/2025/08/25-5097-2132521.pdf (Aug. 28)
  - Saved at `SRC/cadc-global-health-council/`.

---

## 9. 2026: everything since, as of Dec. 7, 2026

| Item | Fact | Date | Label | Source |
|---|---|---|---|---|
| D.C. Cir. appeal of the Sept. 3, 2025 injunction (Nos. 25-5317/25-5319) | The Government voluntarily dismissed its appeal "before review on the merits" | **Feb. 18, 2026** | Established, from the district court's own account | D.D.C. op. of Sept. 25, 2026, p. 7, citing 2026 WL 476138. CourtListener docket https://www.courtlistener.com/docket/71271249/global-health-council-v-donald-j-trump/ returns 403. |
| FY2026 appropriations | All 12 regular bills enacted: P.L. 119-37 (Nov. 12, 2025), 119-74 (Jan. 23, 2026), 119-75 (Feb. 3, 2026), 119-86 (Apr. 30, 2026). P.L. 119-75 Div. H §102 confirms a funding lapse that "began on or about January 31, 2026." | 2025–26 | Established | govinfo PLAW-119publ37/74/75/86 (all 200); CRS R49353 pp. 3–4 |
| What the FY2026 acts did about impoundment | FSGG Div. E §748 of P.L. 119-75: "In the event of a violation of the Impoundment Control Act of 1974, the President or the head of the relevant department or agency … shall report immediately to the Congress". §749 requires agencies to notify the Appropriations and Budget Committees if an apportionment is late, conditioned, or "may hinder the prudent obligation" of funds. **Both were carried over from FY2024 law** (P.L. 118-47). No pocket-rescission provision was found. | Feb. 3, 2026 | Established for the text; Derived for "no pocket-rescission provision" (text search of the five enacted acts for "special message", "Impoundment" and "pocket") | https://www.govinfo.gov/content/pkg/PLAW-119publ75/html/PLAW-119publ75.htm, 140 Stat. 505–506. Saved at `SRC/plaw-fy2026/p75.txt`, ll. 19694–19731. FY2024 comparison: `p118-47.txt`, l. 7715. |
| FY2027 stopgap | P.L. 119-103 (H.R. 6500), signed **Sept. 2, 2026**. Funds all 12 bills through **Dec. 11, 2026**. No pocket-rescission or ICA provision found. | Sept. 2, 2026 | Established; Derived for "none found" | CRS R49353 (Sept. 17, 2026), summary p. 1; https://www.govinfo.gov/content/pkg/PLAW-119publ103/html/PLAW-119publ103.htm |
| Other 2026 rescission requests | The **only** ICA rescission message published in the Federal Register in 2026 is the Sept. 25 message. No rescission act was enacted in 2026. | through Dec. 7, 2026 | Derived (Federal Register API search; govinfo bill search) | Federal Register API query saved at `SRC/fr-search-2026/` |
| **Sept. 25, 2026 special message** | "I herewith report 11 rescissions of budget authority, totaling $810 million." It affects Commerce, Education, HHS, DHS, HUD, Justice and International Assistance Programs. Largest item: R26-1, HHS Refugee and Entrant Assistance, **$567,401,904**. Others include HUD Housing Counseling ($56,100,000), Education International Education/Foreign Language ($69,588,896), AHRQ ($27,700,000), Education migrant-student grants ($24,907,509). The 11 amounts sum to **$809,501,022** (Derived). | **Sept. 25, 2026** | Established | https://www.whitehouse.gov/wp-content/uploads/2026/09/September-Rescissions-Package-for-Speaker-Johnson_signed-9.25.26.pdf (200, MD5 match to `SRC/wh-2026-09-25-special-message/msg.pdf`) |
| Federal Register notice | OMB notice (FR Doc. 2026-19965) prints the message: "In total, these proposals would rescind $810 million in budget authority." Signed by Russell T. Vought. **91 Fed. Reg. 61880** (Sept. 30, 2026). | Sept. 30, 2026 | Established | https://www.federalregister.gov/documents/2026/09/30/2026-19965/rescissions-proposals-pursuant-to-the-congressional-budget-and-impoundment-control-act-of-1974 (200). govinfo PDF is an MD5 match to `SRC/fr-2026-19965/FR-2026-09-30_2026-19965.pdf`. |
| **GAO review, B-338788** | All 11 accounts expired at the end of FY2026; "The period for congressional consideration will end no earlier than November 9, 2026". Conclusion quoted below this table. | **Sept. 29, 2026** | Established. Signed by **General Counsel Edda Emmanuelli Perez**, not the Comptroller General, despite some news reports. | https://www.gao.gov/products/b-338788 (WebFetch-confirmed). Saved at `SRC/gao-b338788/b-338788.txt` |
| Lawsuit: 7 states | *California et al. v. Trump et al.*, **No. 3:26-cv-11185** (N.D. Cal.), filed **Sept. 30, 2026** by CA, ME, MD, MI, NM, NV and OR. Claims under the Appropriations, Presentment and separation-of-powers principles and the APA. | Sept. 30, 2026 | Established for the filing. Later status **UNVERIFIED**: no opinion on govinfo, CourtListener blocked. | Complaint: https://oag.ca.gov/system/files/attachments/press-docs/1-complaint.pdf (200). Press release: https://oag.ca.gov/news/press-releases/attorney-general-bonta-takes-trump-court-over-latest-attempt-weaponize-federal (200) |
| Lawsuit: HUD housing counseling | *National Urban League v. Trump*, **No. 1:26-cv-03401 (JMC)** (D.D.C.), filed Sept. 29, 2026. On **Sept. 30, 2026** Judge Jia M. Cobb **suspended the Sept. 30 lapse** of the housing-counseling budget authority pending a ruling on preliminary relief. It is not a merits ruling. | Sept. 30, 2026 | Established for the order. Later rulings **UNVERIFIED**. | Order, ECF 15. Copy saved at `SRC/ddc-nul-2026/order.txt`, retrieved from https://www.justsecurity.org/wp-content/uploads/2026/10/order-74870053-national-urban-league-v-trump.pdf (a mirror, not a court site). Canonical: the CourtListener/PACER docket (403). |
| Pending bill | S. 5670 (Merkley), introduced **Sept. 30, 2026**. It would add ICA §1018 barring withholding of funds named in a special message "during the 90-day period before the expiration" of their availability. | Sept. 30, 2026 | Established, as introduced | https://www.govinfo.gov/content/pkg/BILLS-119s5670is/html/BILLS-119s5670is.htm (200) |
| Merits rulings | **No court has held the ICA unconstitutional, and no final merits judgment has decided whether pocket rescissions are lawful.** | as of Dec. 7, 2026 | Derived from my searches (govinfo USCOURTS, SCOTUS docket, news). A negative finding, so treat as "none found." | — |
| Pending cert petitions | None found. The 25A269 docket shows no cert petition, and the Government dropped its D.C. Circuit appeal. | as of Dec. 7, 2026 | Derived; a negative finding | SCOTUS docket (above) |
| What happens next (news leads only) | (i) Sen. Collins (R) said appropriators were "already looking at language" on pocket rescissions for an FY2027 deal (Roll Call, Sept. 29, 2026). (ii) The Dec. 11, 2026 deadline is pending. (iii) In Nov. 2026, OMB Deputy Director for Management Eric Ueland was nominated as Comptroller General, who heads GAO; the nomination was reported stalled Dec. 2, 2026. (iv) News says party control of the Senate changes Jan. 3, 2027. | Sept.–Dec. 2026 | **Lead only. UNVERIFIED** from official sources. | `SRC/leads/rollcall-2026-09-29.txt`; Roll Call https://rollcall.com/2026/12/02/gao-nominee-in-jeopardy-as-ueland-pulled-from-floor-package |

**B-338788's conclusion, verbatim (pp. 2–3):**
- "As a result, the rescission proposals contained in the President's September 25, 2026, special message to Congress do not permit the President to withhold the appropriations beyond the end of fiscal year 2026."
- p. 3: "Any withholding of appropriated funds beyond their date of expiration, regardless of size, subverts both the constitutional process for enacting federal law and Congress's constitutional power of the purse. The President may not force the expiration of budget authority Congress has already enacted and did not rescind."

**Related 2026 district-court ruling (not a merits ruling)**
- On **Sept. 25, 2026** Judge Amir H. Ali (D.D.C., *Global Health Council v. Trump*, No. 25-cv-402) partly **denied the Government's motion to dismiss**.
  - APA claims to enforce the appropriations acts, and a claim that funds named in the August 2025 message had to be made available after the 45 days, survive.
  - The freestanding constitutional claim was dismissed as foreclosed by the D.C. Circuit.
- **Verbatim, p. 22:** "This court takes what the Supreme Court says seriously and will not read its order as a binding resolution of the merits after the court repeatedly and expressly cautioned otherwise".
- Source: https://www.govinfo.gov/content/pkg/USCOURTS-dcd-1_25-cv-00402/pdf/USCOURTS-dcd-1_25-cv-00402-7.pdf (200). Saved at `SRC/ddc-ghc-2026/op-2026-09-25.txt`.

**Settled vs. pending, as of Dec. 7, 2026**

| Settled | Pending |
|---|---|
| The ICA's text | Whether any of the $810M survived Sept. 30, beyond the HUD funds whose lapse was suspended (**UNVERIFIED**) |
| The Rescissions Act of 2025 | The N.D. Cal. and D.D.C. 2026 suits |
| GAO's position: B-330330, B-337805, B-338788 | The *Global Health Council* merits |
| The Supreme Court's 2025 interim stay | FY2027 appropriations and any pocket-rescission language |
| The Feb. 2026 dismissal of the Government's appeal | The Comptroller General nomination |
| | The constitutional question itself |

---

## 10. Both sides in their own words (neutrality)

| Position | Who and source | Verbatim | Where |
|---|---|---|---|
| **The ICA is valid; Congress controls the purse** | GAO, B-338788 (Sept. 29, 2026) | "The Constitution vests in Congress the power of the purse, and Congress did not cede this important power through the ICA. Instead, the terms of the ICA are strictly limited." | p. 2; `SRC/gao-b338788/b-338788.txt` |
| same | Judge (now Justice) Kavanaugh for the D.C. Circuit, *In re Aiken County*, 725 F.3d 255, 261 n.1 (2013) | "But in those circumstances, even the President does not have unilateral authority to refuse to spend the funds. Instead, the President must propose the rescission of funds, and Congress then may decide whether to approve a rescission bill." | slip op. p. 9 n.1; https://media.cadc.uscourts.gov/opinions/docs/2013/08/11-1271-1451347.pdf (200, MD5 match); `SRC/cadc-aiken-county/11-1271-1451347.txt`, ll. 309–317 |
| same | Justice Kagan, dissenting in No. 25A269 | "It is merely a frustration any President must bear." | p. 8 |
| same | Rehnquist, OLC (1969) | §4 above | p. 309 |
| **The President has constitutional power to decline to spend; the ICA is unconstitutional** | **Russell Vought**, OMB Director nominee, Senate Budget Committee, **Jan. 22, 2025**, official transcript S. Hrg. 119-4 | "Senator, we will faithfully uphold the law. The President ran on a notion that the Impoundment Control Act is unconstitutional. I agree with that." Asked whether a court had ever held it unconstitutional: "Not to my knowledge." | printed p. 12 (PDF p. 18); https://www.govinfo.gov/content/pkg/CHRG-119shrg58373/pdf/CHRG-119shrg58373.pdf (200); `SRC/vought-shrg-119-4/hrg.txt`, ll. 765–772 |
| same | **Mark Paoletta** (later OMB General Counsel) and Daniel Shapiro, Center for Renewing America, Sept. 10, 2024. An advocacy paper; primary evidence of the authors' own view. | "Since the Founding, it has been understood that Article II vests the President with authority to decline to spend the full amount of an appropriated fund. … The ICA is unconstitutional." And: "the power of appropriation has always been understood to be the power to place a ceiling on executive spending, not a floor." | https://americarenewing.com/the-presidents-constitutional-power-of-impoundment/ (200); `SRC/cra-paoletta-impoundment/cra-page.txt` |
| same | Paoletta, oral testimony, House Budget Committee, Apr. 29, 2021 | "The ICA overthrew 200 years of how the executive and legislative branches worked together." | Serial No. 117-2, p. 33 (PDF p. 37); govinfo CHRG-117hhrg44771 (200) |
| **Pocket rescissions are lawful under the ICA's own text (a statutory argument)** | Solicitor General D. John Sauer, application in No. 25A269 (Sept. 8, 2025) | "This type of rescission is accordingly sometimes called a 'pocket rescission,' and it is simply the consequence of the ICA's permitting the President to propose rescissions late in the fiscal year and Congress's decision to place a limit on the funds' period of availability in the underlying appropriation." | p. 25 (PDF p. 30); `SRC/scotus-25a269/sg-application-2025-09-08.txt`, ll. 1456–1460 |
| A neutral hinge both sides cite | *Clinton v. City of New York*, 524 U.S. 417 (1998), majority | It rejected the Government's argument that cancellation was "no greater than his traditional authority to decline to spend appropriated funds," because the Line Item Veto Act "gives the President the unilateral power to change the text of duly enacted statutes." | Part V of the opinion (no page numbers in LII's HTML); https://www.law.cornell.edu/supct/html/97-1374.ZO.html (200); `SRC/clinton-v-nyc/cornell-ZO.txt`, l. 71 |

- **The special message itself states no legal theory.** It recites only §1012(a) and policy justifications.
- **The administration's position in its own words:** use the Vought (S. Hrg. 119-4) and SG rows above, plus the May 30, 2025 Paoletta letter in §8a.

---

## 11. What the existing pack lessons already teach, and what is now out of date

**`bettercitizen-content/packs/federal-budget/lessons/03-how-the-process-actually-works.mdx`** (lines 146–150)

States:
- The 1974 Act was Congress's answer to Nixon, with a 45-day rule "of continuous session."
- The July 2025 package was "$9 billion … ($7.9 billion international assistance, $1.1 billion public broadcasting)," the June 3 message was reviewed under B-337581, and it was the "first enacted presidential rescission bill since the early 1990s." All consistent with §8b.
- "by September 2025, GAO had found **six violations**." Correct as of Sept. 15, 2025, but **7 by Sept. 29, 2025 and 9 as of Oct. 7, 2026** (§8a).
- The Aug. 28, 2025 pocket rescission was $4.9 billion, and the Supreme Court interim order let about $4 billion stay withheld. Correct.
- "as of mid-2026 … unresolved on the merits." Still true.
- It mentions "a March 2026 OMB directive contesting GAO's oversight role." **I did not verify this.**

Out of date or missing:
- The **Sept. 25, 2026 $810M pocket rescission**.
- GAO **B-338788** (Sept. 29, 2026).
- GAO decisions **B-337485, B-337872, B-337813** (Oct. 7, 2026).
- The Government's **Feb. 18, 2026 dismissal** of its D.C. Circuit appeal.
- The **Sept. 25, 2026** *Global Health Council* motion-to-dismiss ruling.
- The 2026 suits by seven states and by the National Urban League.

**`bettercitizen-content/packs/three-branches/lessons/02-checks-and-balances.mdx`** (lines 49–70, 144, 152, 174)

States:
- *Train* was unanimous (1975). Correct.
- GAO found the NEVI freeze a violation in May 2025 (B-337137). Correct.
- A "5–4 order in March 2025" on foreign-aid payments. Outside my saved sources, not verified here.
- The "September 2025 stay let a $4 billion 'pocket rescission' of foreign aid proceed while signaling that private parties likely cannot sue under the Act."
  - **Imprecise:** the order said the ICA likely bars **APA suits to enforce the appropriations**, not suits "under the Act" (§8d).
- "As of mid-2026 the Court has spoken only through such interim orders." Still true on Dec. 7, 2026.
- It cites No. 25A269 as "606 U.S. ___." The order is now reported at 146 S. Ct. 19.

Missing: all of the 2026 developments listed above.

---

## 12. Could not verify (consolidated)

1. **Jefferson's manuscript wording.** Founders Online would not load. The Avalon and CRS transcriptions differ ("peaceful" vs. "peaceable"; "fifty thousand dollars" vs. "$50,000").
2. **Whether Jefferson later spent the gunboat money.** Only Paoletta's 2021 written testimony makes the claim.
3. **The *Train* U.S. Reports pin cite** for the "seemingly limitless power" sentence.
4. **Status after early October 2026 of N.D. Cal. No. 3:26-cv-11185 and D.D.C. No. 1:26-cv-03401.** CourtListener blocks automated access, and govinfo has no opinions for either case.
5. **Whether any of the $810M lapsed or was saved,** apart from the HUD funds whose lapse was suspended. There is no official accounting.
6. **The "12 GAO reports" figure** from news coverage of the Ueland nomination, against my count of 9 decisions in GAO's table.
7. **Ueland nomination status, FY2027 appropriations outcome, and Senate control in 2027.** News leads only.
8. **The "March 2026 OMB directive"** cited in the federal-budget lesson.
9. **A GAO rescission-statistics update after B-330828** (data through Feb. 28, 2020). None was found; the 2020–2026 rows above are built from primary documents.
