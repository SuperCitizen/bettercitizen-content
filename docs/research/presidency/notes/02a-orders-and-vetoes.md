# 02a — Executive orders and the veto: source notes

**As of:** December 7, 2026.
**Local files:** every path written `src/…` is under `/private/tmp/claude-501/s/008298172571/scratchpad/src/`. Line numbers refer to that file. Where a PDF's layout breaks a sentence across lines, I give a one-line grep string that does match.
**Labels:** **E** = Established (the cited primary source says it) · **D** = Derived (arithmetic shown) · **Est** = Estimate · **C** = Contested · **U** = UNVERIFIED.

**Access notes (they determine which URL I give):**
- `congress.gov/crs-product/…` and `constitution.congress.gov` return **HTTP 403 to scripts**. For CRS I give the canonical page plus the official congress.gov PDF (`crs_external_products/…`), which loads (200).
- `federalregister.gov` web pages serve a CAPTCHA "Request Access" page to scripts (saved at `src/fr-eo/eo-index.html`). Its **API** loads. For Federal Register documents I cite the official GPO copy on govinfo.gov, which loads.
- `supreme.justia.com` returns 403. The supremecourt.gov link for *Trump v. Hawaii* (`/opinions/preliminaryprint/585US2PP_final.pdf`) returns **404**. For that case I cite Cornell.
- Every other URL below returned **200** with `curl -sIL -A 'Mozilla/5.0'` on Dec 7, 2026.

---

## A. Executive orders

### A1. What an executive order is and where its force comes from

The Constitution never mentions executive orders. Their force comes from Article II or from a statute.

**CRS R46738, "Executive Orders: An Introduction"** — Kevin T. Richards, Legislative Attorney, **March 29, 2021**. **E**
- Canonical page: https://www.congress.gov/crs-product/R46738 (403 to scripts).
- Official PDF: https://www.congress.gov/crs_external_products/R/PDF/R46738/R46738.1.pdf (200).
- Local file: `src/crs-r46738-official/R46738.1.txt`, Summary page. The page has two columns, so the author's name breaks into lines 17–19.

Quotes:
1. "Although the U.S. Constitution does not address executive orders and no statute grants the President the general power to issue them, authority to issue such orders is accepted as an inherent aspect of presidential power, though their legal effect depends on various considerations." — lines 17–19. grep: `inherent aspect of presidential power, though their legal effect depends`
2. "To have legal effect, those directives must be issued pursuant to one of the President’s sources of power: either Article II of the Constitution or a delegation of power from Congress." — lines 30–31. grep: `either Article II of the Constitution or a delegation of power from Congress`
3. "Although executive orders can be flexible and powerful, they can also be impermanent because a later President can, generally, revoke or modify any previously issued executive order with which he disagrees. Similarly, Congress may nullify the legal effect of an executive order issued pursuant to power that it delegated to the President." — lines 46–49. grep: `impermanent because a later President can, generally, revoke or modify any`
4. On orders vs. proclamations vs. memoranda: "Although a House of Representatives committee report observed that executive orders tend to be directed toward government officials and proclamations tend to be directed at private parties, there is no clear substantive distinction between these forms of executive action (other than the way they are titled)." — lines 52–54. grep: `clear substantive distinction between these forms of executive action`

**CRS RS20846, "Executive Orders: Issuance, Modification, and Revocation"** — Todd Garvey, Legislative Attorney, **updated April 16, 2014** (version 18). **E**
- Canonical page: https://www.congress.gov/crs-product/RS20846 (403).
- Official PDF: https://www.congress.gov/crs_external_products/RS/PDF/RS20846/RS20846.18.pdf (200).
- Local file: `src/crs-rs20846-official/RS20846.18.txt`.

Quotes:
- Publication rule, p. 2, lines 127–129: "The only technical difference is that executive orders and proclamations must be published in the Federal Register, while presidential memoranda are published only when the President determines that they have “general applicability and legal effect.”"
- Successors, p. 7, lines 465–466: "The President is free to revoke, modify, or supersede his own orders or those issued by a predecessor."
- Congress, p. 9, lines 595–596: "Congress may revoke all or part of such an order by either directly repealing the order, or by removing the underlying authority upon which the action is predicated."
- p. 9: "One study has suggested that less than 4% of executive orders have been modified by Congress." CRS cites Warber (2006). **Est** (a secondary study, as reported by CRS).

**National Archives definition** — https://www.archives.gov/federal-register/executive-orders/about.html (page "last reviewed on May 20, 2019"). **E**
- `src/nara-eo-faq/about.txt` line 27: "Executive orders are official documents, numbered consecutively, through which the President of the United States manages the operations of the Federal Government."
- Same page: "NOTE: The total number of Executive orders issued for each administration includes number-and-letter designated orders, such as 9577-A, 9616-A, etc."

**44 U.S.C. §1505(a): the publication requirement** — https://www.law.cornell.edu/uscode/text/44/1505. **E**
- `src/usc-44-1505/cornell-44-1505.txt` lines 70–77: "There shall be published in the Federal Register— (1) Presidential proclamations and Executive orders, except those not having general applicability and legal effect or effective only against Federal agencies or persons in their capacity as officers, agents, or employees thereof;" and "For the purposes of this chapter every document or order which prescribes a penalty has general applicability and legal effect."

**Numbering** — American Presidency Project (APP) table page, https://www.presidency.ucsb.edu/statistics/data/executive-orders. **E**
- `src/app-eo-table/executive-orders.txt`: "Numbering of Executive Orders began in 1907 by the Department of State, which assigned numbers to all the orders in their files, dating from 1862 (Lord 1944, viii)."

### A2. Counts by president

**Sources**
- **APP:** "Executive Orders by President," https://www.presidency.ucsb.edu/statistics/data/executive-orders. The page says "Last Updated December 4, 2026" and "Current averages through November 20, 2026." It counts by term, and its 1789–1945 figures include unnumbered orders. Local file: `src/app-eo-table/executive-orders.txt`.
- **FR:** Federal Register API, re-queried Dec 7, 2026. Saved under `src/fr-eo/` and `src/fr-eo-2026-12-07/`. Example query: https://www.federalregister.gov/api/v1/documents.json?conditions%5Bpresident%5D=donald-trump&conditions%5Bpresidential_document_type%5D=executive_order&conditions%5Bsigning_date%5D%5Byear%5D=2026&order=newest&per_page=5 (200).
- The FR API holds nothing before 1994: it returns count 0 for F. Roosevelt, Truman, Eisenhower and Reagan.

| President | APP total (EO number range) | APP avg/yr | FR: unique EO numbers | Label |
|---|---|---|---|---|
| Washington | 8 (unnumbered) | 1 | — | E |
| Lincoln | 48 (unnumbered) | 12 | — | E |
| T. Roosevelt | 1,081 | 145 | — | E |
| Wilson | 1,803 | 225 | — | E |
| **F. Roosevelt (record)** | **3,726** (6071–9537); first term 1,707 | 307 (first term 440) | — | E |
| Truman | 907 (9538–10431) | 117 | — | E |
| Eisenhower | 484 (10432–10913) | 61 | — | E |
| Reagan | 381 (12287–12667) | 48 | — | E |
| Clinton | 364 (12834–13197) | 46 | 308 (12890–13197; FR starts in 1994) | E |
| G. W. Bush | 291 (13198–13488) | 36 | 291 | E |
| Obama | 276 (13489–13764) | 35 | 276 (NARA disposition page also says "276") | E |
| Trump, 1st term | 220 (13765–13984) | 55 | 220 | E |
| Biden | 162 (13985–14146) | 41 | 162 | E |
| **Trump, 2nd term (to date)** | **294 (14147–14440)** | 160 | 293 (14147–14439) | E |

**Trump's second term in detail**
- **Calendar 2025: 225 orders**, from EO 14147 (Jan. 20, 2025) to EO 14371 (Dec. 18, 2025). Source: FR API, `src/fr-eo/api-trump-2025.json`. **E**
- **By month (2025):** Jan. 20–31: 46; Feb.: 30; Mar.: 33; Apr.: 34; May: 14; Jun.: 9; Jul.: 15; Aug.: 17; Sep.: 11; Oct.: 1; Nov.: 7; Dec.: 8. **D** (counts of unique EO numbers by signing date)
- **Calendar 2026, through Dec. 7: 69 orders**, from EO 14372 (Jan. 7) to EO 14440 (Dec. 4). **D**
  - 68 of them are in the FR: 14372–14439.
  - The FR API returns 69 *documents* for 2026, but only because it lists EO 14388 twice. EO 14388 was published Feb. 25, 2026, then republished Apr. 9, 2026 as document `R1-2026-03829`.
  - The 69th order, EO 14440, is not yet in the FR. It appears on the White House site and on APP.
  - By month (2026): Jan. 10; Feb. 8; Mar. 10; Apr. 4; May 5; Jun. 6; Jul. 2; Aug. 7; Sep. 11; Oct. 4; Nov. 1; Dec. 1.
- **Whole term so far: 225 + 69 = 294**, which matches APP's total. **D**
- **Latest order: EO 14440**, "Renaming Geographic Features in the State of California to Preserve the Legacy of American Icon John Wayne," **Dec. 4, 2026**. **E**
  - The number comes from APP: https://www.presidency.ucsb.edu/node/397286 (`src/app-eo-14440/app-14440.html`).
  - The White House page gives no number: https://www.whitehouse.gov/presidential-actions/2026/12/renaming-geographic-features-in-the-state-of-california-to-preserve-the-legacy-of-american-icon-john-wayne-5f4c/ (`src/wh-eo-2026-12/wh-john-wayne.html`).
  - The White House list of executive orders (https://www.whitehouse.gov/presidential-actions/executive-orders/) shows nothing newer on Dec. 7.
- **Latest order in the FR:** EO 14439, "Protecting the Executive's Privileges and Enhancing Efficiencies in Federal Contracting," signed Nov. 20, 2026 and published Nov. 25, 2026. **E**
- **Revocations:** APP counted that "As of April 16. 2025, Trump has ordered that 111 prior presidential orders be revoked—all but five from the Biden years." (the typo is in the original). The same analysis says that in 2021 Biden had made "76 instances of reversal, amendment, or suspension of prior Trump orders." Source: https://www.presidency.ucsb.edu/analyses/trumps-first-100-days-2025, `src/app-100days/trumps-first-100-days-2025.txt` lines 155–156. **E** (APP's own count)

**The 2025 record (D)**
- **Largest first year since FDR.** 225 orders in 2025 compares with these first-calendar-year counts from FR unique numbers:
  - Biden, 2021: 77 (13985–14061)
  - Trump, 2017: 55
  - G. W. Bush, 2001: 54
  - Obama, 2009: 39
  - Truman, Apr. 12 – Dec. 1945: about 139 entries in the NARA 1945 Truman table (https://www.archives.gov/federal-register/executive-orders/1945-truman.html). **Est**: I counted "Signed:" entries.

  225 ÷ 77 = 2.9 times Biden's first year.
- **Most orders in any calendar year since 1942.**
  - NARA's disposition tables list about 290 orders signed in 1942 (EO 9006–9292; https://www.archives.gov/federal-register/executive-orders/1942.html) and 122 in 1943 (EO 9293–9412).
  - No year from 1943 to 2024 reaches 225. The NARA tables for 1943–1952 peak at 148 (1946). FR yearly counts for 1994–2024 peak at 91 (2021). The years I did not open are bounded by APP term totals: for example, Eisenhower's first term had 266 orders, so 1953 had at most 83.
  - Counts in `src/nara-eo-disposition/` and `src/fr-eo/by-year/`.
- **Not an all-time record.** APP gives FDR's first term as 1,707 orders, an average of 440 a year. FDR's 1933 count is **U**: the NARA disposition tables begin in 1937, and APP reports totals by term, not by year.

**Where the two sources differ**
1. **Trump's second term:** APP says 294 and the FR has 293. The gap is EO 14440, which the FR has not yet published.
2. **The FR API's "count" is a count of documents, not orders.** It includes corrections, republications and entries without a number:
   - Obama: 294 documents, 276 orders
   - G. W. Bush: 294 documents, 291 orders
   - Trump (both terms): 515 documents, 513 orders
   - Clinton: 310 documents, 308 orders

   Use the number of unique EO numbers. **D**
3. **APP vs. NARA before 1945:** FDR's NARA number range, 6071–9537, spans 3,467 numbers (9537 − 6071 + 1). APP counts 3,726 because it adds lettered and unnumbered orders. APP itself says: "Our numbers still differ slightly from the numbers posted in the NARA Executive Order Disposition Tables." Truman's range spans 894 numbers; APP counts 907 because of lettered orders. **D**

### A3. Landmark orders and cases

**Orders**

| EO | Date (FR citation) | President | What it did | Label | URL · quotation · file |
|---|---|---|---|---|---|
| 9066 | Feb. 19, 1942 (7 FR 1407) | F. Roosevelt (D) | Let military commanders exclude civilians from military areas. This led to the incarceration of Japanese Americans. | E | https://www.archives.gov/milestone-documents/executive-order-9066 — "Issued by President Franklin Roosevelt on February 19, 1942, this order authorized the forced removal of all persons deemed a threat to national security from the West Coast to "relocation centers" further inland – resulting in the incarceration of Japanese Americans." (`src/eo-9066/nara-milestone.txt` l. 27) |
| ↳ ended | Feb. 19, 1976 | Ford (R) | Proclamation 4417, "An American Promise" | E | https://www.presidency.ucsb.edu/documents/proclamation-4417-american-promise — "…do hereby proclaim that all the authority conferred by Executive Order No. 9066 terminated upon the issuance of Proclamation No. 2714, which formally proclaimed the cessation of the hostilities of World War II on December 31, 1946." (`src/proc-4417/app-4417.txt` l. 81) |
| 9981 | July 26, 1948 (13 FR 4313) | Truman (D) | Required equal treatment in the armed forces, issued after Congress would not act | E | https://www.archives.gov/milestone-documents/executive-order-9981 — "When Southern Senators immediately threatened a filibuster, Truman moved ahead on civil rights by using his executive powers." (l. 31) and the order's own words, "there shall be equality of treatment and opportunity for all persons in the armed forces without regard to race, color, religion, or national origin." (l. 32), in `src/eo-9981/nara-milestone.txt`. NARA's 1948 disposition table lists 9981 as "Revoked by: EO 11051, September 27, 1962"; I did not check why (**U**). |
| 10340 | Apr. 8, 1952 (17 FR 3139) | Truman (D) | Directed the Commerce Secretary to seize and run the steel mills | E | https://www.presidency.ucsb.edu/node/278590 — "1. The Secretary of Commerce is hereby authorized and directed to take possession of all or such of the plants, facilities, and other property of the companies named in the list attached hereto…" (`src/eo-10340/app.txt` l. 60). Struck down in *Youngstown*; see the cases table. |
| 10730 | **Sept. 24, 1957** (22 FR 7628) | Eisenhower (R) | Federalized the Arkansas National Guard and sent troops to enforce court desegregation orders at Little Rock | E | APP https://www.presidency.ucsb.edu/node/210621. NARA milestone https://www.archives.gov/milestone-documents/executive-order-10730: "With Executive Order 10730, the President placed the Arkansas National Guard under federal control and sent 1,000 U.S. Army paratroopers from the 101st Airborne Division to assist them in restoring order in Little Rock." (`src/eo-10730/nara-milestone.txt` l. 35). **Date conflict:** the NARA milestone page's citation line says "September 23, 1957". The order's text, APP, and NARA's 1957 disposition table all say "Signed: September 24, 1957". Sept. 23 is the date of Proclamation 3204, which the order recites. Use Sept. 24. |
| 11246 | Sept. 24, 1965 (30 FR 12319) | L. B. Johnson (D) | Equal-employment-opportunity duties for federal contractors, enforced by the Labor Secretary | E | https://www.archives.gov/federal-register/codification/executive-order/11246.html (`src/eo-11246/nara-codification.txt`) |
| ↳ revoked | Jan. 21, 2025 (90 FR 8633, publ. Jan. 31) | Trump (R) | EO 14173, §3(b)(i) | E | https://www.govinfo.gov/content/pkg/FR-2025-01-31/pdf/2025-02097.pdf — "(i) Executive Order 11246 of September 24, 1965 (Equal Employment Opportunity), is hereby revoked. For 90 days from the date of this order, Federal contractors may continue to comply with the regulatory scheme in effect on January 20, 2025." (`src/fr-docs/eo-14173-2025-02097.clean.txt` ll. 124–126) |
| 13769 | Jan. 27, 2017 (82 FR 8977) | Trump (R) | Suspended entry from seven countries for 90 days and the refugee program for 120 days. It was enjoined, replaced by EO 13780 (Mar. 6, 2017), then by Proclamation 9645. | E | https://www.govinfo.gov/content/pkg/FR-2017-02-01/pdf/2017-02281.pdf (`src/fr-docs/eo-13769-2017-02281.clean.txt` ll. 166–169, 256). *Trump v. Hawaii* names the seven: "Iran, Iraq, Libya, Somalia, Sudan, Syria, and Yemen" (`src/trump-v-hawaii/cornell-17-965.txt` l. 108). |
| Procl. 9645 | Sept. 24, 2017 (82 FR 45161) | Trump (R) | Entry restrictions on nationals of eight countries | E | https://www.govinfo.gov/content/pkg/FR-2017-09-27/pdf/2017-20899.pdf (`src/fr-docs/proc-9645-2017-20899.clean.txt`) |
| 14160 | Jan. 20, 2025 (90 FR 8449, publ. Jan. 29) | Trump (R) | No citizenship documents for US-born children whose mother was unlawfully or temporarily present and whose father was not a citizen or green-card holder | E | https://www.govinfo.gov/content/pkg/FR-2025-01-29/pdf/2025-02007.pdf (`src/fr-docs/eo-14160-2025-02007.clean.txt` §2, ll. 77–85) |

**Court cases** (lineups are taken from each syllabus; the vote tallies are **D**)

| Case | Holding | Vote | URL · quotation · file |
|---|---|---|---|
| *Youngstown Sheet & Tube Co. v. Sawyer*, 343 U.S. 579 (decided **June 2, 1952**) | EO 10340's steel seizure was unconstitutional. | **6–3**: Black for the Court; Vinson dissented, joined by Reed and Minton. **E/D** | https://www.law.cornell.edu/supremecourt/text/343/579 — "The President's power, if any, to issue the order must stem either from an act of Congress or from the Constitution itself." (l. 167) and "In the framework of our Constitution, the President's power to see that the laws are faithfully executed refutes the idea that he is to be a lawmaker." (l. 183), in `src/youngstown/cornell-343-579.txt`. Cornell's line 183 has a typo ("tninks") later in the paragraph; the U.S. Reports text reads "thinks" (`src/youngstown/usrep343579.txt` l. 368). |
| *Trump v. Hawaii*, **585 U.S. 667** (June 26, 2018) | Proclamation 9645 is a lawful use of the President's power under 8 U.S.C. §1182(f), and the plaintiffs had not shown a likely Establishment Clause violation. | **5–4**: Roberts, joined by Kennedy, Thomas, Alito, Gorsuch. Dissents by Breyer (with Kagan) and Sotomayor (with Ginsburg). | https://www.law.cornell.edu/supremecourt/text/17-965 — "2. The President has lawfully exercised the broad discretion granted to him under §1182(f) to suspend the entry of aliens into the United States." (syllabus, l. 80). On EO 9066's case: "Korematsu was gravely wrong the day it was decided, has been overruled in the court of history, and—to be clear—“has no place in law under the Constitution.”" (l. 203). File: `src/trump-v-hawaii/cornell-17-965.txt`. The citation 585 U.S. 667 comes from https://www.supremecourt.gov/opinions/slipopinion/17. |
| *Trump v. Barbara*, **609 U.S. 719** (argued Apr. 1, 2026; decided **June 30, 2026**) | EO 14160 violates the Citizenship Clause. Judgment affirmed. | **6–3 on the judgment; 5–4 on the constitutional holding.** Roberts wrote for the Court, joined by Sotomayor, Kagan, Barrett and Jackson (5). Kavanaugh concurred in the judgment on statutory grounds and dissented in part (makes 6 for the judgment). Thomas dissented, joined by Gorsuch; Alito and Gorsuch also wrote dissents (3). **D** | Slip opinion, `src/barbara/25-365.txt` ll. 42–45: "Held: Children born in the United States to parents unlawfully or temporarily present are “subject to the jurisdiction” of the United States and are citizens at birth under the Fourteenth Amendment’s Citizenship Clause." Lineup at ll. 218–224. Kavanaugh, ll. 2170–2173: "In my view, the Executive Order does not violate the Fourteenth Amendment. But the Order does contravene a federal statute, 8 U. S. C. §1401(a)." (grep `the Order does contravene a federal`). Supremecourt.gov now links the preliminary print, https://www.supremecourt.gov/opinions/25pdf/609us2r66_o7kq.pdf (saved `src/scotus-slip-25/609us2r66_o7kq.pdf`; its text matches the slip opinion, wrapped differently). List page with the citation: https://www.supremecourt.gov/opinions/slipopinion/25. |
| *Trump v. CASA, Inc.*, **606 U.S. 831** (June 27, 2025; No. 24A884) | During the EO 14160 litigation: "Universal injunctions likely exceed the equitable authority that Congress has given to federal courts." *Barbara* then reached the Court as a class action. | **6–3**: Barrett, joined by Roberts, Thomas, Alito, Gorsuch, Kavanaugh. Dissents by Sotomayor (with Kagan and Jackson) and Jackson. | https://www.supremecourt.gov/opinions/24pdf/606us2r66_j426.pdf (`src/trump-v-casa/24a884.txt` ll. 55–56, 252–258) |
| *Biden v. Nebraska*, **600 U.S. 477** (June 30, 2023) | **Not an executive order.** The Education Secretary's student-loan plan under the HEROES Act went beyond his statutory power. | **6–3**: Roberts, joined by Thomas, Alito, Gorsuch, Kavanaugh, Barrett. Kagan dissented, joined by Sotomayor and Jackson. | https://www.supremecourt.gov/opinions/22pdf/600us1r56_1o13.pdf — "2. The HEROES Act allows the Secretary to “waive or modify” existing statutory or regulatory provisions applicable to financial assistance programs under the Education Act, but does not allow the Secretary to rewrite that statute to the extent of canceling $430 billion of student loan principal." (`src/biden-v-nebraska/22-506.txt` ll. 92–96, the slip opinion) |
| DACA memo, **June 15, 2012** (Secretary Napolitano), and *DHS v. Regents*, **591 U.S. 1** (June 18, 2020) | **Not an executive order** but a DHS memorandum. The 2017 rescission of DACA was arbitrary and capricious under the APA. | **5–4 on the APA holding**: Roberts, joined by Ginsburg, Breyer and Kagan, with Sotomayor joining all but Part IV. Thomas, Alito, Gorsuch and Kavanaugh dissented in part. **D** | Memo: https://www.dhs.gov/xlibrary/assets/s1-exercising-prosecutorial-discretion-individuals-who-came-to-us-as-children.pdf — "This memorandum confers no substantive right, immigration status or pathway to citizenship. Only the Congress, acting through its legislative authority, can confer these rights." (`src/daca-memo/dhs-2012-06-15.txt` ll. 116–117). Opinion: https://www.supremecourt.gov/opinions/19pdf/18-587_5ifl.pdf (md5-identical to `src/dhs-v-regents/18-587.pdf`) — "2. DHS’s decision to rescind DACA was arbitrary and capricious under the APA." (l. 141) and "We do not decide whether DACA or its rescission are sound policies." (l. 1364) |

**Neutrality pairs**
- Executive actions the Court blocked:
  - Democratic presidents: Truman (EO 10340, 1952) and Biden (the loan plan, 2023).
  - Republican president: Trump twice (the DACA rescission in 2020, EO 14160 in 2026).
- Executive action the Court upheld: Trump (Proclamation 9645, 2018).
- Heavy use of orders: FDR (D) holds the lifetime record, 3,726. Trump (R) holds the post-1942 single-year high, 225 in 2025.

### A4. Successors reverse each other: the Mexico City policy

The policy has flipped at every change of party since 1993. **All dates E.** Every source below loads (200).

| Step | Date | President | Document · quotation · file |
|---|---|---|---|
| Announced | **August 1984** | Reagan (R) | No 1984 primary document saved. The date is recited in later presidential documents, so it is **E as recited**: Clinton 1993 refers to "The August 1984 announcement by President Reagan of what has become know as the ``Mexico City Policy''" (`src/mexico-city/govinfo-PPP-1993-book1-pg10-2.txt`). Bush 2001 says "announced by President Reagan in 1984". |
| Rescinded | **Jan. 22, 1993** | Clinton (D) | Public Papers 1993 Bk. I, pp. 10–11, https://www.govinfo.gov/content/pkg/PPP-1993-book1/html/PPP-1993-book1-doc-pg10-2.htm — "Accordingly, I hereby direct that AID remove the conditions not explicitly mandated by the Foreign Assistance Act or any other law from all current AID grants to NGO's and exclude them from future grants." (l. 29 and following) |
| Reinstated | **Jan. 22, 2001** (implementing memo Mar. 28, 2001, 66 FR 17303) | G. W. Bush (R) | APP https://www.presidency.ucsb.edu/node/211705 — "Accordingly, I hereby rescind the "Memorandum for the Acting Administrator of the Agency for International Development, Subject: AID Family Planning Grants/Mexico City Policy," dated January 22, 1993…" (`src/mexico-city/app-memorandum-restoration-the-mexico-city-policy.txt` l. 54). APP adds the note: "An original was not available for verification of the content of this memorandum." The March 28 memo: https://www.govinfo.gov/content/pkg/FR-2001-03-29/pdf/01-8011.pdf |
| Rescinded | **Jan. 23, 2009** (74 FR 4903) | Obama (D) | https://www.govinfo.gov/content/pkg/FR-2009-01-28/pdf/E9-1923.pdf — "Accordingly, I hereby revoke the Presidential memorandum of January 22, 2001, for the Administrator of USAID (Restoration of the Mexico City Policy)…" (`src/mexico-city/fr-E9-1923.clean.txt` ll. 64–67) |
| Reinstated and extended | **Jan. 23, 2017** (82 FR 8495) | Trump (R) | https://www.govinfo.gov/content/pkg/FR-2017-01-25/pdf/2017-01843.pdf. APP text: "I hereby revoke the Presidential Memorandum of January 23, 2009 … and reinstate the Presidential Memorandum of January 22, 2001…" It also extends the policy "to global health assistance furnished by all departments or agencies." (`src/mexico-city/app-memorandum-the-mexico-city-policy.txt` ll. 53–54) |
| Rescinded | **Jan. 28, 2021** (86 FR 33077, published June 24, 2021) | Biden (D) | https://www.govinfo.gov/content/pkg/FR-2021-06-24/pdf/2021-13638.pdf — "(b) The Presidential Memorandum of January 23, 2017 (The Mexico City Policy), is revoked." (`src/mexico-city/fr-2021-13638.clean.txt` ll. 124–125) |
| Reinstated | **Jan. 24, 2025** (90 FR 8753, publ. Feb. 3) | Trump (R) | https://www.govinfo.gov/content/pkg/FR-2025-02-03/pdf/2025-02176.pdf — "I hereby revoke the Presidential Memorandum of January 28, 2021 … (Protecting Women's Health at Home and Abroad), and reinstate the Presidential Memorandum of January 23, 2017…" (`src/mexico-city/fr-2025-02176.clean.txt` ll. 39–48) |

Note for the lesson: every step after 1984 is a **memorandum**, not an executive order. The "memoranda" row in A1 applies.

### A5. How Congress, courts and successors undo an order

**Guantánamo: Congress blocks a Democratic president's order, and a Republican successor revokes it**

| Step | Fact | Label | URL · quotation · file |
|---|---|---|---|
| 1 | **EO 13492, Jan. 22, 2009** (Obama), 74 FR 4897 (Jan. 27, 2009). Section 3 ordered the camp closed within one year. | E | https://www.govinfo.gov/content/pkg/FR-2009-01-27/pdf/E9-1893.pdf — "The detention facilities at Guant[aacute]namo for individuals covered by this order shall be closed as soon as practicable, and no later than 1 year from the date of this order." (`src/gitmo/fr-E9-1893.clean.txt` ll. 138–141; "[aacute]" is the FR's encoding of "á") |
| 2 | **Pub. L. 111-383**, the Ike Skelton NDAA for FY2011, approved **Jan. 7, 2011** (H.R. 6523). | E | https://www.govinfo.gov/content/pkg/PLAW-111publ383/html/PLAW-111publ383.htm (`src/gitmo/PLAW-111publ383.clean.txt`) |
| 2a | **§1032**: no FY2011 funds for transfers into the United States. | E | ll. 13703–13716: "None … of the funds authorized to be appropriated by this Act for fiscal year 2011 may be used to transfer, release, or assist in the transfer or release to or within the United States, its territories, or possessions of Khalid Sheikh Mohammed or any other detainee who—". (The ellipsis replaces a GPO margin note.) |
| 2b | **§1033**: certification required before transfers abroad. **§1034**: no funds to build or modify U.S. facilities to hold the detainees. | E | ll. 13718 and following; 13818 and following |
| 2c | Whether these bans were renewed in later years | **U** | Not checked |
| 3 | Obama's signing statement, Jan. 7, 2011, objected to §§1032–1033. See B6. | E | https://www.presidency.ucsb.edu/node/289432 |
| 4 | **EO 13823, Jan. 30, 2018** (Trump), 83 FR 4831 (Feb. 2, 2018). It revoked **only §3** (the closure order), not all of EO 13492. | E | https://www.govinfo.gov/content/pkg/FR-2018-02-02/pdf/2018-02261.pdf — "(a) Section 3 of Executive Order 13492 of January 22, 2009 … ordering the closure of detention facilities at U.S. Naval Station Guant[aacute]namo Bay, is hereby revoked." (`src/gitmo/fr-2018-02261.clean.txt` ll. 72–79) |

**Matched case: Congress nullifies a Republican president's order** (**E**)
- EO 12806 (G. H. W. Bush, May 1992; 57 FR 21589) was voided by **Pub. L. 103-43, §121(c), approved June 10, 1993**.
- Text: "The provisions of Executive Order 12806 (57 Fed. Reg. 21589 (May 21, 1992)) shall not have any legal effect."
- Source: https://www.govinfo.gov/content/pkg/STATUTE-107/pdf/STATUTE-107-Pg122.pdf, `src/pl-103-43/STATUTE-107-Pg122.txt` ll. 631–635.
- CRS RS20846 (p. 9) cites the same example but dates it "In 1992". The law is from 1993. Use 1993.

**The rule that successors can revoke:** RS20846 ("The President is free to revoke…") and R46738 (quote 3), both in A1. Examples:
- EO 11246 revoked by EO 14173 (A3).
- The Mexico City policy (A4).
- Guantánamo §3 revoked by EO 13823 (above).
- RS20846 note 46: G. W. Bush's 2001 labor orders (EOs 13201–13204) revoking Clinton orders, which Obama then revoked in 2009 (EOs 13495, 13496, 13502).

---

## B. The veto

### B1. Constitution, Art. I, §7, cls. 2–3 (verbatim)

- Source: https://www.archives.gov/founding-docs/constitution-transcript (200). Canonical: https://constitution.congress.gov/browse/article-1/section-7/ (403 to scripts).
- File: `src/const-art1/archives-constitution-transcript.txt` **l. 74 (cl. 2)** and **l. 75 (cl. 3)**.

> **Cl. 2:** "Every Bill which shall have passed the House of Representatives and the Senate, shall, before it become a Law, be presented to the President of the United States; If he approve he shall sign it, but if not he shall return it, with his Objections to that House in which it shall have originated, who shall enter the Objections at large on their Journal, and proceed to reconsider it. If after such Reconsideration two thirds of that House shall agree to pass the Bill, it shall be sent, together with the Objections, to the other House, by which it shall likewise be reconsidered, and if approved by two thirds of that House, it shall become a Law. But in all such Cases the Votes of both Houses shall be determined by yeas and Nays, and the Names of the Persons voting for and against the Bill shall be entered on the Journal of each House respectively. If any Bill shall not be returned by the President within ten Days (Sundays excepted) after it shall have been presented to him, the Same shall be a Law, in like Manner as if he had signed it, unless the Congress by their Adjournment prevent its Return, in which Case it shall not be a Law."
>
> **Cl. 3:** "Every Order, Resolution, or Vote to which the Concurrence of the Senate and House of Representatives may be necessary (except on a question of Adjournment) shall be presented to the President of the United States; and before the Same shall take Effect, shall be approved by him, or being disapproved by him, shall be repassed by two thirds of the Senate and House of Representatives, according to the Rules and Limitations prescribed in the Case of a Bill."

### B2. The Senate's "Vetoes, 1789 to Present" table

- Source: https://www.senate.gov/legislative/vetoes/vetoCounts.htm (200). The page has no as-of date.
- I fetched it twice on Dec. 7, 2026; the text was unchanged (`src/senate-vetoes/vetoCounts.txt`, `src/senate-vetoes-2026-12-07/vetoCounts.htm`).
- The House Historian's table, "Last Updated January 9, 2026", has the same totals: https://history.house.gov/Institution/Presidential-Vetoes/Presidential-Vetoes/ (`src/house-vetoes/history-house.txt`).

**Grand totals: 1,533 regular, 1,066 pocket, 2,599 total, 112 overridden.** **E**
- Senate footnote 4: "The total number of vetoes tabulated is 2,599. This figure is 1 less than the numbered presidential vetoes because of the Grant disputed pocket veto (see footnote 3)."
- Footnote 1: attempted intra-session pocket vetoes of H.R. 1 and S. 333 (101st Congress) "were disputed" and are not counted.

| President | Regular | Pocket | Total | Overridden | Label |
|---|---|---|---|---|---|
| Washington | 2 | 0 | 2 | 0 | E |
| Jackson | 5 | 7 | 12 | 0 | E |
| Tyler | 6 | 4 | 10 | **1** | E |
| A. Johnson | 21 | 8 | 29 | **15** (the most of any president) | E; "most" is D (column maximum) |
| Cleveland, 1st term (1885–89) | 304 | 110 | 414 | 2 | E |
| Cleveland, 2nd term (1893–97) | 42 | 128 | 170 | 5 | E |
| *Cleveland, both terms* | *346* | *238* | *584* | *7* | D (row sums) |
| **F. Roosevelt (record)** | **372** | **263** | **635** | 9 | E |
| Truman | 180 | 70 | 250 | 12 | E |
| Ford | 48 | 18 | 66 | 12 | E |
| Reagan | 39 | 39 | 78 | 9 | E (footnote 2: H.R. 4042 counted as a pocket veto) |
| G. H. W. Bush | 29 | 15 | 44 | 1 | E |
| Clinton | 36 | 1 | 37 | 2 | E |
| G. W. Bush | 12 | 0 | 12 | 4 | E |
| Obama | 12 | 0 | 12 | 1 | E |
| Trump (2017–21) | 10 | 0 | 10 | 1 | E |
| Biden | 13 | 0 | 13 | 0 | E |
| **Trump (2025– )** | **2** | **0** | **2** | **0** | E |

**First override: Tyler, S. 66, March 3, 1845.** **E**
- House Historian (`src/house-vetoes/history-house.txt`; grep `The first successful congressional override`): "The first successful congressional override occurred on March 3, 1845, when Congress overrode President John Tyler’s veto of S. 66."
- Senate Tyler PDF, https://www.senate.gov/legislative/vetoes/presidents/TylerJ.pdf (`src/senate-vetoes/TylerJ.txt` ll. 105–119): S. 66, "Relating to revenue cutters and steamers," vetoed Feb. 20, 1845. "The Senate overrode the veto on March 3, 1845 by a vote of 41 yeas to 1 nay." "The House overrode the veto on March 3, 1845 by a vote of 127 yeas to 30 nays."
- Consistent with the Senate table, where every president before Tyler has 0 overridden.

**Also from the House Historian (E):** "President George Washington issued the first regular veto on April 5, 1792." · "The pocket veto is an absolute veto that cannot be overridden." · "President James Madison was the first President to use the pocket veto in 1812."

**Trump's second-term vetoes**
- Sources: Senate page https://www.senate.gov/legislative/vetoes/TrumpDJ2.htm; messages on govinfo; White House notices.
- The Senate page says: "President Donald J. Trump has vetoed 2 bills during his second administration."

| Bill | Subject | Vetoed | Message | Outcome | Label |
|---|---|---|---|---|---|
| H.R. 131 | Finish the Arkansas Valley Conduit Act | **Dec. 29, 2025** | H.Doc. 119-119, ordered printed Jan. 2, 2026: https://www.govinfo.gov/content/pkg/CDOC-119hdoc119/html/CDOC-119hdoc119.htm — "I am returning herewith without my approval H.R. 131, the Finish the Arkansas Valley Conduit Act." (`src/wh-veto-2026/hdoc119.htm`). White House notice: https://www.whitehouse.gov/briefings-statements/2025/12/congressional-bill-h-r-131-vetoed/ | "The House sustained the veto on Jan 8, 2026 by vote No. 9 (248-177)." | E |
| H.R. 504 | Miccosukee Reserved Area Amendments Act | **Dec. 29, 2025** | H.Doc. 119-120: https://www.govinfo.gov/content/pkg/CDOC-119hdoc120/html/CDOC-119hdoc120.htm. White House notice: https://www.whitehouse.gov/briefings-statements/2025/12/congressional-bill-h-r-504-vetoed/ | "The House sustained the veto on Jan 8, 2026 by vote No. 8 (236-188)." | E |

How short the override attempts fell (**D**, assuming the Senate's figures are yeas–nays and two-thirds of those voting):
- H.R. 131: 425 voting × ⅔ = 283.3, so 284 were needed. 248 is 36 short.
- H.R. 504: 424 voting × ⅔ = 282.7, so 283 were needed. 236 is 47 short.
- In both votes a majority voted to override.

**Checks for any 2026 vetoes. None found.**
- whitehouse.gov site searches for "vetoed" return only these two notices.
- GovInfo House Documents 119-121 through 119-210 (the last dated Nov. 3, 2026) contain no veto message. Nine numbers in that range are not on GovInfo (122, 123, 125, 138, 148, 159, 170, 174, 198), so this check is **not exhaustive**.
- Senate Documents 119-1 to 119-30 contain none.

**Shares (D)**
- Regular vetoes overridden: 112 ÷ 1,533 = **7.3%**. So 92.7% of regular vetoes were sustained.
- All vetoes overridden: 112 ÷ 2,599 = 4.3%.
- Pocket vetoes as a share of all vetoes: 1,066 ÷ 2,599 = **41.0%**.
- Regular-veto override rates by president:
  - A. Johnson: 15 ÷ 21 = 71%
  - Ford: 12 ÷ 48 = 25%
  - Truman: 12 ÷ 180 = 6.7%
  - G. W. Bush: 4 ÷ 12 = 33%

**Neutrality pairs**
- Heaviest use: FDR (D) 635 and Cleveland (D) 584; Ford (R) 66 in under three years.
- Most overridden: Truman (D) and Ford (R), 12 each, after A. Johnson's 15.

### B3. Jackson's Bank veto, July 10, 1832

- Source: APP https://www.presidency.ucsb.edu/node/201693, file `src/jackson-bank-veto/app.txt`. **E**

Quotes:
- **Constitutional grounds**, l. 53: "…deeply impressed with the belief that some of the powers and privileges possessed by the existing bank are unauthorized by the Constitution, subversive of the rights of the States, and dangerous to the liberties of the people…"
- **Policy grounds**, l. 95: "It is to be regretted that the rich and powerful too often bend the acts of government to their selfish purposes."
- **The President's own constitutional judgment**, l. 72 (optional): "Each public officer who takes an oath to support the Constitution swears that he will support it as he understands it, and not as it is understood by others."

### B4. *Clinton v. City of New York*, 524 U.S. 417 (1998), and the Line Item Veto Act

- **Decided June 25, 1998.** The Act's cancellation procedures violate the Presentment Clause, Art. I, §7, cl. 2. **E**
- **Vote 6–3**: Stevens, joined by Rehnquist, Kennedy, Souter, Thomas and Ginsburg. Scalia dissented in part, joined by O'Connor and, as to Part III, Breyer; Breyer also dissented. **D**
- Opinion: https://www.law.cornell.edu/supct/html/97-1374.ZO.html. Syllabus: https://www.law.cornell.edu/supct/html/97-1374.ZS.html (`src/clinton-v-nyc/cornell-syllabus.txt` ll. 35, 53).

Why a cancellation is not a veto (`src/clinton-v-nyc/cornell-ZO.txt` l. 59): "The constitutional return takes place before the bill becomes law; the statutory cancellation occurs after the bill becomes law. The constitutional return is of the entire bill; the statutory cancellation is of only a part."

Also at l. 58: "There is no provision in the Constitution that authorizes the President to enact, to amend, or to repeal statutes."

**Line Item Veto Act, Pub. L. 104-130 (S. 4): "Approved April 9, 1996."** **E**
- https://www.govinfo.gov/content/pkg/PLAW-104publ130/html/PLAW-104publ130.htm (`src/pl-104-130/PLAW-104publ130.htm`).
- §5 sets the effective date at the earlier of a stated condition or January 1, 1997.

### B5. Pocket Veto Case; Statements of Administration Policy; Cameron

**The Pocket Veto Case (*Okanogan Indians v. United States*), 279 U.S. 655, decided May 27, 1929.** **E**
- One line: adjourning at the end of a session (not only at the end of a Congress) can "prevent" the President from returning a bill, so a bill he neither signs nor returns does not become law.
- Source: https://www.law.cornell.edu/supremecourt/text/279/655 (`src/pocket-veto-case/cornell-279-655.txt` ll. 97, 113).
- Its key line, l. 113: "the determinative question in reference to an 'adjournment' is not whether it is a final adjournment of Congress or an interim adjournment, such as an adjournment of the first session, but whether it is one that 'prevents' the President from returning the bill…"

**Statements of Administration Policy (SAPs) as veto threats**

Official description: **CRS R44539, "Statements of Administration Policy"** — Meghan M. Stuessy, **updated June 21, 2016**. **E**
- Canonical page: https://www.congress.gov/crs-product/R44539 (403).
- Official PDF: https://www.congress.gov/crs_external_products/R/PDF/R44539/R44539.5.pdf (200).
- Quote, `src/crs-r44539-official/R44539.5.txt` ll. 30–33: "When a SAP indicates that the Administration may veto a bill, it appears in one of two ways: (1) a statement indicating that the President intends to veto the bill, or (2) a statement that agencies or senior advisors would recommend that the President veto the bill. These two types indicate degrees of veto threat certainty."

Matched examples. In both, a threat was followed by an actual veto. **E**

| President | SAP | Threat (verbatim) | What happened |
|---|---|---|---|
| Biden (D) | H.J. Res. 45 (student-loan rule disapproval), **May 22, 2023**: https://bidenwhitehouse.archives.gov/wp-content/uploads/2023/05/HJR45-SAP.pdf (`src/sap-examples/HJR45-SAP.txt`) | "If Congress were to pass H.J. Res. 45, the President would veto it." (the stronger form) | Vetoed June 7, 2023. House sustained June 21, 221–206 (https://www.senate.gov/legislative/vetoes/BidenJR.htm). |
| Trump, 1st term (R) | H.R. 6395 conference report (FY2021 NDAA), **Dec. 8, 2020**: https://trumpwhitehouse.archives.gov/wp-content/uploads/2020/12/SAP_HR_6395.pdf (`src/sap-examples/SAP_HR_6395-2020-12.txt`) | "If the conference report to H.R. 6395 were presented to the President, his advisors would recommend he veto it." (the advisors form) | Vetoed Dec. 23, 2020. Overridden: House Dec. 28, 322–87; Senate Jan. 1, 2021, 81–13 (https://www.senate.gov/legislative/vetoes/TrumpDJ.htm). |
| Trump, 2nd term (R), extra | S.J. Res. 88 (ending the global-tariff emergency), **Oct. 28, 2025**: https://www.whitehouse.gov/wp-content/uploads/2025/10/SAP-SJR88.pdf (`src/sap-examples/SAP-SJR88.txt`) | "If S.J. Res. 88 were presented to the President, his advisors would recommend that he veto the joint resolution." | Not among the vetoes on the Senate list. What happened to the resolution is **U** (not checked). |

Index of current SAPs: https://www.whitehouse.gov/omb/information-resources/legislative/statements-of-administration-policy/

**Cameron book, confirmed on the publisher's page.** **E**
- Charles M. Cameron, *Veto Bargaining: Presidents and the Politics of Negative Power*, Cambridge University Press.
- Series: Political Economy of Institutions and Decisions.
- Publication dates on the page: "19 June 2000" (print, ISBN 9780521625500) and "20 January 2010" (online, ISBN 9780511613302).
- DOI: 10.1017/CBO9780511613302.
- https://www.cambridge.org/core/books/veto-bargaining/F174085E5D19AFF678FDAD2F58129341 (200; `src/cameron-veto-bargaining/book.html`).

### B6. Signing statements, briefly

**Authority: CRS RL33667, "Presidential Signing Statements: Constitutional and Institutional Implications"** (latest version Jan. 4, 2012).
- Canonical page: https://www.congress.gov/crs-product/RL33667 (**403 to scripts; no congress.gov PDF found** for versions 1–60).
- I checked the wording against the **EveryCRSReport mirror**, https://www.everycrsreport.com/reports/RL33667.html (`src/crs-rl33667/ecr-RL33667.txt` l. 27). That is not a primary host; re-check against congress.gov in a browser.
- Definition (E, via the mirror): "Presidential signing statements are official pronouncements issued by the President contemporaneously to the signing of a bill into law that, in addition to commenting on the law generally, have been used to forward the President’s interpretation of the statutory language; to assert constitutional objections to the provisions contained therein; and, concordantly, to announce that the provisions of the law will be administered in a manner that comports with the administration’s conception of the President’s constitutional prerogatives."
- CRS counts, same paragraph (**E**, via the mirror, as of the 2012 version):

| President | Signing statements | With objections |
|---|---|---|
| Reagan | 250 | 86 (34%) |
| G. H. W. Bush | 228 | 107 (47%) |
| Clinton | 381 | 70 (18%) |
| G. W. Bush | 161 | 127 (79%) |
| Obama | 20 | 10 (50%) |

**Matched pair** (APP primary text). **E**
- **G. W. Bush (R), Dec. 30, 2005**, on the DoD appropriations act that carried the Detainee Treatment Act.
  - Source: https://www.presidency.ucsb.edu/documents/statement-signing-the-department-defense-emergency-supplemental-appropriations-address (node/214177; `src/signing-statements/bush-dta-2005.txt` l. 82).
  - Quote: "The executive branch shall construe Title X in Division A of the Act, relating to detainees, in a manner consistent with the constitutional authority of the President to supervise the unitary executive branch and as Commander in Chief and consistent with the constitutional limitations on the judicial power…"
- **Obama (D), Jan. 7, 2011**, on the FY2011 NDAA (the Guantánamo transfer bans in A5).
  - Source: https://www.presidency.ucsb.edu/node/289432 (`src/signing-statements/obama-ndaa2011.txt` ll. 74, 76).
  - Quotes: "Section 1032 represents a dangerous and unprecedented challenge to critical executive branch authority to determine when and where to prosecute Guantanamo detainees, based on the facts and the circumstances of each case and our national security interests." and "Despite my strong objection to these provisions, which my Administration has consistently opposed, I have signed this Act because of the importance of authorizing appropriations for, among other things, our military activities in 2011."

---

## C. What the existing lessons already teach (read only)

**`packs/three-branches/lessons/02-checks-and-balances.mdx`**

- **Veto table, "1789 – mid-2026":** regular 1,533; pocket 1,066; total 2,599; overridden 112; "about 7%" of regular vetoes overridden; most vetoes FDR, 635 with 9 overridden; first override March 3, 1845 (Tyler); most recent override the FY2021 defense bill, House 322–87 and Senate 81–13 on Jan. 1, 2021. **All still match** the Senate and House pages as of Dec. 7, 2026.
- **Text:** "a veto sticks roughly 93 times out of 100" (D: 92.7%). "More than 40 percent of all vetoes … have been pocket vetoes" (D: 41.0%). Congress overrode none of Biden's 13 vetoes and "as of mid-2026, neither of Donald Trump's two second-term vetoes". **Still accurate.** The "mid-2026" date could be updated to December 2026; the count is unchanged.
- **Also covers:**
  - *Youngstown* (6–3; Truman's seizure of Apr. 8, 1952; Jackson's three categories). The seizure is described, but EO 10340 is not named.
  - *Clinton v. City of New York* (6–3) and *INS v. Chadha*.
  - The pocket veto, with a checkpoint question that assumes a sine die adjournment.
  - Impoundment (*Train*, GAO B-337137).
- **Executive orders:** only one passing mention ("[[term:executive-order]] challenges"). No definition, counts or cases. A new lesson would not duplicate it.
- **Sourcing to fix:** the lesson cites `https://www.law.cornell.edu/supct/html/97-1374.ZS.html` for *Clinton*. That page loads, but it is the syllabus; the opinion page is `.ZO.html`.

**`packs/how-bills-become-law/lessons/03-why-bills-die.mdx`**

- **Veto content:**
  - The President is a vetogate ("The veto (or pocket veto)"). Override takes "Two-thirds of those present and voting, in both chambers."
  - 67 senators is the override threshold if all 100 vote.
  - The FY2021 defense bill overcame the veto with 322 House and 81 Senate votes (matches the Senate page).
- **No executive-order content. No veto totals.** Nothing out of date in my area.

---

## D. Unverified, contested, or caveated

1. **FDR's 1933 calendar-year count: U.** The NARA tables start in 1937 and APP reports only term totals. So "the most since FDR" is safe; a comparison with 1933 itself is not.
2. **Trump's 2026 vetoes: none found, but the check is not complete.** The Senate page (fetched Dec. 7) and House page (Jan. 9) both list 2. White House searches return no others. Nine House Document numbers between 119-121 and 119-210 are not on GovInfo, and nothing after Nov. 3, 2026 was checked on GovInfo.
3. **EO 14440's number comes only from APP.** The White House page gives no number and the FR has not published it yet. Re-check the FR after about Dec. 9–10.
4. **EO 10730's date:** the NARA milestone page says Sept. 23. The order's text, APP and NARA's disposition table say Sept. 24. Use Sept. 24.
5. **CRS RL33667** wording was checked only against the EveryCRSReport mirror, because congress.gov blocks scripts.
6. **The Pub. L. 103-43 date** conflicts with CRS RS20846's "In 1992"; the statute says June 10, 1993.
7. **Not checked (U):**
   - Why NARA lists EO 9981 as revoked by EO 11051 in 1962.
   - Whether the Guantánamo funding bans were renewed after FY2011.
   - What happened to S.J. Res. 88.
   - Primary text of Reagan's August 1984 announcement.
8. **Vote tallies** for *Barbara* (6–3 / 5–4), *Regents* (5–4), *Clinton* (6–3) and *Youngstown* (6–3) are **D**, counted from the syllabus lineups. The opinions do not state the tallies themselves.

## E. Lead only (not cited above)

From 2025 into 2026 the OMB SAP index lists many veto-threat SAPs against War Powers resolutions on Iran and Venezuela, for example S.J. Res. 181 (July 30, 2026) and H. Con. Res. 93 (Nov. 19, 2026). These may belong in a war-powers lesson; I did not verify them for this one. The list is parsed in `/private/tmp/claude-501/s/008298172571/scratchpad/scripts/sap-links.tsv`.
