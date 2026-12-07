# 03 — The president's power over people: appointments, removal, pardons

Research dossier section. Compiled December 7, 2026. Scope: developments through early December 2026.

Conventions:
- **Labels:** Established (primary text says so) · Estimate (a count that depends on method) · Contested (scholars or justices disagree) · Derived (my arithmetic or inference from a primary text; arithmetic shown) · PARAPHRASE ONLY (wording not confirmed from a primary text) · UNVERIFIED (could not confirm; reason given) · NEWS LEAD (no official source found; news used only for "what happened next").
- **Local paths** are relative to `/private/tmp/claude-501/s/008298172571/scratchpad/src/` (abbreviated `src/`).
- **URL check:** every URL below returned HTTP 200 to `curl -sIL -A 'Mozilla/5.0'` on Dec. 7, 2026, unless marked **[curl-blocked]**. Curl-blocked pages were opened in a real browser on Dec. 7, 2026 where noted ("browser-verified"); congress.gov `crs-product` pages, gao.gov, loc.gov and presidentialtransition.org return 403 to scripts; founders.archives.gov and congress.gov nomination pages show a CAPTCHA/bot check, which I did not attempt to pass.
- **Slaughter and Cook pagination:** supremecourt.gov has replaced the slip opinions with the **preliminary print** (Trump v. Slaughter, 609 U.S. 422; Trump v. Cook, 609 U.S. 528). I give both: slip-opinion page (from the saved slip PDF, `src/slaughter/25-332.pdf`, `src/cook/25a312.pdf`; its original URL could not be re-established) and U.S. Reports page (from the preliminary print, `src/slaughter-current/609us2r62_g314.pdf`, `src/cook-current/609us2r63_e2pg.pdf`). Every quoted sentence below was string-matched in both versions.
- Saved files `src/fr-2025-10377/`, `src/fr-2025-16851/`, `src/fr-2025-17744/`, `src/fr-2021-02320/` are Federal Register *notices* about rescissions/impoundment, not clemency; not used here.

---

## A. Appointments

### A1. Constitutional text and the officer categories

| Item | Text / fact | Label | Source |
|---|---|---|---|
| Appointments Clause, Art. II, §2, cl. 2 (verbatim) | "he shall nominate, and by and with the Advice and Consent of the Senate, shall appoint Ambassadors, other public Ministers and Consuls, Judges of the supreme Court, and all other Officers of the United States, whose Appointments are not herein otherwise provided for, and which shall be established by Law: but the Congress may by Law vest the Appointment of such inferior Officers, as they think proper, in the President alone, in the Courts of Law, or in the Heads of Departments." | Established | National Archives transcript, https://www.archives.gov/founding-docs/constitution-transcript — `src/archives-constitution/constitution-transcript.txt` line 235 |
| Recess Appointments Clause, Art. II, §2, cl. 3 (verbatim) | "The President shall have Power to fill up all Vacancies that may happen during the Recess of the Senate, by granting Commissions which shall expire at the End of their next Session." | Established | same, line 237 |
| Principal officers | Must be nominated by the President and confirmed by the Senate; an officer with no superior below the President (other than the President) is principal. | Established | Edmond (below) |
| Inferior officers — *Edmond v. United States*, 520 U.S. 651 (May 19, 1997), 9–0 judgment (Scalia; Souter concurring in part and in the judgment) | "we think it evident that 'inferior officers' are officers whose work is directed and supervised at some level by others who were appointed by presidential nomination with the advice and consent of the Senate." Also: "Having a superior officer is necessary for inferior officer status, but not sufficient to establish it." (U.S. pin cite not verified — LII text unpaginated) | Established | https://www.law.cornell.edu/supremecourt/text/520/651 — `src/edmond/cornell-520us651.txt` lines 87, 117 |
| Who is an "officer" at all — *Lucia v. SEC*, 585 U.S. 237 (June 21, 2018). Kagan for 6 (Roberts, Kennedy, Thomas, Alito, Gorsuch); Breyer concurred in the judgment in part and dissented in part; Sotomayor (with Ginsburg) dissented | SEC administrative law judges are "Officers of the United States," so must be appointed under the Clause: "In keeping with Freytag v. Commissioner, 501 U. S. 868 (1991), we hold that they do." (slip op. 1) | Established | https://www.law.cornell.edu/supremecourt/text/17-130 — `src/lucia/cornell-17-130.txt` line 66 |
| Inferior officers can't have unreviewable final power — *United States v. Arthrex*, 594 U.S. 1 (June 21, 2021). Merits (Part II) 5–4 (Roberts, Alito, Gorsuch, Kavanaugh, Barrett); remedy (Part III, plurality of 4 + Breyer, Sotomayor, Kagan concurring in judgment) | "We hold that the unreviewable authority wielded by APJs during inter partes review is incompatible with their appointment by the Secretary to an inferior office." (slip op. 18–19). Remedy: the Patent Office Director may review APJ decisions. | Established; remedy vote 7–2 is **Derived** (4 + 3) | https://www.supremecourt.gov/opinions/20pdf/19-1434_ancf.pdf — `src/arthrex/19-1434_ancf.txt` lines 170–178, 892–901 |

### A2. How many appointees?

| Count | Figure | As of | Label | Source |
|---|---|---|---|---|
| 2024 Plum Book, Appendix 1 (printed totals) | PAS 936; PA (presidential, no Senate) 540; SES General positions 2,371; SES noncareer 776; limited-term/emergency SES 54; Schedule C 1,676; statutory excepted 795; **total 7,148** | data as of July 16, 2024 (published Nov. 12, 2024, S. Prt. 118–27) | Established (as printed) | https://www.govinfo.gov/app/details/GPO-PLUMBOOK-2024 ; PDF https://www.govinfo.gov/content/pkg/GPO-PLUMBOOK-2024/pdf/GPO-PLUMBOOK-2024.pdf — `src/plumbook-2024/GPO-PLUMBOOK-2024.txt` lines 108, 16758–17007 ("TOTAL (7148) … 936 540 2371 776 54 1676 795") |
| Political appointees from the Plum Book | 936 + 540 + 776 + 1,676 = **3,928** (PAS + PA + noncareer SES + Schedule C); 3,982 if limited-term SES (54) are added. "General" SES slots (2,371) can be filled by careerists and are excluded. | July 16, 2024 | **Derived** | same |
| Senate-confirmed positions "on the books" | **1,340** (David Lewis's list, start of Biden presidency); recent presidents fill "slightly more than 1,200"; "more than 4,000 presidential appointees" overall. The Partnership says the Plum Book "has consistently undercounted" PAS positions (2020 Plum Book missed 276). | Sept. 26, 2024 article; list as of 2021 | Estimate | Partnership for Public Service, Center for Presidential Transition, https://presidentialtransition.org/presidential-appointments-are-hard-to-track-and-growing/ **[curl-blocked; browser-verified]** — `src/appointee-counts/cpt-hard-to-track.txt` lines 101–111 |
| GAO-26-108164 (Feb. 26, 2026) | Has no total PAS count. Finds OPM's PLUM website listed "10,540 positions across 171 federal entities" as of July 2025, and that the 2025 PLUM data omitted "at least 130 positions designated as PAS from at least 13 federal entities." Also: the PLUM Act "terminates further publication of the printed Plum Book after January 1, 2026" — so the 2024 edition is the last printed one. | July 2025 data; report Feb. 26, 2026 | Established (GAO findings) | https://www.gao.gov/products/gao-26-108164 **[curl-blocked; browser-verified]** — `src/appointee-counts/gao-26-108164.txt` lines 71–76, 266–277, 393–398 |

Teaching note: the three numbers (936 / ~1,200 filled / 1,340) are all "correct" for different definitions. Present PAS as roughly 1,200–1,340 and label it an Estimate.

### A3. How often the Senate says no

Source for all rows: U.S. Senate, "Cabinet Nominations Rejected, Withdrawn, or No Action Taken," https://www.senate.gov/legislative/NominationsRejectedorWithdrawn.htm — fetched Dec. 7, 2026 — `src/senate-cabinet/NominationsRejectedorWithdrawn.txt`.

| Fact | Detail | Label |
|---|---|---|
| Outright floor rejections of Cabinet nominees | **9 nominees** (Taney 1834; Cushing 1843; Henshaw 1844; Porter 1844; Green 1844; Stanbery 1868; Warren 1925; Strauss 1959; Tower 1989). Cushing was rejected three times in one day and Warren twice (page footnotes 1–2), so the number of rejection *votes* is higher. | Established (count of rows: Derived) |
| First | Roger B. Taney, Treasury (Jackson), nominated Jun. 23, 1834, rejected Jun. 24, 1834, 18–28 | Established |
| Most recent | John G. Tower, Defense (George H.W. Bush), nominated Jan. 20, 1989, rejected **Mar. 9, 1989, 47–53** | Established |
| Withdrawals listed, most recent | Matt Gaetz, Attorney General (Trump), announced Nov. 13, 2024, withdrawn Nov. 21, 2024 (never formally received). Matched examples: Zoë Baird (Clinton, 1993), Tom Daschle (Obama, 2009), Andrew Puzder (Trump, 2017). | Established |
| 2025–26 Cabinet-level rejections/withdrawals | **None listed** on the Senate page as fetched Dec. 7, 2026. Near-Cabinet case: the President withdrew Elise Stefanik's nomination as U.S. Representative to the United Nations (sent Jan. 20, 2025) by message transmitted **Mar. 31, 2025**. The Senate page does not treat this as a Cabinet nomination. | Established (Cong. Rec.) |

Stefanik source: 171 Cong. Rec. S1960 (Mar. 31, 2025), https://www.govinfo.gov/content/pkg/CREC-2025-03-31/html/CREC-2025-03-31-pt1-PgS1960.htm — `src/crec-2025-03-31/S1960.htm`: "Executive Message transmitted by the President to the Senate on March 31, 2025 withdrawing from further Senate consideration the following nominations: ELISE STEFANIK, OF NEW YORK, TO BE THE REPRESENTATIVE OF THE UNITED STATES OF AMERICA TO THE UNITED NATIONS …"

### A4. Recess appointments and acting officials

**NLRB v. Noel Canning, 573 U.S. 513 (June 26, 2014)** — https://www.law.cornell.edu/supremecourt/text/12-1281 — `src/noel-canning/cornell-12-1281.txt`

| Point | Verbatim / fact | Location | Label |
|---|---|---|---|
| Vote | Judgment **9–0** against the appointments. Breyer wrote for 5 (Kennedy, Ginsburg, Sotomayor, Kagan); Scalia concurred in the judgment for 4 (Roberts, Thomas, Alito), on a narrower reading of the Clause. | line 51 | Established |
| Holding on scope | "the phrase 'the recess' applies to both intra-session and inter-session recesses"; "all vacancies" includes vacancies arising while the Senate is in session. | lines 127, 153 | Established |
| 10-day presumption | "a recess of more than 3 days but less than 10 days is presumptively too short to fall within the Clause." | line 126 | Established |
| Pro forma sessions | "We hold that, for purposes of the Recess Appointments Clause, the Senate is in session when it says it is, provided that, under its own rules, it retains the capacity to transact Senate business." | line 158 | Established |
| Result | President Obama's Jan. 4, 2012 NLRB appointments, made during a 3-day break between pro forma sessions, were invalid: "the Recess Appointments Clause does not give the President the constitutional authority to make the appointments here at issue." | lines 37, 180 | Established |

**Federal Vacancies Reform Act** (5 U.S.C. §3345 et seq.) — https://www.law.cornell.edu/uscode/text/5/3346 — `src/fvra/5usc3346.txt` line 72–74.
- One line: an acting officer may serve "for no longer than 210 days beginning on the date the vacancy occurs," plus while a first or second nomination is pending (§3346(a)). — Established.
- Transition extension: for vacancies existing at, or arising within 60 days after, a new President's inauguration, the 210 days run from the later of 90 days after inauguration or 90 days after the vacancy, which CRS says "effectively create[s] a 300-day period" (§3349a). — Established. CRS R44997, *The Vacancies Act: A Legal Overview* (updated Apr. 29, 2026), PDF https://www.congress.gov/crs_external_products/R/PDF/R44997/R44997.18.pdf — `src/fvra/R44997.18.txt` line ~1087.

**Matched pair — presidents faulted for leaning on recess appointments or acting officials**

| President (party) | Episode | Official finding | Source |
|---|---|---|---|
| Obama (D) | Recess-appointed three NLRB members, Jan. 4, 2012 | Supreme Court, 9–0: appointments invalid (*Noel Canning*, above) | above |
| Obama (D) | Kept Lafe Solomon as acting NLRB General Counsel after nominating him (2011) | *NLRB v. SW General, Inc.*, 580 U.S. 288 (Mar. 21, 2017), 6–2 (Roberts; Sotomayor and Ginsburg dissenting): FVRA §3345(b)(1) "prohibited Solomon from continuing his service as acting general counsel once the President nominated him to fill the position permanently." | https://www.law.cornell.edu/supremecourt/text/15-1251 — `src/sw-general/lii-15-1251.txt` lines 90–92 |
| Trump (R) | Acting Social Security Commissioner Nancy Berryhill | GAO B-329853 (Mar. 6, 2018): "the service of Nancy A. Berryhill as Acting Commissioner at SSA after November 17, 2017, is in violation of the Act." | https://www.gao.gov/products/b-329853 **[curl-blocked; browser-verified]** |
| Trump (R) | Acting DHS Secretary chain after Kirstjen Nielsen resigned (Apr. 10, 2019) | GAO B-331650 (Aug. 14, 2020): "officials who assumed their positions under such amendments, including Chad Wolf and Kenneth Cuccinelli, were named by reference to an invalid order of succession." | https://www.gao.gov/products/b-331650 **[curl-blocked; browser-verified]**. Saved `src/gao-vacancies/b-331650.pdf` is an "Access Denied" page, not the decision. |

### A5. Senate confirmation rule changes

| Date | Change | Vote | Label | Source |
|---|---|---|---|---|
| Nov. 21, 2013 | Majority cloture for all nominations except the Supreme Court ("nuclear option") | Chair's ruling not sustained, 48–52 | Established | Roll call 113-1-242, https://www.senate.gov/legislative/LIS/roll_call_votes/vote1131/vote_113_1_00242.htm — `src/senate-rules/rollcall-113-1-242.txt` lines 63–76 |
| Apr. 6, 2017 | Majority cloture extended to Supreme Court nominations (Gorsuch) | Chair overturned, 48–52 | Established | CRS R44819 (Apr. 14, 2017), PDF https://www.congress.gov/crs_external_products/R/PDF/R44819/R44819.3.pdf (crs-product page [curl-blocked]) — `src/senate-rules/crs-R44819-everycrs.txt` lines 36, 49 |
| Apr. 3, 2019 | Post-cloture time cut for most nominations; 21 Executive Schedule Level I posts keep 30 hours | — | Established only as mentioned by CRS R48729 n.2; details not separately verified | CRS R48729 |
| Sept. 11 and 17, 2025 | **En bloc confirmation by simple majority.** Sept. 11: majority cloture on an "executive resolution" listing nominees (chair overturned 45–53, Roll Call 515). Sept. 17: majority cloture on the listed nominations en bloc (chair overturned 47–52). Excludes Article III judges and the 21 Level I (Cabinet-rank) positions under 5 U.S.C. §5312. Before this, en bloc confirmation needed unanimous consent. | 45–53; 47–52 | Established | CRS R48729, *Consideration of Nominations En Bloc* (Nov. 14, 2025), PDF https://www.congress.gov/crs_external_products/R/PDF/R48729/R48729.3.pdf — `src/senate-rules/R48729.3.txt`, `src/senate-rules/crs-R48729-everycrs.txt` lines 41, 128–145; 171 Cong. Rec. S6568 (Sept. 11, 2025), https://www.govinfo.gov/content/pkg/CREC-2025-09-11/html/CREC-2025-09-11-pt1-PgS6564.htm — `src/senate-rules/crec-2025-09-11-S6564.txt` lines 627–650 |

Thune's point of order, verbatim (Cong. Rec. S6568): "the threshold for cloture on an executive resolution for the en bloc consideration of nominations with a calendar number on the Executive Calendar, other than those on level 1 of the executive schedule under 5 U.S.C. 5312 or article III judges, is a simple majority."

En bloc packages confirmed (Senate roll-call menus, https://www.senate.gov/legislative/LIS/roll_call_lists/vote_menu_119_1.htm and https://www.senate.gov/legislative/LIS/roll_call_lists/vote_menu_119_2.htm — `src/senate-votes-119-2/`):
- S.Res. 377: 48 nominations, confirmed Sept. 18, 2025 (RC 526, 51–47).
- S.Res. 412: 108 nominations (Derived: count of "Calendar Number" entries in `src/senate-rules/sres412ats.txt`; text at https://www.govinfo.gov/content/pkg/BILLS-119sres412ats/html/BILLS-119sres412ats.htm), adopted Oct. 3, 2025 (RC 541, 51–46), confirmed Oct. 7, 2025 (RC 547, 51–47).
- Later packages: S.Res. 532 (confirmed Dec. 18, 2025, RC 655, 53–43); S.Res. 690 (May 18, 2026, RC 125, 46–43); S.Res. 817 (Aug. 7, 2026, RC 225, 51–47). Cloture on S.Res. 979 was invoked Dec. 3, 2026 (RC 293, 51–36), still pending as of the fetch. Nominee counts for these were not tallied.

---

## B. Removal

### B1. The Decision of 1789

| Fact | Detail | Label | Source |
|---|---|---|---|
| Proposal | May 19, 1789: Rep. Boudinot proposes Treasury, War and Foreign Affairs departments. Madison "subsequently proposed that the Secretaries of these Departments be removable by the President alone" (LII's wording; the date is not given) | Established | LII *Constitution Annotated*, "Decision of 1789 and Removals in Early Republic," https://www.law.cornell.edu/constitution-conan/article-2/section-2/clause-2/decision-of-1789-and-removals-in-early-republic — `src/decision-1789/lii-conan-decision-1789.txt` lines 76–80 |
| House votes | June 16, 1789: Committee of the Whole takes up the Foreign Affairs bill with the words "to be removable from office by the President." The motion to strike them fails **20–34** (1 Annals 576). **June 22:** Benson amendment (chief clerk takes custody of records "whenever the said principal officer shall be removed from office by the President") passes **30–18**; then the words "to be removable by the President" are struck, **31–19**. **June 24:** bill passes the House **29–22**. | Established | *Myers v. United States*, 272 U.S. 52, 112–114 (1926), Library of Congress U.S. Reports scan `src/myers/usrep272052.pdf` (loc.gov [curl-blocked]); text also at https://www.law.cornell.edu/supremecourt/text/272/52 |
| Senate | Senate split **10–10**; Vice President John Adams broke the tie for the House version (Myers notes Adams's own diary shows 9–9). Enacted as Act of July 27, 1789, ch. 4, 1 Stat. 28. | Established | *Myers*, 272 U.S. at 114–115 & n.* |
| What was decided | Congress wrote the law so it *assumed* the President could remove the Foreign Affairs secretary (the chief-clerk clause), rather than *granting* the power. | Established (text of Act); meaning Contested |
| Madison's key sentence (verbatim, as quoted in Myers) | "Vest this power in the Senate jointly with the President, and you abolish at once that great principle of unity and responsibility in the Executive department, which was intended for the security of liberty and the public good. If the President should possess alone the power of removal from office, those who are employed in the execution of the law will be in their proper situation, and the chain of dependence be preserved; the lowest officers, the middle grade, and the highest, will depend, as they ought, on the President, and the President on the community." 1 Annals of Congress, 499. | Established as Myers's quotation of the Annals | *Myers*, 272 U.S. at 131 — `src/myers/usrep272052.txt` (PDF page 80). *Trump v. Slaughter* quotes the same passage (slip op. 3, syllabus; 1 Annals 499) |
| Founders Online copies | The "saved Founders Online speeches" (`src/decision-1789/madison-1789-06-16.*`, `-06-17.*`) are bot-check pages with no text; a live attempt showed a CAPTCHA. **UNVERIFIED against Founders Online**: wording, the exact date of the Annals 499 passage, and the document URLs. Canonical site: https://founders.archives.gov/ | UNVERIFIED |
| Scholars dispute what it settled | The LII essay: "There is some dispute over whether a majority of legislators affirmed that the Constitution vests the President with removal authority, or whether no majority actually supported a specific position on the issue." Saikrishna Prakash, "New Light on the Decision of 1789," **91 Cornell L. Rev. 1021 (2006)** (confirmed: vol. 91, first page 1021, 2006) argues it did affirm a constitutional removal power. Jed H. Shugerman, "The Indecisions of 1789: Inconstant Originalism and Strategic Ambiguity," **171 U. Pa. L. Rev. 753 (2023)** (confirmed) argues it did not. | Contested | LII essay line 83; Prakash: https://scholarship.law.cornell.edu/clr/vol91/iss5/2 (metadata in `src/decision-1789/prakash-cornell-iss5-2.html`; the older `prakash-cornell.html` is a different article). Shugerman: Fordham repository, https://ir.lawnet.fordham.edu/faculty_scholarship/1298 — `src/decision-1789/shugerman-fordham.html` (the saved `shugerman-penn.html` is an empty portal page). Both theses are PARAPHRASE ONLY: the article PDFs were not read. |

### B2. Tenure of Office Act (1867) and Andrew Johnson

| Fact | Detail | Label | Source |
|---|---|---|---|
| What it required | Passed over Johnson's veto in March 1867. The Senate's history page says it "was designed to limit the president's ability to shape his cabinet by requiring that not only appointments but also dismissals be approved by the Senate." Formal title in Article 1 of impeachment: "An act regulating the tenure of certain civil office," passed March 2, 1867. | Established | U.S. Senate, "The Impeachment of Andrew Johnson (1868)," https://www.senate.gov/about/powers-procedures/impeachment/impeachment-johnson.htm — `src/senate-johnson/impeachment-johnson.txt` |
| Impeachment | House impeached Feb. 24, 1868 (126–47); most of the 11 articles centered on the removal of Secretary of War Stanton | Established | same |
| Acquittal | "On May 16, 1868 … 35 senators voted to convict … while 19 senators voted to acquit … the tally fell one vote short of the necessary two-thirds majority to convict. Ten days later, when the Senate voted on articles 2 and 3, the result was the same." | Established | same |
| Repeal | "The feeling growing out of the controversy with President Johnson retained the act on the statute book until 1887, when it was repealed. 24 Stat. 500, c. 353." | Established | *Myers*, 272 U.S. at 168; Myers then held the 1867 Act invalid "in so far as it attempted to prevent the President from removing executive officers" (272 U.S. at 176) |

### B3. Removal cases, one line each

| Case | Holding (one line) | Vote | Verbatim sentence (location) | Label | URL / local |
|---|---|---|---|---|---|
| *Myers v. United States*, 272 U.S. 52 (Oct. 25, 1926) | A statute requiring Senate consent to remove a first-class postmaster is unconstitutional | 6–3 (Taft; Holmes, McReynolds, Brandeis dissenting) | "we must therefore hold that the provision of the law of 1876, by which the unrestricted power of removal of first class postmasters is denied to the President, is in violation of the Constitution, and invalid." (272 U.S. at 176) | Established | https://www.law.cornell.edu/supremecourt/text/272/52 ; `src/myers/usrep272052.txt` |
| *Humphrey's Executor v. United States*, 295 U.S. 602 (May 27, 1935) | Congress may restrict removal of FTC commissioners to stated causes; Myers limited to purely executive officers | Unanimous (CRS quotes the D.C. Circuit's "unanimous Supreme Court") | "The authority of Congress, in creating quasi legislative or quasi judicial agencies, to require them to act in discharge of their duties independently of executive control cannot well be doubted; and that authority includes, as an appropriate incident, power to fix the period during which they shall continue, and to forbid their removal except for cause in the meantime." (LII ¶; pin cite not verified) | Established; **overruled in Slaughter (2026)** | https://www.law.cornell.edu/supremecourt/text/295/602 ; `src/humphreys/cornell-295us602.txt` line 94 |
| *Wiener v. United States*, 357 U.S. 349 (June 30, 1958) | Eisenhower (R) could not remove a War Claims Commission member at will, though the statute was silent on removal | No separate opinions in the LII text (Derived: unanimous) | "we are compelled to conclude that no such power is given to the President directly by the Constitution, and none is impliedly conferred upon him by statute simply because Congress said nothing about it." (LII ¶) | Established | https://www.law.cornell.edu/supremecourt/text/357/349 ; `src/wiener/cornell-357us349.txt` line 51 |
| *Morrison v. Olson*, 487 U.S. 654 (June 29, 1988) | "Good cause" removal protection for the independent counsel (an inferior officer) upheld | 7–1 (Rehnquist; Scalia dissenting; Kennedy not participating) | Majority: "the real question is whether the removal restrictions are of such a nature that they impede the President's ability to perform his constitutional duty" (487 U.S. at 691). Scalia: "But this wolf comes as a wolf." (487 U.S. at 699) | Established | https://www.law.cornell.edu/supremecourt/text/487/654 ; `src/morrison/usrep487654.txt` (U.S. pages Derived from PDF page + 653) |
| *Free Enterprise Fund v. PCAOB*, 561 U.S. 477 (June 28, 2010) | Two layers of for-cause protection (PCAOB members removable only by SEC commissioners who are themselves protected) unconstitutional | 5–4 (Roberts; Breyer, Stevens, Ginsburg, Sotomayor dissenting) | "We hold that the dual for-cause limitations on the removal of Board members contravene the Constitution's separation of powers." (LII ¶) | Established | https://www.law.cornell.edu/supremecourt/text/08-861 ; `src/free-enterprise/cornell-08-861-ZO.txt` line 230 |
| *Seila Law LLC v. CFPB*, 591 U.S. 197 (June 29, 2020) | A single-director agency with significant executive power can't have for-cause protection | 5–4 on the merits (Roberts with Thomas, Alito, Gorsuch, Kavanaugh; Kagan, Ginsburg, Breyer, Sotomayor dissenting in part) | "We decline to take that step." (refusing to extend Humphrey's/Morrison to "an independent agency … run by a single individual") (slip op. 2) | Established | https://www.supremecourt.gov/opinions/19pdf/19-7_n6io.pdf ; `src/seila/19-7_n6io.txt` lines 292–296 |
| *Collins v. Yellen*, 594 U.S. 220 (June 23, 2021) | FHFA Director's for-cause protection unconstitutional; unlawful protection doesn't void the officer's acts | 7–2 on unconstitutionality (Derived: 6 joining Part III-B + Kagan concurring in the judgment on stare decisis; Sotomayor and Breyer disagreeing) | "A straightforward application of our reasoning in Seila Law dictates the result here." (slip op. 26) | Established; vote Derived | https://www.supremecourt.gov/opinions/20pdf/19-422_k537.pdf ; `src/collins/19-422_k537.txt` lines 276–284, 1337 |
| *Trump v. Wilcox*, No. 24A966 (May 22, 2025), now 605 U.S. 922 | Stay lets the President remove NLRB member Wilcox and MSPB member Harris pending appeal | 6–3 (Kagan, Sotomayor, Jackson dissenting) | "The Federal Reserve is a uniquely structured, quasi-private entity that follows in the distinct historical tradition of the First and Second Banks of the United States." (slip op. 2) | Established | https://www.supremecourt.gov/opinions/24pdf/24a966_1b8e.pdf ; `src/wilcox/24a966_1b8e.txt` |
| *Trump v. Boyle*, No. 25A11 (July 23, 2025) | Same stay for three Consumer Product Safety Commission members | 6–3 (Kavanaugh concurring; Kagan, Sotomayor, Jackson dissenting) | "The application is squarely controlled by Trump v. Wilcox, 605 U. S. ___ (2025). Although our interim orders are not conclusive as to the merits, they inform how a court should exercise its equitable discretion in like cases." (slip op. 1) | Established | https://www.supremecourt.gov/opinions/24pdf/25a11_2cp3.pdf ; `src/boyle/25a11_2cp3.txt` |

### B4. Trump v. Slaughter and Trump v. Cook (June 29, 2026)

**Trump v. Slaughter**, No. 25-332, 609 U.S. 422 (2026). Current official PDF (preliminary print): https://www.supremecourt.gov/opinions/25pdf/609us2r62_g314.pdf. Docket: https://www.supremecourt.gov/search.aspx?filename=/docket/docketfiles/html/public/25-332.html (judgment issued **July 31, 2026**). Also cited 146 S. Ct. 2283 (in the Solicitor General's Sept. 2026 Wilcox brief).

Majority (Roberts; Thomas joined all but Part III-B):

| # | Verbatim | Slip | 609 U.S. |
|---|---|---|---|
| 1 | "We hold that such protection from removal is contrary to the separation of powers enshrined in the Constitution." | 2 | 431 |
| 2 | "If anything more is left of Humphrey's, we overrule it. Humphrey's has for decades been a result in search of a rationale." | 21 | 450 |
| 3 | "When an agency 'executes' a congressional mandate against private parties, it exercises executive power—no ifs, ands, or quasis about it." | 22 | 451 |
| 4 | "The FTC unquestionably exercises executive power, and must therefore be controlled by the Chief Executive, in whom such power is vested." | 27 | 455 |
| 5 | Part III-B, on the Federal Reserve and non-Article III courts (Thomas did not join): "Our prior cases do not necessarily implicate the constitutionality of such arrangements. Our opinion today should not be read to do so either." … "We leave those questions for another day." | 28 | 456 |
| 6 | "Although it is up to the Senate to decide whether to confirm those with whom the President would prefer to work, neither Congress nor the courts may saddle him with those with whom he cannot work." | 36 | 464 |

**Gorsuch concurrence: what it adds**
- He agrees, then warns that the President now effectively controls the *legislative* and *judicial* powers that Congress delegated to formerly independent agencies: "The ability to judge disputes in-house remains, but now the house is white." (slip 11; U.S. 474). "But the fourth branch's powers still exist; they have just been reassigned to the President." (slip 11–12, across a page break; U.S. 475)
- **Civil service:** he notes Presidents can widen the policy-position exception in 5 U.S.C. §7511(b)(2). He cites OPM's 2026 rule (91 Fed. Reg. 5580) as "subjecting 'tens of thousands' of additional positions" to it (slip 12; U.S. 475). He does not say whether civil-service tenure protections are constitutional.
- **Adjudicators:** he does not address removal protection for ALJs or non-Article III judges. Instead he urges the Court to apply its nondelegation, major-questions, vagueness, Article III, Seventh Amendment and due process doctrines: "Now, we face only two ways forward: Let Presidents exercise all those powers or begin subjecting them to the Constitution's constraints." (slip 16; U.S. 479). Closing: "It is time to return, all the way, to the Constitution." (slip 16; U.S. 479)

**Sotomayor dissent** (with Kagan, Jackson)
- "In holding otherwise, the Court gives the President a power unknown even to the English Crown against which the Founders revolted, elevating him above his once-coequal branches by transforming a duty to take care that the laws be faithfully executed into a license to act in defiance of those very laws." (slip 2; U.S. 481)
- On reach: "Inferior officers (and likely many employees within the civil service) wield some executive power." (slip 45; U.S. 523)

**Trump v. Cook**, No. 25A312, 609 U.S. 528 (2026); application for stay **denied**, 5–4. Current official PDF: https://www.supremecourt.gov/opinions/25pdf/609us2r63_e2pg.pdf. Docket: https://www.supremecourt.gov/search.aspx?filename=/docket/docketfiles/html/public/25a312.html. The White House memo below cites it as 146 S. Ct. 2234.

Majority (Roberts, with Sotomayor, Kagan, Kavanaugh, Jackson):

| # | Verbatim | Slip | 609 U.S. |
|---|---|---|---|
| 1 | "Last August, for the first time in the Federal Reserve's 111-year history, the President attempted to fire one of its Governors." | 1 | 534 |
| 2 | "To accept any one of those arguments would in effect transform the Federal Reserve's for-cause protection into at-will employment—an interpretive leap out of step with the statute Congress enacted and our Nation's tradition of central banking protected from political interference." | 9 | 542 |
| 3 | "Not only the fact of independence but also the appearance of independence is key to the Federal Reserve's design." | 14 | 547 |
| 4 | "No matter the precise definition of cause, or the scope of our review of any such determination, the President failed to afford Cook the procedural protections to which she was entitled by statute." (the narrow ground) | 17 | 550 |
| 5 | "In our view, the Federal Reserve maintains the 'balance struck by the founding generation' under 'modern circumstances.'" | 23 | 556 |
| 6 | Footnote 6: "In upholding the constitutionality of the Federal Reserve as currently structured and with its existing enforcement authorities, we do not suggest that Congress could assign the Federal Reserve additional regulatory powers that are attenuated from monetary policy." | 22 n.6 (Barrett cites it as "ante, at 23, n. 6") | 555 n.6 |

Separate opinions, one sentence each:

| Opinion | Verbatim | Slip | 609 U.S. |
|---|---|---|---|
| Kavanaugh, concurring | "First, today's interim ruling does not decide whether the President may lawfully remove Governor Cook for cause." Also: "If the Federal Reserve's for-cause removal protections are to be eliminated, that change must occur through the legislative process." | 1; 3 | 559; 561 |
| Jackson, concurring | "I write separately to explain that, in this case, the Government falls far short with respect to these equitable factors." | 1 | 562 |
| Thomas, dissenting | "Any other result would violate Article II of the Constitution, under which the President may remove executive officers at will." | 2 | 566 |
| Alito (with Gorsuch), dissenting | "What is before us is simply an application for a stay pending appeal, and the Court should have granted or denied that application in a brief order last fall." | 2 | 597 |
| Barrett, dissenting | "And unlike the other issues, the constitutional status of the Federal Reserve is entirely outside the scope of this case." Also: "How can history support both a categorical rule and a carveout?" | 1; 2 | 601; 602 |

Local paths: `src/slaughter/25-332.txt` (slip), `src/slaughter-current/s.txt` (prelim), `src/cook/25a312.txt` (slip), `src/cook-current/c.txt` (prelim).

### B5. Since June 29, 2026: status as of early December 2026

| Item | Status | Settled / pending | Label | Source |
|---|---|---|---|---|
| Slaughter case | Supreme Court judgment issued July 31, 2026; Slaughter stays removed. What the district court did on remand: not found. | Settled (merits); remand UNVERIFIED | Established / UNVERIFIED | 25-332 docket |
| NLRB (Wilcox) | Cert **denied Oct. 19, 2026** (No. 26-5). This leaves in place the D.C. Circuit's Dec. 5, 2025 ruling against her. | Settled | Established | https://www.supremecourt.gov/search.aspx?filename=/docket/docketfiles/html/public/26-5.html — `src/scotus-26-5/docket-26-5.txt` |
| MSPB (Harris) | *Harris v. Bessent*, No. 25-1110: cert **denied June 30, 2026** (the day after Slaughter) | Settled | Established | https://www.supremecourt.gov/search.aspx?filename=/docket/docketfiles/html/public/25-1110.html — `src/scotus-25-1110/docket.txt`. The SG's brief in Wilcox (Sept. 14, 2026) also says so: https://www.supremecourt.gov/DocketPDF/26/26-5/424127/20260914151332164_26-5WilcoxOpp.pdf — `src/scotus-26-5/opp.txt` lines 193–195 |
| New removals after June 29 | Trump removed Election Assistance Commission members (Democrats Thomas Hicks and Benjamin Hovland among them) in July 2026, citing Slaughter. | — | **NEWS LEAD** (CNBC, July 10, 2026); no official source found | — |
| Reinstatements | None found after June 29, 2026. Cook was never displaced: the Board's member page (fetched Dec. 7, 2026) still lists "Lisa D. Cook." | — | Established (Cook listed); "none found" is UNVERIFIED | https://www.federalreserve.gov/aboutthefed/bios/board/default.htm — `src/fed-chair/board-members.txt` lines 299–305 |
| Congress's response (removal) | No enacted law found. CRS lists options: claw back delegated power, reorganize agencies, quorum or supermajority voting rules, Senate leverage over nominations. | Pending/none | Established (CRS options); "no law" UNVERIFIED (no exhaustive search) | CRS Legal Sidebar LSB11448, *Trump v. Slaughter and the Future of For-Cause Removal Protections* (July 2, 2026), PDF https://www.congress.gov/crs_external_products/LSB/PDF/LSB11448/LSB11448.3.pdf — `src/crs-lsb11448/LSB11448.3.txt`. CRS: "The Court also left open whether the President has the power to directly remove officials appointed by agency leaders—known as 'inferior officers.'" |
| Lisa Cook | The President's memorandum of **Oct. 7, 2026** (91 FR 65435, published Oct. 14, 2026) sets up a "committee of inquiry" (the Assistant to the President for Economic Policy, the EEOC Chair, and the OGE Director) to "report to me whether there is 'cause' for Governor Cook's removal within the meaning of 12 U.S.C. 242," with a hearing first set for Nov. 5, 2026. News reports say the hearing was moved to **Dec. 14, 2026** and that Cook's lawyer says she will not take part on the current terms. | **Pending**: no removal decision as of early Dec. 2026 | Memo: Established. Rescheduling and refusal: **NEWS LEAD** (CNBC, Nov. 4 and Nov. 17, 2026) | FR: https://www.federalregister.gov/documents/2026/10/14/2026-21061/establishment-of-a-committee-of-inquiry-to-investigate-allegations-of-false-statements-by-lisa — `src/fr-2026-21061/api.json`; White House: https://www.whitehouse.gov/presidential-actions/2026/10/establishment-of-a-committee-of-inquiry-to-investigate-allegations-of-false-statements-by-lisa-denell-cook/ — `src/cook-2026/wh-committee-of-inquiry.txt` |
| Fed chair | May 15, 2026 press release: "As Chair Jerome H. Powell's term as chair concludes," the Board named him **chair pro tempore** until Warsh was sworn in. Kevin Warsh: nominated Mar. 4, 2026; confirmed as Board member May 12 (Senate RC 116, **51–45**) and as Chairman **May 13, 2026 (RC 120, 54–45)**; sworn in **May 22, 2026**. Chair term ends May 21, 2030; member term ends Jan. 31, 2040. Powell remains a governor. | Settled | Established | https://www.federalreserve.gov/newsevents/pressreleases/other20260515a.htm ; https://www.federalreserve.gov/newsevents/pressreleases/other20260522a.htm — `src/fed-chair/`; Senate votes: `src/senate-votes-119-2/vote_menu_119_2.txt` |
| Schedule Policy/Career | OPM final rule, 91 FR 5580 (Feb. 6, 2026; effective Mar. 9, 2026): policy-influencing career positions become "at-will positions excepted from adverse action procedures or appeals." OPM's own estimate is "approximately 50,000 positions." **EO 14410** (signed June 3, 2026; 91 FR 34893, June 10, 2026), sec. 5(b): "The positions set forth in the Appendix to this order are hereby placed in Schedule Policy/Career." The appendix is 229 image pages with no count in the text. OPM follow-up rules: Aug. 14 and Nov. 20, 2026. | **Pending in court**: as of CRS (Mar. 26, 2026), NTEU's D.D.C. suit was stayed until an EO issued, and other unions sued in D. Md. No ruling found. | Rule/EO: Established. "~8,000 employees / 4,800+ positions": UNVERIFIED (not in the FR text). Litigation after March 2026: **NEWS LEAD** | Rule: https://www.federalregister.gov/documents/2026/02/06/2026-02375/improving-performance-accountability-and-responsiveness-in-the-civil-service — `src/fr-2026-02375/2026-02375.txt`; EO: https://www.federalregister.gov/documents/2026/06/10/2026-11594/implementing-schedule-policycareer-in-the-excepted-service — `src/fr-2026-11594/eo14410.txt`; CRS LSB11412 (Mar. 26, 2026): https://www.congress.gov/crs_external_products/LSB/PDF/LSB11412/LSB11412.1.pdf — `src/crs-lsb11412/LSB11412.1.txt` lines 109–132 |
| Inspectors general fired Jan. 24, 2025 | *Storch v. Hegseth*, No. 25-cv-415 (D.D.C. Sept. 24, 2025) (Reyes, J.): 17 IGs fired; eight sued. "President Trump violated the IGA. That much is obvious." But reinstatement was denied for lack of irreparable harm, because "the President could lawfully remove them after 30 days by providing the required notice and rationale to Congress." The court declined to decide the merits or "legal remedies, such as back pay," and **stayed the case** because of the cert grant in Slaughter (opinion lines 1002–1008). govinfo shows no later opinion as of Dec. 7, 2026. | **Pending**: stayed pending Slaughter; what happened after Slaughter is unknown | Established (opinion); post-June 2026 status UNVERIFIED | https://www.govinfo.gov/app/details/USCOURTS-dcd-1_25-cv-00415 ; PDF https://www.govinfo.gov/content/pkg/USCOURTS-dcd-1_25-cv-00415/pdf/USCOURTS-dcd-1_25-cv-00415-0.pdf — `src/storch/storch-2025-09-24.txt` lines 114–181, 458–460 |

**Matched pair, removal of officers Congress tried to protect:** Wilson (D) fired postmaster Myers (*Myers*, 1926). FDR (D) fired FTC Commissioner Humphrey (*Humphrey's Executor*, 1935). Eisenhower (R) removed War Claims Commissioner Wiener (*Wiener*, 1958). Biden (D): OLC opinion of July 8, 2021 concluded "The President may remove the Commissioner of Social Security at will notwithstanding the statutory limitation on removal in 42 U.S.C. § 902(a)(3)" — https://www.justice.gov/olc/opinion/constitutionality-commissioner-social-security-s-tenure-protection (`src/olc-2021-ssa/page.html`); the resulting removal of Commissioner Andrew Saul is a NEWS LEAD. Trump (R): 2025 commission removals (*Wilcox*, *Boyle*, *Slaughter*) and the IGs (*Storch*). Trump also fired two IGs on May 15, 2020, with 30 days' notice to Congress (*Storch* opinion at 2). IG removals by earlier presidents are not verified here.

---

## C. Pardons

### C1. Text and Federalist 74

- **Pardon clause** (Art. II, §2, cl. 1), verbatim: "he shall have Power to grant Reprieves and Pardons for Offences against the United States, except in Cases of Impeachment." — Established — https://www.archives.gov/founding-docs/constitution-transcript — `src/archives-constitution/constitution-transcript.txt` line 233.
- **Federalist No. 74** (Hamilton), Avalon text https://avalon.law.yale.edu/18th_century/fed74.asp — `src/federalist74/fed74.txt` lines 35–36:
  - Mercy: "Humanity and good policy conspire to dictate, that the benign prerogative of pardoning should be as little as possible fettered or embarrassed."
  - Rebellion: "But the principal argument for reposing the power of pardoning in this case to the Chief Magistrate is this: in seasons of insurrection or rebellion, there are often critical moments, when a welltimed offer of pardon to the insurgents or rebels may restore the tranquillity of the commonwealth; and which, if suffered to pass unimproved, it may never be possible afterwards to recall." (Avalon prints "welltimed" without a hyphen; other editions print "well-timed.")

### C2. The cases

| Case | One line | Verbatim | Label | URL / local |
|---|---|---|---|---|
| *Ex parte Garland*, 71 U.S. (4 Wall.) 333 (Dec. Term 1866; decided 1867), 5–4 (Field; Miller, Chase, Swayne, Davis dissenting) | A pardon (to a former Confederate senator) bars Congress from excluding him from federal-court practice through a test oath | "The power thus conferred is unlimited, with the exception stated. It extends to every offence known to the law, and may be exercised at any time after its commission, either before legal proceedings are taken, or during their pendency, or after conviction and judgment. This power of the President is not subject to legislative control." (LII ¶; U.S. pin cite not verified) | Established | https://www.law.cornell.edu/supremecourt/text/71/333 — `src/garland/cornell-71us333.txt` |
| *United States v. Klein*, 80 U.S. (13 Wall.) 128 (Dec. Term 1871; 1872), Chase; Miller and Bradley dissenting | Congress cannot impair the effect of a pardon or dictate a rule of decision to courts in pending cases | "The rule prescribed is also liable to just exception as impairing the effect of a pradon [sic], and thus infringing the constitutional power of the Executive." (LII typo "pradon"; Trump v. United States quotes it as "impair[ed] the effect of a pardon") | Established | https://www.law.cornell.edu/supremecourt/text/80/128 — `src/klein/cornell-80us128.txt` line 150 |
| *Burdick v. United States*, 236 U.S. 79 (Jan. 25, 1915), 8–0 (McKenna; McReynolds not participating) | A pardon can be refused; accepting one carries guilt | "The latter carries an imputation of guilt; acceptance a confession of it." | Established | https://www.law.cornell.edu/supremecourt/text/236/79 — `src/burdick/cornell-236us79.txt` |
| *Schick v. Reed*, 419 U.S. 256 (Dec. 23, 1974), 6–3 (Burger; Marshall, Douglas, Brennan dissenting) | A President may commute a sentence on conditions (here, no parole) | "We therefore hold that the pardoning power is an enumerated power of the Constitution and that its limitations, if any, must be found in the Constitution itself." | Established | https://www.law.cornell.edu/supremecourt/text/419/256 — `src/schick/cornell-419us256.txt` |

### C3. Limits

| Limit | Basis | Label |
|---|---|---|
| Federal offences only | Text: "Offences against the United States" (no reach to state crimes) | Established (text) |
| Not impeachment | Text: "except in Cases of Impeachment" | Established (text) |
| Not future crimes | *Garland*: "at any time after its commission" | Established |
| Self-pardon | OLC, "Presidential or Legislative Pardon of the President" (Aug. 5, 1974), Mary C. Lawton, Acting AAG, 1 Supp. Op. O.L.C. 370. Headnote: "Under the fundamental rule that no one may be a judge in his own case, the President cannot pardon himself." Body: "Under the fundamental rule that no one may be a judge in his own case, it would seem that the question should be answered in the negative." The memo adds that under the 25th Amendment an Acting President "could pardon the President." No court has decided the question. | Established (OLC view); legally **Contested**/untested |

OLC source: https://www.justice.gov/olc/opinion/presidential-or-legislative-pardon-president — `src/olc-1974/pardon-president.txt` line 50; `src/olc-1974/memo.txt` lines 2, 26–28.

### C4. Landmark uses

| Date | President (party) | Act | Verbatim / key fact | Source |
|---|---|---|---|---|
| July 10, 1795 | Washington (Federalist) | Whiskey Rebellion: "a full, free, and entire pardon to all persons (excepting as is hereinafter excepted) of all treasons, misprisions of treason, and other indictable offenses against the United States committed within the fourth survey of Pennsylvania before the said 22d day of August last past" | Established | Avalon, https://avalon.law.yale.edu/18th_century/gwproc12.asp — `src/proclamations/washington-avalon-12.txt` |
| Dec. 25, 1868 | Andrew Johnson (National Union/D) | Proclamation 179, "universal amnesty": "unconditionally and without reservation, to all and to every person who, directly or indirectly, participated in the late insurrection or rebellion a full pardon and amnesty for the offense of treason against the United States or of adhering to their enemies during the late civil war" (American Presidency Project text. The Statutes at Large printing, 15 Stat. app. 711–712, punctuates differently and spells "offence"; it is saved at `src/proclamations/johnson-1868-statutes.txt`, source URL not re-established) | Established | https://www.presidency.ucsb.edu/documents/proclamation-179-granting-full-pardon-and-amnesty-for-the-offense-treason-against-the — `src/presidency/johnson-179.txt` |
| Sept. 8, 1974 | Ford (R) | **Proclamation 4311**: "do grant a full, free, and absolute pardon unto Richard Nixon for all offenses against the United States which he, Richard Nixon, has committed or may have committed or taken part in during the period from January 20, 1969 through August 9, 1974." | Established | https://www.presidency.ucsb.edu/documents/proclamation-4311-granting-pardon-richard-nixon — `src/presidency/proclamation-4311-granting-pardon-richard-nixon.txt` line 56 |
| Jan. 21, 1977 | Carter (D) | **Proclamation 4483** (42 FR 4391): "a full, complete and unconditional pardon to: (1) all persons who may have committed any offense between August 4, 1964 and March 28, 1973 in violation of the Military Selective Service Act" (violent offenses and Selective Service employees excluded) | Established | https://www.archives.gov/federal-register/codification/proclamations/04483.html — `src/proclamations/carter-4483-archives.txt` |
| Dec. 24, 1992 | G.H.W. Bush (R) | **Proclamation 6518**, Iran-Contra: pardons Elliott Abrams, Duane R. Clarridge, Alan Fiers, Clair George, Robert C. McFarlane and Caspar W. Weinberger "for all offenses charged or prosecuted by Independent Counsel Lawrence E. Walsh" | Established | https://www.presidency.ucsb.edu/documents/proclamation-6518-grant-executive-clemency — `src/presidency/proclamation-6518-grant-executive-clemency.txt` line 68 |
| Jan. 20, 2001 | Clinton (D) | Pardons fugitive Marc Rich (and Pincus Green; offenses listed include "trading with Iran in violation of trade embargo"); same day pardons half-brother Roger Clinton | Established | https://www.justice.gov/pardon/pardons-granted-president-william-j-clinton-1993-2001 — `src/doj-pardon/clinton-pardons.txt` lines 1348, 1430–1626 |
| July 10, 2020; Nov. 25, 2020; Dec. 23, 2020 | Trump (R), first term | Roger Stone commutation (July 10, 2020); Michael T. Flynn pardon (Nov. 25, 2020); Paul J. Manafort pardon (Dec. 23, 2020); also Stephen Bannon (Jan. 19, 2021) | Established | https://www.justice.gov/pardon/pardons-granted-president-donald-j-trump-2017-2021 ; https://www.justice.gov/pardon/commutations-granted-president-donald-j-trump-2017-2021 — `src/doj-pardon/trump1-*.txt` |
| Dec. 1, 2024 | Biden (D) | Hunter Biden: "For those offenses against the United States which he has committed or may have committed or taken part in during the period from January 1, 2014 through December 1, 2024 …" | Established | https://www.justice.gov/pardon/pardons-granted-president-joseph-biden-2021-2025 — `src/doj-pardon/biden-pardons.txt` line 155 |
| Dec. 12, 2024 | Biden | Commutations to **1,499** individuals; **39** pardons | Established (39 = Derived row count) | Biden commutations page (`src/doj-pardon/biden-commutations.txt` line 372); pardons page |
| Dec. 23, 2024 | Biden | **37** federal death sentences commuted | Established (Derived row count; Pew says "37 of 40") | https://www.justice.gov/pardon/commutations-granted-president-joseph-biden-2021-2025 |
| Jan. 17, 2025 | Biden | Commutations to **2,490** individuals (also 1 on Jan. 16 and 7 on Jan. 19, including Leonard Peltier) | Established | same, lines 414–430 |
| Jan. 19–20, 2025 | Biden | Preemptive pardons: Anthony S. Fauci; Mark A. Milley; "The Members of Congress who served on the Select Committee to Investigate the January 6th Attack … the staff of the Select Committee … and the police officers … who testified before the Select Committee"; family members Francis W., James B. and Sara Jones Biden, John T. Owens, Valerie Biden Owens. **The DOJ page lists all of these under "January 19, 2025"**; news widely dates the Fauci, Milley and committee grants to the morning of Jan. 20 (NEWS LEAD). | Established (DOJ list) | Biden pardons page, `src/doj-pardon/biden-pardons.txt` lines 210–273 |
| Jan. 20, 2025 | Trump (R) | **Proclamation 10887** (90 FR 8331): commutes to time served **14** named people and grants "a full, complete and unconditional pardon to all other individuals convicted of offenses related to events that occurred at or near the United States Capitol on January 6, 2021." The proclamation gives **no number** of pardons. The commonly reported ~1,500 is a NEWS LEAD and UNVERIFIED. | Established (14 = Derived count of names) | https://www.federalregister.gov/documents/2025/01/29/2025-01950/granting-pardons-and-commutation-of-sentences-for-certain-offenses-relating-to-the-events-at-or-near-the-united-states — `src/proclamations/fr-10887.txt` lines 206–232 |
| Nov. 7, 2025 | Trump | **Proclamation 10989** (90 FR 51071, Nov. 14, 2025), 2020 election: "a full, complete, and unconditional pardon to all United States citizens for conduct relating to … any slate or proposed slate of Presidential electors … in connection with the 2020 Presidential Election"; **77** people named (incl. Rudolph Giuliani, John Eastman, Kenneth Chesebro, Jeffrey Clark); "This pardon does not apply to the President of the United States, Donald J. Trump." | Established (77 = Derived count) | https://www.federalregister.gov/documents/2025/11/14/2025-19928/granting-pardons-for-certain-offenses-related-to-the-2020-presidential-election ; DOJ PDF https://www.justice.gov/pardon/media/1420861/dl?inline — `src/doj-pardon/2020-election-proclamation.txt` |
| 2025–26 notable individual grants | Ross Ulbricht (pardon, Jan. 21, 2025); Rod Blagojevich (Feb. 10, 2025); Trevor Milton (Mar. 27, 2025); Todd and Julie Chrisley, Michael Grimm, Larry Hoover (commutation) (May 28, 2025); George Santos (commutation, Oct. 17, 2025); Changpeng Zhao (Oct. 21, 2025); Juan Orlando Hernández (Dec. 1, 2025); Rep. Henry ("Enrique Roberto") Cuellar (D-Tex.) and Imelda Cuellar (Dec. 2, 2025); Wanda Vázquez Garced (Jan. 15, 2026); 59 pardons, 3 commutations and posthumous pardons of Billie Holiday and Joe Louis (Dec. 2, 2026, "Warrants Forthcoming") | Established | https://www.justice.gov/pardon/clemency-grants-president-donald-j-trump-2025-present — `src/doj-pardon/trump2-grants.txt` |

### C5. Clemency statistics by president

Sources: DOJ Office of the Pardon Attorney, "Clemency Statistics," https://www.justice.gov/pardon/clemency-statistics (fetched Dec. 7, 2026; page says "Updated January 23, 2025"; **no table for Trump's second term**) — `src/pardon-stats/clemency-statistics.tables.txt`. Pew Research Center, "Biden granted more acts of clemency than any prior president" (Feb. 7, 2025), https://www.pewresearch.org/short-reads/2025/02/07/biden-granted-more-acts-of-clemency-than-any-prior-president/ — chart `src/pew/SR_25.02.07_Clemency_1.png`.

| President | Pardons | Commutations | Other (remission/respite) | Total acts | Pew % of requests granted | Label |
|---|---|---|---|---|---|---|
| F. Roosevelt (FY1934–45) | 2,819 | 488 | 489 | 3,796 | 28% | Established (Pew); DOJ table has no total row, so DOJ sums are Derived and match Pew |
| Truman | 1,913 | 118 | 13 | 2,044 | 41% | Established |
| Carter | 534 | 29 | 3 | 566 | 22% | Established |
| Reagan | 393 | 13 | 0 | 406 | 12% | Established |
| G.H.W. Bush | 74 | 3 | 0 | 77 | 5% | Established |
| Clinton | 396 | 61 | 2 | 459 | 6% | Established |
| G.W. Bush | 189 | 11 | 0 | 200 | 2% | Established |
| Obama | 212 | 1,715 | 0 | 1,927 | 5% | Established |
| Trump, 1st term | 144 | 94 | 0 | 238 | 2% | Established |
| Biden | 80 | 4,165 | 0 | 4,245 | 29% | Established |
| Trump, 2nd term to date | **201** | **31** | — | **232** | n/a | **Derived**: sum of the dated headings on the DOJ "Clemency Grants by President Donald J. Trump (2025-Present)" page, Jan. 21, 2025 through Dec. 2, 2026 (fetched Dec. 7, 2026). Excludes two "(Amended)" entries (3 pardons on Jan. 20, 2026; 1 commutation on Oct. 1, 2025) that reissue earlier grants to the same people, and excludes both mass proclamations. 2025: 75 P + 14 C; 2026: 126 P + 17 C. |

What the counts include:
- DOJ legend: "Also excluded from this chart are individual members of a class of persons granted pardons by proclamation, such as President Carter's proclamation granting clemency to certain Vietnam era offenders, and persons granted clemency after action by President Ford's Presidential Clemency Board." So **Carter 1977 (Proclamation 4483) is not counted.** Biden's marijuana (Oct. 2022, Dec. 2023) and military (June 2024) proclamations are not counted either (Pew).
- **Trump 2025 proclamations** (10887, January 6; 10989, 2020 election) are **not in the 232**. Neither has an official headcount.
- The Ford row is in the DOJ/Pew table (382 P / 22 C / 5 other = 409), but it excludes the Presidential Clemency Board grants.

### C6. Trump v. United States, 603 U.S. 593 (July 1, 2024), 6–3

https://www.supremecourt.gov/opinions/23pdf/23-939_e2pg.pdf — `src/trump-v-us/23-939.txt`
- Pardon, slip op. 8: "The President's authority to pardon, in other words, is 'conclusive and preclusive,' 'disabling the Congress from acting upon the subject.'" — Established.
- Removal, slip op. 8: "Some of the President's other constitutional powers also fit that description. 'The President's power to remove—and thus supervise—those who wield executive power on his behalf,' for instance, 'follows from the text of Article II.'" And slip op. 20: "the President's power to remove 'executive officers of the United States whom he has appointed' may not be regulated by Congress or reviewed by the courts." — Established.

### C7. Reform proposals (119th Congress)

All texts from govinfo (introduced versions). None advanced beyond committee referral in these texts; current status not checked, because congress.gov blocks automated access.

| Measure | Sponsor (party) | Date | What it would do | URL |
|---|---|---|---|---|
| H.J.Res. 13 (constitutional amendment) | Cohen (D-Tenn.), with Johnson (D-Ga.), Levin (D-Calif.) | Jan. 9, 2025 | Bars pardons to the President, relatives "up to a third degree," administration and paid campaign staff, and offenses done at the President's direction; "Any pardon issued for a corrupt purpose shall be invalid." | https://www.govinfo.gov/content/pkg/BILLS-119hjres13ih/html/BILLS-119hjres13ih.htm |
| H.J.Res. 108 (amendment) | Morelle (D-N.Y.) and many Democratic cosponsors | July 22, 2025 | No criminal immunity for official acts; "the President may not grant a pardon to himself or herself" | https://www.govinfo.gov/content/pkg/BILLS-119hjres108ih/html/BILLS-119hjres108ih.htm |
| H.J.Res. 135 (amendment) — **bipartisan** | Olszewski (D-Md.) and Bacon (R-Neb.) | Dec. 18, 2025 | Pardons reported to Congress within 3 days; Congress may nullify by two-thirds of both Houses; pardons take effect after 90 days | https://www.govinfo.gov/content/pkg/BILLS-119hjres135ih/html/BILLS-119hjres135ih.htm |
| Abuse of the Pardon Prevention Act of 2026, S. 5256 | Cortez Masto (D-Nev.), with Schiff, Blumenthal, Hirono | Aug. 5, 2026 | Increased oversight of certain pardons; clarifies that bribery laws apply to pardons and commutations | https://www.govinfo.gov/content/pkg/BILLS-119s5256is/html/BILLS-119s5256is.htm |
| Same, H.R. 11003 | Levin (D-Calif.) and 12 Democratic cosponsors | Nov. 11, 2026 | Same | https://www.govinfo.gov/content/pkg/BILLS-119hr11003ih/html/BILLS-119hr11003ih.htm |

Local: `src/pardon-reform/`. Neutrality note: the 119th Congress proposals are mostly Democratic. H.J.Res. 135 has a Republican cosponsor. Earlier Abuse of the Pardon Prevention Act versions (115th–117th Congresses) are a NEWS LEAD only and were not verified.

---

## D. What the Administrative State pack already teaches, and what is now out of date

Files: `bettercitizen-content/packs/the-administrative-state/lessons/02-the-constitutional-fight.mdx` and `03-the-accountability-debate.mdx` (read only, not edited).

**Already taught (still accurate):** Myers → Humphrey's → Morrison (with Scalia's "wolf") → Free Enterprise → Seila → Collins → Wilcox (including the Fed carve-out quote and Kagan's "bespoke" line, which is verified in `src/wilcox/24a966_1b8e.txt` line 371). Also Lucia, Jarkesy, the cert grant in Slaughter (Sept. 22, 2025, verified on the docket), and argument (Dec. 8, 2025). Lesson 03 covers Pendleton, Schedule F/Policy-Career, the Feb. 2026 rule and the June 3, 2026 EO, plus the unitary-executive vs. nondelegation tension. That tension is exactly what Gorsuch's Slaughter concurrence now writes about.

**Out of date (written "as of mid-June 2026"):**

| Location | Statement | Correction |
|---|---|---|
| L02 frontmatter, source for *Trump v. Slaughter* | "Pending as of mid-June 2026"; URL points to stay order `25a264_o759.pdf` | Decided June 29, 2026, 609 U.S. 422; cite https://www.supremecourt.gov/opinions/25pdf/609us2r62_g314.pdf |
| L02 intro (line 87) | "awaiting the Court's decision in *Trump v. Slaughter*" | Decided; Humphrey's overruled |
| L02 "Front three" (line 131) | "***Humphrey's Executor* has not been overruled.**" | Overruled ("If anything more is left of Humphrey's, we overrule it.") |
| L02 line 131 | "every contested removal has been allowed to stand pending decision" | Inaccurate even in June 2026: the Court deferred the Cook stay (Oct. 1, 2025) and Cook stayed in office. It then denied the stay on June 29, 2026. |
| L02 Timeline, last event | "Undecided as of mid-June 2026" | Add June 29, 2026 (Slaughter 6–3; Cook 5–4) and Oct. 19, 2026 (Wilcox cert denied) |
| L02 "What this lesson does not settle" | Slaughter "will land weeks after"; asks what it will say about the Fed | Answered: Slaughter Part III-B reserves the Fed and non-Article III courts; Cook says Fed governors' protection is constitutional (fn. 6 limits it to the current structure and powers) |
| L02 objective 4 | "state Humphrey's Executor's precise status as of mid-2026" | Reword: overruled June 29, 2026; open questions are inferior officers, ALJs/non-Article III judges, civil service |
| L03 Constitutionalist perspective | "vindicated in Seila Law and likely in Slaughter" | "and in Slaughter (2026)" |
| L03 unitary-executive paragraph (line 88) | "the pending *Slaughter* case" | Decided |
| L03 reform table, removal row | "Trump v. Slaughter argued Dec 2025; pending" | Decided June 29, 2026 |
| L03 reform table, Schedule P/C row; frontmatter EO source | "~8,000 transfers"; "roughly 8,000 employees in more than 4,800 positions" | Not verifiable from the Federal Register text of EO 14410 (appendix is images). Cite 91 FR 34893 and label the 8,000 figure as the White House's. OPM's rule estimate is ~50,000 positions. Litigation is still pending with no ruling found (NEWS LEAD). |
| L03 closing | "Within weeks of this writing, *Trump v. Slaughter* will say which theory owns the removal question" | It has: the unitary reading won on removal. Gorsuch's concurrence turns to the nondelegation strand, matching the lesson's own prediction. |

Possibly also stale (not my area, flag only): L03's "record 22 kills signed in 2025" (CRA) and REINS status as of mid-2026.
