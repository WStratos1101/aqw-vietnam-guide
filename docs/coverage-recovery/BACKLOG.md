# Coverage recovery backlog

Updated 2026-11-21 from the supplied baseline. Structural statuses are not source verification.

## BATCH-002 continuation — 2026-11-22

BATCH-002 is **PARTIAL** for all six requested IDs. Its supplied frozen baseline is 105 checks (12 missing, 36 in progress, 55 complete, 2 N/A); those counts are not a fresh after audit. Exact Wiki checks corrected/confirmed descriptions for five targets and boosts for Burning Blade (2) and Providence; canonical source now records these facts. No new N/A claims were made. Burning Blade item URL returned 404 on direct open. Images remain unverified and were not imported. Lumina Elementi's direct seven-input recipe is verified, but nested material leaves/current access remain incomplete. See [BATCH-002.md](BATCH-002.md) and exact-key [evidence CSV](BATCH-002-evidence.csv).

The repo's `scripts/build-farm-v2.mjs` is the data generator, not a coverage-v1 audit. No valid command to regenerate `coverage-all.json/csv` has been located; therefore no batch compare delta/checkpoint `after` snapshot is claimed. Next action within this batch: verify all leaf routes and assets; locate authoritative coverage-v1 generator before status measurement. Do not start BATCH-003 while this PARTIAL batch remains unresolved.

## Current audit counts

| Area | Entities | Checks | Complete | In progress | Missing | Not applicable |
|---|---:|---:|---:|---:|---:|---:|
| Farming | 696 | 10,397 | 4,626 | 4,632 | 650 | 489 |
| Class | 133 | 1,197 | 844 | 353 | 0 | 0 |
| Total | 829 | 11,594 | 5,470 | 4,985 | 650 | 489 |

## Open coordination blockers

1. **Coverage-v1 scanner located during BATCH-002.** Use the read-only AQW Neos scanner identified in the BATCH-002 report. Earlier checkpoints recorded the tooling available at their run time.
2. **Audit delta unavailable.** No fresh `coverage-all.json` was generated, so changes since the supplied 10:41:51+07:00 report cannot be measured. Batch 000 has no target CSV/checks; `compare 000` would compare zero target rows and cannot establish entity progress.
3. **Original-guide identity coverage is not independently reconciled.** The 696/133 identities are report counts only. The P0 research seeds are unverified leads and do not establish facts or completeness.
4. **Asset status remains outside this coverage schema.** No images were checked or verified in batch 000.
5. **Working tree is pre-existing and heavily dirty.** Preserve all pre-existing changes. Build and content generators are deferred because they write generated sources and could collide with this state.

## BATCH-000 re-open (2026-11-21)

- `batchctl.py validate`: PASS. Supplied coverage-v1 report and repo `audits/before.*` snapshots still match their manifest hashes and aggregate counts.
- ID reconciliation against current catalogs: 696/696 Farming physical-item IDs and 133/133 Class IDs match exactly (zero missing/extra). The separate 27 Enhancement profiles in Farm V2 are not an ID discrepancy in the 696-item report.
- Current checkout: branch `main`, HEAD `a0617a253def622b79030056f02ca68f207fc0e5`, 6,835 `git status --short` entries (6,753 tracked changes, 82 untracked); original baseline recorded 6,827 total / 6,753 tracked. The additional eight status entries are untracked. No changes were cleaned or overwritten.
- There is still no same-schema coverage-v1 report generator in repo. No fresh after report or entity status delta was created. `batchctl checkpoint 000 --update` saved a backup and refreshed the PARTIAL tracker log using the unchanged baseline snapshot; its empty delta has zero batch-owned rows. BATCH-000 remains coordination-only and PARTIAL; there are no entity fields to mark complete or N/A. `batchctl next` continues to prioritize resuming BATCH-000 before BATCH-001.

## BATCH-001 progress (2026-11-21)

- Six exact Farming IDs have source-record updates and six Wiki-linked local item images with matching visual checks and recorded SHA-256 values. See [BATCH-001.md](BATCH-001.md) and the 61-row [evidence ledger](BATCH-001-evidence.csv).
- Five items have source-backed boost records; Ultimate Lich King (Permanent) remains `unverified` with no inferred “no boost.” All six current availability fields remain `unknown`; Taro item membership is `non-member` while its quest is Member-only, and its base item level remains unsourced.
- Acquisition sources now describe Nightmare Carnax's six-ingredient merge, Hollowborn Reaper's five-ingredient merge and rank gate, Void Avenger's Eternal Rest quest and 11 inputs in one turn-in, Taro's Member-only quest versus non-member item, ULK's 10,000-token merge, and Burning Blade's two-option OR route with the Nostalgia access condition. Nested ingredient sources and live availability remain open. No merge-only question is promoted to `not_applicable` without a valid coverage audit.
- Latest Farm V2 generator output: 723 total records (696 physical items + 27 Enhancement profiles), 689 with images, 7 missing, 674 pending review. These V2 metrics are a different schema and must not be substituted for coverage-v1 baseline counts.
- BATCH-001 remains **PARTIAL**: no valid fresh coverage-v1 output is available and nested routes/live availability remain unresolved. The complete V4 interaction assertion passes 20/20; Chromium smoke instead fails in a separate Enhancement case. Full `npm run build` and typecheck passed. See the batch report and 61-row evidence ledger for current facts and exact sources.
- Next manifest entry after BATCH-001 is BATCH-002. Its current status appears below. Identify the authoritative coverage-v1 audit generator and resolve the open batch fields; preserve all existing worktree changes.

## BATCH-002 re-open (2026-11-22)

- **PARTIAL** cho sáu ID và 105 dòng baseline. URL hiện hành Burning Blade, hai đường Book of Lore của pet, nguồn trực tiếp của Lumina và sáu ảnh đúng biến thể đã được phục hồi. Xem [báo cáo](BATCH-002.md) và [sổ bằng chứng](BATCH-002-evidence.csv).
- Còn base level, khả năng truy cập live, bốn trường boost, các nhánh nguyên liệu lồng sâu. Hai N/A baseline có bằng chứng drop. Giữ trạng thái PARTIAL khi tiếp tục 002.
- Đã tìm lại scanner coverage-v1 của AQW Neos. Audit 002 giữ đủ 105 khóa, còn 4 missing + 36 in_progress. Checkpoint 002 ghi PARTIAL, QA FAIL do hai lỗi isolation có sẵn.
- BATCH-003 là mục kế tiếp theo manifest. Việc chạy tiếp cần một phiên riêng và xử lý checkpoint theo hàng đợi.

## BATCH-003 (2026-11-22)

- **PARTIAL.** 12 Class, 108 khóa, 32 check chuyển sang complete. Còn 17 in_progress. Xem [báo cáo](BATCH-003.md) và [sổ bằng chứng](BATCH-003-evidence.csv).
- Còn combo CardClasher/Kathool, metadata hồ sơ, các record skill giữ riêng do phiên bản và điều kiện route/variant cần đối chiếu trong client.
- BATCH-004 là mục kế tiếp theo manifest. Phiên này kết thúc sau checkpoint 003.

## BATCH-004 (2026-11-22)

- **PARTIAL.** 12 Class và 108 khóa baseline. 32 chuyển sang complete, còn 17 in_progress. Xem [báo cáo](BATCH-004.md) và [sổ bằng chứng](BATCH-004-evidence.csv).
- Còn combo PaladinSlayer/Scion, dữ liệu skill theo phiên bản, một số nhánh nguyên liệu và điều kiện quyền truy cập live.
- BATCH-005 là mục kế tiếp theo manifest. Phiên này kết thúc sau checkpoint 004.

## BATCH-005 (2026-11-22)

- **PARTIAL · QA FAIL.** 20 ID và 330 khóa baseline. Audit sau trên tập khóa gốc có 198 complete, 98 in_progress, 23 missing, 4 N/A, 7 UNOBSERVED. Bảy khóa quest trống có chín khóa cụ thể thay thế, xem [báo cáo](BATCH-005.md) và [sổ bằng chứng](BATCH-005-evidence.csv).
- Mở lại bốn N/A boost cần xác nhận trong game. Còn quyền mở, membership/base level, cây lá và route Dual Blinding Light of Destiny. 20 ảnh hiện có đã đối chiếu nguồn và hash.
- Mục kế tiếp theo manifest là BATCH-006.

## Queue

- Tracker resume priority is BATCH-000 (`RESUME_UNFINISHED`, PARTIAL checkpoint). After resolving/closing that coordination record, BATCH-001 is the next entity batch: six P0 Farming identities, 61 checks. Use its exact target CSV; do not skip or broaden.
- Use the read-only AQW Neos coverage scanner recorded in BATCH-002 for fresh audits.
- Resolve each field from exact item/Class/Quest Wiki pages or original guide evidence; keep `missing`/`in_progress` when evidence is insufficient.


## BATCH-006 — 2026-11-23

- **PARTIAL / QA FAIL**, 20/20 IDs. 272 original keys: 116 complete, 105 in_progress, 21 missing, 2 N/A, 28 UNOBSERVED. 5 named quest keys mới complete cấu trúc; không tính khóa biến mất là fixed.
- 19 missing → complete, 6 missing → in_progress, 8 in_progress → complete. 18 boost sets, 5 base levels, 3 direct acquisition quests + 2 material-source quests, 5 shop-gate scope corrections, Frostval shop/quest tách biệt.
- 13 missing có chứng cứ method N/A nhưng external scanner chưa hiểu applicability; không sửa audit output. Hai Class boost NONE thiếu chứng cứ được reopen. Còn membership/access/base-level/rarity/leaf/OR verification và host browser QA.
- 20 ảnh local được kiểm nguồn/hash và mở xem, không tải ảnh mới. Batch data/DOM 10/10, typecheck/lint/build/bundle và build tests PASS; related suite còn một assertion đếm 696 thay vì catalog 723 có sẵn. Browser bị server EPERM, 0 cases.
- [Report](BATCH-006.md), [272-row evidence](BATCH-006-evidence.csv), [unresolved matrix](BATCH-006-unresolved.csv), [5 new keys](BATCH-006-new-checks.csv). Audit scanner gốc không sửa, output cuối `audits/batch-006-after-final/coverage-all.json`.
- Tracker gốc tại Downloads không ghi được do sandbox; byte-identical local tracker + checkpoint trong repo giữ kết quả. Checkpoint **PARTIAL / QA FAIL**, không có DONE attestation.
- **Manifest next: BATCH-007. Chưa chạy; phiên này dừng sau 006.** Các Queue/checkpoint đoạn trước là lịch sử, không được dùng thay explicit scope của batch này.

## BATCH-007 — 2026-11-23

- **PARTIAL / QA FAIL**, đúng 20/20 IDs. 405 keys: 106 complete, 274 in_progress, 14 missing, 11 UNOBSERVED; 0 keys mới. Không tính 11 downstream checks bị loại là fixed.
- 17 missing → complete (boost), 9 missing → in_progress (quest direct materials), 7 Level in_progress → complete. 11 method N/A chứng minh riêng còn bị scanner báo missing. Mở lại 3 Class boost NONE thiếu chứng cứ.
- 20 ảnh local đã mở, hash và exact source link khớp; không thay/tải artwork. Horned Armet live page redirect blocked, cache được ghi riêng. 201 quest direct panels khớp snapshot; full leaf totals/access/availability còn PARTIAL.
- Build/typecheck/lint + 10 build tests PASS. Targeted tests cuối xem log và report. Related public-workflows 39/40, assertion baseline 696 vs 723; không sửa QA/schema. Browser local EPERM, 0 cases.
- [Report](BATCH-007.md), [405-row evidence](BATCH-007-evidence.csv), [unresolved field matrix](BATCH-007-unresolved.csv), audit mới `audits/batch-007-after/coverage-all.json`.
- Downloads tracker không được sandbox cho ghi outcomes/checkpoints; log gốc + byte-identical repo tracker giữ kết quả. Checkpoint `checkpoints/BATCH-007.json`, PARTIAL / QA FAIL.
- Batch tiếp theo: **008**, chưa chạy. Phiên này dừng sau Batch 007.

## BATCH 008 — PARTIAL (2026-11-25)

- Chỉ 20 IDs của [BATCH-008.md](BATCH-008.md); [ledger 305 composite keys](BATCH-008-evidence.csv), [unresolved matrix](BATCH-008-unresolved.csv), [23 keys mới](BATCH-008-new-checks.csv).
- 17 missing → complete, 3 missing → in_progress, 5 Level in_progress → complete. 5 placeholder quest keys UNOBSERVED không tính resolved; 4 unsupported Boost N/A được mở lại. Có 17 kết luận N/A chỉ cho direct merge quest/shop purchase recipe; không xóa yêu cầu của material/unlock quests.
- 20/20 ID PARTIAL. Champion Ender exact live item redirect BLOCKED; Djinn Essence redirect và ULTRA Sepulchure timeout giữ giới hạn theo từng field. Còn full material leaf/yield/access/availability, Class rarity và no-boost evidence cho Zular/Bright Knight/Caladbolg/Blaze Binder.
- 20 ảnh local đã mở, hash và exact-page image link khớp; không thay/tải/tạo artwork. 99 direct quest panels khớp, không phải full-chain certifications. Graph lookup gaps có path và next action trong artifacts/qa/batch-008/material-graph-review.json.
- Targeted data/DOM/source/material 27/27 PASS; sau full build 38/38 PASS gồm 11 build tests. Typecheck/build PASS. Browser BLOCKED listen EPERM, 0 cases/screenshots; checkpoint QA FAIL. Giữ nguyên hash các thay đổi có trước.
- Batch root thực ngoài writable sandbox: compare/checkpoint gốc bị từ chối ghi outcomes. Log gốc giữ lại; tracker byte-identical mirror trong repo và checkpoint repo được lưu cùng evidence. Không gắn whole-batch source/assets verified.
- Batch kế tiếp 009, NOT RUN. Không commit/push/deploy. Không tuyên bố toàn project DONE.

## BATCH 009 — PARTIAL (2026-11-25)

- Đúng 20 IDs / 322 composite keys: [report](BATCH-009.md), [evidence ledger](BATCH-009-evidence.csv), [unresolved matrix](BATCH-009-unresolved.csv), [14 new keys](BATCH-009-new-checks.csv).
- 12 missing → complete (boost), 10 missing → in_progress (direct materials), 2 Level in_progress → complete. 8 unsupported Boost N/A mở lại; 5 placeholder keys UNOBSERVED không count resolved. Sau: 44 complete / 260 in_progress / 13 missing / 5 UNOBSERVED. Có 9 baseline method N/A và một source N/A của Darkside Gear, không thay scanner status.
- Cả 20 ID PARTIAL: còn material leaf/yield/access/availability và no-boost evidence. Corpse direct-open redirect nhưng exact Wiki search text/cache khớp; Saeculum Gem yield conflict chưa tính guaranteed runs. Dual FiendLord's Claymores giữ Rare/historical access; owned Bloodletter khác consumed reagents.
- 20 ảnh local đã mở, hashes/original links đúng exact item. 130 direct quest panels khớp; 378 graph cache/identity gaps có path và next action, không phải số item thiếu/live URL failures.
- 30/30 Farm targeted PASS; typecheck, lint và final build PASS. Post-build 40/41: Boss SSR preview assertion tại /ultra-boss/ultra-isharmla FAIL sau thay đổi V5 đồng thời ngoài batch. Browser BLOCKED listen EPERM, 0 cases/screenshots; checkpoint QA FAIL. Không sửa Ultra/test guard để làm PASS.
- Đã khắc phục parser heap retention bằng bounded loader và clone weekly receipts trước sửa target; final regression xác nhận toàn bộ 703 outside-target Farm records và old shared quests giữ nguyên. UltraBoss.tsx có external V5 edit được giữ nguyên, ghi exception trong preservation-check.json.
- Scanner cuối: audits/batch-009-after-final/coverage-all.json, cùng bytes/schema gốc. Compare/checkpoint gốc bị sandbox chặn ghi ngoài repo; log gốc giữ lại, tracker byte-identical mirror và checkpoint repo lưu bằng chứng thực tế.
- Batch tiếp theo 010, NOT RUN. Dừng sau 009; không commit/push/deploy, không tuyên bố toàn project DONE.


### Cập nhật 2026-11-28

- Xác nhận Empowered Bloodletter có điều kiện `pseudo-rare` từ Wiki và snapshot đã kiểm hash. Audit mới ghi 12 missing, 261 in_progress, 44 complete và 5 unobserved trên 322 khóa gốc. Cả 20 ID vẫn PARTIAL. [Báo cáo](BATCH-009.md) · [Evidence ledger](BATCH-009-evidence.csv) · [Trường còn mở](BATCH-009-unresolved.csv)
- QA PASS với 36/36 ca sau build, Chromium 40/40 ca và hash khớp 20/20 ảnh local. Batch 010 chưa chạy. [Kết quả QA](../../artifacts/qa/batch-009/verification.json)


## BATCH 010 — PARTIAL (2026-11-28)

- 20 ID, 288 khóa. Sau audit còn 16 missing, 208 in_progress, 64 complete. 19 boost hoàn tất, 5 availability có thêm chứng cứ, 2 Base Level hoàn tất. 5 khóa direct merge được chứng minh N/A và vẫn hiện missing theo scanner. [Báo cáo](BATCH-010.md) · [Ledger](BATCH-010-evidence.csv) · [Trường còn mở](BATCH-010-unresolved.csv)
- QA PASS. 37/37 test sau build, Chromium 40/40, 20/20 ảnh khớp nguồn và hash, 703 record ngoài batch giữ nguyên. Batch 011 chưa chạy. [QA](../../artifacts/qa/batch-010/verification.json)


## BATCH 011 — PARTIAL (2026-11-29)

- Đối chiếu 20 ID và 224 khóa gốc. Audit còn 14 missing, 112 in_progress, 94 complete và 4 UNOBSERVED. Bổ sung 15 boost, phục hồi nguyên liệu từng lượt cho 5 item, chứng minh 14 bước Merge có trường quest N/A và kiểm 20/20 ảnh local. [Báo cáo](BATCH-011.md) · [Ledger](BATCH-011-evidence.csv)
- Còn mở boost âm tính, cấp trang bị, membership/availability và nguồn nguyên liệu phụ. TypeScript, lint, build, 3/3 test Batch 011 và 20/20 ca DOM đạt. QA FAIL vì sáu lỗi đã tái hiện trên dữ liệu trước sửa. Chromium bị chặn. Lượt này dừng ở Batch 011. [QA](../../artifacts/qa/batch-011/verification.json)


## BATCH 012 — PARTIAL (2026-11-29)

- Audit 286 khóa gốc còn 19 missing, 132 in_progress, 135 complete và 0 UNOBSERVED. Đã bổ sung ba tuyến Merge, chứng thực rarity Seasonal của Shadow Dragon Shinobi và cấp 50 của ShadowScythe General. Scanner còn báo missing cho 16 khóa gốc có bằng chứng N/A và một khóa của tuyến đổi Hollowborn. [Báo cáo](BATCH-012.md) · [Ledger](BATCH-012-evidence.csv)
- Còn thiếu ba nhãn rarity Class, xác minh boost âm tính, availability trực tiếp và một số nhánh nguyên liệu. 7/7 test riêng, 20/20 ca DOM và 20/20 ảnh đạt. QA tổng FAIL vì năm lỗi hồi quy đã tái hiện trên baseline. Chromium bị sandbox chặn. Batch kế tiếp là 013.

## BATCH 012 — PARTIAL (2026-11-28, kiểm tra lại)

- 20 ID, 286 khóa gốc. Audit mới còn 20 missing, 132 in_progress và 134 complete. Lượt này hai availability từ missing sang in_progress và cấp 80 của Hollowborn Vindicator được xác minh. Ba khóa mới thuộc đường đổi Hollowborn Oblivion Blade. Scanner còn 16 khóa gốc và một khóa mới đã có nguồn chứng minh N/A đúng bước. [Báo cáo](BATCH-012.md) · [Ledger](BATCH-012-evidence.csv) · [Trường còn mở](BATCH-012-unresolved.csv)
- Còn thiếu rarity Class, xác minh boost âm tính, nhánh nguyên liệu và trạng thái live hoặc seasonal. Đã rà 20/20 ảnh local bằng hash, link nguồn và giải mã. Build, typecheck, lint, 18/18 test tập trung và 20/20 ca DOM đạt. QA tổng FAIL vì hai lỗi hồi quy đã có và Chromium bị sandbox chặn. Batch 013 là batch kế tiếp trong gói.


## BATCH 013 — PARTIAL (2026-11-28)

- 20 ID, 395 khóa gốc. Sau audit có 19 missing, 182 in_progress, 193 complete và 1 unobserved. Có 10 khóa Merge có bằng chứng N/A. Khóa quest trống của Void BattleMage được thay bằng khóa Raask thật. [Báo cáo](BATCH-013.md) · [Ledger](BATCH-013-evidence.csv) · [Trường còn mở](BATCH-013-unresolved.csv)
- QA PASS. git diff --check, typecheck, lint, production build và prerender PASS. 18/18 test targeted, 41/41 test sau build, Chromium 40/40 ca ở 375px và 1440px. Registry giữ nguyên 804 quest cũ, thêm đúng một quest Raask. Batch 014 chưa chạy.


- Lượt 29/11 cập nhật 15 route Merge, gồm phí 100.000 Gold của StoneCrusher và NPC/điều kiện vào shop. Đối chiếu 68 quest và 20/20 ảnh. Audit sau vẫn có 19 missing, 182 in_progress, 193 complete và 1 unobserved trên 395 khóa gốc. QA tổng FAIL do 6 lỗi đã tái hiện trước sửa và Chromium bị sandbox chặn. Typecheck, lint, build, 5/5 test riêng và 20/20 kiểm tra DOM đạt. [Báo cáo lượt mới](BATCH-013.md) · [Ledger](BATCH-013-evidence.csv)

## BATCH 014 — PARTIAL (2026-11-28)

- 20 ID, 296 khóa. Audit sau sửa còn 6 missing, 115 in_progress, 171 complete và 4 unobserved. Có 5 trường Shop/Merge có chứng cứ N/A. Hai tuyến Adept giữ đúng Artifact Hunting và Astral Mantle tách Valiance/Elysium. [Báo cáo](BATCH-014.md) · [Ledger](BATCH-014-evidence.csv) · [Trường còn mở](BATCH-014-unresolved.csv)
- QA PASS. git diff --check, typecheck, lint, production build và prerender PASS. 18/18 test targeted, 41/41 test sau build, Chromium 40/40 ca ở 375px và 1440px. Batch 015 chưa chạy.

### Kiểm tra lại Batch 014 ngày 2026-11-29

- Cả 20 ID PARTIAL. Trong 296 khóa gốc còn 5 missing, 115 in_progress, 171 complete và 5 UNOBSERVED. Panel thật của Lae có thêm một khóa complete. Đã tính lại chuỗi Merge mũ Shogun, tránh cộng hai lần lượt Lae và xác minh NPC/điều kiện mở shop. Còn rarity ArchMage, boost âm tính, availability và các nhánh nguyên liệu chưa xác minh. [Báo cáo](BATCH-014.md) · [Ledger](BATCH-014-evidence.csv) · [Trường còn mở](BATCH-014-unresolved.csv)
- Đối chiếu 20/20 ảnh và 54 panel quest. Build, TypeScript, lint và 7/7 test riêng đạt. QA tổng FAIL do sáu ca hồi quy tái hiện từ baseline và trình duyệt bị chặn. Batch kế tiếp là 015. [QA](../../artifacts/qa/batch-014/nov29-verification.json)

## BATCH 015 — PARTIAL (2026-11-29)

- 20 ID và 202 khóa gốc. Audit sau có 54 complete, 127 in_progress, 15 missing, 5 N/A và 1 UNOBSERVED. Năm Boost, một Base Level và bốn kế hoạch nguyên liệu chuyển complete. 15 missing về nguyên liệu từng quest có chứng cứ N/A ở bước nhận trực tiếp bằng merge. Scanner v1 vẫn ghi missing. Mở lại 14 nhãn không boost thiếu nguồn. [Báo cáo](BATCH-015.md) · [Sổ bằng chứng](BATCH-015-evidence.csv) · [Audit sau](audits/batch-015-after/coverage-all.json)
- 20 ảnh local đã đối chiếu ảnh gốc đúng biến thể, hash, decode và contact sheet. Còn nguồn boost âm tính, Base Level, availability trong game và các nhánh vật liệu lồng sâu. Wiki item và Doom Merge mâu thuẫn 15/20 Dark Spirit Orb, kế hoạch dùng 20 theo bảng shop và guide gốc.
- Chạy generator, 6/6 targeted, 3/3 DOM, TypeScript, lint, production build và prerender thành công. QA tổng FAIL vì 5 lỗi suite Farm tái hiện từ baseline. Browser QA bị môi trường chặn. Checkpoint chính thức PARTIAL / QA FAIL trong gói batch.
- Mục kế tiếp theo manifest là BATCH 016. Phiên này chỉ chạy 015.

## BATCH 016 — PARTIAL (2026-11-29)

- Cả 20 ID đã được rà. Trong 250 khóa gốc, audit sau có 133 complete, 109 in_progress và 8 missing. Thêm 3 khóa cho tuyến Juggernaut với 2 complete và 1 in_progress. Xác minh 11 Boost, 3 Base Level và 20 ảnh local. [Báo cáo](BATCH-016.md) · [Sổ bằng chứng](BATCH-016-evidence.csv) · [Audit sau](audits/batch-016-after/coverage-all.json)
- Scanner v1 còn báo missing cho bảy giao dịch Chaos Avenger giá 0 AC dùng chung quest mở shop và một bước đổi Dual Crystal tại Yulgar. Cả tám trường có bằng chứng N/A ở bước nhận trực tiếp. Còn 9 Boost âm tính thiếu chứng cứ, Base Level của 17 món, availability trong game, membership của Corrupted Dragon Slayer và các tổng nguyên liệu phụ thuộc.
- Targeted 5/5, smoke DOM 3/3, TypeScript, lint và production build thành công. QA tổng FAIL vì 5 lỗi suite Farm có sẵn trước sửa. Chromium và WebKit chưa chạy được QA trang. Checkpoint chính thức PARTIAL / QA FAIL trong gói batch.
- Mục kế tiếp theo manifest là BATCH 017. Phiên này chỉ chạy 016.

## BATCH 017 — PARTIAL (2026-11-29)

- 20 ID, 285 khóa. Audit sau có 158 complete, 119 in_progress, 8 missing và 0 UNOBSERVED. Xác minh 12 Boost, bốn Base Level và hai tổng nguyên liệu. Sáu giao dịch Merge và ba khóa Contract With the Abyss có chứng cứ N/A. Scanner v1 vẫn ghi các trạng thái cấu trúc tương ứng. Đã mở lại tám Boost âm tính thiếu nguồn. [Báo cáo](BATCH-017.md) · [Sổ bằng chứng](BATCH-017-evidence.csv) · [Audit sau](audits/batch-017-after/coverage-all.json)
- Xác nhận 20/20 ảnh local và 62 panel quest. Còn thiếu hai Rarity Class, chứng cứ âm tính cho tám Boost, Base Level, availability trong game và một số nhánh nguyên liệu.
- Targeted 5/5, DOM 20/20, TypeScript, lint và production build đạt. QA tổng FAIL vì năm ca liên quan đã có trong baseline. Chromium và WebKit lỗi lúc khởi chạy. Checkpoint chính thức PARTIAL / QA FAIL. Batch kế tiếp theo manifest là 018.

## BATCH 018 — PARTIAL (2026-11-29)

- Đối chiếu 20 ID, đủ 265 khóa gốc. Audit sau có 132 complete, 123 in_progress, 7 missing, 2 not_applicable và 1 UNOBSERVED. Đã bổ sung 10 Boost và ba cây nguyên liệu OR. Bảy missing có chứng cứ N/A ở bước nhận bằng Merge. Thêm tuyến Zoshi và lựa chọn quest từ Sword of Nulgath. [Báo cáo](BATCH-018.md) · [Sổ bằng chứng](BATCH-018-evidence.csv) · [Audit sau](audits/batch-018-after/coverage-all.json)
- Đối chiếu 20 ảnh local về nguồn, hash và decode. Còn mở chứng cứ Boost âm tính, một số Membership, Base Level, availability trong game và các nhánh farm nguyên liệu sâu. Scanner v1 vẫn ghi bảy giao dịch Merge là missing.
- Targeted 6/6, DOM 22/22, TypeScript, lint và production build đạt. Suite liên quan 73/82 với cùng chín ca lỗi baseline. Chromium và WebKit bị chặn khi khởi chạy. Checkpoint chính thức PARTIAL / QA FAIL. Mục kế tiếp theo manifest là 019.

## BATCH 019 — PARTIAL (2026-11-29)

- 20 ID, đủ 327 khóa gốc. Audit sau có 167 complete, 158 in_progress, 2 missing và 0 UNOBSERVED. Hai Boost missing chuyển complete, 16 khóa missing khác chuyển in_progress với nguồn route hoặc shop, và hai khóa Merge có chứng cứ N/A. Thêm 14 khóa complete. [Báo cáo](BATCH-019.md) · [Sổ bằng chứng](BATCH-019-evidence.csv) · [Audit sau](audits/batch-019-after/coverage-all.json)
- Sáu Boost có nguồn dương tính và 20/20 ảnh local đã kiểm tra. Còn 14 Boost âm tính, Base Level, availability trong client và nguyên liệu một số nhánh, gồm quest coin của Dwobo.
- Targeted 34/34, TypeScript chạy lại, lint và production build cô lập đạt. Chromium và WebKit không khởi chạy được nên QA tổng FAIL. Checkpoint chính thức PARTIAL / QA FAIL. Batch tiếp theo theo manifest là 020.

## BATCH 020 — PARTIAL (2026-11-30)

- 20 ID, 310 khóa gốc. Audit sau có 153 complete, 129 in_progress, 4 missing, 2 N/A và 22 UNOBSERVED. Xác minh 15 Boost có nguồn dương tính, bổ sung chi phí của hai biến thể Goliath và chứng minh N/A ở ba giao dịch Merge. Scanner vẫn báo ba khóa Merge thiếu quest. 22 khóa UNOBSERVED là liên kết quest trực tiếp đã bỏ khỏi Image of Dage. [Báo cáo](BATCH-020.md) · [Sổ bằng chứng](BATCH-020-evidence.csv) · [Audit sau](audits/batch-020-after/coverage-all.json)
- Còn Rarity hiện hành của Heroic Naval Commander, 5 Boost thiếu nguồn, 5 Membership, 18 Base Level, availability trong client và các nhánh nguyên liệu hoặc điều kiện sở hữu. Cả 20 ảnh local đã xác nhận theo snapshot, hash và decode. Kiểm tra tĩnh đạt 20/20 trang prerender.
- Targeted 5/5, TypeScript, lint và production build cô lập đạt. Suite liên quan 83/86, còn ba lỗi baseline. Chromium và WebKit bị chặn khi khởi chạy. Trạng thái PARTIAL / QA FAIL. Mục kế tiếp theo manifest là 021.

## BATCH 021 — PARTIAL (2026-11-30)

- 20 ID, 344 khóa gốc. Audit sau có 216 complete, 116 in_progress, 5 missing, 6 N/A và 1 UNOBSERVED. Có 5 khóa phát sinh của Avatar's Rage. 12 Boost thiếu có chứng cứ dương tính và 3 Availability thiếu đã có tuyến shop. Legion Forge Visor có chứng cứ N/A cho quest nhận trực tiếp và scanner còn báo missing. [Báo cáo](BATCH-021.md) · [Sổ bằng chứng](BATCH-021-evidence.csv) · [Audit sau](audits/batch-021-after/coverage-all.json)
- Còn Rarity của bốn Class, tám Boost chưa có chứng cứ, Base Level và availability ở các ID trong báo cáo, tổng các cây phụ thuộc, hai nhánh Kathool và khóa audit cũ UNOBSERVED. Đã kiểm tra 20/20 ảnh local và 20/20 trang prerender.
- Targeted 5/5, TypeScript, lint, build cô lập và kiểm tra Happy DOM sáu trang đạt. Suite liên quan 33/37 với bốn lỗi baseline. Chromium và WebKit không khởi chạy được. QA FAIL. Mục kế tiếp theo manifest là 022.

## BATCH 022 — PARTIAL (2026-11-30)

- 20 ID và đủ 298 khóa. Audit sau ghi 162 complete, 118 in_progress, 12 missing và 6 N/A; không có UNOBSERVED. Bảy Boost và cây OR sáu quest Daily của Lineage of Devastation chuyển complete. Năm khóa Merge có bằng chứng N/A cho quest nhận trực tiếp và scanner còn báo missing. [Báo cáo](BATCH-022.md) · [Sổ bằng chứng](BATCH-022-evidence.csv) · [Audit sau](audits/batch-022-after/coverage-all.json)
- Còn 7 Rarity Class, 13 Boost thiếu chứng cứ, 18 Base Level, 20 Availability và các nguồn farm/gate của 16 tuyến có nguyên liệu in_progress. Đã kiểm 72 panel quest, 20 ảnh local và 20 ảnh trong prerender. [Sổ ảnh](BATCH-022-image-audit.csv)
- Targeted 4/4, TypeScript, lint, production build cô lập và Happy DOM 20/20 đạt. Suite liên quan 87/91 với bốn lỗi đã tái hiện ở baseline. Chromium và WebKit dừng khi khởi chạy. QA FAIL. Mục kế tiếp theo manifest là 023.
