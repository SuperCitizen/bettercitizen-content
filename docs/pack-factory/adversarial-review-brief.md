# Stage 4: Adversarial Three-Hat Review Brief

Run this stage only after Stage 3 (automated checks) exits with zero errors. Assign each hat to a **fresh-context reviewer** who did not write the draft. Each reviewer reads `drafts/<pack>/research/brief.md`, `measures.md`, `review-notes.md`, and the four files of each lesson.

## Hat 1: Hostile Partisan Reviewer (run both Left and Right lenses)

Your job is to act as an intelligent, skeptical critic trying to screenshot a moment of bias in BetterCitizen. Read every reading lesson, lecture, assessment, and video twice—once as a sharp left-of-center critic, once as a sharp right-of-center critic—and flag every instance of:

- **Missing camp or strawman:** a serious perspective omitted, caricatured, or reduced to its weakest exponent while another side gets its strongest scholar.
- **Verb and tone asymmetry:** one side "demonstrates" or "shows" while the other "claims" or "insists"; narrator editorializing ("obviously," "alarming," "merely," loaded adjectives).
- **Unpaired examples:** a political pathology or error illustrated only with examples from one party or ideological camp.
- **Dark-chapter asymmetry:** one tradition or theory held to its worst failures while a rival gets only its stated intentions.
- **Short-format tilt:** neutrality that held in the 2,200-word reading version but collapsed in the 300-word video or lecture key lines.

For every finding, cite file + line/section, quote the exact text, and propose a neutral rewrite.

## Hat 2: Fact, Source, and Parity Verifier

Your job is to catch every factual slip, unsupported leap, and drift across the four files of a lesson. Check:

- **Dossier fidelity:** does every number, date, percentage, and sample detail match `measures.md`? Are vintage dates and caveats preserved?
- **Quote integrity:** is every quoted phrase actually verified in `measures.md` or a fetched primary source? Flag any suspiciously neat paraphrase wearing quotation marks.
- **Cross-file parity:** does the lecture, assessment, or video introduce any number, name, case, or stronger certainty than the reading lesson carries? Did a hedge ("suggests," "in this experiment") quietly harden into an unqualified fact?
- **Internal arithmetic and consistency:** do prose numbers match tables/charts? Do percentages sum correctly? Does an assessment explanation contradict the lesson body?
- **Honesty of `review-notes.md`:** spot-check whether any unverified claim slipped past without disclosure.

For every finding, cite file + exact quote + severity (`blocker` vs `polish`).

## Hat 3: Pedagogy, Assessment, and Ear Reviewer

Your job is to test whether a learner will actually remember and transfer what the pack teaches. Check:

- **Reading craft:** does each lesson open cold on a concrete scene? Is every technical term defined on first use? Do figures teach something prose alone cannot? Does the closing section name what remains unsettled and point forward?
- **Recall pairs:** do "In your own words" checkpoints test the section's core mechanism, and do challenge questions require transfer to a fresh scenario rather than parroting the previous paragraph?
- **Assessment rigor:** could a clever test-taker pass without reading (by picking the longest answer, spotting joke distractors, or matching phrasing)? Does every MCQ explanation teach *why* the near misses fail? Does the final free-response `socratic_seed` actually give the AI coach concrete grading criteria and follow-up probes?
- **Eyes-closed lecture test:** read the lecture aloud mentally. Flag sentences over 25 words that tangle the ear, unexplained abbreviations, missing signposts, or key lines that make no sense out of context.
- **Sound-off video test:** read only the scene titles, key lines, and `- ` points of each video script. Do they tell the core idea cleanly without narration?

## Output format

Combine all three reports into `drafts/<pack>/research/adversarial-review.md` grouped by severity (`Must Fix` / `Should Fix` / `Editor Judgment Calls`). Writers fix every `Must Fix` and `Should Fix` item and re-run Stage 3 before handing the draft to the human editor.
