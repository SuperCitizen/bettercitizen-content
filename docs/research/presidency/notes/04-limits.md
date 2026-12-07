# 04 — Limits on the president: Congress, courts, elections and opinion

Compiled Dec. 7, 2026. Scope: impeachment, oversight, war powers; judicial review, privilege, immunity, compliance; elections, midterms, approval, the "megaphone," public attitudes.

**Conventions**
- `SRC` = `/private/tmp/claude-501/s/008298172571/scratchpad/src` (all local paths below are under it).
- Labels: **Established** (stated in the cited primary source) · **Derived** (arithmetic shown) · **Estimate** · **Contested** · **UNVERIFIED** · **PARAPHRASE ONLY** · **NEWS LEAD** (non-official source, used only where the rules allow).
- Quotations are copied from the saved file. Line-break hyphens from PDF text extraction (e.g. "preclu-sive") are rejoined; nothing else is changed.
- URL checks (`curl -sIL -A 'Mozilla/5.0' URL | head -1`) were run on Dec. 7, 2026. All cited URLs returned 200 except where noted. **clerk.house.gov returns 405 to HEAD requests but 200 to GET** (every Clerk URL below was fetched by GET). **constitution.congress.gov returns 403** (Cloudflare), so the Constitution is cited from archives.gov.
- Where a saved file was compared byte-for-byte with its URL (`cmp`), it is marked "file = URL".

---

## A. Congress

### A1. Constitutional text (Established)

Source: National Archives transcript, https://www.archives.gov/founding-docs/constitution-transcript (file = URL). Local: `SRC/constitution/archives-transcript.txt`.

| Clause | Verbatim text |
|---|---|
| Art. II, §4 | "The President, Vice President and all civil Officers of the United States, shall be removed from Office on Impeachment for, and Conviction of, Treason, Bribery, or other high Crimes and Misdemeanors." |
| Art. I, §2, cl. 5 | "The House of Representatives shall chuse their Speaker and other Officers; and shall have the sole Power of Impeachment." |
| Art. I, §3, cl. 6 | "The Senate shall have the sole Power to try all Impeachments. When sitting for that Purpose, they shall be on Oath or Affirmation. When the President of the United States is tried, the Chief Justice shall preside: And no Person shall be convicted without the Concurrence of two thirds of the Members present." |
| Art. I, §3, cl. 7 | "Judgment in Cases of Impeachment shall not extend further than to removal from Office, and disqualification to hold and enjoy any Office of honor, Trust or Profit under the United States: but the Party convicted shall nevertheless be liable and subject to Indictment, Trial, Judgment and Punishment, according to Law." |

**Federalist No. 65** (Hamilton, *New York Packet*, Mar. 7, 1788). Avalon: https://avalon.law.yale.edu/18th_century/fed65.asp (file = URL). Local: `SRC/fed65/fed65.txt`, 2nd paragraph (the one beginning "A well-constituted court for the trial of impeachments"):
> "The subjects of its jurisdiction are those offenses which proceed from the misconduct of public men, or, in other words, from the abuse or violation of some public trust. They are of a nature which may with peculiar propriety be denominated POLITICAL, as they relate chiefly to injuries done immediately to the society itself."

Same paragraph:
> "…in such cases there will always be the greatest danger that the decision will be regulated more by the comparative strength of parties, than by the real demonstrations of innocence or guilt."

### A2. Presidential impeachments: the full record

No president has been convicted (Established). Sources: Senate list https://www.senate.gov/about/powers-procedures/impeachment/impeachment-list.htm (file = URL; `SRC/senate-impeach/list.txt`) and House list https://history.house.gov/Institution/Impeachment/Impeachment-List/ (file = URL; `SRC/house-impeach/list.txt`). Both pages were fetched Dec. 7, 2026, and both end with Mayorkas (2024). **No impeachment of any officer, president, judge or cabinet member, was voted by the House in 2025–26** (Established as of Dec. 7, 2026).

| President (party) | House | Senate verdict (2/3 of those present needed) | Source / local file |
|---|---|---|---|
| Andrew Johnson | Feb. 24, 1868: **126–47** to impeach | May 16, 1868 (Art. 11) and May 26, 1868 (Arts. 2, 3): **35 guilty–19 not guilty** each. Derived: 2/3 of 54 = 36, so conviction fell one vote short. | Senate, "Impeachment Trial of President Andrew Johnson, 1868", https://www.senate.gov/about/powers-procedures/impeachment/impeachment-johnson.htm; `SRC/senate-impeach/johnson.txt` (saved twice; `SRC/senate-johnson/` holds a near-identical copy) |
| Richard Nixon (R) | Not impeached. House Judiciary Committee adopted three articles: **Art. I (obstruction), July 27, 1974, 27–11; Art. II (abuse of power), July 29, 28–10; Art. III (defying committee subpoenas), July 30, 21–17.** Two other proposed articles (Cambodia bombing; taxes/emoluments) failed July 30, each **26–12**. Resigned **Aug. 9, 1974**. On Aug. 20, 1974 the House accepted the committee report (H.Res. 1333) **412–3** (19 not voting). Ford pardon: Proclamation 4311, **Sept. 8, 1974**. | none | Deschler's Precedents vol. 3, ch. 14, §15 (pp. 2177–78, 2184, 2188, 2191), https://www.govinfo.gov/content/pkg/GPO-HPREC-DESCHLERS-V3/html/GPO-HPREC-DESCHLERS-V3-5-5-2.htm (file = URL); `SRC/nixon-impeach/deschlers-v3-ch14-s15.txt` |
| Bill Clinton (D) | Dec. 19, 1998 (H.Res. 611): **Art. I 228–206 adopted; Art. II 205–229 failed; Art. III 221–212 adopted; Art. IV 148–285 failed** (Clerk rolls 543–546). The adopted articles charged "lying under oath to a federal grand jury and obstruction of justice" (House list). The subjects of the failed Arts. II and IV are not in the saved files. | Feb. 12, 1999: **perjury article 45–55; obstruction article 50–50.** Not guilty. Derived: 67 of 100 needed. | https://clerk.house.gov/evs/1998/roll543.xml (file = URL), roll544–546.xml; Senate votes 17 and 18, https://www.senate.gov/legislative/LIS/roll_call_votes/vote1061/vote_106_1_00017.htm and `…00018.htm`; `SRC/house-votes/1998-roll54[3-6].xml`, `SRC/senate-votes/106-1-01[78].txt` |
| Donald Trump (R), 1st | Dec. 18, 2019 (H.Res. 755): **Art. I (abuse of power) 230–197–1 present; Art. II (obstruction of Congress) 229–198–1 present** (rolls 695, 696). No Republican voted yea. | Feb. 5, 2020: **Art. I 48–52; Art. II 47–53.** Not guilty. | https://clerk.house.gov/evs/2019/roll695.xml, roll696.xml (file = URL); Senate votes 33 and 34 (`vote1162/vote_116_2_00033.htm`, `…00034.htm`); `SRC/house-votes/2019-roll69[56].xml`, `SRC/senate-votes/116-2-03[34].txt` |
| Donald Trump (R), 2nd | Jan. 13, 2021 (H.Res. 24, incitement of insurrection): **232–197**, including 10 Republican yeas (roll 17) | Feb. 13, 2021, after he had left office: **57 guilty–43 not guilty.** Derived: 67 needed, 10 short. | https://clerk.house.gov/evs/2021/roll017.xml (file = URL); Senate vote 59 (`vote1171/vote_117_1_00059.htm`); `SRC/house-votes/2021-roll017.xml`, `SRC/senate-votes/117-1-059.txt` |

Note (minor source discrepancy): the Senate *list* page gives Johnson's final action as "May 15/26, 1868", but the Senate's own Johnson trial page says May 16, and so does every other source. Use **May 16**.

**Removals ever ordered by the Senate (context, Established):** 8, all federal judges: Pickering 1804, Humphreys 1862, Archbald 1913, Ritter 1936, Claiborne 1986, Hastings 1989, W. Nixon 1989, Porteous 2010 (Senate list). Cabinet officers impeached: Belknap (1876, acquitted) and Mayorkas (impeached Feb. 13, 2024; Senate dismissed the articles Apr. 17, 2024 "as unconstitutional") (House and Senate lists).

### A2b. Impeachment floor votes, 2023–2026, with matched earlier cases (both parties)

All are from Clerk roll-call XML at `https://clerk.house.gov/evs/<year>/roll<NNN>.xml` (each saved file = URL). Human-readable pages are at `https://clerk.house.gov/Votes/<year><NNN>` (GET 200). Sponsors come from the introduced bill text on govinfo (each URL returned 200).

| Date | Measure (sponsor) | Target | House action | Tally (party split) | Local |
|---|---|---|---|---|---|
| June 24, 2025 | H.Res. 537 (Al Green, D-TX) | Trump | **Tabled** | **344–79**; R 216–0; D 128–79 | `SRC/house-votes/2025-roll175.xml` |
| Dec. 11, 2025 | H.Res. 939 (Green) | Trump | **Tabled** | **237–140, 47 present**; R 214–0; D 23–140, 47 present | `SRC/house-votes/2025-roll322.xml` |
| Sept. 15, 2026 | H.Res. 1486 (Green), introduced Aug. 24, 2026 (congress.gov API) | Trump | **Tabled** | **232–147, 47 present**; R 213–0, 1 present; D 18–147, 46 present; I 1–0 | `SRC/house-votes/2026-roll298.xml` |
| Nov. 10, 2026 | H.Res. 1655 (Thomas Massie, **R-KY**) | Defense Sec. Pete Hegseth | **Referred** to Judiciary (motion to refer) | **211–204**; R 210–1; D 0–203; I 1–0 | `SRC/house-votes/2026-roll317.xml`; text `SRC/govinfo-bills/BILLS-119hres1655ih.htm` |
| *Matched earlier cases* | | | | | |
| June 11, 2008 | H.Res. 1258 (Dennis Kucinich, D-OH) | G.W. Bush (R) | Referred (motion to refer) | 251–166 | `SRC/house-votes/2008-roll401.xml` |
| Dec. 6, 2017 | H.Res. 646 (Al Green) | Trump | Tabled | 364–58–4 present | `SRC/house-votes/2017-roll658.xml` |
| Jan. 19, 2018 | H.Res. 705 (Al Green) | Trump | Tabled | 355–66–3 present | `SRC/house-votes/2018-roll035.xml` |
| July 17, 2019 | H.Res. 498 (Green) | Trump | Tabled | 332–95–1 present | `SRC/house-votes/2019-roll483.xml` |
| June 22, 2023 | H.Res. 529, a rule sending H.Res. 503 (Lauren Boebert, R-CO) to committees | Biden (D) | Adopted (so H.Res. 503 went to committee) | 219–208, party line | `SRC/house-votes/2023-roll285.xml` |
| Dec. 13, 2023 | H.Res. 918 (formalized Biden impeachment inquiry) | Biden (D) | Adopted | 221–212, party line | `SRC/house-votes/2023-roll720.xml` |

Govinfo text URLs: `https://www.govinfo.gov/link/bills/119/hres/537?bill-version=ih&link-type=html`; `https://www.govinfo.gov/content/pkg/BILLS-119hres939ih/html/BILLS-119hres939ih.htm`; `…BILLS-119hres1486ih…`; `…BILLS-119hres1655ih…`; `…BILLS-118hres503ih…`; earlier ones via the `/link/bills/` pattern. Local: `SRC/govinfo-bills/`.

Scan method (so absence claims are checkable): I fetched the header of every House roll call (2025: roll 1–362; 2026: roll 1–339, the last dated Dec. 3, 2026) into `SRC/house-votes/hdr-2025/` and `hdr-2026/`, then filtered on "Impeach / War Powers / contempt". **No judge impeachment reached a House floor vote in 2025–26.**

**What the other saved 2023–2024 Clerk files are:** roll 277 (2023), June 21, 2023, H.J.Res. 45 veto override (student-loan rule), **failed 221–206** (an override attempt against Biden); roll 717 (2023), H.R. 357 passage, not relevant; roll 254 (2024), Greene amendment No. 22 to H.R. 8070 (NDAA), not relevant; roll 260 (2024), Garland contempt (see A3).

### A3. Oversight

- **McGrain v. Daugherty, 273 U.S. 135 (Jan. 17, 1927):** 8–0. Van Devanter wrote for the Court; Stone did not participate (Derived from the lineup; no separate opinions appear in the LII text). Holding: each House may compel testimony in aid of legislating. Verbatim, at 174: "We are of opinion that the power of inquiry-with process to enforce it-is an essential and appropriate auxiliary to the legislative function." (LII renders the em-dashes as hyphens.) https://www.law.cornell.edu/supremecourt/text/273/135 (file = URL); `SRC/mcgrain/273us135-lii.txt`. Established.
- **Trump v. Mazars USA, LLP, 591 U.S. 848 (July 9, 2020):** **7–2.** Roberts wrote for the Court, joined by Ginsburg, Breyer, Sotomayor, Kagan, Gorsuch and Kavanaugh; Thomas and Alito dissented. Holding (syllabus): neither side's test was adequate. A congressional subpoena for a president's *personal* information must be weighed with "special considerations": (1) whether the legislative purpose warrants involving the President and his papers, (2) whether the subpoena is no broader than reasonably necessary, (3) the evidence Congress offers of its legislative purpose, and (4) the burden on the President. The judgments were vacated and remanded. Verbatim, slip op. at 11: "Without information, Congress would be shooting in the dark, unable to legislate “wisely or effectively.”" https://www.supremecourt.gov/opinions/19pdf/19-715_febh.pdf (file = URL); `SRC/mazars/19-715.txt`. (The 591 U.S. 848 cite is the user's; the slip shows "591 U.S. ___".)
- **House contempt votes against attorneys general, both parties** (Clerk XML, each file = URL):

| Date | Administration | Measure | Tally | Local |
|---|---|---|---|---|
| June 28, 2012 | Obama (D) | H.Res. 711: AG **Eric Holder** in contempt (Oversight subpoena) | **255–67–1 present** (R 238–2; D 17–65; 108 D not voting) | `SRC/house-votes/2012-roll441.xml` |
| June 28, 2012 | Obama (D) | H.Res. 706: authorizes Oversight to go to court to enforce the subpoenas | 258–95–5 present | `SRC/house-votes/2012-roll442.xml` |
| June 11, 2019 | Trump (R) | H.Res. 430: authorizes Judiciary to go to court to enforce subpoenas | 229–191 (party line) | `SRC/house-votes/2019-roll247.xml` |
| July 17, 2019 | Trump (R) | H.Res. 497: AG **William Barr** and Commerce Sec. **Wilbur Ross** in contempt | **230–198** (D 229–4; R 0–194; I 1–0) | `SRC/house-votes/2019-roll489.xml` |
| June 12, 2024 | Biden (D) | H.Res. 1292: AG **Merrick Garland** in contempt (Judiciary subpoena) | **216–207** (R 216–1; D 0–206) | `SRC/house-votes/2024-roll260.xml` |

  Whether DOJ prosecuted any of these referrals: **UNVERIFIED** (not researched here).

### A4. War powers

- **War Powers Resolution (Pub. L. 93-148), Nov. 7, 1973:** passed over Nixon's veto. The House and Senate both record re-passage on "November 7, 1973", noting the joint resolution had been "returned by the President of the United States with his objections". §5(b): the President "shall terminate any use of United States Armed Forces" within "sixty calendar days" after a §4(a)(1) report is submitted or required, unless Congress declares war, specifically authorizes, or extends the period; the period can be extended by "not more than an additional thirty days" for unavoidable military necessity. §5(c): forces "shall be removed by the President if the Congress so directs by concurrent resolution." Avalon: https://avalon.law.yale.edu/20th_century/warpower.asp (file = URL); `SRC/war-powers/avalon-warpower.txt`. Established.
- **Is the §5(c) concurrent resolution binding?** **Contested.** CRS (R42699, updated Mar. 8, 2019, p. 7): "Since Section 5(c) requires forces to be removed by the President if Congress so directs by a concurrent resolution, it is constitutionally suspect under the reasoning applied by the Court [in INS v. Chadha]." https://www.congress.gov/crs_external_products/R/PDF/R42699/R42699.17.pdf (200); `SRC/crs-r42699/R42699.17.txt`. (Bracketed words are mine.)

**2026: the Iran hostilities and war-powers votes** (Established from official rolls). Matched other-party cases follow the table.

| Date | Chamber / measure | Result | Source / local |
|---|---|---|---|
| Mar. 5, 2026 | House, H.Con.Res. 38 (Iran, §5(c)) | Failed 212–219 | `SRC/house-votes/2026-roll085.xml` |
| Apr. 16, 2026 | House, H.Con.Res. 40 | Failed 213–214–1 present | `…/2026-roll114.xml` |
| May 14, 2026 | House, H.Con.Res. 75 | Failed 212–212 | `…/2026-roll170.xml` |
| **June 3, 2026** | House, **H.Con.Res. 86** | **Adopted 215–208** (R 4–207; D 211–0) | `…/2026-roll199.xml` |
| **June 23, 2026** | Senate, **H.Con.Res. 86** | **Agreed to 50–48** (Senate vote 184). The concurrent resolution thus passed both chambers. | https://www.senate.gov/legislative/LIS/roll_call_votes/vote1192/vote_119_2_00184.htm; `SRC/senate-votes/119-2-184.txt` |
| July 23, 2026 | House, H.Con.Res. 89 | Adopted 214–208 | `…/2026-roll282.xml` |
| Sept. 15, 2026 | House, H.Con.Res. 93 | Adopted 220–204 (7 R yeas) | `…/2026-roll307.xml` |
| Sept. 24, 2026 | Senate, H.Con.Res. 89 | Rejected 49–50 (vote 244) | `SRC/senate-votes/119-2-244.txt` |
| Nov. 19, 2026 | Senate, H.Con.Res. 93 | Rejected 48–51 (vote 269), the first war-powers vote after the midterms | `SRC/senate-votes/119-2-269.txt` |
| Mar. 4–July 30, 2026 | Senate, 13 roll calls on Iran joint resolutions (discharge, proceed, privilege) | Every one went against the measure's sponsors except the May 19 discharge of S.J.Res. 185 (50–47); its motion to proceed then failed 47–50 on June 24 | Senate vote list https://www.senate.gov/legislative/LIS/roll_call_lists/vote_menu_119_2.xml; `SRC/senate-votes/vote_menu_119_2.xml` |
| Dec. 17, 2025 / Jan. 22, 2026 | House, Venezuela / Western Hemisphere §5(c) resolutions (H.Con.Res. 61, 64, 68) | Failed 210–216, 211–213 and 215–215 | `SRC/house-votes/2025-roll34[56].xml`, `2026-roll048.xml` |
| Jan. 8 / Jan. 14, 2026 | Senate, S.J.Res. 98 (Venezuela) | Discharged 52–47; then a point of order against its privileged status was sustained, with a recorded 50–50 tally | same Senate vote list |

Administration position (Established as the Administration's claim): OMB Statement of Administration Policy, June 23, 2026 (Senate):
> "Although concurrent resolutions such as H. Con. Res. 86 lack the force of law and should be deemed unconstitutional legislative vetoes under controlling Supreme Court precedent, I.N.S. v. Chadha, 462 U.S. 919 (1983), it is nevertheless important to highlight its many deficiencies."

The same SAP asserts that "hostilities that began on February 28, 2026, terminated with the ceasefire ordered by the President on April 7, 2026" and that a U.S.–Iran memorandum was signed June 17, 2026. These are the Administration's characterizations. https://www.whitehouse.gov/wp-content/uploads/2026/06/SAP-Senate-HCR86.pdf (200); `SRC/war-powers-2026/SAP-Senate-HCR86.txt`.

**Matched earlier uses (both parties):**
- **Obama (D), Libya, June 24, 2011.** The House rejected H.J.Res. 68, authorizing limited use of force in Libya, **123–295** (D 115–70; R 8–225), and rejected H.R. 2278, limiting funds, **180–238**. https://clerk.house.gov/evs/2011/roll493.xml, roll494.xml; `SRC/house-votes/2011-roll49[34].xml`.
- **Trump (R), 1st term.** S.J.Res. 7 (Yemen) passed the Senate 54–46 (Mar. 13, 2019); veto override failed **53–45** (May 2, 2019). S.J.Res. 68 (Iran) passed 55–45 (Feb. 13, 2020); veto override failed **49–44** (May 7, 2020). Senate vote lists `vote_menu_116_1.xml` and `vote_menu_116_2.xml` (200); `SRC/senate-votes/`. The vetoes themselves are evidenced by the override questions; the veto dates are UNVERIFIED here.

---

## B. Courts

### B1. Marbury v. Madison, 5 U.S. (1 Cranch) 137 (February Term 1803)
Marshall, C.J. The Court held §13 of the Judiciary Act of 1789 unconstitutional insofar as it enlarged the Court's original jurisdiction, establishing judicial review. Verbatim (at 177): "It is emphatically the province and duty of the judicial department to say what the law is." https://www.law.cornell.edu/supremecourt/text/5/137 (file = URL); `SRC/marbury/5us137-lii.txt`. Established. (Exact decision date, Feb. 24, 1803: not shown in the saved text, so UNVERIFIED here.)

### B2. United States v. Nixon, 418 U.S. 683 (decided July 24, 1974)
- **Vote 8–0.** Burger, C.J., wrote; "Mr. Justice REHNQUIST took no part in the consideration or decision of these cases." Holding: a presumptive privilege exists, but a generalized claim yields to a specific need for evidence in a criminal trial; the subpoena for the tapes was upheld. Resignation followed on Aug. 9, 1974 (A2). Established.
- At 708: "The privilege is fundamental to the operation of Government and inextricably rooted in the separation of powers under the Constitution."
- At 713: "The generalized assertion of privilege must yield to the demonstrated, specific need for evidence in a pending criminal trial."
- Text: https://www.law.cornell.edu/supremecourt/text/418/683 (file = URL), `SRC/us-v-nixon/418us683-lii.txt`. The page numbers come from the official U.S. Reports scan, `SRC/us-v-nixon/usrep418683.txt` (Library of Congress copy; its source URL was not recorded and is not cited).

### B3. Civil immunity and subpoenas

| Case | Vote / date | Holding | Verbatim (pin) | URL / local |
|---|---|---|---|---|
| **Nixon v. Fitzgerald**, 457 U.S. 731 | **5–4**, June 24, 1982. Powell, joined by Burger, Rehnquist, Stevens, O'Connor; White and Blackmun dissented (with Brennan and Marshall) | A former president has absolute immunity from civil damages for official acts | At 756: "In view of the special nature of the President's constitutional office and functions, we think it appropriate to recognize absolute Presidential immunity from damages liability for acts within the "outer perimeter" of his official responsibility." | https://www.law.cornell.edu/supremecourt/text/457/731 (file = URL); `SRC/nixon-v-fitzgerald/457us731-lii.txt`; page from `usrep457731.txt` (Derived by page-header count) |
| **Clinton v. Jones**, 520 U.S. 681 | **9–0** in the judgment, May 27, 1997. Stevens for eight; Breyer concurred in the judgment | No temporary immunity from civil suits over *unofficial*, pre-presidency conduct | At 694: "But we have never suggested that the President, or any other official, has an immunity that extends beyond the scope of any action taken in an official capacity." | https://www.law.cornell.edu/supremecourt/text/520/681 (file = URL); `SRC/clinton-v-jones/usrep520681.txt` (page Derived from headers) |
| **Trump v. Vance**, 591 U.S. 786 | **7–2**, July 9, 2020. Roberts, joined by Ginsburg, Breyer, Sotomayor, Kagan; Kavanaugh and Gorsuch concurred in the judgment; Thomas and Alito dissented | A sitting president has no absolute immunity from a state criminal subpoena for private papers, and the prosecutor need not meet a heightened-need standard | Slip op. at 1: "In our judicial system, “the public has a right to every man’s evidence.” Since the earliest days of the Republic, “every man” has included the President of the United States." (footnote marker omitted) | https://www.supremecourt.gov/opinions/19pdf/19-635_o7jq.pdf (file = URL); `SRC/trump-v-vance/19-635.txt` |

### B4. Trump v. United States, 603 U.S. 593 (decided July 1, 2024), No. 23-939
Slip opinion: https://www.supremecourt.gov/opinions/23pdf/23-939_e2pg.pdf (file = URL). Local: `SRC/trump-v-us/23-939.txt`.

- **Vote 6–3.** Roberts wrote, joined in full by Thomas, Alito, Gorsuch and Kavanaugh. **Barrett joined "except as to Part III–C"** (the evidence rule). Thomas concurred; Barrett concurred in part; Sotomayor dissented, joined by Kagan and Jackson; Jackson also dissented separately. Derived: Part III–C commands 5 votes, and on that issue Barrett sides with the dissent (Barrett op. at 5–6).
- **Three-tier holding (Syllabus, p. 1, verbatim):** "Under our constitutional structure of separated powers, the nature of Presidential power entitles a former President to absolute immunity from criminal prosecution for actions within his conclusive and preclusive constitutional authority. And he is entitled to at least presumptive immunity from prosecution for all his official acts. There is no immunity for unofficial acts."
- Quotations from the Opinion of the Court, all verbatim:
  - p. 8: "Congress cannot act on, and courts cannot examine, the President’s actions on subjects within his “conclusive and preclusive” constitutional authority."
  - p. 9: "We thus conclude that the President is absolutely immune from criminal prosecution for conduct within his exclusive sphere of constitutional authority."
  - p. 14 (presumptive-immunity standard): "At a minimum, the President must therefore be immune from prosecution for an official act unless the Government can show that applying a criminal prohibition to that act would pose no “dangers of intrusion on the authority and functions of the Executive Branch.”"
  - p. 18 (no motive inquiry): "In dividing official from unofficial conduct, courts may not inquire into the President’s motives."
  - p. 31 (evidence rule, Part III–C): "It would permit a prosecutor to do indirectly what he cannot do directly—invite the jury to examine acts for which a President is immune from prosecution to nonetheless prove his liability on any charge."
  - p. 32 n.3: "What the prosecutor may not do, however, is admit testimony or private records of the President or his advisers probing the official act itself."
  - p. 42: "The President enjoys no immunity for his unofficial acts, and not everything the President does is official. The President is not above the law."
- **Sotomayor, J., dissenting, p. 30:** "In every use of official power, the President is now a king above the law."
- **Jackson, J., dissenting, p. 21:** "In short, America has traditionally relied on the law to keep its Presidents in line."
- **Barrett, J., concurring in part.** p. 5: "I do not join Part III–C, however, which holds that the Constitution limits the introduction of protected conduct as evidence in a criminal prosecution of a President, beyond the limits afforded by executive privilege." p. 6: "The Constitution does not require blinding juries to the circumstances surrounding conduct for which Presidents can be held liable."

### B5. What happened next

**Federal election case dismissed.** On Nov. 25, 2024 the Special Counsel moved to dismiss, and "The district court granted the motion the same day." The dismissal was without prejudice and was required "before Mr. Trump takes office." Smith Final Report, Vol. 1 (Jan. 7, 2025), pp. 136–137. Intro, p. 1: "…on November 25, 2024, the Special Counsel moved to dismiss the case against Mr. Trump because of the Department of Justice's longstanding position that the Constitution forbids the federal indictment and prosecution of a sitting President." The report also states that, but for the election, "the admissible evidence was sufficient to obtain and sustain a conviction at trial" (p. 137). That is the prosecutor's assessment and is Contested by the defense. https://www.justice.gov/storage/Report-of-Special-Counsel-Smith-Volume-1-January-2025.pdf (file = URL); `SRC/smith-report/smith-report-vol1.txt`. Established (as DOJ's stated reason).

**The OLC position:**
- **Sept. 24, 1973** (Robert G. Dixon Jr., OLC), memo p. 32 (PDF p. 33): "In the second part we concluded that by virtue of his unique position under the Constitution the President cannot be the object of criminal proceedings while he is in office." https://www.justice.gov/d9/pages/attachments/2022/09/02/la_19730924_amenability_of_the_president_vice_president_and_other_civil_officers_to_federal_criminal_prosecution_while_in_office_0.pdf (200); `SRC/olc-1973/olc-1973-09-24-amenability.txt` (OCR).
- **Oct. 16, 2000** (Randolph D. Moss), 24 Op. O.L.C. 222. At 222: "We believe that the conclusion reached by the Department in 1973 still represents the best interpretation of the Constitution." At 260: "Our view remains that a sitting President is constitutionally immune from indictment and criminal prosecution." PDF https://www.justice.gov/file/146241-0/dl (file = URL); landing page https://www.justice.gov/olc/opinion/sitting-president%E2%80%99s-amenability-indictment-and-criminal-prosecution (200); `SRC/olc/olc-2000-sitting-president.txt`.
- No court has ruled on the question; the 2000 opinion says "No court has addressed this question directly" (p. 260). Contested as constitutional doctrine; Established as executive-branch policy.

**New York case:**
- Jury verdict **May 30, 2024**, "guilty on each of the thirty-four counts." On **Jan. 10, 2025** the trial court "sentenced Trump to an unconditional discharge. Trump became President ten days later." Source: 2d Cir., *People v. Trump*, No. 24-2299 (decided Nov. 6, 2025), slip op. pp. 10, 12. https://storage.courtlistener.com/recap/gov.uscourts.nysd.598311/gov.uscourts.nysd.598311.56.0.pdf (200; certified copy filed as S.D.N.Y. ECF 56); `SRC/ny-case/nysd-23cv3773-56.txt`. Established.
- **Supreme Court, Jan. 9, 2025, No. 24A666 (stay denied, 5–4).** "The application for stay … is denied for, inter alia, the following reasons. First, the alleged evidentiary violations at President-Elect Trump’s state-court trial can be addressed in the ordinary course on appeal. Second, the burden that sentencing will impose on the President-Elect’s responsibilities is relatively insubstantial in light of the trial court’s stated intent to impose a sentence of “unconditional discharge” after a brief virtual hearing." Thomas, Alito, Gorsuch and Kavanaugh "would grant the application." https://www.supremecourt.gov/orders/courtorders/010925zr_2d8f.pdf (file = URL); `SRC/ny-case/scotus-24A666-order.txt`.

**Immunity-based challenges, status as of Dec. 7, 2026:**

| Matter | Status | Source |
|---|---|---|
| NY conviction: federal-removal route | 2d Cir. (Lohier, Carney, Pérez), **Nov. 6, 2025**: vacated the denial of leave to file a second removal notice and remanded. The District Court had not considered "whether certain evidence admitted during the state court trial relates to immunized official acts" (slip op. p. 2). On remand, **Aug. 28, 2026**, Judge Hellerstein again denied leave ("He has failed to show good cause and diligence", p. 35; he found the conduct private), and Trump appealed the same day (ECF 94). | ECF 56 (above); ECF 93 https://storage.courtlistener.com/recap/gov.uscourts.nysd.598311/gov.uscourts.nysd.598311.93.0.pdf (200); `SRC/ny-case/nysd-23cv3773-93.txt`, `…-94.txt` |
| Same, latest | **NEWS LEAD:** on **Nov. 23, 2026** a 2d Cir. panel reportedly held that Hellerstein "erred in holding that removal is categorically unavailable" after conviction, and sent the case back. Judge Hellerstein reportedly died in Oct. 2026, and the case reportedly went to Judge Lewis Liman. The state appeal in the Appellate Division, First Dept., was argued Nov. 2026 (reported). **UNVERIFIED:** the order itself was not found on CourtListener or the S.D.N.Y. docket mirror (entries checked through 94). | PBS/AP https://www.pbs.org/newshour/politics/federal-appeals-court-gives-president-donald-trump-a-path-to-erasing-hush-money-conviction; Law.com (NYLJ) Nov. 23, 2026 |
| **No. 26-141, *President Donald J. Trump v. E. Jean Carroll*** (with No. 26-142, *United States v. Carroll*) | Petition docketed July 30, 2026 (filed July 28) from 2d Cir. No. 24-644 (decided Sept. 8, 2025; rehearing en banc denied Apr. 29, 2026). It seeks review of the **$83.3 million** defamation judgment ($18.3M compensatory + $65M punitive; petition p. 9) over statements Trump made in 2019 while President. **QP 2 (verbatim):** "Whether a sitting President’s public statements defending his fitness for office by denying allegations of wrongdoing, made from the White House in response to press inquiries, are official acts protected by Presidential immunity under Trump v. United States, 603 U.S. 593 (2024)." QP 1 asks whether presidential immunity can be waived without an express renunciation; QP 3 concerns Westfall Act substitution. Brief in opposition filed Oct. 30, 2026; reply Nov. 16. Distributed for the Dec. 4 conference, then **"DISTRIBUTED for Conference of 12/11/2026"** (docket entry Dec. 7, 2026). **Pending.** | Docket https://www.supremecourt.gov/docket/docketfiles/html/public/26-141.html (200); petition, BIO and reply at `https://www.supremecourt.gov/DocketPDF/26/26-141/…` (200); `SRC/scotus-26-141/` |
| Related Carroll case | Per the petition (p. 8): cert was denied in No. 25-573 (the $5M "Carroll II" verdict) on June 29, 2026, and a rehearing petition was pending. Not independently checked: **UNVERIFIED**. | petition |
| **Jan. 6 civil suits** (*Blassingame* line) | *Blassingame v. Trump*, 87 F.4th 1 (D.C. Cir. 2023) affirmed denial of immunity at the pleading stage, and Trump did not seek further review. On **Mar. 31, 2026** Judge Mehta, in *Lee v. Trump*, No. 21-cv-400 (D.D.C.), ECF 219, did four things: denied Trump summary judgment on official-acts immunity "except as to the conduct that the court has determined were official acts"; **struck DOJ's Westfall Act certification**, which would have substituted the United States as defendant; denied reconsideration of the First Amendment ruling; and certified that question for interlocutory appeal. p. 40: "These objective considerations all point towards classifying the President’s participation in the Save America Rally as an unofficial act of an office-seeker." Reported as 837 F. Supp. 3d 47 (UNVERIFIED cite). A later July 22, 2026 order exists per Leagle; its contents are UNVERIFIED. | https://ecf.dcd.uscourts.gov/cgi-bin/show_public_doc?2021cv0400-219 (file = URL); `SRC/blassingame/dcd-21cv400-219.txt` |

Decisions in 2025–26 that apply *Trump v. United States*: the 2d Cir. (Nov. 6, 2025) and S.D.N.Y. (Aug. 28, 2026) rulings in the New York removal fight; *Lee v. Trump* (Mar. 31, 2026); and the 2d Cir. Carroll decision (Sept. 8, 2025), which turned on waiver. No 2025–26 Supreme Court merits decision applying it was found (UNVERIFIED that none exists).

### B6. Do presidents obey courts?

- **Trump v. CASA, Inc., No. 24A884 (June 27, 2025): 6–3.** Barrett wrote, joined by Roberts, Thomas, Alito, Gorsuch and Kavanaugh; Sotomayor (joined by Kagan and Jackson) and Jackson dissented. Holding (syllabus): "Universal injunctions likely exceed the equitable authority that Congress has given to federal courts." Partial stays were granted. The Court did not decide the citizenship-order merits.
  - Verbatim, slip op. at 23: "No one disputes that the Executive has a duty to follow the law. But the Judiciary does not have unbridled authority to enforce this obligation—in fact, sometimes the law prohibits the Judiciary from doing so."
  - Verbatim, slip op. at 26: "When a court concludes that the Executive Branch has acted unlawfully, the answer is not for the court to exceed its power, too."
  - https://www.supremecourt.gov/opinions/24pdf/24a884_8n59.pdf (file = URL); `SRC/trump-v-casa/24a884.txt`.
- **J.G.G. v. Trump (Alien Enemies Act removals to El Salvador), contempt timeline.** Established unless noted.

| Date | Event | Source / local |
|---|---|---|
| Mar. 15, 2025 | TRO issued while removal planes were airborne | ECF 81 |
| Apr. 7, 2025 | Supreme Court vacated the TRO; the claims belong in habeas, in the district of confinement | described in the D.C. Cir. op. (Apr. 14, 2026), pp. 6–7 |
| **Apr. 16, 2025** | Judge Boasberg found probable cause of criminal contempt. Mem. Op. p. 1: "the Court ultimately determines that the Government’s actions on that day demonstrate a willful disregard for its Order, sufficient for the Court to conclude that probable cause exists to find the Government in criminal contempt." | https://ecf.dcd.uscourts.gov/cgi-bin/show_public_doc?2025cv0766-81 (200); `SRC/jgg-contempt/dcd-25cv766-81-ddc.txt` (court copy) and `…-81.txt` (RECAP copy) |
| Aug. 8, 2025 | D.C. Cir. (Katsas, Rao; Pillard dissenting) granted mandamus and **vacated the probable-cause order**, 147 F.4th 1044. Katsas found the TRO too unclear; Rao found it improper to use contempt to force compliance with a vacated order. | as described in the D.C. Cir. op. (Apr. 14, 2026), pp. 8–9 |
| Nov. 14, 2025 | Rehearing en banc denied; mandamus took effect 7 days later | https://media.cadc.uscourts.gov/orders/docs/2025/11/25-5124SCPN.pdf (200); `SRC/jgg-contempt/cadc-25-5124SCPN-2025-11.txt` |
| Nov.–Dec. 2025 | Boasberg resumed. The government named then-Secretary Kristi Noem as the official who made the transfer decision and filed declarations. The **Dec. 8, 2025** order set hearings with live testimony, and the D.C. Cir. stayed it administratively on **Dec. 12, 2025**. | D.C. Cir. op. (Apr. 14, 2026), pp. 9–11 |
| **Apr. 14, 2026** | D.C. Cir. (Rao, Walker; **Childs dissenting**) granted mandamus, vacated the Dec. 8 order and directed the district court "to terminate its criminal contempt proceedings". Rao, op. p. 3: "These proceedings are a clear abuse of discretion, as the district court’s order said nothing about transferring custody of the plaintiffs and therefore lacks the clarity to support criminal contempt based on the transfer of custody." Childs, dissent p. 1: "Without the contempt power, the rule of law is an illusion, a theory that stands upon shifting sands." | Order https://media.cadc.uscourts.gov/orders/docs/2026/04/25-5452LDSN3.pdf (file = URL); opinion https://media.cadc.uscourts.gov/opinions/docs/2026/04/25-5452.pdf (file = URL); `SRC/jgg-contempt/cadc-25-5452-*.txt` |
| **June 22, 2026** | **Full D.C. Circuit granted rehearing en banc, "ORDERED that the court’s order filed on April 14, 2026, be vacated"**, kept the Dec. 12, 2025 administrative stay in effect, and set argument for **Sept. 29, 2026** | https://media.cadc.uscourts.gov/orders/docs/2026/06/25-5452CCEN.pdf (200); `SRC/jgg-contempt/cadc-25-5452-CCEN-2026-06.txt` |
| As of Dec. 7, 2026 | **No en banc decision found.** The D.C. Cir. opinions-by-date pages for Oct. and Nov. 2026 list no 25-5452; the Dec. page lists none yet. Absence is **UNVERIFIED** (NEWS LEAD: Law360, Sept. 29, 2026, reported argument held). | `SRC/jgg-contempt/cadc-opinions-bydate-2026-1[012].html` |

- **Earlier-era compliance (Democratic president): Truman and the steel mills.** In *Youngstown Sheet & Tube Co. v. Sawyer*, 343 U.S. 579 (June 2, 1952), the Court ruled **6–3** (Black for the Court; Vinson, Reed and Minton dissenting) (https://www.law.cornell.edu/supremecourt/text/343/579, file = URL). Truman's Special Message to Congress, June 10, 1952: "…on Monday, June 2, a majority of that Court decided that the President did not have the power, in this instance, to operate the mills. I immediately ordered that Government possession of the mills be relinquished." Truman Library (NARA): https://www.trumanlibrary.gov/library/public-papers/161/special-message-congress-steel-strike (200); `SRC/youngstown/truman-1952-06-10-special-message.txt`. APP mirror: https://www.presidency.ucsb.edu/documents/special-message-the-congress-the-steel-strike (not fetched).
- **Republican counterpart:** after *U.S. v. Nixon* (July 24, 1974), Nixon complied and resigned Aug. 9 (A2). Proof that the tapes were actually produced is not in the saved files: **UNVERIFIED** here.

---

## C. Elections and public opinion

### C1. Term limits and defeat at the polls
- **22nd Amendment, §1 (verbatim):** "No person shall be elected to the office of the President more than twice, and no person who has held the office of President, or acted as President, for more than two years of a term to which some other person was elected President shall be elected to the office of the President more than once. But this Article shall not apply to any person holding the office of President when this Article was proposed by the Congress, and shall not prevent any person who may be holding the office of President, or acting as President, during the term within which this Article becomes operative from holding the office of President or acting as President during the remainder of such term."
  - Dates, from the same page: "Passed by Congress March 21, 1947. Ratified February 27, 1951."
  - https://www.archives.gov/founding-docs/amendments-11-27 (200); `SRC/constitution/archives-amendments-11-27.txt`.
- **Incumbents who lost a general election since 1900** (National Archives electoral pages `https://www.archives.gov/electoral-college/<year>`, each 200; `SRC/nara-electoral/`). Five Republicans, one Democrat (Derived):

| Year | Incumbent (party) | Winner | Electoral vote |
|---|---|---|---|
| 1912 | Taft (R), who finished 3rd | Wilson (D) | Wilson 435, T. Roosevelt 88; Taft 8 (NARA note) |
| 1932 | Hoover (R) | F. Roosevelt (D) | 472–59 |
| 1976 | Ford (R), never elected president | Carter (D) | 297–240 |
| 1980 | Carter (D) | Reagan (R) | 489–49 |
| 1992 | G.H.W. Bush (R) | Clinton (D) | 370–168 |
| 2020 | Trump (R) | Biden (D) | 306–232 |

### C2. Midterms
**APP table** ("Seats in Congress Gained/Lost by the President's Party in Mid-Term Elections", Last Updated Nov. 21, 2026): https://www.presidency.ucsb.edu/statistics/data/seats-congress-gainedlost-the-presidents-party-mid-term-elections. HEAD returns 200; a plain curl got 403 at first, so the saved copy `SRC/app-midterms/midterm-seats-3.txt` was fetched with a browser user-agent, and the table was cross-read via WebFetch. Established.

| Year | President (party) | House | Senate | | Year | President (party) | House | Senate |
|---|---|---|---|---|---|---|---|---|
| 1934 | F. Roosevelt (D) | **+9** | +9 | | 1982 | Reagan (R) | −26 | +1 |
| 1938 | F. Roosevelt (D) | −72 | −7 | | 1986 | Reagan (R) | −5 | −8 |
| 1942 | F. Roosevelt (D) | −45 | −9 | | 1990 | G. Bush (R) | −8 | −1 |
| 1946 | Truman (D) | −56 | −12 | | 1994 | Clinton (D) | −54 | −8 |
| 1950 | Truman (D) | −28 | −6 | | 1998 | Clinton (D) | **+4** | 0 |
| 1954 | Eisenhower (R) | −18 | −1 | | 2002 | G.W. Bush (R) | **+8** | +2 |
| 1958 | Eisenhower (R) | −48 | −13 | | 2006 | G.W. Bush (R) | −30 | −6 |
| 1962 | Kennedy (D) | −4 | +3 | | 2010 | Obama (D) | −63 | −6 |
| 1966 | L. Johnson (D) | −47 | −4 | | 2014 | Obama (D) | −13 | −9 |
| 1970 | Nixon (R) | −12 | +2 | | 2018 | Trump (R) | −41 | +2 |
| 1974 | Ford (R) | −48 | −5 | | 2022 | Biden (D) | −9 | +1 |
| 1978 | Carter (D) | −15 | −3 | | **2026** | **Trump (R)** | **"TBD"** | **−9 ("preliminary")** |

- Derived, 1934–2022 (23 midterms): the president's party **gained House seats 3 times (1934, 1998, 2002)** and lost in 20. Mean House change = −621/23 = **−27.0** (median −26). Senate: gained 7, no change 1 (1998), lost 15; mean −78/23 = −3.4.
- APP method notes (verbatim): "Seats held by Progressives or Independents are attributed to the major party with which they caucused." Seat changes are calculated from the House and Senate party-division pages "immediately following an election."

**Nov. 3, 2026 result** (as of Dec. 7, 2026):
- **House: Democratic majority.** NEWS LEAD (NBC News, Dec. 3, 2026, 7:58 PM EST): Democrats reached "260 seats, the largest majority for either party in the 21st century", 48 Democratic flips, and "There are now just two outstanding House races, both in Louisiana" (Dec. 12 runoffs, LA-5 and LA-6). https://www.nbcnews.com/politics/2026-election/democrat-wins-house-recount-minnesota-pushing-partys-majority-260-seat-rcna612407 (200).
- Baseline (Established): the 119th Congress opened with **D 215, R 220** (history.house.gov Party Divisions, https://history.house.gov/Institution/Party-Divisions/Party-Divisions/, 200; `SRC/midterms-2026/hha-party-divisions.txt`).
- **Derived:** D change = 260 − 215 = **+45**. Republican seats = 435 − 260 − 2 outstanding = **173**, rising to 175 if Republicans win both runoffs (this assumes no third-party winners, which is UNVERIFIED). So the president's party lost **45 to 47** seats. Flips (48) exceed the net change because of mid-decade redistricting; that is an interpretation (UNVERIFIED in detail).
- The official House figure is not yet published: the Clerk's 2026 election statistics are not out (only the Clerk's nominee list, published Oct. 8, 2026, `SRC/midterms-2026/clerk-120-nominations.txt`).
- **Senate: Democratic majority.**
  - APP (official-data compiler): president's party **−9**, "preliminary until final certification."
  - Baseline (Established): **R 53, D 45, I 2** at the start of the 119th (senate.gov Party Division, https://www.senate.gov/about/parties-leadership/party-division.htm, 200).
  - **Derived:** R 53 − 9 = **44**; the Democratic caucus is 47 + 9 = **56**.
  - NEWS LEAD: NBC's Senate results page shows "56" D / "44" R, "Flipped 9 seats (+9 net gain)" (https://www.nbcnews.com/politics/2026-elections/senate-results, 200). NPR's tracker (via search) shows 54 D + 2 I / 44 R.
- **Derived:** 2026 is the third straight midterm in which the president's party lost the House majority. APP's "House Seats to Defend" column gives 2018: 241 − 41 = 200, and 2022: 222 − 9 = 213; both are below 218. The claim that both chambers flipped for the first time since 2006 appears only in secondary sources (UNVERIFIED).

### C3. Approval (Gallup, then Pew)
- **Gallup term averages (Truman–Biden):**
  - Highest: **Kennedy 70.1%** (Jan. 1961–Nov. 1963).
  - Lowest: **Trump, first term, 41.1%** (2017–2021), then Biden 42.2%.
  - Single readings: high, G.W. Bush 90 (Sept. 2001); low, Truman 22 (Feb. 1952).
  - https://news.gallup.com/poll/116677/presidential-approval-ratings-gallup-historical-statistics-trends.aspx (200); `SRC/gallup/historical.txt`. Established.
- **Last Gallup reading of the current president:** **36% approve / 59% disapprove, Dec. 1–15, 2025.** Second-term average to date 41%; second-term high 47% (Jan. 21–27, 2025). https://news.gallup.com/poll/203198/presidential-approval-ratings-donald-trump.aspx (200); `SRC/gallup/trump-approval.txt`. Established.
- **Gallup stopped publishing presidential approval in 2026.** NEWS LEAD: Axios, Feb. 11, 2026, https://www.axios.com/2026/02/11/gallup-ends-presidential-approval-rating (403 to curl). Gallup's own page still ends at Dec. 2025 (consistent). No Gallup announcement page found: **UNVERIFIED on Gallup's site**.
- **Latest available reading (Pew):** "Three-in-ten Americans now approve of the way Donald Trump is handling his job as president, while 68% disapprove." Survey Sept. 28–Oct. 4, 2026, published Oct. 8, 2026. Pew notes this is comparable to his first-term low (29%, Jan. 2021). https://www.pewresearch.org/politics/2026/10/08/trumps-approval-rating-drops-as-fewer-americans-are-confident-in-his-handling-of-the-economy-other-issues/ (200); `SRC/pew-approval/pew-2026-10-08-approval.txt`. Established. No later Pew reading was found (UNVERIFIED that none exists).
- APP's midterm table lists 2026 approval as 35 (early Aug.) and 33 (late Aug.), as poll averages (APP: "Beginning with Obama, job approval is the average job approval during the noted half month period").

### C4. Limits of the megaphone
| Work | Publisher page (status) | Central claim |
|---|---|---|
| George C. Edwards III, *On Deaf Ears: The Limits of the Bully Pulpit* (Yale UP; hardcover 2003, which is UNVERIFIED on Yale's site because the hardcover ISBN page returns "Not Found"; paperback page shows "Published: Wednesday, 10 May 2006", 320 pp.) | https://yalebooks.yale.edu/book/9780300115819/on-deaf-ears/ (200); `SRC/books/yale-on-deaf-ears-pb.html` | **Verbatim publisher blurb:** "George Edwards analyzes hundreds of public opinion polls and finds that this strategy usually fails. He explains why presidents are frequently unable to move public opinion and suggests they use other means to achieve legislative success." |
| Samuel Kernell, *Going Public: New Strategies of Presidential Leadership* (CQ Press, 1st ed. 1986; 4th ed. CQ Press 2007 per library catalogs) | https://www.sagepub.com/en-us/nam/going-public/book236259 (**403**; the site blocks automated fetches) | **PARAPHRASE ONLY:** presidents increasingly bypass bargaining with Congress and appeal directly to the public to pressure legislators, a strategy Kernell ties to changes in politics and communications technology. |
| Jeffrey K. Tulis, *The Rhetorical Presidency* (Princeton UP, 1987; new ed. Nov. 7, 2017, © 2018, 264 pp., ISBN 9780691178172) | https://press.princeton.edu/books/paperback/9780691178172/the-rhetorical-presidency (**403** to curl; read via WebFetch) | **PARAPHRASE ONLY:** routine popular rhetoric by presidents is a 20th-century development, the product of conscious choices (notably Wilson's), that transformed the office away from the Founders' design. The opening line as rendered by WebFetch, not saved, is "Modern presidents regularly appeal over the heads of Congress to the people at large." |

**Two campaigns that did not move opinion (one per party):**
- **G.W. Bush (R), Social Security private accounts, 2005.** Pew, Mar. 2, 2005 (survey Feb. 16–21, 1,502 adults): "Despite Bush’s intensive campaign to promote the idea, the percentage of Americans who say they favor private accounts has tumbled to 46% in Pew’s latest nationwide survey, down from 54% in December and 58% in September." Also: "just 29% of Americans approve of the way that Bush is handling the issue." https://www.pewresearch.org/politics/2005/03/02/bush-failing-in-social-security-push/ (200); `SRC/megaphone/pew-2005-03-02-bush-social-security.txt`. Gallup corroboration: https://news.gallup.com/poll/14953/Bushs-Social-Security-Ratings-Red.aspx (saved, `SRC/megaphone/gallup-14953-…`).
- **Obama (D), health-care address to Congress, Sept. 9, 2009.** Gallup (USA Today/Gallup, Sept. 11–13, 2009, 1,030 adults): the speech "does not appear to have materially increased support for the plan". Support was 50%, including "soft" support. https://news.gallup.com/poll/122969/many-americans-doubt-costs-benefits-healthcare-reform.aspx (200); `SRC/megaphone/gallup-122969-healthcare.txt`.

### C5. Public attitudes toward presidential power (Pew)
- **Question wording (verbatim).**
  - Questionnaire, ATP Wave 161 (Jan. 27–Feb. 2, 2025), item EXCPWER: "Which of the following statements comes closest to your view, even if neither is exactly right?" Options: "Many of the country’s problems could be dealt with more effectively if U.S. presidents didn’t have to worry so much about Congress or the courts" / "It would be too risky to give U.S. presidents more power to deal directly with many of the country’s problems".
  - The topline prints the stem as: "Which of the following statements comes closer to your own view – even if neither is exactly right?"
  - Form 2 (EXCPWER_NAME) substitutes "Donald Trump" for "U.S. presidents".
- **Toplines** ("more effective without Congress/courts" / "too risky"): Jan. 27–Feb. 2, 2025: **21/78**; Jan. 16–21, 2024: 24/74; Aug. 23–29, 2021: 23/74; June 16–22, 2020: 24/73; July 22–Aug. 4, 2019: 25/73. Trump-named form, 2025: **33/65** (Form 1 N=2,557; Form 2 N=2,529; total N=5,086). Questionnaire https://www.pewresearch.org/wp-content/uploads/sites/20/2025/02/SR_25.02.14_executive-power_questionnaire.pdf and topline `…_topline.pdf` (both file = URL); `SRC/pew-power/questionnaire-2025.txt`, `topline-2025.txt`.
- **The flip with the White House** (share saying "too risky" for *U.S. presidents*, by party):

| Survey | President | Rep/lean Rep | Dem/lean Dem |
|---|---|---|---|
| July 22–Aug. 4, 2019 | Trump (R) | 58 | 87 |
| June 16–22, 2020 | Trump (R) | 60 | 84 |
| Aug. 23–29, 2021 | Biden (D) | 81 | 71 |
| **Jan. 16–21, 2024** | **Biden (D)** | **79** | **72** |
| **Jan. 27–Feb. 2, 2025** | **Trump (R)** | **66** | **89** |

  - The 2025 numbers are in the text: "Currently, 66% say giving U.S. presidents more power would be too risky" (Republicans); "Today, 89% say it’s too risky… up 17 percentage points from last year." Derived: 89 − 17 = 72 for Democrats in 2024, which matches the chart. Pew's summary: "their opinions tend to shift depending on which party controls the presidency."
  - The other figures are read from Pew's chart image https://www.pewresearch.org/wp-content/uploads/sites/20/2025/02/SR_25.02.14_executive-power_3.png (file = URL; `SRC/pew-power/chart3.png`). Chart points are mapped to the topline dates (Derived). Chart note: in 2019 the question moved from phone to online.
  - The chart's earlier phone-era points (Obama 2016: R 82 / D 66) have no exact field dates in the files: dates UNVERIFIED.
- **Partisan split, Trump-named form, 2025:** 90% of Democrats say "too risky"; "a 59% majority of Republicans" say problems could be handled better if Trump didn't have to worry about Congress or the courts. Source: Pew short read, Feb. 14, 2025, https://www.pewresearch.org/short-reads/2025/02/14/most-americans-say-it-would-be-too-risky-to-give-presidents-including-trump-more-power/ (file = URL; `SRC/pew-power/pew-2025-02-14.txt`). Note: `SRC/pew-power/pew-2024-02-28.html` is byte-identical to the 2025 page, because Pew updated the 2024 post in place; there is no separate 2024 page.
- **Follow-up (Pew, Oct. 8, 2025; survey Sept. 22–28, 2025):** 69% say Trump is trying to exercise more power than previous presidents; 49% say this and call it bad for the country, 12% call it good. The page gives the sample as both 3,445 and 3,455 (an internal discrepancy). https://www.pewresearch.org/short-reads/2025/10/08/most-americans-think-trump-is-trying-to-exercise-more-power-than-previous-presidents/ (200); `SRC/arg-pew/pew-2025-10-08.txt`.

---

## D. What the existing lessons already teach about checks on the president

**`packs/three-branches/lessons/02-checks-and-balances.mdx`**
- Youngstown: seizure on Apr. 8, 1952; the Court ruled 6–3; Truman returned the mills; the strike lasted 53 days. Jackson's three categories are quoted.
- Marbury's "province and duty" line.
- Impeachment: three presidents impeached (Johnson 1868, Clinton 1998, Trump 2019 and 2021); the Senate convicted none; Johnson survived "by a single vote, 35–19"; all eight removals were judges; Belknap (1876) and Mayorkas (2024) were the only cabinet officers impeached. All consistent with A2.
- Vetoes, 1789 to mid-2026: 1,533 regular, 1,066 pocket, 2,599 total, 112 overridden (~7%). Most recent override Jan. 1, 2021 (House 322–87, Senate 81–13); the Senate figure matches `vote_menu_116_2.xml`, vote 292.
- Other cases: Chadha 7–2; Clinton v. City of New York 6–3; Train v. NY (1975); Loper Bright (2024); McCardle (1869); Court size 6 → 10 → 9.
- Impoundment: GAO May 2025; 2025 emergency orders.
- **Not covered:** executive privilege and *U.S. v. Nixon*; presidential immunity (*Fitzgerald*, *Jones*, *Vance*, *Trump v. U.S.*); oversight subpoenas (*McGrain*, *Mazars*) and contempt votes; the War Powers Resolution and the 2026 Iran votes; midterms; approval; court-order compliance disputes (*J.G.G.*).

**`packs/supreme-court/lessons/02-judicial-review-and-its-critics.mdx`**
- Marbury (1803) told as strategy: Jefferson "won", so there was nothing to defy; §13 was struck. Bickel (1962), Thayer (1893), Scalia (1997), Breyer (2005), Strauss (2010).
- No presidential-accountability cases.
- Note: it cites **Oyez** for Marbury, which is not a primary source under these rules. LII (https://www.law.cornell.edu/supremecourt/text/5/137) is available.

---

## E. Not verified / caveats (consolidated)
1. 2026 House final seat count: no official figure yet. D 260 rests on NBC (Dec. 3); two Louisiana runoffs (Dec. 12) remain, so the R total is 173–175 (Derived).
2. 2026 Senate figures are "preliminary" (APP); sources differ on presentation (NBC 56–44; NPR 54 + 2 I – 44). Certification is pending.
3. The 2d Cir. Nov. 23, 2026 removal ruling in the New York case, Judge Hellerstein's death, and reassignment to Judge Liman: NEWS LEAD only; the order was not found.
4. Gallup's discontinuation of approval ratings: news reports only; no Gallup page found.
5. J.G.G. en banc outcome: none found as of Dec. 7, 2026 (searched court listings for Oct.–Dec.).
6. *Lee v. Trump* reporter cite (837 F. Supp. 3d 47) and the July 22, 2026 follow-up order: not checked.
7. Cert denial in No. 25-573 (June 29, 2026): the only source is Trump's petition in 26-141.
8. Exact veto dates for S.J.Res. 7 (2019) and S.J.Res. 68 (2020); DOJ follow-through on the contempt referrals; Marbury's decision date (Feb. 24, 1803); Nixon's tape production after the ruling. None was confirmed from the saved sources.
9. Kernell and Tulis central claims: PARAPHRASE ONLY (publisher sites return 403).
10. Pew pre-2019 phone-survey field dates; numbers read from the chart image.
11. Scope note: the 2026 Iran war's facts (start Feb. 28, 2026; Apr. 7 ceasefire; June 17 memorandum) are cited **only** as the Administration's claims in its SAP. Independent confirmation of the war's course was outside this file's scope.
