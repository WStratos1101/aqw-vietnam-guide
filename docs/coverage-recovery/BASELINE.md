# Coverage recovery baseline

Generated from the supplied recovery pack on 2026-11-21. This is a structural coverage snapshot; a `complete` status does not establish Wiki accuracy or asset correctness.

## Repository snapshot

- Repository: `/Volumes/WS-2/Project/aqw-vietnam-guide` (verified with `git rev-parse --show-toplevel`)
- Branch: `main`
- HEAD: `a0617a253def622b79030056f02ca68f207fc0e5`
- Working tree: already heavily modified before this batch. Initial `git status --short` showed 6,827 lines (tracked and untracked); 6,753 tracked changes were counted separately. Nothing was reset, restored, cleaned, or overwritten.
- Package version: read from `package.json` when needed; no version changes in this batch.

## Supplied coverage report

- Schema: `coverage-v1` in `MANIFEST.json`; JSON `schema_version: 1`.
- Generated at: `2026-11-21T10:41:51.903991+07:00`.
- Report repository: `/Volumes/WS-2/Project/aqw-vietnam-guide`.
- `coverage-all.csv` SHA256: `b77d1a06f7edc1f079c9e98a677bae30ab932ee3f5910e3951fa3867a34f1e21` (matches manifest).
- Checks: 11,594 total. Entities: 829 total, 696 Farming and 133 Class.
- Status totals: 5,470 complete; 4,985 in progress; 650 missing; 489 not applicable.
- Farming: 10,397 checks — 4,626 complete; 4,632 in progress; 650 missing; 489 not applicable.
- Class: 1,197 checks — 844 complete; 353 in progress.
- `reports/coverage-class.csv` is a subset view of the same Class identities; do not add its counts to the all-report totals.
- The pack's `batchctl.py validate` was run read-only and returned PASS: 51 prompts, 829 uniquely assigned entities, 11,594 baseline checks, with counts matching the manifest.
- Original report snapshot: [`audits/before.json`](audits/before.json) and [`audits/before.csv`](audits/before.csv).

## Schema and identity

Coverage checks use the composite identity `(area, id, route_id, quest_id, field)` and statuses `missing`, `in_progress`, `complete`, `not_applicable` (the batch tracker also recognizes `not_imported`). CSV columns are `area,id,name,route_id,quest_id,field,status,status_vi,reason,source`.

The report assigns 6,468 Farming checks to `src/content/farm/catalog-v2.generated.json`, 3,929 to `src/content/farm/quest-workflows.generated.json`, 798 to `src/content/classes/catalog.json`, and the remainder to per-Class public JSON files. These are reported source labels, not proof that those files are all source-of-truth inputs.

## Generator and QA command findings

- No repo command or script for generating this supplied `coverage-v1` report was identified. `package.json` provides build/import and QA commands, but its `build` chain mutates generated content and is not a read-only audit.
- `scripts/recovery-audit.mjs` is an Ultra Boss V10 audit; inspection shows it writes Boss, recovery, and asset reports. It is not the coverage-v1 generator and was not run.
- `scripts/audit-route-coverage.mjs` audits Challenge Guide route coverage and writes QA/report files; it is also unrelated.
- The pack's `batchctl.py` is a tracker/compare/checkpoint tool, not the audit generator. `validate` is safe and read-only. `compare` writes an outcome; `checkpoint` writes under the recovery pack's `checkpoints/` and `outcomes/` directories.
- Targeted package commands available include `npm run typecheck`, `npm run test:farm`, `npm test`, and `npm run build`. None was run: batch 000 changes only coordination records, and the build regenerates project data amid a highly dirty working tree.

## Audit freshness and identity reconciliation

The supplied report is dated on the current batch date and its checksum/counts validate. No newer coverage-v1 audit was produced because the corresponding generator/command is absent from the repository. Therefore there is no before/after delta, no independent source verification, and no comparison against all original Farm/Class guide identities beyond the report's assigned 696/133. Research seed files are leads only and remain unverified.

Batch 000 has no target CSV and owns no entity checks. Its evidence ledger therefore has no entity rows. The existing baseline report retains all 11,594 composite check rows for later batches.

## Next batch

The manifest's next entity batch is `BATCH-001` (six P0 Farming identities; 61 checks). Do not infer it is ready or that its baseline remains current until an appropriate coverage audit/generator is available and the exact target checks are inspected.

## Reopen verification — 2026-11-21

- Reopened the BATCH-000 prompt, shared rules, original policy, V2 research protocol, empty `research-jobs/BATCH_000_RESEARCH.csv`, manifest, reports, and all three files in `sources/research-seeds/`. There is no `targets/BATCH_000_TARGETS.csv`; the research CSV has headers only. The P0 seeds cover 12 item records and 8 Class skill-set groups, explicitly as leads/pending facts, not verified content.
- Re-ran `python3 <recovery-pack>/scripts/batchctl.py validate`: PASS, 51 prompts, 829 uniquely assigned entities, 11,594 checks; supplied status totals match. `coverage-all.csv` SHA-256 remains `b77d1a06f7edc1f079c9e98a677bae30ab932ee3f5910e3951fa3867a34f1e21`; repo `audits/before.csv` and `before.json` still match the supplied CSV and JSON hashes.
- Reconciled baseline IDs against current repo catalogs (read-only): Farming 696/696 and Class 133/133; zero missing or extra IDs. Current Farm V2 also contains 27 Enhancement profiles, outside the baseline's 696 physical-item IDs. This identity comparison does not refresh field statuses.
- Current checkout remains at HEAD `a0617a253def622b79030056f02ca68f207fc0e5`, branch `main`, package version `0.2.0`. Current `git status --short` has 6,835 entries (6,753 tracked changes, 82 untracked) versus the initial snapshot's 6,827 total and 6,753 tracked; the +8 status entries are untracked. Existing changes were preserved.
- The supplied audit remains dated `2026-11-21T10:41:51.903991+07:00`. It is still the baseline, not a valid after-audit for later edits. No repo script that writes this `coverage-v1` report was found. `batchctl validate` is input validation; `batchctl compare`/`checkpoint` are tracker commands, not audit generators. No entity source was edited and no coverage status was inferred.
- The existing BATCH-000 checkpoint is PARTIAL / QA PASS, with zero owned checks and an explicit note that the supplied report was used only for tracker logging. It must not be represented as a new audit. Reopen/report details are in [BATCH-000.md](BATCH-000.md).

## Reopen verification — 2026-11-22

Checkout and working-tree counts are unchanged from the 2026-11-21 reopen. The recovery pack still contains only the original 2026-11-21 coverage-v1 report and checksum. `scripts/audit-farm.mjs` was inspected as a candidate and excluded: it writes Farm/V12 reports and does not emit the supplied schema. No new read-only coverage-v1 generator or after report was found; prior ID reconciliation remains 696/696 Farming and 133/133 Class.
