# BATCH-000 — Coordination baseline

**Status: PARTIAL.** No entity IDs or checks are assigned to this coordination batch; there is no `BATCH_000_TARGETS.csv`. No Farming or Class content was changed.

## Scope and evidence

- Repository root, branch, HEAD, initial dirty-tree size, report schema, date, hash, source labels, status totals, and tracker validation are recorded in [BASELINE.md](BASELINE.md).
- The supplied baseline snapshots are [`audits/before.json`](audits/before.json) and [`audits/before.csv`](audits/before.csv). Their CSV hash matches the pack manifest.
- `batchctl.py validate` completed with PASS (51 prompts; 829 entity identities; 11,594 checks; all supplied counts match).
- The pack's `sources/research-seeds/` was inspected as unverified research material. Its own summary says item images, membership, availability, and intermediate routes remain unverified for the listed P0 items. No seed facts were promoted into repo data.
- Per-field Wiki verification and image checks: **not applicable to this coordination batch**; it owns no checks and no entity edits.

## Audit run and limitation

No new coverage audit was run. The repository does not expose a command that generates the supplied `coverage-v1` schema. The similarly named `scripts/recovery-audit.mjs` audits Ultra Boss content and writes multiple reports; it is not a safe substitute. The package build also writes generated content and is not read-only. Consequently, this batch has no fresh after audit and no valid before/after delta.

`batchctl.py checkpoint 000` was run with the supplied baseline report as the `--after` input solely to record the coordination outcome. As expected for a batch with no target checks, compare reported empty before/after counts and zero changes. This is **not** a fresh audit or entity progress. The checkpoint is PARTIAL; `--qa PASS` records only the pack's structural `validate` result, not content correctness. Checkpoint and zero-row delta are in the recovery pack's `checkpoints/BATCH-000.json` and `outcomes/BATCH-000-delta.json`.

## Changed files and QA

- Added `docs/coverage-recovery/BASELINE.md`, `BACKLOG.md`, this journal, an empty target evidence ledger, and copies of the supplied before report.
- No source files, Class/item records, images, generated product data, or QA artifacts were edited.
- QA executed: `python3 <recovery-pack>/scripts/batchctl.py validate` — PASS.
- TypeScript, build, entity tests, and browser QA: not run; this batch has no source changes, and build would mutate generated files in the pre-existing dirty tree.

## Handoff

The manifest next entity batch is BATCH-001 (six Farming identities, 61 checks), but `batchctl next` reports `BATCH-000 RESUME_UNFINISHED` while this coordination checkpoint is PARTIAL. Do not skip the unfinished checkpoint or run BATCH-001 from this BATCH-000 session.

## Reopen verification — 2026-11-21

### Target and baseline recheck

- The batch remains coordination-only: `targets/BATCH_000_TARGETS.csv` does not exist and `research-jobs/BATCH_000_RESEARCH.csv` contains only its header. Therefore there are **0 target composite fields** and 0 per-item/Class Wiki verifications to report. `BATCH-000-evidence.csv` intentionally has its schema header and no invented entity rows.
- Re-ran the supplied pack's `batchctl.py validate`: **PASS** — 51 prompts, 829 entity identities, 11,594 baseline checks, and all status totals match. Counts are unchanged from the baseline, not a current post-change audit.
- Verified the CSV report checksum against the manifest and the repo copy: SHA-256 `b77d1a06f7edc1f079c9e98a677bae30ab932ee3f5910e3951fa3867a34f1e21`. Repo `audits/before.json` also matches the supplied report JSON checksum. The source report timestamp remains `2026-11-21T10:41:51.903991+07:00`.
- Exact ID reconciliation against the current generated catalogs: Farming 696/696 and Class 133/133, with no set differences. The Farm V2 file contains 27 additional Enhancement profiles; those are separate entity types and were not counted as the 696 physical-item identities. This is identity coverage only, not field correctness or a new coverage audit.
- Checkout snapshot: repo root `/Volumes/WS-2/Project/aqw-vietnam-guide`; branch `main`; HEAD `a0617a253def622b79030056f02ca68f207fc0e5`; package version `0.2.0`. `git status --short` has 6,835 entries (6,753 tracked and 82 untracked), compared with the previously recorded 6,827 total / 6,753 tracked. No worktree data was reset, restored, cleaned, or overwritten.

### SOURCES_CHECKED

- Pack coordination files: `batches/BATCH_000_PROMPT.md`, `SHARED_RULES.md`, `MANIFEST.json`, `MASTER_POLICY_ORIGINAL.md`, and `WIKI_DOCS_RESEARCH_PROTOCOL.md`.
- Audit inputs: `reports/coverage-all.csv`, `reports/coverage-all.json`, and subset `reports/coverage-class.csv`; manifest SHA and counts validated. Exact repo copies are `docs/coverage-recovery/audits/before.csv` and `before.json`.
- Research job: `research-jobs/BATCH_000_RESEARCH.csv` has no rows. Target lookup: `targets/BATCH_000_TARGETS.csv` is absent by design.
- P0 seed directory was enumerated and read: `RESEARCH_SUMMARY.md`, `items-seed.json` (12 item leads), and `class-families-seed.json` (8 Class skill-set groups). They remain unverified leads; no Wiki fact, current availability, image, or source field was promoted from them. No individual entity Wiki page was opened because this batch owns no entity field.
- Repo tooling inspected: `package.json`, `scripts/build-farm.mjs` / `scripts/build-farm-v2.mjs`, `scripts/import-classes.mjs`, `scripts/recovery-audit.mjs`, `scripts/audit-route-coverage.mjs`, `scripts/audit-farm.mjs`, `scripts/audit-farm-source-review.mjs`, current generated Farm/Class catalogs, and test configuration. Search found no repo writer for the supplied `coverage-v1` `reports/coverage-all.json/csv` schema. `audit-farm.mjs` validates the Farm catalog but writes `FARM_SOURCE_AUDIT.md` and imports `audit-v12-1.mjs`; the source-review audit writes inventory/blocker reports. They are mutative and produce different schemas, so neither is the requested read-only coverage-v1 audit.

### UNRESOLVED_FIELD_MATRIX

| Scope / key | Before → current | Evidence checked | Next action |
|---|---|---|---|
| `coordination / target-composite-fields` | No target CSV / 0 fields → 0 fields; no entity statuses assigned | `targets/BATCH_000_TARGETS.csv` absent; research CSV header-only; manifest batch 000 has `ids=[]`, `check_count=0` | Keep entity-level evidence empty. Respect BATCH-001's exact target list and existing PARTIAL journal. |
| `coordination / coverage-v1-after-audit` | Supplied baseline only → no fresh after report | `MANIFEST.json`, `package.json`, `scripts/audit-farm.mjs` (writes `FARM_SOURCE_AUDIT.md`, imports V12.1 audit), `scripts/audit-farm-source-review.mjs` (writes inventory/blockers), `scripts/recovery-audit.mjs`, `scripts/audit-route-coverage.mjs`; tracker `batchctl.py` validates/compares/checkpoints but does not generate audits | Locate the authoritative generator or valid same-schema read-only audit command; do not use any of these domain-specific mutative audits as a substitute. |
| `coordination / identity-reconciliation` | Report says 696 Farm + 133 Class → exact same ID sets in current generated catalogs (0 missing, 0 extra) | `reports/coverage-all.csv`; `src/content/farm/catalog-v2.generated.json`; `src/content/classes/catalog.json` | Re-run identity and field comparison after an authoritative new coverage audit; identity match is not field verification. |
| `coordination / audit-freshness-and-delta` | 2026-11-21 10:41:51+07 baseline → remains the only valid coverage-v1 snapshot; later repo edits are not reflected | Manifest `baseline_generated_at`; verified CSV/JSON hashes; existing checkpoint note | No compare/after status can establish progress until a genuine new audit exists. Keep status PARTIAL. |
| `coordination / P0-seed-verification` | Seed facts marked lead/pending → not independently verified in this coordination batch | `sources/research-seeds/RESEARCH_SUMMARY.md`, `items-seed.json`, `class-families-seed.json`; source URLs are contained in the seed records, not treated as checked page visits | Verify exact item/Class, quest, NPC, shop, maps, material leaves and assets in their owning entity batches; do not mark seeds verified. |

### QA and checkpoint

- `batchctl.py validate`: PASS. `batchctl.py show 000` confirms PARTIAL, QA PASS, zero target checks, and the prior note distinguishing the supplied tracker snapshot from a fresh audit.
- `npm run typecheck`: PASS. Targeted entity tests, build, and browser QA were not run for this coordination-only continuation; no app/source files were edited. The full build mutates generated files in this heavily dirty worktree and is not needed to validate baseline inputs.
- No new coverage-v1 after file exists, so no fresh audit or entity delta is claimed. The existing PARTIAL checkpoint was refreshed using `--update`; the previous file was backed up to `checkpoints/BATCH-000.backup-20261121162127.json`. It retains PARTIAL / QA PASS and uses the unchanged supplied baseline as tracker input, explicitly noting it is not an after audit. Its zero-row delta reflects zero target checks, not resolved project work.
- Entity/content fixes: 0. Proven `not_applicable` entity fields: 0. Target images confirmed in this batch: 0 (no targets). No ID is DONE, PARTIAL, or BLOCKED individually; the coordination batch remains PARTIAL because the after-audit generator is unavailable.

This run stops at BATCH-000. Tracker order still resumes BATCH-000 first; BATCH-001 (six Farming IDs, 61 checks) remains pending and was not run here.

## Reopen verification — 2026-11-22

- Revalidated the repo root, branch `main`, HEAD `a0617a253def622b79030056f02ca68f207fc0e5`, and dirty tree: 6,835 status entries (6,753 tracked / 82 untracked), unchanged from the prior checkpoint. No content files were touched.
- Re-ran the pack validator: PASS, same 829 entities / 11,594 checks and matching manifest totals. The pack's CSV remains timestamped 2026-11-21 11:05:42 and has the original checksum; the repo baseline copy is byte-identical.
- Rechecked candidate repo audits. `scripts/audit-farm.mjs` is not read-only: it writes `FARM_SOURCE_AUDIT.md`, then imports `audit-v12-1.mjs`; its Farm-specific report does not match `coverage-v1`. `scripts/audit-farm-source-review.mjs` also writes reports. No valid audit command or newer after-report was found.
- The checkpoint remains PARTIAL / QA PASS / 0 target checks. Any `--update` continues to use the original baseline solely for tracker logging and retains a note that it is not a fresh audit. No entity delta is claimed. BATCH-001 remains pending behind this unfinished coordination checkpoint.
