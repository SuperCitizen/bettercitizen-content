# Review notes: Courts and the Law (`packs/courts-and-the-law/`)

For https://github.com/SuperCitizen/bettercitizen.ai/issues/56, under the shared criteria in https://github.com/SuperCitizen/bettercitizen.ai/issues/52. Written December 25, 2026 against lesson spec 1.2.0 and the Pack Factory workflow. Stages 1 to 4 were finished that day, and the pack was then moved from `drafts/` to `packs/` at Chris's request.

## Where each lesson stands

| Lesson | Reading | Lecture | Validator |
|---|---|---|---|
| 1. What's the difference between a civil case and a criminal one? | 1,999 words, 3 checks | about 17 minutes | 0 errors, 0 warnings |
| 2. How are the courts built? | 1,995 words, 4 checks | about 17 minutes | 0 errors, 0 warnings |
| 3. How do judges decide? | 1,991 words, 4 checks | about 16 minutes | 0 errors, 0 warnings |

Each also has a five-question assessment and a short video script, and the pack has an intro video script. All three readings are at the top of the 2,000-word limit, so anything added needs something cut.

**Checks.** The validator, every part of `npm run check` except `check:covers`, the video and lecture-fact checks, and the app's `validate-content` all pass. `check:covers` fails because this pack has no cover art yet. The lecture-fact check leaves one note: lecture 2 gives Roberts's sentence whole, where the lesson splits it around his name.

**Reading level.** There is no `reading_level` field. The readings measure at about grade 6 to 7, against about 8 for *Congress*. The teaching reviewer compared sentence lengths and found them close to *Congress*; the lower grade comes mainly from shorter words.

## Open items and decisions

- **Still needed:** cover art, and a subject line in `covers/prompts.yaml`.
- **No `core` flag.** Chris decided on December 25, 2026 to leave it off, which matches *Congress*.
- **Glossary terms worth adding** (none were invented here): burden of proof, common law, jurisdiction, appeal, civil case, criminal case, textualism, purposivism, living constitutionalism.

## Claims not confirmed in a primary source

**Lesson 1**

- The date of the not-guilty verdict, October 3, 1995 (Famous Trials, UMKC). The acquittal itself is in the 2001 appeal opinion.
- The date of the civil verdict, February 1997 (*Daily Bruin*).
- That Simpson did not testify at the criminal trial (*The Seattle Times*).
- That the civil jury was told to use the "more likely than not" standard. California's Evidence Code makes it the default, but the appeal opinion doesn't use the phrase.
- The wording of the California statutes. They were read on a site that republishes them, because the state's own site blocked automated access.
- Laudan's full argument. Only the abstract of his article and an excerpt from his book were read.

**Lesson 2**

- That Tyler sued in 2019 (MPR News). The federal court's order confirms that she started in state court and that the county moved the case.
- The $109 million settlement and its approval in December 2024 (MPR News and the Minnesota House).
- The Eighth Circuit's opinion itself, which could not be opened. Its key sentence is quoted from the Supreme Court's opinion. Whether its judges were unanimous is unknown, and the lesson doesn't say.
- That 38 states use some form of election for their high courts (Brennan Center).
- Neuborne's 1977 article and Chemerinsky's 1988 remark, both read through a 2025 law review article.
- Sutton's book, read through coverage by the University of Chicago and *Judicature* that quotes him. This includes his statement that several state courts struck down sterilization laws before *Buck v. Bell*.
- That a circuit's rulings bind the federal courts in that circuit only. This is a standard rule, but no source was opened for it.
- Two other background statements have no source of their own: that the states had courts before there was a nation, and that nearly all cases start and end in state courts.

**Lesson 3**

- Hart's 1958 article, read through the pages of Fuller's reply that quote it.
- Breyer's book. His words come from a National Constitution Center transcript.
- Segal and Spaeth's book. Only the publisher's extract of one chapter was read.
- That many scholars had read the Fourteenth Amendment as allowing segregated schools. This rests on McConnell, who was arguing against them.

Tyler's and Hall's figures (what they owed, and what the homes sold for or were worth) are the owners' own claims, which the courts took as true at that stage.

## Invented examples

The town that tries 100 people, and the brother on trial (lesson 1). Marlow, the Ohio driver and cyclist, and Tyler's condo moved to Detroit (lesson 2). The park sign, borrowed from Hart, the electric scooter, and the judge who doubts a precedent (lesson 3). Every assessment scenario is invented unless it names a case.

## Crash Course episodes this pack answers

No characters, jokes, names or script text were used. For the pull request description:

- ***US Government and Politics* 18 is answered by lesson 1.** It never mentions burdens of proof, and it says that one court's decision binds every other court in the same jurisdiction, which is too broad.
- ***US Government and Politics* 19 is answered by lesson 2.** It says that the losing side can always try to appeal, even a state that failed to convict; a not-guilty verdict can't be appealed. It says that appeals courts can refuse a case; a first federal appeal is a right. It puts the different-states threshold at $70,000; the law says more than $75,000. It says that cases under federal law must start in federal court; state courts can usually hear them. It counts 12 circuits; there are 13 courts of appeals. Its counts of judges, petitions and decisions are out of date.
- ***US Government and Politics* 22 is answered by lesson 3.** It frames judging as activism against restraint and doesn't explain how precedent works. It dates the renewal of the Voting Rights Act to 2010; it was 2006. Its description of the Court's members is out of date.
- ***US Government and Politics* 21** (judicial review) is already answered by *Supreme Court* lesson 2, and lesson 3 points there.
- **Agency deference.** Courts no longer have to defer to an agency's reading of an unclear law (*Loper Bright*, 2024). Lesson 3 says so.

## Sources and review

Facts, labels and links are in `measures.md`. The reviewers' findings and fixes are in `adversarial-review.md`. Every link in the lessons and in `measures.md` was opened on December 25, 2026, and a script matched the quotations against the fetched source text.
