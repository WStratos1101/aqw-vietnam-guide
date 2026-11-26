# BATCH 008 — PARTIAL

Đối chiếu 2026-11-25. Chỉ 20 canonical IDs / 305 composite keys của Batch 008. Batch root thực tế: `/Volumes/WS-2/Project/Recovery Batch guide AQW/AQWVN-Codex-Batch-Recovery-20261121`. Bảo toàn thay đổi có trước, gồm Batch 006/007 và Isharmla V4. Không commit/push/deploy/reset/restore/clean.

## Audit delta

Trước: `{'in_progress': 165, 'complete': 96, 'not_applicable': 4, 'missing': 40}`. Sau trên cùng 305 khóa: `{'in_progress': 167, 'complete': 118, 'UNOBSERVED': 5, 'missing': 15}`.

- 17 missing → complete: 16 bộ boost đúng item và một hướng dẫn.
- 3 missing → in_progress: bổ sung nguyên liệu trực tiếp, chưa chứng minh toàn bộ leaf graph.
- 5 in_progress → complete: Base Level ghi rõ trên item, khác yêu cầu level của quest.
- 4 Boost not_applicable → in_progress: bỏ khẳng định không boost thiếu chứng cứ, không thay bằng giá trị giả.
- 5 missing → UNOBSERVED: placeholder quest_id rỗng được thay bằng quest ID thật. Không tính là sửa xong. Có 23 khóa mới: 5 complete, 15 in_progress, 3 missing, gồm các tuyến nhận riêng.
- 17 phát hiện N/A có phạm vi: 9 quest nhận trực tiếp của merge và 8 recipe mua trực tiếp của shop. Scanner vẫn giữ trạng thái riêng; không sửa QA/schema để tăng coverage.

## Thay đổi có chứng cứ

Zular: quest Armor of Zular tiêu hao Djinn's Essence ×100. Caladbolg: mỗi lượt tiêu hao Token ×5 + Soul Shard ×1; Legion Titan và một trong hai Altar là điều kiện sở hữu. Caladbolg là random reward, không có số lượt/tổng chi phí bảo đảm.

Bright Knight: Seal of Light và Seal of Darkness là hai daily riêng, mỗi quest thưởng một Seal. Công thức ×50 mỗi loại + 1.000.000 Gold; có thể làm song song, không cộng thành 100 ngày. Hai boss đúng là ULTRA Alteon/ULTRA Sepulchure tại alteonbattle/sepulchurebattle, không phải Ultra Chaos Alteon.

Blade of Awe giữ ba phương án riêng: merge năm Legendary, mua 0 AC sau Find the Runes!/Rank6, hoặc đổi Dual Blades tại Nostalgia Quest. Năm Find quests đổi từng Found item sang Legendary tương ứng. Reverse exchange không kế thừa Region Museum và không cộng cùng recipe chính. BLoD giữ shop 0 AC với owned Note, 17 workflow cũ, và thêm reverse Dual exchange riêng. Không expand vòng trao đổi thành tổng nguyên liệu.

Awescended Base Level98 khác Awe-scention Level100: armor/cowl/wings có Gold30, CP50, Rep50; armblades All40. Blood Ranger armor Dragon40 khác hai weapon Dragon50. Celestial hai weapon Elemental75 khác armor tagged40; Void Highlord là điều kiện sở hữu của Finale, không tiêu hao. Champion Ender giữ lựa chọn một trong 11 reward và Voucher non-mem. Aspect nhận Indulgence qua Circles of Fate; Cape Fragment qua quest đổi Cape Shard, không ghi drop thẳng từ Binky. Chaorrupter Free Player dùng ×250 mỗi nguyên liệu và boost Chaos/Drakath50, tách bản Legend.

## Trạng thái từng ID

| ID | Kết quả | Missing / in_progress / UNOBSERVED còn lại |
| --- | --- | --- |
| `armor-of-zular` | PARTIAL | 0 / 8 / 1 |
| `aspect-of-luxuria` | PARTIAL | 0 / 6 / 1 |
| `awescended` | PARTIAL | 1 / 4 / 0 |
| `awescended-omni-armblades` | PARTIAL | 1 / 4 / 0 |
| `awescended-omni-cowl` | PARTIAL | 1 / 4 / 0 |
| `awescended-omni-wings` | PARTIAL | 1 / 4 / 0 |
| `blade-of-awe` | PARTIAL | 0 / 3 / 1 |
| `blaze-binder-merge` | PARTIAL | 2 / 6 / 0 |
| `blinding-light-of-destiny` | PARTIAL | 1 / 50 / 0 |
| `blood-ranger` | PARTIAL | 1 / 6 / 0 |
| `blood-ranger-bow` | PARTIAL | 1 / 6 / 0 |
| `blood-ranger-sword-and-sheath` | PARTIAL | 1 / 6 / 0 |
| `bright-knight-armor` | PARTIAL | 0 / 7 / 1 |
| `caladbolg` | PARTIAL | 0 / 7 / 1 |
| `cape-of-awe` | PARTIAL | 1 / 3 / 0 |
| `celestial-abyss-blade` | PARTIAL | 1 / 5 / 0 |
| `celestial-archfiend` | PARTIAL | 1 / 5 / 0 |
| `celestial-blade-of-judgement` | PARTIAL | 1 / 5 / 0 |
| `champion-ender-of-nulgath` | PARTIAL; exact live item URL BLOCKED redirect, giữ cache | 0 / 25 / 0 |
| `chaorrupter-unlocked-free-player` | PARTIAL | 1 / 3 / 0 |

Không ID nào được chứng minh whole-item DONE. Còn availability/access độc lập và nguồn/yield/gates của material leaf.

## Ảnh và QA

20/20 ảnh local đã mở trực tiếp, raster/dimensions hợp lệ, SHA-256 khớp metadata và original URL nằm trong snapshot đúng item (19 imageEvidence, một Class portrait-registry). Không tải/tạo/thay ảnh. Champion Ender dựa cache vì live redirect; không coi hash là fresh live verification. [Paths/hashes/nguồn](../../artifacts/qa/batch-008/images.json).

Trạng thái thực chạy: `{"targeted_data_dom_source_material": "PASS 27/27", "post_build_tests": "PASS 38/38", "typecheck": "PASS exit 0", "build": "PASS exit 0; prerender 1160 routes + 404", "browser": "BLOCKED server_start listen EPERM 127.0.0.1; 0 cases/screenshots", "overall_checkpoint_qa": "FAIL (browser unverified)", "protected_existing_changes": "PASS all before hashes unchanged", "coverage_scanner": "PASS original scanner schema_version 1"}`.

- Targeted data + DOM/search/deep-link cho đủ 20 IDs và material/source-boundary regression: 27/27 PASS (`targeted-final.log`). Typecheck PASS (`typecheck.log`).
- Browser Chromium BLOCKED ở server_start: listen EPERM 127.0.0.1, 0 cases, 0 screenshots. DOM không thay browser; QA tổng checkpoint FAIL.
- Lượt targeted đầu 8/9 trước generator hoàn tất; kiểm tra catalog khi đó còn bản cũ. Rerun sau generation 27/27 PASS. Build-test sớm khi full build đang tạo route trung gian 10/11; kết quả cuối chỉ lấy log sau build, không sửa assertion.
- Log build/typecheck/targeted/browser và kiểm tra bảo toàn có trước nằm trong `artifacts/qa/batch-008/`. Không đọc hay sửa task cũ để xử lý lỗi ngoài phạm vi.

## REOPEN → RESEARCH → IMPLEMENT → VERIFY → AUDIT → CHECKPOINT

Đã đọc SHARED_RULES, MANIFEST Batch008, MASTER_POLICY_ORIGINAL, WIKI_DOCS_RESEARCH_PROTOCOL, đủ 305 target/research keys, original Farming/Class guides và research-seeds P0. P0 không phải attestation. Đã mở Wiki từng item trước thay field; 19 đọc live thành công, Champion Ender redirect loop được ghi riêng.

Vòng hai truy tiếp NPC/shop, Five Found materials, Pyromancer Sigils, Altar/Legion Titan, Seal daily bosses/maps, Cape Shard, Prime Fiend Shard và reagent alternatives. [Nhật ký URL/lines/phát hiện và blocker](../../artifacts/qa/batch-008/research-loop-2.json). 99/99 direct quest panel checks khớp snapshot/reviewed facts, không tương đương full-chain verification. Graph inventory gồm 5313 node observations, 975 cache/identity lookup gaps; không phải số item thiếu hoặc URL live thất bại. Shop unlock materials cũng được đưa vào inventory. Không cộng OR branches, owned items hay shared intermediates thành guaranteed total.

## SOURCES_CHECKED

Mỗi field có URL, docs lines, hash, giá trị trước/sau và next action ở [ledger đủ 305 keys](BATCH-008-evidence.csv). [Quest panels](../../artifacts/qa/batch-008/quest-panel-review.json), [material paths](../../artifacts/qa/batch-008/material-graph-review.json), và [23 keys mới](BATCH-008-new-checks.csv) giữ riêng dữ liệu mới và baseline.

Original guides tại batch root `sources/FARMING_ITEM_GUIDE.txt` / `CLASS_GUIDE.txt` đã tìm exact name và alias. Alias/family excerpt không tự chứng minh từng item con. Các trích đoạn và số dòng nằm ở hai file `*-excerpts.json`. Farming Google Doc được fetch mới: https://docs.google.com/document/d/1yPGo5Qa6hS70jy8AIHhUUnosSknAY9N_qH6m1NETIEA/edit ; bounded excerpts trong `content-sources/farm/source-recovery/batch-008-docs-live.json`. Google Sites không truy cập được, không tuyên bố bảng/link/ảnh nhúng đã xác minh.

| ID | Wiki chính xác | Snapshot hash-pinned |
| --- | --- | --- |
| `armor-of-zular` | https://aqwwiki.wikidot.com/armor-of-zular | `content-sources/farm/review/wiki/armor-of-zular.html` |
| `aspect-of-luxuria` | https://aqwwiki.wikidot.com/aspect-of-luxuria | `content-sources/farm/review/wiki/aspect-of-luxuria.html` |
| `awescended` | https://aqwwiki.wikidot.com/awescended | `content-sources/farm/equipment-sets/wiki/awescended.html` |
| `awescended-omni-armblades` | https://aqwwiki.wikidot.com/awescended-omni-armblades | `content-sources/farm/equipment-sets/wiki/awescended-omni-armblades.html` |
| `awescended-omni-cowl` | https://aqwwiki.wikidot.com/awescended-omni-cowl | `content-sources/farm/equipment-sets/wiki/awescended-omni-cowl.html` |
| `awescended-omni-wings` | https://aqwwiki.wikidot.com/awescended-omni-wings | `content-sources/farm/equipment-sets/wiki/awescended-omni-wings.html` |
| `blade-of-awe` | https://aqwwiki.wikidot.com/blade-of-awe | `content-sources/farm/review/wiki/blade-of-awe.html` |
| `blaze-binder-merge` | https://aqwwiki.wikidot.com/blaze-binder-merge | `content-sources/farm/equipment-sets/wiki/blaze-binder-merge.html` |
| `blinding-light-of-destiny` | https://aqwwiki.wikidot.com/blinding-light-of-destiny-axe | `content-sources/farm/review/wiki/blinding-light-of-destiny-axe.html` |
| `blood-ranger` | https://aqwwiki.wikidot.com/blood-ranger | `content-sources/farm/equipment-sets/wiki/blood-ranger.html` |
| `blood-ranger-bow` | https://aqwwiki.wikidot.com/blood-ranger-bow | `content-sources/farm/review/wiki/blood-ranger-bow.html` |
| `blood-ranger-sword-and-sheath` | https://aqwwiki.wikidot.com/blood-ranger-sword-and-sheath | `content-sources/farm/review/wiki/blood-ranger-sword-and-sheath.html` |
| `bright-knight-armor` | https://aqwwiki.wikidot.com/bright-knight-armor | `content-sources/farm/review/wiki/bright-knight-armor.html` |
| `caladbolg` | https://aqwwiki.wikidot.com/caladbolg | `content-sources/farm/review/wiki/caladbolg.html` |
| `cape-of-awe` | https://aqwwiki.wikidot.com/cape-of-awe | `content-sources/farm/review/wiki/cape-of-awe.html` |
| `celestial-abyss-blade` | https://aqwwiki.wikidot.com/celestial-abyss-blade | `content-sources/farm/equipment-sets/wiki/celestial-abyss-blade.html` |
| `celestial-archfiend` | https://aqwwiki.wikidot.com/celestial-archfiend | `content-sources/farm/review/wiki/celestial-archfiend.html` |
| `celestial-blade-of-judgement` | https://aqwwiki.wikidot.com/celestial-blade-of-judgement | `content-sources/farm/equipment-sets/wiki/celestial-blade-of-judgement.html` |
| `champion-ender-of-nulgath` | https://aqwwiki.wikidot.com/champion-ender-of-nulgath | `content-sources/farm/equipment-sets/wiki/champion-ender-of-nulgath.html` |
| `chaorrupter-unlocked-free-player` | https://aqwwiki.wikidot.com/chaorrupter-unlocked-free-player | `content-sources/farm/review/wiki/chaorrupter-unlocked-free-player.html` |

Proof manifest: `content-sources/farm/source-recovery/batch-008.json`. Reviewed live fact extracts ghi rõ format, không giả raw HTML; source hash được kiểm khi generate. Support URL/lines của từng quest mới được giữ trong `batch-008-web-facts.json`.

## UNRESOLVED_FIELD_MATRIX

[Ma trận đủ từng composite key còn missing/in_progress/UNOBSERVED](BATCH-008-unresolved.csv) chứa URL/docs lines/next action. Ledger vẫn giữ cả 96 complete và 4 not_applicable baseline, không coi scanner là xác minh Wiki.

| Field | Việc tiếp theo |
| --- | --- |
| Boost Zular/Bright Knight/Caladbolg/Blaze Binder | Cần chứng cứ khẳng định có/không; Wiki im lặng không chứng minh none; Class skills không thay equipped boost. |
| Level không explicit / Class rarity | Không gán từ quest level hay suy luận Awesome; cần tooltip hoặc nguồn chính thức đúng variant. |
| Membership/Availability | Xác minh access/event đang mở riêng; AC tag và member reagent không chứng minh membership của reward. |
| Quest/material/guide | Theo từng path của material-graph-review; đọc exact link, yield, NPC/monster/map/access. Giữ direct versus consumed/owned/temp, fixed/random/choice và OR/AND. |
| Cape/pass và reverse Dual routes | Xác minh từng pass và dependency cycle độc lập; không expand toàn bộ thành một tổng. |
| 5 UNOBSERVED | Xem 23 new keys; placeholder không được tính resolved. |
| Champion item, Djinn Essence, ULTRA Sepulchure | Live item redirect / material redirect / monster timeout; dùng cache hoặc related source có ghi phạm vi, cần đọc đúng trang thành công để chứng minh tiếp. |
| Browser | Cần môi trường cho phép local server/Chromium; chưa có desktop/mobile PASS. |

## File thay đổi và checkpoint

Canonical sources: ba file `batch-008.json`, `batch-008-web-facts.json`, `batch-008-docs-live.json`. Generator: `scripts/lib/farm-batch008-recovery.mjs`, `scripts/build-farm-v2.mjs`. Output: Farm catalog, quest-workflows generated và import/coverage unknown-route count. Thêm tests Batch008, script review/report/QA, package test:farm entry và hồ sơ evidence/audit/backlog. Mọi file của task khác giữ nguyên theo kiểm tra hash cuối.

Audit dùng scanner gốc coverage-v1; coverage-all.json cùng bytes coverage.json, không đổi schema/status. Đã chạy compare gốc tại batch root thực; sandbox từ chối ghi outcomes ngoài repo. Log lỗi giữ ở compare-external.log. Tracker byte-identical được mirror vào artifacts/qa/batch-008/tracker, không sửa code; chạy compare/checkpoint ở đó và lưu bản checkpoint vào docs/coverage-recovery/checkpoints/BATCH-008.json. Checkpoint PARTIAL, QA FAIL vì browser blocked, không gắn whole-batch source/assets attestation. Nếu checkpoint tồn tại, dùng --update.

Batch kế tiếp: **009, NOT RUN**. Dừng sau Batch008; không tuyên bố toàn project hoàn tất trước batch050/final gate.
