# Stage 1: Research Dossier Brief (`brief.md` + `measures.md`)

Run this stage before a single lesson file exists. Its output is two files inside `drafts/<pack>/research/`: `brief.md` (the series architecture and writing instructions) and `measures.md` (the single source of truth for numbers, studies, dates, and quotations).

## 1. `brief.md` must lock five things

1. **Goal and central question.** One sentence on what a learner will stop getting wrong, and one central question the whole pack answers across its lessons.
2. **Lesson map.** Exact file names (`01-slug.mdx`, …), lesson slugs, what each lesson covers, the concrete opening scene or study for each lesson, and how each lesson hands off to the next.
3. **Contested perspectives roster** (required whenever `contested: true`). For every lesson, name the exact 2 to 4 perspectives that will appear in frontmatter `perspectives:` and `<PerspectiveTabs>`. Name the real scholars, schools of thought, or governing coalitions behind each side—never "critics say" or "some argue." Confirm no active, mainstream camp is missing.
4. **Verified cross-reference inventory.** List the exact existing slugs from `glossary/`, `issues/`, `ideologies/`, `organizations/`, and `persons/` that the writers may link via `[[kind:slug]]` or cite in `concepts:`. Check disk directly; never guess a slug.
5. **Recurring spine or measures.** Whenever a series spans eras or compares theories, name the shared table or set of recurring measures every lesson will track so learners can compare across lessons without apples-to-oranges drift.

## 2. `measures.md` rules

- **Single source of truth.** Every shared statistic, effect size, survey vintage, court holding, statute date, and verbatim quotation goes in `measures.md` with a numbered source ID (`S1`, `S2`, …) and full citation plus verified URL at the bottom.
- **Label every value.** Tag every figure as **Established** (official agency table or replicated consensus finding), **Estimate** (survey or scholarly estimate with sample/methodology caveat), **Contested** (finding with published replication failure or rival estimate—always record both numbers), or **Derived** (arithmetic computed from two established figures, showing inputs).
- **Empty cells are honest.** Where no reliable figure exists, write `no reliable figure` and state why. Never backfill with memory or uncited secondary summaries.
- **Primary sources over intermediaries.** Cite Census, BLS, CBO, ANES, Pew, Supreme Court opinions, Congress.gov, peer-reviewed journal articles, or NBER/Fed working papers. Never cite domains in `meta/banned-sources.yaml`.
- **Exact quotes only.** Copy verbatim wording directly from a verified source and record the exact page, section, or paragraph. If you cannot verify the exact wording, write `PARAPHRASE ONLY` next to the claim so no writer puts fake quotation marks around it.
- **Date everything.** Every statistic carries the survey year, election cycle, or "as of" date.
