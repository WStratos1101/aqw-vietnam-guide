# BATCH 007 — PARTIAL

Đối chiếu 2026-11-23. Đúng 20 canonical IDs / 405 composite keys của Batch 007. Giữ nguyên thay đổi Batch 006 và mọi thay đổi có trước. Không commit, push, deploy hay D1.

## Audit delta

Trước: `{'in_progress': 269, 'complete': 93, 'missing': 40, 'not_applicable': 3}`. Sau: `{'in_progress': 274, 'complete': 106, 'missing': 14, 'UNOBSERVED': 11}`.

- **17 missing → complete**: các boost có chứng cứ đúng item.
- **9 missing → in_progress**: nối nguyên liệu quest vào directMaterials/materialTree; giữ materialTotalsComplete=false vì full leaf chain chưa xong.
- **7 in_progress → complete**: Base Level có trên item page.
- **11 method false-positive được chứng minh N/A riêng**: 7 purchase recipes và 4 quest-less direct merge. Scanner vẫn báo missing; không sửa schema hoặc tạo quest giả.
- **3 N/A boost của Class → in_progress**: chưa có affirmative no-boost proof, mở lại unverified.
- **11 complete → UNOBSERVED**: quest downstream khỏi shop gate của Scarf/Archmaster, vẫn giữ trong global registry; không tính là fixed.

405 dòng trước/sau đầy đủ trong [BATCH-007-evidence.csv](BATCH-007-evidence.csv), gồm mỗi (area,id,route_id,quest_id,field), giá trị cũ/mới, URL, docs lines, hash, applicability và next action. Complete cấu trúc không tự trở thành verified Wiki.

## Triển khai

Canonical overlay: `content-sources/farm/source-recovery/batch-007.json` + `scripts/lib/farm-batch007-recovery.mjs`, gọi từ `scripts/build-farm-v2.mjs`. Guard kiểm SHA-256, exact identity, shop gate, quest section và rows/reward choice. Chỉ sửa 20 catalog records; quest records trong registry không đổi; 7 material profiles của đúng target nhận purchase-gate correction qua completionTasks dùng chung. Integration diff ghi riêng ở `artifacts/qa/batch-007/integration-diff.json`.

DeathLord: armor 30%, hai weapon 40%, sáu helm/tóc 20% cho Chaos/Dragon/Elemental/Human/Undead. Archmaster armblades 30% all; giáp/cowl/wings 20% tagged. Không áp DoomLord 35% cho DeathLord, không áp 30% all của armblades cho cả set.

9 quest routes giữ một lần trả / một reward choice (11 lựa chọn It Calls to You, 10 lựa chọn Swirling). Voucher of Nulgath của quest helm khác bản non-mem của quest giáp/vũ khí. Không nhân chi phí theo số reward hoặc cộng chi phí story/unlock lại vào direct recipe. Scarf chỉ cần The Dawn of Lore; Archmaster đến What Does Lore Have in Store? CompletionTasks được bỏ gate tier khác bị trộn từ shared shop. Arcana giữ gate Endless Beginning, Final Ends; ArchPaladin giữ Sacred Magic: Eden. 0 AC purchase và merge được giữ riêng khỏi material-source quests.

## Trạng thái từng ID

| ID | Kết quả | Missing / in_progress còn lại |
| --- | --- | --- |
| `armor-of-awe` | PARTIAL | 1 / 3 |
| `arcane-blade-of-glory` | PARTIAL | 1 / 5 |
| `archfiend-warlord` | PARTIAL | 1 / 5 |
| `apprentice-of-awe-scarf` | PARTIAL | 1 / 4 |
| `archmaster-of-awe-battle-armblades` | PARTIAL | 1 / 4 |
| `archmaster-of-awe` | PARTIAL | 1 / 4 |
| `archmaster-of-awe-battle-cowl` | PARTIAL | 1 / 4 |
| `archmaster-of-awe-battle-wings` | PARTIAL | 1 / 4 |
| `archfiend-deathlord-armet` | PARTIAL | 0 / 25 |
| `archfiend-deathlord-horned-armet` | PARTIAL | 0 / 25; live item redirect BLOCKED |
| `archfiend-deathlord` | PARTIAL | 0 / 25 |
| `archfiend-annihilator-of-death` | PARTIAL | 0 / 25 |
| `archfiendish-spear-of-death` | PARTIAL | 0 / 25 |
| `archpaladin-0-ac` | PARTIAL | 2 / 5 |
| `arcana-invoker` | PARTIAL | 2 / 5 |
| `archfiend-0-ac` | PARTIAL | 2 / 6 |
| `archfiend-deathlord-helmet` | PARTIAL | 0 / 25 |
| `archfiend-deathlord-mask` | PARTIAL | 0 / 25 |
| `archfiend-deathlord-locks` | PARTIAL | 0 / 25 |
| `archfiend-deathlord-shag` | PARTIAL | 0 / 25 |

Tất cả 20 ID vẫn PARTIAL: còn availability/access độc lập và nhánh material leaf chưa được chứng minh đủ. Không có whole-item DONE.

## Ảnh và QA

20/20 ảnh local đã mở trực tiếp, dimensions hợp lệ, SHA-256 khớp (18 imageEvidence, 2 Class portrait-registry), original image URL có trong snapshot đúng item. Sáu helm/tóc dùng sáu file riêng. Không tải/thay/tạo ảnh. Horned Armet live URL lỗi redirect, ảnh dựa cache có hash. [Danh sách paths/hashes](../../artifacts/qa/batch-007/images.json).

- Targeted data + DOM B007, Batch006 regression, material semantics/source boundaries: **31/31 PASS** sau full generation; log `targeted-tests.log`.
- `npm run typecheck`: PASS. `npm run build`: PASS (exit 0), prerender 1159 routes + 404 HTML; cảnh báo chunk size hiện hữu. Build tests và lint PASS; log riêng trong thư mục QA.
- Lượt targeted đầu 29/30: replay phát hiện catalog sinh trước bổ sung link source shop còn thiếu links; full build chạy lại generator với source cuối, rerun 31/31 PASS.
- Related `farm-public-workflows`: FAIL một assertion baseline cũ đòi 696 item, trong khi catalog-before đã có 723. Không sửa test/schema để làm đẹp coverage.
- Browser Chromium **BLOCKED** tại server_start: `listen EPERM 127.0.0.1`, 0 cases/0 screenshots. DOM không thay thế browser. QA tổng gate **FAIL**.
- Build diff kiểm theo snapshot trước batch, bảo toàn timestamp-only import output sau khi đối chiếu nội dung, không Git restore/reset.

## REOPEN → RESEARCH → IMPLEMENT → VERIFY → AUDIT → CHECKPOINT

Đã đọc policies, target CSV và V2 research CSV (405 keys giống nhau), original guides, research seeds P0 và source snapshots; mở Wiki thực tế trước đổi field. Vòng hai đi tiếp qua material pages → NPC/shop/quest, kiểm các alias và co-products.

201 quest panel checks của workflows giữ lại đều khớp tên/số lượng direct rows trong snapshot. Không phải 201 full-chain certifications. Graph review có 884 node observations lặp theo 20 roots, 136 cache lookup gaps, không phải số item thiếu hay URL live thất bại. Một số cache gaps đã mở live nhưng thiếu raw snapshot/yield/access để guard full total. File `material-graph-review.json` và `quest-panel-review.json` có từng path/URL/next action; `research-loop-2.json` ghi các phát hiện và giới hạn. Giữ materialTotalsComplete=false.

## SOURCES_CHECKED

Original Farming/CLASS guide đã search exact names và aliases; dòng gốc giữ ở `FARMING_ITEM_GUIDE-excerpts.json`, `CLASS_GUIDE-excerpts.json` và mỗi dòng ledger. Farming Doc được fetch mới bằng Google Drive connector từ https://docs.google.com/document/d/1yPGo5Qa6hS70jy8AIHhUUnosSknAY9N_qH6m1NETIEA/edit ; bounded snippets/line numbers ở `content-sources/farm/source-recovery/batch-007-docs-live.json`. Google Sites không đọc được, không tuyên bố rich embeds verified.

| ID | Wiki thực tế | Snapshot |
| --- | --- | --- |
| `armor-of-awe` | https://aqwwiki.wikidot.com/armor-of-awe-armor | `content-sources/farm/review/wiki/armor-of-awe-armor.html` |
| `arcane-blade-of-glory` | https://aqwwiki.wikidot.com/arcane-blade-of-glory | `content-sources/farm/review/wiki/arcane-blade-of-glory.html` |
| `archfiend-warlord` | https://aqwwiki.wikidot.com/archfiend-warlord | `content-sources/farm/review/wiki/archfiend-warlord.html` |
| `apprentice-of-awe-scarf` | https://aqwwiki.wikidot.com/apprentice-of-awe-scarf | `content-sources/farm/equipment-sets/wiki/apprentice-of-awe-scarf.html` |
| `archmaster-of-awe-battle-armblades` | https://aqwwiki.wikidot.com/archmaster-of-awe-battle-armblades | `content-sources/farm/equipment-sets/wiki/archmaster-of-awe-battle-armblades.html` |
| `archmaster-of-awe` | https://aqwwiki.wikidot.com/archmaster-of-awe | `content-sources/farm/equipment-sets/wiki/archmaster-of-awe.html` |
| `archmaster-of-awe-battle-cowl` | https://aqwwiki.wikidot.com/archmaster-of-awe-battle-cowl | `content-sources/farm/equipment-sets/wiki/archmaster-of-awe-battle-cowl.html` |
| `archmaster-of-awe-battle-wings` | https://aqwwiki.wikidot.com/archmaster-of-awe-battle-wings | `content-sources/farm/equipment-sets/wiki/archmaster-of-awe-battle-wings.html` |
| `archfiend-deathlord-armet` | https://aqwwiki.wikidot.com/archfiend-deathlord-armet | `content-sources/farm/equipment-sets/wiki/archfiend-deathlord-armet.html` |
| `archfiend-deathlord-horned-armet` | https://aqwwiki.wikidot.com/archfiend-deathlord-horned-armet | `content-sources/farm/equipment-sets/wiki/archfiend-deathlord-horned-armet.html` |
| `archfiend-deathlord` | https://aqwwiki.wikidot.com/archfiend-deathlord | `content-sources/farm/equipment-sets/wiki/archfiend-deathlord.html` |
| `archfiend-annihilator-of-death` | https://aqwwiki.wikidot.com/archfiend-annihilator-of-death | `content-sources/farm/equipment-sets/wiki/archfiend-annihilator-of-death.html` |
| `archfiendish-spear-of-death` | https://aqwwiki.wikidot.com/archfiendish-spear-of-death | `content-sources/farm/equipment-sets/wiki/archfiendish-spear-of-death.html` |
| `archpaladin-0-ac` | https://aqwwiki.wikidot.com/archpaladin-0-ac | `content-sources/farm/equipment-sets/wiki/archpaladin-0-ac.html` |
| `arcana-invoker` | https://aqwwiki.wikidot.com/arcana-invoker | `content-sources/farm/equipment-sets/wiki/arcana-invoker.html` |
| `archfiend-0-ac` | https://aqwwiki.wikidot.com/archfiend-0-ac | `content-sources/farm/equipment-sets/wiki/archfiend-0-ac.html` |
| `archfiend-deathlord-helmet` | https://aqwwiki.wikidot.com/archfiend-deathlord-helmet | `content-sources/farm/equipment-sets/wiki/archfiend-deathlord-helmet.html` |
| `archfiend-deathlord-mask` | https://aqwwiki.wikidot.com/archfiend-deathlord-mask | `content-sources/farm/equipment-sets/wiki/archfiend-deathlord-mask.html` |
| `archfiend-deathlord-locks` | https://aqwwiki.wikidot.com/archfiend-deathlord-locks | `content-sources/farm/equipment-sets/wiki/archfiend-deathlord-locks.html` |
| `archfiend-deathlord-shag` | https://aqwwiki.wikidot.com/archfiend-deathlord-shag | `content-sources/farm/equipment-sets/wiki/archfiend-deathlord-shag.html` |

19 item pages đọc live thành công; Horned Armet redirect lỗi, giữ cache evidence. Source hashes không đồng nghĩa fresh live HTML. Support sources: Oversoul quests/NPC, Fiendshard, Trissa shop, Arcana Invoker Class Shop, ArchPaladin Shop, ArchFiend Merge, Chest Shop, Arcana Particle quests, Artix quests. Memory of Nulgath và từng panel được đối chiếu repo snapshot.

Lượt material research: 20 material pages (URL/excerpts tại `material-live-read.json`), 5 Fragment pages và Oblivion/Lae/Loot Chest/Valencia quests (URL/lines tại `research-loop-2.json`). Unidentified13/34/36 được ghi alias redirect; không tự đổi canonical material IDs. Lae có co-product Fresh Soul x10 + Unidentified36 x1; không charge hai lần. Awe Fragment có các nhánh regular/Guardian/Legend khác điều kiện, chưa gộp totals. Vấn đề Helm Relic cũ không được kéo vào Armor of Awe.

## UNRESOLVED_FIELD_MATRIX

[Ma trận từng key còn thiếu/đang làm/UNOBSERVED](BATCH-007-unresolved.csv) có URL, docs lines và next action cho mỗi field. [Ledger đủ 405 keys](BATCH-007-evidence.csv) giữ cả complete/N/A baseline và kiểm chứng độc lập. Không có keys mới ngoài target.

| Field | Việc còn lại |
| --- | --- |
| Rarity của 3 Class | Item page không explicit rarity; cần tooltip/nguồn chính thức, không tự gán Awesome. |
| Boost của 3 Class | Chưa có affirmative no-boost proof; skill/passive không thay equipped boost. |
| Membership / Availability | Kiểm access/current event trong game riêng; AC tag và membership của voucher consumed không chứng minh reward membership. |
| Nguyên liệu Shop | Purchase 0 AC không có recipe; xác minh unlock quests riêng; ghi limitation scanner. |
| Nguyên liệu từng quest Merge | Receiver là merge, không quest nhận trực tiếp; tiếp tục đúng material-source quests. |
| Quest materials / hướng dẫn | Verify từng leaf/yield/gate/map; bảo toàn AND/OR, owned và temporary; không tính full totals từ direct-only evidence. |
| 11 UNOBSERVED | Nằm sau shop gate của item; quest vẫn tồn tại, không count disappeared keys as fixed. |
| Horned Armet / browser | Live redirect lỗi và local listen EPERM; chưa có fresh-page/browser PASS. |

## Checkpoint và dừng

Audit mới dùng scanner gốc, schema_version=1, bản coverage-all.json cùng bytes coverage.json. Chạy compare/checkpoint bằng script Downloads gốc; sandbox chặn ghi outcomes/checkpoints ngoài repo. Log lỗi gốc được giữ, bản tracker byte-identical chạy dưới `artifacts/qa/batch-007/tracker`; checkpoint repo `docs/coverage-recovery/checkpoints/BATCH-007.json`. Không gắn source-verified/assets-verified cho toàn batch. Cập nhật checkpoint PARTIAL bằng --update nếu đã tồn tại.

Batch 007 **PARTIAL**, QA **FAIL** (legacy assertion + browser blocked). Batch tiếp theo **008**, chỉ bàn giao, không chạy. Không tuyên bố project xong trước batch 050/final gate.
