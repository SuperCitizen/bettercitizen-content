# Courts and the Law: series brief

Issue: https://github.com/SuperCitizen/bettercitizen.ai/issues/56 (shared criteria: https://github.com/SuperCitizen/bettercitizen.ai/issues/52). Lesson spec 1.2.0. Intro level, reading level 3 (no `reading_level` field). Facts live in `measures.md`; this file locks the architecture.

## 1. Goal and central question

**Central question: when a judge decides a case, what exactly is being decided, by whom, and by what rule?**

What a learner should stop getting wrong: that "not guilty" means "innocent"; that an appeal is a second trial; that the Supreme Court is the last word on everything and that anyone can get there; that judges either follow the law mechanically or vote their politics, with nothing in between.

This pack is the layer underneath *Supreme Court*. That pack owns how the Court picks and decides cases, *Marbury* and the fight over judicial review, and Court reform. This one owns kinds of cases, the two court systems, the trial/appeal split, precedent, and reading a text.

## 2. Lesson map

| File | Slug | Opening scene | Carried case | Hand-off |
| --- | --- | --- | --- | --- |
| `01-civil-and-criminal.mdx` | `civil-and-criminal` | Two juries, one night, opposite verdicts | The two Simpson cases (criminal verdict 1995; *Rufo v. Simpson*, 2001 appeal) | "We have talked as if there were one ladder of courts" |
| `02-how-courts-are-built.mdx` | `how-courts-are-built` | Geraldine Tyler's $15,000 debt, a $40,000 sale, and the $25,000 the county kept | *Tyler v. Hennepin County* (2023) | "Nobody disputed the facts. They disagreed about what words mean" |
| `03-how-judges-decide.mdx` | `how-judges-decide` | A federal officer counts undersized fish; is a fish a "tangible object"? | *Yates v. United States* (2015), then *Brown* and *Dobbs* as the paired overrulings | *Supreme Court* pack, lesson 2 (judicial review) |

Every case above was checked against the rest of the library and appears in no other lesson as a taught case (*Brown* and *Dobbs* appear in *Supreme Court* 02 and elsewhere; here they are used only for what each says about overruling).

## 3. Perspectives roster

The pack is `contested: true`, so every lesson carries `perspectives:` and `PerspectiveTabs`.

1. **Lesson 1: how high should the criminal standard of proof be?** "Protect the accused" (Justice Harlan concurring in *Winship*; Blackstone) and "Count both errors" (Larry Laudan). A plain, non-partisan disagreement.
2. **Lesson 2: which courts should decide federal claims against a state or county?** "Guard federal rights in federal court" (Burt Neuborne; the Court in *Mitchum v. Foster*) and "Trust state courts as equals" (Jeffrey Sutton; the Court in *Stone v. Powell*).
3. **Lesson 3: how should a judge read a legal text?** "Textualism" (Scalia; Gorsuch in *Bostock*), "Purposivism" (Breyer; Roberts in *King v. Burwell*), "Originalism" (Scalia; Thomas in *Bruen*), "Living constitutionalism" (Strauss; Brennan). Four camps, because the issue names four. Pragmatism is folded into purposivism, where Breyer himself puts it. Thayerian restraint is left to *Supreme Court* 02, which teaches it, and the lesson says so.

Paired examples across party, by lesson 3's design: textualism produced *Bostock*, purposivism came from a Republican appointee in *King*, originalism helped a criminal defendant in *Crawford*. Overrulings: *Brown* and *Dobbs* get matched paragraphs (what fell, what the majority said, what the other side said), and the timeline mixes directions (ten entries, after the review added *Agostini* and *Ramos*).

## 4. Cross-reference inventory (checked on disk)

Glossary: `double-jeopardy`, `due-process`, `tort`, `injunction`, `federalism`, `supremacy-clause`, `precedent`, `stare-decisis`, `originalism`, `judicial-branch`, `judicial-review`, `brown-v-board-of-education`, `roe-v-wade`, `equal-protection`, `eminent-domain`, `standing`. Cases: `loper-bright-enterprises-v-raimondo`, `gideon-v-wainwright`, `trump-v-slaughter`, `humphreys-executor-v-united-states`. Persons: `elena-kagan`, `samuel-alito`, `john-roberts`, `neil-gorsuch`. Organizations: `us-district-courts`, `us-courts-of-appeals`, `supreme-court-of-the-united-states`.

**Not in the glossary, and not invented here:** burden of proof, common law, jurisdiction, appeal, civil case, criminal case, textualism, purposivism, living constitutionalism. Suggested to the editor in `review-notes.md`.

## 5. The recurring spine

Every lesson answers the same three questions about its case: **who decides, what are they allowed to decide, and what would change the answer?** Lesson 1: a jury, whether proof met the burden, a different burden. Lesson 2: a ladder of courts, whether the county kept property it owed, a different state. Lesson 3: judges, what words mean, a different way of reading.
