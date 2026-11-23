# BATCH-006 — Khắc phục missing Farm có chứng cứ

2026-11-23 · **PARTIAL / QA FAIL** · Chỉ 20 ID được giao. Không commit/push/deploy/D1; không chạy Batch 007. Version giữ theo package.json (0.2.0).

## REOPEN / phạm vi và nguồn

- Repo được xác nhận bằng Git: `/Volumes/WS-2/Project/aqw-vietnam-guide`. HEAD đầu phiên: `fb52808820b53d15eed31959fd80469dc2f8ff28`. Không có report/checkpoint 006 để tiếp tục khi mở batch. Mọi thay đổi chưa commit của phiên trước được giữ. Chỉ 20 ID thay đổi trong catalog; 723 → 723 identities, không có ID ngoài batch thay đổi.
- Đọc prompt, SHARED_RULES, MANIFEST, MASTER_POLICY, toàn bộ reports/priorities và hai research seed của gói `AQWVN-Codex-Batch-Recovery-20261121`. Seed chỉ là P0 leads. Protocol và research jobs V2 tìm thấy trong gói `AQWVN-Codex-Batch-Recovery-Wiki-V2`; hai CSV có đúng cùng **272 composite keys**. Bản CSV gốc được giữ ở [BATCH-006-targets.csv](BATCH-006-targets.csv); SHA256: `2105df32d16e264d9142f657225b5eccf62b2383707481092b46487876ff2175`.
- Hai guide gốc đã quét theo exact names và alias. Các đoạn alias Frost SpiritReaver/Frostval Barbarian được đọc thêm ở Farming Guide 6709–6779, Class Guide 4564–4576 và 4631–4640. Dòng đối chiếu theo từng key có trong CSV; không coi không khớp chuỗi tên là không có nội dung.
- Web reader không mở được Docs/Sites. Connector Google Drive **đọc được Farming Guide**, metadata sửa lần cuối 2026-11-11; các excerpt và vị trí dòng của bản connector giữ ở `content-sources/farm/source-recovery/batch-006-docs-live.json`. Sites chưa xác minh cập nhật. Đọc online không đồng nghĩa nguồn vừa được chỉnh hôm nay hoặc đã kiểm tra ảnh/bảng nhúng.
- Mở Wiki đúng 20 item, quest/NPC/shop/monster và nguồn nguyên liệu liên quan. URL Ancient Shogun Katana And Sheath bị redirect: dùng exact snapshot + Dilligas shop, không chuyển nhầm identity. Ice-Ninth trả cache miss, Glaceran Attunement redirect: Abel's Quests xác nhận hàng nộp/yield nhưng phần truy cập lá vẫn PARTIAL.

## IMPLEMENT

Nguồn chuẩn mới: `content-sources/farm/source-recovery/batch-006.json`, 24 source entries có hash; `batch-006-web-facts.json` ghi rõ là **curated reader facts**, không giả làm raw HTML. Vordred/Vayle dùng facts đã đọc từ reader; Abel và item pages giữ exact HTML. Adapter `scripts/lib/farm-batch006-recovery.mjs` được gọi trong `scripts/build-farm-v2.mjs`, kiểm tra ID/URL, hash, tên quest và chữ ký số lượng trước khi gắn dữ liệu.

- 18 bộ structured boosts, đúng target và phần trăm; 5 base level Awe (25/50). Không lấy quest Level 60/80/95 làm item level. Hai Class không có bằng chứng “không boost” được giữ/reopen `unverified`, không dùng `none` từ sự im lặng của Wiki.
- Thêm nguyên liệu trực tiếp cho Empower Vordred's Armor, Ice See You, Summoning Sepulchure's Armor; hai quest Cold Hearted/Cold Blooded làm nguồn material riêng. Quest đã có của Frostval Barbarian được nối vào material tree, giữ nguyên sáu hàng thật. Không tạo empty ingredient array hay quest giả cho merge/shop.
- Vordred có 1 token tạm, hai armor chỉ cần sở hữu. SDKA có 8 hàng turn-in, Heart of Darkness là tạm; tổng persistent không tính lại item tạm. Quest Legend và quyền trang bị non-member là hai trục khác nhau, đối chiếu [Artix](https://www.aq.com/gamedesignnotes/10thbirthdaysneakpeek-7093).
- Năm món Awe chỉ giữ prerequisite/quest IDs tới mốc mở đúng món (The Dawn of Lore hoặc Artifact Hunting). Các quest sau mốc vẫn tồn tại trong global registry, không còn là điều kiện của các target này.
- 8 merge routes giữ cây AND có thật. NSOD không nhập reverse exchange như một đường công khai đã mở khi chưa đủ cổng truy cập; OR/Nostalgia còn ở matrix. Frostval Barbarian giữ shop chest và quest seasonal riêng; không khẳng định mùa đang mở/chest còn bán.
- Guide có xung đột: Apprentice utility 25% trong guide so với 15% trên Wiki; Adept hood/scarf bị gọi All damage trong guide nhưng Wiki ghi 10% lên năm nhóm quái. Structured facts dùng đúng Wiki và giữ docs để truy vết, không chỉnh sửa guide gốc.

## 20 target — trạng thái cuối

Cột số: complete / in_progress / missing / N/A / UNOBSERVED trên **khóa baseline**, không phải chứng nhận Wiki đúng toàn bộ.

| ID / Wiki | Trạng thái | C / P / M / NA / U | Dữ liệu đã khôi phục/kiểm tra |
| --- | --- | --- | --- |
| [empowered-paragon-plate](https://aqwwiki.wikidot.com/empowered-paragon-plate) | PARTIAL | 15 / 4 / 2 / 0 / 0 | 35% All + 25% Gold/EXP/Rep/CP; giữ 25.000 Legion Token + 25 Insignia, Paragon Plate là đồ sở hữu. |
| [empowered-prismatic-paragon](https://aqwwiki.wikidot.com/empowered-prismatic-paragon) | PARTIAL | 15 / 4 / 2 / 0 / 0 | 35% All + 25% Gold/EXP/Rep/CP; giữ 25.000 Token + 25 Insignia, Prismatic Paragon Plate là đồ sở hữu. |
| [empowered-vordred-s-armor](https://aqwwiki.wikidot.com/empowered-vordred-s-armor) | PARTIAL | 3 / 6 / 0 / 0 / 1 | 51% Human; thêm quest với 1 token tạm từ Ultra Vordred (2). SDKA và Vordred Armor là điều kiện sở hữu. |
| [frost-spiritreaver-class](https://aqwwiki.wikidot.com/frost-spiritreaver-class) | PARTIAL | 2 / 6 / 1 / 0 / 1 | Ice See You nộp Ice-Ninth ×9 + Glaceran Attunement ×15; hai quest nguồn cho mỗi loại ×1/lượt. Không cộng đôi. |
| [frostval-barbarian-0-ac](https://aqwwiki.wikidot.com/frostval-barbarian-0-ac) | PARTIAL | 1 / 10 / 1 / 2 / 0 | Tách shop 0 AC từ chest 2018 và quest sáu nguyên liệu. Thêm hướng dẫn shop, nối cây recipe với quest sẵn có. |
| [necrotic-sword-of-doom](https://aqwwiki.wikidot.com/necrotic-sword-of-doom-sword) | PARTIAL | 5 / 4 / 1 / 0 / 0 | 51% All; giữ recipe chính năm input và thêm hướng dẫn merge. Reverse exchange Nostalgia vẫn chờ xác minh cổng/route. |
| [sepulchure-s-doomknight-armor](https://aqwwiki.wikidot.com/sepulchure-s-doomknight-armor) | PARTIAL | 3 / 6 / 0 / 0 / 1 | 51% Human; thêm bảng tám input của Summoning. Heart of Darkness là tạm; quest Legend tách khỏi armor non-member. |
| [sin-of-the-underworld](https://aqwwiki.wikidot.com/sin-of-the-underworld) | PARTIAL | 16 / 3 / 2 / 0 / 0 | 51% All + 30% Gold/EXP/Rep/CP. Giữ tám input, Sin of the Undying là đồ sở hữu; base level 90 giữ nguyên. |
| [titan-drakath-s-blades](https://aqwwiki.wikidot.com/titan-drakath-s-blades) | PARTIAL | 3 / 6 / 1 / 0 / 0 | 60% Chaos; giữ năm input ×1 được shop xác nhận. Không tạo quest reward giả cho thao tác merge. |
| [adept-of-awe-battle-scarf](https://aqwwiki.wikidot.com/adept-of-awe-battle-scarf) | PARTIAL | 10 / 4 / 1 / 0 / 2 | Base level 50; 10% lên Chaos/Dragon/Elemental/Human/Undead; dừng ở Artifact Hunting. |
| [adept-of-awe-hood](https://aqwwiki.wikidot.com/adept-of-awe-hood) | PARTIAL | 10 / 4 / 1 / 0 / 2 | Base level 50; 10% lên năm nhóm quái, không phải All; dừng ở Artifact Hunting. |
| [adeptus-kathooli](https://aqwwiki.wikidot.com/adeptus-kathooli) | PARTIAL | 3 / 6 / 1 / 0 / 0 | 25% All; giữ recipe chín input tại Kathool's Chest, không tạo quest mua armor. |
| [ancient-shogun-armor](https://aqwwiki.wikidot.com/ancient-shogun-armor) | PARTIAL | 3 / 6 / 1 / 0 / 0 | 40% Human; giữ bảy input của riêng armor, tách recipe Crypt Samurai. |
| [ancient-shogun-katana](https://aqwwiki.wikidot.com/ancient-shogun-katana) | PARTIAL | 3 / 6 / 1 / 0 / 0 | 50% Human; giữ bảy input vũ khí và ảnh riêng. |
| [ancient-shogun-katana-and-sheath](https://aqwwiki.wikidot.com/ancient-shogun-katana-and-sheath) | PARTIAL | 3 / 6 / 1 / 0 / 0 | 50% Human; exact HTML và Dilligas shop đối chiếu sau lỗi redirect của reader. |
| [ancient-shogun-katanas](https://aqwwiki.wikidot.com/ancient-shogun-katanas) | PARTIAL | 3 / 6 / 1 / 0 / 0 | 50% Human; giữ đúng identity hai katana, bảy input và ảnh riêng. |
| [ancient-shogun-sheathed-katana](https://aqwwiki.wikidot.com/ancient-shogun-sheathed-katana) | PARTIAL | 3 / 6 / 1 / 0 / 0 | 50% Human; giữ identity kiếm tra vỏ và ảnh riêng, không dùng ảnh bản rút kiếm. |
| [apprentice-of-awe](https://aqwwiki.wikidot.com/apprentice-of-awe) | PARTIAL | 5 / 4 / 1 / 0 / 7 | Base level 25; 15% Gold/EXP/Rep/CP; dừng ở The Dawn of Lore. |
| [apprentice-of-awe-armblades](https://aqwwiki.wikidot.com/apprentice-of-awe-armblades) | PARTIAL | 5 / 4 / 1 / 0 / 7 | Base level 25; 10% All; dừng ở The Dawn of Lore. |
| [apprentice-of-awe-hood](https://aqwwiki.wikidot.com/apprentice-of-awe-hood) | PARTIAL | 5 / 4 / 1 / 0 / 7 | Base level 25; 15% Gold/EXP/Rep/CP; dừng ở The Dawn of Lore. |

Không có ID DONE. Tất cả còn metadata/access live hoặc chain/source verification chưa đủ; Browser QA chưa có case chạy được.

## AUDIT / delta cùng schema

Scanner gốc `~/AQW-Local-Tools/AQWVN/neos_data_audit.py` được dùng **không sửa mã**, schema_version=1. SHA256 scanner: `0b610e90264c96e287813ebe92c7b8add7edefe9d7db4a0c600ae14fdf6b53a0`. Before/after snapshots được giữ riêng tại `audits/batch-006-before`, `audits/batch-006-after` (giữa vòng), `audits/batch-006-after-final`. Build không làm mất dữ liệu của batch trước.

| Trạng thái | Baseline / fresh before | Sau, trên 272 khóa gốc |
| --- | ---: | ---: |
| missing | 49 | 21 |
| in_progress | 105 | 105 |
| complete | 114 | 116 |
| not_applicable | 4 | 2 |
| UNOBSERVED | 0 | 28 |

- **19 missing → complete**, **6 missing → in_progress**, **8 in_progress → complete**. Không coi tổng complete tăng ít là không có thay đổi: 25 khóa complete không đúng scope target đã được loại khỏi route.
- **3 empty quest keys → 5 named keys**, tất cả 5 key mới complete cấu trúc (3 acquire + 2 material source). Ba key cũ vẫn UNOBSERVED trong compare. Không tính như đã trực tiếp sửa ba key cũ.
- **25 key downstream Awe** mất khỏi route của target nhưng quest/data giữ trong registry. Đây là sửa scope có chứng cứ; vẫn báo UNOBSERVED để không che mất khóa.
- **13 missing là applicability false positives có chứng cứ**: 8 trường quest cho direct Merge, 5 trường recipe mua hàng cho Awe shop. Model giữ `ingredientApplicability` có source, không dùng nguyên liệu rỗng để lừa scanner. Scanner ngoài repo chưa hiểu model này nên vẫn missing. Một direct-shop N/A đã có cũng được xác nhận lại (14 quyết định method N/A tổng cộng), không sinh N/A audit mới. Hai N/A boost thiếu căn cứ được reopen thành in_progress.
- Còn **126 missing/in_progress**, cộng **28 UNOBSERVED** trên baseline; đếm cấu trúc không thay thế source verification. [Delta tracker](../../artifacts/qa/batch-006/tracker/outcomes/BATCH-006-delta.json).

## SOURCES_CHECKED / hình ảnh

- Exact item/source URL, snapshot/hash, old/new value, docs lines và quyết định cho **từng (area,id,route_id,quest_id,field)** nằm trong [272-row evidence](BATCH-006-evidence.csv). [5 new checks](BATCH-006-new-checks.csv) giữ riêng, không cộng thay vào baseline.
- Nguồn quest/shop chính: [Calamitus](https://aqwwiki.wikidot.com/calamitus-quests), [Vordred](https://aqwwiki.wikidot.com/vordred-s-quests), [Abel](https://aqwwiki.wikidot.com/abel-s-quests), [Vayle](https://aqwwiki.wikidot.com/vayle-s-quests), [Robina & Blizzy](https://aqwwiki.wikidot.com/robina-blizzy-s-quests), [Trissa](https://aqwwiki.wikidot.com/trissa-s-quests), [Trissa Shop](https://aqwwiki.wikidot.com/trissa-s-shop), [IceStorm Collection](https://aqwwiki.wikidot.com/icestorm-collection), [Dilligas](https://aqwwiki.wikidot.com/dilligas-merge-shop), [Titan Strike Gear](https://aqwwiki.wikidot.com/titan-strike-gear), [Kathool Chest](https://aqwwiki.wikidot.com/kathool-s-chest).
- Nguồn lá đã mở gồm NSOD Blade/Hilt/Aura, Void Aura, Doom Heart, Remnant of the Deep, Crypt Samurai; Ultra Vordred (2), Dark Elemental và Museum. Duyệt cache theo URL quan sát được, ghi source-quest rows/recipe alternatives, cycle/shared-reference và gaps vào `artifacts/qa/batch-006/material-graph-review.json`. Các node phụ thuộc/pending lặp theo root **không phải số item hoặc trang Wiki bị thiếu**. Không khẳng định đã xác minh hết chain.
- **20/20 ảnh local hiện có** đã mở xem, đọc kích thước/PNG, kiểm tra SHA256 và đối chiếu original image URL trên exact source. FSR dùng portrait registry đúng Class làm bằng chứng bổ sung, không nhầm thiếu hash trong adapter với thiếu asset. **0 ảnh mới tải/thay thế**. Chi tiết path/hash/credit/usage reference: `artifacts/qa/batch-006/images.json` và mỗi dòng CSV. Policy nguồn được đọc: [Artix Asset Usage](https://www.aq.com/lore/guides/assetusageguidelines). Chưa có bằng chứng render browser của phiên này.

## UNRESOLVED_FIELD_MATRIX

**Mỗi unresolved key có URL/docs lines và next action** trong [154-row unresolved matrix](BATCH-006-unresolved.csv). Mỗi key vẫn có before/after và source snapshot trong evidence CSV.

| Field / scope | Giới hạn đã xác định | Hành động tiếp theo |
| --- | --- | --- |
| Membership: 3 Empowered | AC tag không đủ chứng minh quyền trang bị; không gán non-member tùy ý | Kiểm tra exact item tooltip/free account và nguồn quyền truy cập quest riêng |
| Availability: các target | Giữ unknown/null; hai Paragon có pseudo-rare gate; FSR có prerequisite seasonal, FB quest seasonal và chest riêng | Xác minh cổng quest/shop và client đúng mùa, không suy ra live access từ Wiki index |
| Level / rarity | 5 base level Awe và Sin level 90 có bằng chứng; các level khác và rarity của hai Class chưa có nguồn rõ | Mở exact tooltip; không lấy level quest hoặc con quái làm base item level |
| Boost: FSR, Frostval Barbarian | Không có nguồn khẳng định equipment boost NONE; Skill/mana effects không phải equipment boosts | Kiểm tra tooltip hoặc thử boost trong client, giữ unverified |
| Quest/material leaves | Direct rows có thật; còn các đường Nulgath, SDKA Orb/Aura/Kit, đồ sở hữu mùa và việc chọn đường OR | Dùng từng node/URL trong material graph; đối chiếu source/yield/maps/gates, không cộng các alternatives |
| NSOD reverse exchange | Wiki ghi Dual NSOD → NSOD tại Nostalgia, public route cũ bị loại khi thiếu access evidence | Xác minh shop/access và route riêng trước khi đưa lại vào Farm công khai |
| 13 method N/A scanner false positives | Source chứng minh direct merge/shop, nhưng scanner ngoài repo coi quest prerequisite là recipe trực tiếp | Owner của scanner sửa applicability với regression tests; không sửa status thủ công ở JSON audit |
| 28 UNOBSERVED | 3 empty keys thay ID thật; 25 downstream keys ngoài scope item | Reconcile key mapping có chủ đích, không đổi chúng thành PASS hoặc complete |
| Browser / external tracker | Server start EPERM; filesystem không cho ghi Downloads/outcomes/checkpoints | Chạy QA/checkpoint trên host; local tracker byte-identical và checkpoint trong repo giữ bằng chứng |

## VERIFY / CHECKPOINT

- Targeted Batch 006: **10/10 PASS**, gồm data/source/ảnh và hai DOM tests; DOM quét đủ 20 tên, deep links, ảnh src và bảng nguyên liệu mặc định đóng. Không coi Happy DOM là browser QA.
- Bộ liên quan cuối: **69/70 PASS, 1 FAIL**. Lỗi giữ nguyên: `tests/farm-public-workflows.test.mjs:41` đếm 696 catalog entries thay vì 723 sau 27 Enhancement có sẵn. Không hạ assertion/đổi count để tạo PASS. Assertion source của shared quests được mở rộng để kiểm hash + evidence của nguồn mới, phân biệt reader facts với raw HTML.
- TypeScript **PASS**, lint **PASS** (118 TS files, zero focused-linter findings).
- `npm run build` **PASS**, 1.159 routes + 404 HTML; còn cảnh báo chunk lớn. Sau hai field Frostval cuối, generator chạy lại, bundle/prerender refresh **PASS**, production tests **10/10 PASS**. Idempotence của generator và scope retention có log/hash; không có sản phẩm Class/Boss/Calendar ngoài scope bị thay đổi. Timestamp coverage có sẵn được giữ từ bản sao trước build.
- Chromium thử **một lần**, bị `server_start_blocked` / `listen EPERM 127.0.0.1`: **0 cases, 0 screenshots**. Exit code wrapper không được dùng làm PASS. Host: `node scripts/qa-batch-006.mjs`.
- Log: `artifacts/qa/batch-006/{batch-final,targeted-final,typecheck-final,lint,build,bundle-final,test-build-final,browser}.log`; source/asset hashes, scope, compare và `checks.json` cùng thư mục.
- `batchctl compare 006` ở gói Downloads tính được delta nhưng không ghi `outcomes` do sandbox. Mã tracker được copy **nguyên byte** vào `artifacts/qa/batch-006/tracker/scripts/batchctl.py`; dùng cùng target/manifest và audit cuối. Checkpoint nội bộ được lưu tại đó với **PARTIAL / QA FAIL**, sau đó giữ bản sao trong `docs/coverage-recovery/checkpoints/BATCH-006.json`. Không attestation source/assets DONE. Gói Downloads không được tuyên bố đã cập nhật thành công.

Host có thể ghi checkpoint gốc (dùng `--update` nếu lúc đó đã có checkpoint):

```sh
python3 ~/Downloads/AQWVN-Codex-Batch-Recovery-20261121/scripts/batchctl.py checkpoint 006 --status PARTIAL --qa FAIL --after /Volumes/WS-2/Project/aqw-vietnam-guide/docs/coverage-recovery/audits/batch-006-after-final/coverage-all.json --evidence /Volumes/WS-2/Project/aqw-vietnam-guide/docs/coverage-recovery/BATCH-006.md
```

File source/implementation/QA sửa trong batch: `content-sources/farm/source-recovery/batch-006{,-web-facts,-docs-live}.json`, `scripts/lib/farm-batch006-recovery.mjs`, `scripts/build-farm-v2.mjs`, `scripts/report-batch-006.py`, `scripts/review-batch-006-materials.mjs`, `scripts/qa-batch-006.mjs`, hai tests Batch 006, source-evidence assertion của public-workflows, package test:farm registration, hai generated Farm files, cùng report/audit/evidence/backlog. Version/dependencies không thay đổi.

**Batch kế tiếp theo manifest: 007; KHÔNG chạy trong phiên này.** Không tuyên bố toàn project DONE trước batch 050/final gate.
