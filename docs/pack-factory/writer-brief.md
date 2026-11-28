# Stage 2: Lesson Writer Brief

Use this prompt alongside `drafts/<pack>/research/brief.md` and `drafts/<pack>/research/measures.md` when assigning a single lesson to a writer.

## Read first, in order

1. `LESSON_SPEC.md` (the current versioned standard for reading, listening, and assessment files).
2. `VIDEOS.md` (the standard for the short video script).
3. One exemplar from `packs/` matching the pack's style: for a contested intermediate/advanced pack, inspect `packs/the-american-home/` and `packs/electoral-college/lessons/01-how-it-works.mdx`, `packs/three-branches/lectures/01-overview.md`, and `packs/taxes/videos/01-how-it-works.md`.
4. `drafts/<pack>/research/brief.md` and `drafts/<pack>/research/measures.md`.

## Files to write

Write exactly four files for your assigned lesson inside `drafts/<pack>/` (do not touch `pack.yaml` or any other lesson):

- `drafts/<pack>/lessons/<file>.mdx`
- `drafts/<pack>/lectures/<file>.md`
- `drafts/<pack>/assessments/<file>.yaml`
- `drafts/<pack>/videos/<file>.md`

## Non-negotiable craft rules

- **Anchor to `measures.md`.** Use the dossier's numbers, dates, and source IDs. Never swap in a different figure for the same measure, never invent a URL or DOI, and never put quotation marks around anything you have not verified verbatim.
- **Cold open, concrete before abstract.** Start in a real study, scene, case, or surprising number in 2 to 5 sentences—no definitions, no throat-clearing.
- **Recall pairs.** After major `##` sections (never the closing section), use a recall pair: a `<Checkpoint question="In your own words: …">` asking the reader to restate the idea, followed by at least one sentence of prose, followed by a challenge (`<Checkpoint>` or `<QuickCheck>`) applying the idea to a new scenario.
- **Anti-gaming assessments.** Write 4 or 5 questions (3 to 4 multiple choice + 1 closing free response with a strong `socratic_seed`). Every multiple-choice option must be a plausible near miss of **similar character length**—never make the right answer noticeably longer than the distractors, and vary the correct option letter (`a`, `b`, `c`, `d`). Include at least one transfer scenario.
- **Listening version rewritten for the ear.** Not a copy-paste of the reading version. Include a cold open, promise and numbered map, 3 to 5 `##` sections, 4 to 8 standalone key lines (14 words or fewer), 2 to 4 think-pauses, at least one recall prompt ("A minute ago…"), the gather, and a close back at the opening image. Every fact and number in the lecture must exist in the reading version.
- **Short video script.** Follow `VIDEOS.md`: 3 to 6 scenes, 180 to 420 spoken words, 2 to 5 key lines, at least 3 points (8 words or fewer), and 1 to 3 `[check qN]` stops placed only after the video teaches the tested concept. On contested packs, every perspective gets symmetric space and verbs.
- **Neutrality.** On `contested: true` packs, every perspective in frontmatter `perspectives:` appears in `<PerspectiveTabs>` with matching names, equal verb weight, named scholars, and no editorial verdict.

## Mandatory report for `research/review-notes.md`

Append a section to `drafts/<pack>/research/review-notes.md` containing:

1. Lesson title, reading and listening word counts, video spoken word count, and validator results.
2. Perspectives used and named scholars on each side.
3. **Every claim, quote, or paper detail you could not verify from a primary text**—and whether you softened it, attributed it secondhand, or cut it.
4. Any arithmetic or hypothetical scenarios you constructed yourself.
5. Any kept validator warnings, with the exact reason.
