# BATCH 009 — PARTIAL

## Lượt đối chiếu 2026-11-28

Gói gốc nằm tại `/Users/wstratos/Desktop/AQWVN-Codex-Batch-Recovery-20261121`. CSV của gói khớp từng byte với bản lưu trong repo. Lượt này tiếp tục từ checkpoint PARTIAL ngày 25-11. Kết quả dưới đây cập nhật số liệu kiểm thử và audit của lượt trước.

| Audit trên cùng 322 khóa | Missing | In progress | Complete | Not applicable | Unobserved |
| --- | ---: | ---: | ---: | ---: | ---: |
| Baseline từ gói | 40 | 244 | 30 | 8 | 0 |
| Trước lượt này | 13 | 260 | 44 | 0 | 5 |
| Sau lượt này | 12 | 261 | 44 | 0 | 5 |

Thay đổi duy nhất trong catalog là bổ sung availability `pseudo-rare` cho `empowered-bloodletter`. Trang đúng vật phẩm và snapshot có hash đều ghi dấu này. Quest yêu cầu sở hữu Bloodletter of Nulgath. Khả năng nộp quest hiện tại của tài khoản đủ điều kiện và các nhánh nguyên liệu chưa được xác minh hết. Scanner chuyển riêng trường này từ missing sang in_progress. Không có field mới hoàn tất hoặc được chứng minh N/A trong lượt này. Cả 20 ID vẫn PARTIAL. Dòng `empowered-bloodletter` trong bảng lịch sử bên dưới nay còn 0 missing, 11 in_progress và 0 unobserved. [AQW Wiki](https://aqwwiki.wikidot.com/empowered-bloodletter)

- **SOURCES_CHECKED.** Snapshot `content-sources/farm/review/wiki/empowered-bloodletter.html` dòng 557 chứa marker pseudo-rare. Hai tài liệu gốc Farming và Class guide không có tên chính xác để bổ sung bằng chứng cho trường này. Đã đối chiếu lại route merge của Crown of Wrath, hai route Dark Lord và các phương án DragonBlade of Nulgath. Năm trang class đã kiểm tra vẫn thiếu trường rarity rõ ràng. [Nguồn theo từng khóa](BATCH-009-evidence.csv)
- **UNRESOLVED_FIELD_MATRIX.** Ledger giữ đủ 322 khóa trước/sau. Có 278 khóa cũ còn missing, in_progress hoặc unobserved và 14 khóa mới ghi riêng. Việc tiếp theo của Empowered Bloodletter là kiểm tra nộp quest trên tài khoản đủ điều kiện và đối chiếu các material leaf còn mở. [Ma trận theo trường](BATCH-009-unresolved.csv) · [14 khóa mới](BATCH-009-new-checks.csv)
- **QA.** `git diff --check`, `npm run typecheck` và `npm run build` đều qua. Lượt sinh lại Farm V2, bundle và prerender cuối thành công với 1.161 route. Bốn nhóm test sau build qua 36/36 ca. Chromium qua 40/40 ca trên desktop và mobile, lưu 40 ảnh chụp. Hash khớp 20/20 ảnh item đã lưu. So sánh JSON trước/sau xác nhận 722 item còn lại giữ nguyên. [Kết quả QA](../../artifacts/qa/batch-009/verification.json) · [Chromium](../../artifacts/qa/batch-009/browser/results.json)
- **Checkpoint.** Audit mới được chạy bằng scanner hiện có và đối chiếu bằng `batchctl.py compare 009` của gói gốc. Trạng thái batch PARTIAL, QA PASS. Batch 010 chưa chạy. [Audit mới](audits/batch-009-recheck-after-nov28/coverage-all.json) · [Log compare](../../artifacts/qa/batch-009/nov28-final-compare.log)

## Lượt triển khai 2026-11-25

Đối chiếu 2026-11-25. Chỉ 20 IDs / 322 composite keys của Batch009. Batch root thực tế: `/Volumes/WS-2/Project/Recovery Batch guide AQW/AQWVN-Codex-Batch-Recovery-20261121`. Bảo toàn các thay đổi có trước, gồm Batch008/Isharmla. Không commit/push/deploy/reset/restore/clean; không chạy batch010.

## Audit delta

Trước: `{'in_progress': 244, 'missing': 40, 'complete': 30, 'not_applicable': 8}`. Sau trên cùng 322 khóa: `{'in_progress': 260, 'missing': 13, 'complete': 44, 'UNOBSERVED': 5}`.

- 12 missing → complete: equipped boosts đúng target và phần trăm.
- 10 missing → in_progress: recipe trực tiếp/graph được nối, chưa xác minh hết leaf/access.
- 2 in_progress → complete: Base Level80 của hai Dark Dragon Slayer, không lấy quest-level95 làm item-level.
- 8 Boost not_applicable → in_progress: mở lại khẳng định no-boost thiếu nguồn; Class skills và việc Wiki im lặng không chứng minh none.
- 5 placeholder quest keys → UNOBSERVED, không tính resolved. Có 14 keys mới (2 complete, 11 in_progress, 1 missing), gồm ba route alternatives và các material quest thật.
- 9 kết luận N/A có phạm vi trên baseline: 8 direct merge acquisition quests và một recipe mua0AC. Thêm Darkside Gear có Items Required:N/A được ghi rõ ở nguồn. Không sửa audit/schema để làm đẹp coverage, không bỏ các material/unlock quests.

## Thay đổi có chứng cứ

Chibi Vordred dùng lại một canonical Empower Vordred's Armor: hai armor chỉ cần sở hữu; Ultra Vordred Beat Up×1 là vật phẩm tạm; ba fixed rewards dùng chung một lượt nộp. Cursed DoomBlade nộp Ultimate Darkness Gem50, Darkness Shard1, Necrotic Orb100, Flaming Skull50; base DoomBlade không tiêu hao.

Dark Lord giữ hai phương án riêng: seasonal Murder Moon merge sáu nguyên liệu và Darkside Gear của Catalogue of Oddities, yêu cầu sở hữu Darkside với ít nhất1ClassPoint. Quest thứ hai ghi Items Required:N/A; không tạo recipe rỗng không có chứng cứ. Official notes2021 xác nhận hai con đường, không chứng minh event đang mở2026.

DragonBlade giữ reverse Dual exchange và hai tuyến Demanding Items từ NPC/Sword providers riêng biệt. Không nối OR thành AND, không tính chi phí hai lần theo DragonBlade/Ebony co-products, không giới thiệu quest cũ Rare là đường đang mở. Bảy item Oversoul giữ đúng một reward choice: accessories20% dùng Voucher member; weapons40% dùng non-mem. Dual FiendLord's Claymores có explicit Rare/retirement note, giữ tuyến lịch sử.

Dual Caladbolgs là random reward: một lượt Token5+temporary SoulShard1; Altar và LegionTitan là owned gates. Trang item nêu1%, không suy ra guaranteed100lượt. Empowered Bloodletter có boost51All, owned base weapon và questLevel95; năm input trực tiếp gồm25Insignia. Weekly thưởng5currency, cần5lượt khi bắt đầu0; dấu hạ boss tạm được tách khỏi inventory totals, không nhân recipe cuối theo weekly runs.

Chaos Avenger mua0AC sau quest mở shop; sáu unlock inputs không phải giá mua Class. Hai Dark Dragon items dùng đúng Green intermediate và boost khác nhau (armor25All, halberd75Dragon). Dragonslayer General recipe75Scale+100Claw được item/shop đồng xác nhận, khác prose cũ ghi100Scale. DragonSoul Shinobi:300Token, material quest10PerfectScales→30Token sau DefeatJaaku;10lượt từ0Token. Chrono Assassin vẫn cần12Saeculum Gem; prose quest ghi12reward nhưng Items không ghi quantity, nên không bịa yield hoặc số lượt.

## Trạng thái từng ID

| ID | Kết quả | Missing / in_progress / UNOBSERVED còn lại |
| --- | --- | --- |
| `chaos-avenger` | PARTIAL | 2 / 5 / 0 |
| `chibi-vordred` | PARTIAL | 0 / 8 / 1 |
| `chrono-assassin-merge` | PARTIAL | 2 / 6 / 0 |
| `corpse-hijacker-of-nulgath` | PARTIAL; direct Wiki open BLOCKED, search text/cache đọc được | 0 / 25 / 0 |
| `crown-of-wrath` | PARTIAL | 1 / 6 / 0 |
| `dark-dragon-slayer` | PARTIAL | 1 / 5 / 0 |
| `dark-dragon-slayer-s-halberd` | PARTIAL | 1 / 5 / 0 |
| `cursed-doomblade` | PARTIAL | 0 / 8 / 1 |
| `dark-lord` | PARTIAL | 2 / 6 / 0 |
| `deathless-wings-of-nulgath` | PARTIAL | 0 / 25 / 0 |
| `deathlord-blade-of-nulgath` | PARTIAL | 0 / 25 / 0 |
| `deathlord-cloak-of-nulgath` | PARTIAL | 0 / 25 / 0 |
| `deathlord-spines-of-nulgath` | PARTIAL | 0 / 25 / 0 |
| `doomblade-of-genocide` | PARTIAL | 0 / 25 / 0 |
| `dragonblade-of-nulgath` | PARTIAL | 1 / 6 / 0 |
| `dragonslayer-general-class-merge` | PARTIAL | 1 / 6 / 1 |
| `dual-caladbolgs` | PARTIAL | 0 / 8 / 1 |
| `dual-fiendlord-s-claymores` | PARTIAL | 0 / 25 / 0 |
| `empowered-bloodletter` | PARTIAL | 1 / 10 / 0 |
| `dragonsoul-shinobi-class` | PARTIAL | 1 / 6 / 1 |

Không ID nào được whole-item DONE. Từng field còn thiếu có URL/docs lines/next action riêng; graph cache gaps không tự được coi là internet blocker.

## Ảnh và QA

20/20 ảnh local đã mở, raster/dimensions hợp lệ, hash và original URL khớp exact-item snapshot (18 imageEvidence,2 Class portrait-registry). Không thay/tải/tạo ảnh. [Paths/hashes/credit](../../artifacts/qa/batch-009/images.json). Artix Brand/IP Use được đọc lại; giữ attribution và phạm vi noncommercial. Browser render vẫn chưa chứng minh.

Kết quả thực chạy: `{"targeted_farm_data_dom_material_source": "PASS 30/30", "post_build_including_boss_ssr": "FAIL 40/41; Isharmla preview assertion tests/build.test.mjs:27, after concurrent V5 edit outside Batch009", "typecheck": "PASS exit0 (initial and final)", "lint": "PASS 120TypeScript files,0findings", "build": "PASS exit0; final prerender1160routes+404", "browser": "BLOCKED server_start listenEPERM127.0.0.1,0cases/screenshots", "outside_target_catalog": "PASS all703records unchanged", "old_shared_quests": "PASS unchanged", "preservation_exception": "UltraBoss.tsx has concurrent external IsharmlaRedesign/V5 edit; preserved, not written by Batch009", "overall_checkpoint_qa": "FAIL (browser BLOCKED plus unrelated Boss SSR FAIL)"}`.

- Chromium BLOCKED tại server_start: listen EPERM127.0.0.1,0cases/0screenshots. DOM không thay browser; checkpoint QA FAIL; lượt post-build còn một Boss SSR failure riêng ở Isharmla sau thay đổi V5 đồng thời.
- Các lần test đầu bị heap OOM khi gọi parser HappyDOM lặp trong cùng realm. Generator Batch009 dùng bounded subprocess loader có sẵn, cache plain parsed facts theo URL/path/hash và vẫn kiểm hash mỗi replay. Không tăng heap, bỏ guard hay đổi expected coverage. Logic sau sửa PASS.
- Kiểm tra integration đầu bắt shared weekly row bị lan sang16item ngoài target. Đã clone farmModes trước thay local receipt; thêm regression mô phỏng alias của generator và kiểm mọi outside-target record/shared quest. Build lại sau thay đổi này; log cuối là build-final.log. Không chấp nhận lần build đầu thay cho output cuối.
- Typecheck/lint, targeted và post-build tests, preservation/diff logs trong artifacts/qa/batch-009. Kết quả cuối chỉ lấy từ verification.json và các log cuối.

## REOPEN → RESEARCH → IMPLEMENT → VERIFY → AUDIT → CHECKPOINT

Đã đọc SHARED_RULES, MANIFEST009, MASTER_POLICY_ORIGINAL, WIKI_DOCS_RESEARCH_PROTOCOL, đủ322target/research keys, reports/priorities, original Farming/Class guides và P0seeds. Không có checkpoint009 cũ khi bắt đầu. Đã mở đúng20item URLs trước chỉnh:19đọc trực tiếp, Corpse open redirect nhưng exact Wiki search trả đầy đủ text khớp cache. Không coi P0 hay cấu trúc complete là attestation.

Vòng hai đi tiếp quest/NPC/shop, material leaf, owned-provider alternatives, official DarkLord notes và asset policy. [SOURCES_CHECKED theo URL/lines và findings](../../artifacts/qa/batch-009/research-loop-2.json). 130/130 direct quest panels khớp, không phải130full-chain certifications. Graph inventory có 528node observations và 378cache/identity lookup gaps; không phải số item thiếu hay số URL live lỗi. Tất cả totals còn thiếu nguồn được giữ partial.

## SOURCES_CHECKED

Mỗi field có trước/sau, URL, docs lines, source hash, decision, QA và next action ở [ledger đủ322keys](BATCH-009-evidence.csv). [Quest panel checks](../../artifacts/qa/batch-009/quest-panel-review.json), [material paths](../../artifacts/qa/batch-009/material-graph-review.json), [14keys mới](BATCH-009-new-checks.csv).

Original `sources/FARMING_ITEM_GUIDE.txt` / `CLASS_GUIDE.txt` được tìm exact names và aliases, giữ line numbers trong `*-excerpts.json`; family match không tự chứng minh variant con. Farming Google Doc được fetch mới từ https://docs.google.com/document/d/1yPGo5Qa6hS70jy8AIHhUUnosSknAY9N_qH6m1NETIEA/edit ; bounded excerpts ở `content-sources/farm/source-recovery/batch-009-docs-live.json`. Google Sites không đọc được, không attestation link/bảng/ảnh nhúng.

| ID | Wiki chính xác | Snapshot hash-pinned |
| --- | --- | --- |
| `chaos-avenger` | https://aqwwiki.wikidot.com/chaos-avenger | `content-sources/farm/equipment-sets/wiki/chaos-avenger.html` |
| `chibi-vordred` | https://aqwwiki.wikidot.com/chibi-vordred | `content-sources/farm/review/wiki/chibi-vordred.html` |
| `chrono-assassin-merge` | https://aqwwiki.wikidot.com/chrono-assassin-merge | `content-sources/farm/equipment-sets/wiki/chrono-assassin-merge.html` |
| `corpse-hijacker-of-nulgath` | https://aqwwiki.wikidot.com/corpse-hijacker-of-nulgath | `content-sources/farm/equipment-sets/wiki/corpse-hijacker-of-nulgath.html` |
| `crown-of-wrath` | https://aqwwiki.wikidot.com/crown-of-wrath | `content-sources/farm/review/wiki/crown-of-wrath.html` |
| `dark-dragon-slayer` | https://aqwwiki.wikidot.com/dark-dragon-slayer | `content-sources/farm/review/wiki/dark-dragon-slayer.html` |
| `dark-dragon-slayer-s-halberd` | https://aqwwiki.wikidot.com/dark-dragon-slayer-s-halberd | `content-sources/farm/review/wiki/dark-dragon-slayer-s-halberd.html` |
| `cursed-doomblade` | https://aqwwiki.wikidot.com/cursed-doomblade | `content-sources/farm/review/wiki/cursed-doomblade.html` |
| `dark-lord` | https://aqwwiki.wikidot.com/dark-lord | `content-sources/farm/review/wiki/dark-lord.html` |
| `deathless-wings-of-nulgath` | https://aqwwiki.wikidot.com/deathless-wings-of-nulgath | `content-sources/farm/equipment-sets/wiki/deathless-wings-of-nulgath.html` |
| `deathlord-blade-of-nulgath` | https://aqwwiki.wikidot.com/deathlord-blade-of-nulgath | `content-sources/farm/equipment-sets/wiki/deathlord-blade-of-nulgath.html` |
| `deathlord-cloak-of-nulgath` | https://aqwwiki.wikidot.com/deathlord-cloak-of-nulgath | `content-sources/farm/equipment-sets/wiki/deathlord-cloak-of-nulgath.html` |
| `deathlord-spines-of-nulgath` | https://aqwwiki.wikidot.com/deathlord-spines-of-nulgath | `content-sources/farm/equipment-sets/wiki/deathlord-spines-of-nulgath.html` |
| `doomblade-of-genocide` | https://aqwwiki.wikidot.com/doomblade-of-genocide | `content-sources/farm/equipment-sets/wiki/doomblade-of-genocide.html` |
| `dragonblade-of-nulgath` | https://aqwwiki.wikidot.com/dragonblade-of-nulgath | `content-sources/farm/review/wiki/dragonblade-of-nulgath.html` |
| `dragonslayer-general-class-merge` | https://aqwwiki.wikidot.com/dragonslayer-general-class-merge | `content-sources/farm/equipment-sets/wiki/dragonslayer-general-class-merge.html` |
| `dual-caladbolgs` | https://aqwwiki.wikidot.com/dual-caladbolgs | `content-sources/farm/review/wiki/dual-caladbolgs.html` |
| `dual-fiendlord-s-claymores` | https://aqwwiki.wikidot.com/dual-fiendlord-s-claymores | `content-sources/farm/equipment-sets/wiki/dual-fiendlord-s-claymores.html` |
| `empowered-bloodletter` | https://aqwwiki.wikidot.com/empowered-bloodletter | `content-sources/farm/review/wiki/empowered-bloodletter.html` |
| `dragonsoul-shinobi-class` | https://aqwwiki.wikidot.com/dragonsoul-shinobi-class | `content-sources/farm/review/wiki/dragonsoul-shinobi-class.html` |

Nguồn canonical `batch-009.json` giữ proof manifest; `batch-009-web-facts.json` là reviewed factual extract có URL/lines, không giả rawHTML. Các snapshot cũ vẫn mang tuổi riêng; hash không tương đương fresh live HTML.

## UNRESOLVED_FIELD_MATRIX

[Từng key còn missing/in_progress/UNOBSERVED](BATCH-009-unresolved.csv) có URL/docs lines/next action. Ledger giữ cả30complete và8N/A baseline để đánh giá lại độc lập.

| Field | Việc tiếp theo |
| --- | --- |
| Boost tám item/Class | Cần chứng cứ có/không đúng equipped effect; không dùng Class skills hoặc Wiki silence để gán none. |
| Metadata/Level/Class rarity | Tooltip/nguồn chính thức đúng identity; không lấy questLevel/gate, AC-tag hay reagent membership thay field của reward. |
| Availability | Event/current access cần chứng cứ độc lập. Rare Dual Claymores và Rare base Bloodletter không bị giới thiệu thành currently farmable. |
| Quest/material/guide | Theo từng path/yield/map/access của graph review; giữ AND/OR, fixed/random/choice, owned/temp và co-products. Nguồn trang có thật chưa chứng minh toàn leaf chain. |
| Saeculum Gem | Đối chiếu reward quantity thực tế trong game/official: prose12 nhưng list không quantity. Không tự chọn1hoặc12 để tính runs. |
| DragonBlade providers/cycle | Xác minh mỗi source alternative và access/member gates; reverseDual không expand thành vòng total. |
| 5UNOBSERVED /14newkeys | Reconcile placeholder và ID thật; không count disappeared keys là resolved. Darkside no-input quest vẫn có source N/A riêng dù scanner báo thiếu. |
| Corpse/source embeds/browser | Direct open redirect, Sites inaccessible, browser listenEPERM. Giữ giới hạn rõ, không báo source/browser PASS. |

## File thay đổi, checkpoint và dừng

Canonical: ba file batch-009.json, batch-009-web-facts.json, batch-009-docs-live.json. Generator: scripts/lib/farm-batch009-recovery.mjs và build-farm-v2.mjs. Output: Farm catalog/quest-workflows, metric import coverage nếu có thay đổi đúng nội dung. Thêm Batch009 tests, package test:farm entry, scripts review/report/browser QA, evidence/audits/BACKLOG. Frozen catalog/registry xác nhận 703 item ngoài target và các shared quests cũ giữ nguyên. Protected hashes giữ các file có trước, ngoại trừ UltraBoss.tsx xuất hiện thêm IsharmlaRedesign/V5 ngoài những lệnh Batch009; giữ nguyên thay đổi đồng thời này và ghi exception trong preservation-check.json, không tự ghi đè. Timestamp-only import report được bảo toàn byte sau khi so nội dung.

Audit scanner gốc coverage-v1, coverage-all.json cùng bytes coverage.json; không đổi schema/status. Chạy compare/checkpoint gốc tại batch root thực; sandbox từ chối ghi outcomes ngoài writable repo. Log lỗi gốc giữ riêng; tracker byte-identical mirror trong artifacts/qa/batch-009/tracker lưu compare/checkpoint, bản checkpoint repo ở docs/coverage-recovery/checkpoints/BATCH-009.json. Không gắn whole-batch source/assets attestation. Nếu checkpoint tồn tại phải dùng --update.

Batch009 **PARTIAL**, QA **FAIL vì browser chưa chạy được và một Boss SSR assertion ngoài Farm**. Batch kế tiếp **010, NOT RUN**. Dừng sau009, không tuyên bố toàn project hoàn tất trước050/final gate.
