# Pack Factory: how super-high-quality packs get made

This folder codifies the five-stage workflow developed for *The American Home* and *250 Years of America in the World* (`docs/research/`). Use it whenever authoring a new curriculum pack, expanding an existing one, or deriving reading-level 1 and 2 editions from a verified level 3 pack.

The point of the pipeline is simple: separate **research**, **writing**, **automated validation**, and **adversarial review** into distinct passes with fresh context. Writers never invent facts; reviewers never grade their own drafts; editors spend 15 to 20 minutes on the hard judgment calls instead of fact-checking 25,000 words from scratch.

## The five stages

1. **Dossier first ([`dossier-brief.md`](dossier-brief.md)).** Before any lesson is written, compile `drafts/<pack>/research/brief.md` and `drafts/<pack>/research/measures.md`. Lock the pack's central question, lesson arc, verified numbers and quotations (with source IDs, dates, and live URLs), existing `[[kind:slug]]` links, and the named steel-man roster for every contested question.
2. **Parallel lesson drafting ([`writer-brief.md`](writer-brief.md)).** Give one writer one lesson. Each writer ships four files in `drafts/<pack>/` — `lessons/<file>.mdx`, `lectures/<file>.md`, `assessments/<file>.yaml`, and `videos/<file>.md` — plus an honest entry in `drafts/<pack>/research/review-notes.md` recording every claim that could not be primary-verified, what was cut or softened, and any arithmetic the writer did. A final writer produces `videos/_intro.md`.
3. **Deterministic gate.** Run every machine check before human or adversarial eyes touch the draft:
   - `CONTENT_LOCAL_PATH=../bettercitizen-content pnpm validate-lesson ../bettercitizen-content/drafts/<pack>` (from `bettercitizen.ai`)
   - `node scripts/check-lectures.mjs --dir drafts/<pack> --all` (or on the pack path once checked)
   - `node scripts/check-lecture-facts.mjs` (both lectures and `--videos`)
   - `node scripts/check-videos.mjs` and `node scripts/check-reading-level.mjs` (for level 1 and 2 editions)
   Zero errors is mandatory. Every kept warning must be justified in `review-notes.md`.
4. **Adversarial three-hat review ([`adversarial-review-brief.md`](adversarial-review-brief.md)).** Run three independent reviewers in fresh contexts: a **Hostile Partisan Reviewer** (both left and right lenses trying to screenshot bias), a **Fact & Parity Verifier** (checking every number, quote, and hedge across reading, lecture, assessment, video, and `measures.md`), and a **Pedagogy & Ear Reviewer** (testing cold opens, recall pairs, non-gameable assessments, and eyes-closed listening). Fix every verified defect and re-run Stage 3.
5. **Human editor gate and publish.** The editor reads `review-notes.md`, the adversarial review findings, and spot-reads the prose, resolves any open calls, moves `drafts/<pack>/` to `packs/<pack>/` and `research/` to `docs/research/<pack>/`, runs `pnpm validate-content` and `npm run check`, generates covers (`npm run covers`), and opens a pull request.

## Deriving reading levels 1 and 2

Do not redo primary research for reading levels 1 and 2. Derive `<pack>-1` and `<pack>-2` directly from the verified level 3 lessons and `docs/research/<pack>/measures.md`, keeping every fact anchored to the same dossier while rewriting structure, vocabulary, figures, and sentence length to `LESSON_SPEC.md` (`reading.level-1`, `reading.level-2`, `listening.level`).
