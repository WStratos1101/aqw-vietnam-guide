# BATCH 013 — PARTIAL

Đối chiếu tiếp ngày 29/11/2026 tại `/Users/wstratos/Desktop/aqw-vietnam-guide`. Phạm vi gồm đúng 20 ID và 395 khóa gốc. Thay đổi catalog ảnh hưởng 19 item, trong đó 15 route Merge có bổ sung cách mở, NPC hoặc điều kiện nhận. Xác nhận 18 nhãn membership `freeplayer` sát trang item và lưu liên kết cho các nhãn đã có nguồn. Kiểm tra lại 20/20 ảnh local theo URL của đúng trang, SHA-256 và kích thước. [Ledger đủ 395 khóa và một khóa mới](BATCH-013-evidence.csv) · [Ảnh đối chiếu](../../artifacts/qa/batch-013/nov29-images.json)

## Thay đổi ngày 29/11

- **StoneCrusher (Merge).** Dòng shop tại Gaiazor ghi phí đổi 100.000 Gold ngoài Earth's Song Token ×1 và Shaman Armor ×1. Catalog cũ có hai nguyên liệu. Catalog mới tính phí đổi một lần. Hai giá mua nguyên liệu 50.000 Gold là các lựa chọn riêng, với Mythsong Rank 10 cho Token và Arcangrove Rank 10 cho Armor. Gặp Ravinos Brightglade sau `Defeat the Gaiazor`, cần Brightoak Rank 10 để đổi class. [Shop](https://aqwwiki.wikidot.com/stonecrusher-class-merge-shop) · [Token](https://aqwwiki.wikidot.com/earth-s-song-token) · [Armor](https://aqwwiki.wikidot.com/shaman-armor)
- **Storm Knight.** Ghi `/join evilwarnul` và Dilligas. Các điểm mở qua Klunk, Enn'tröpy và Dreadhound Rider Guard dùng chung một công thức năm nguyên liệu, với Event Hub theo mùa. [Nulgath Diamond Shop](https://aqwwiki.wikidot.com/nulgath-diamond-shop) · [Artix Design Notes](https://www.aq.com/gamedesignnotes/aqw-3june2022-nulgathultra-3075)
- **Titan Drakath và War Blade.** Ba món Titan đổi với Alteon sau `The BIG Finish`. Sáu món War đổi với Vohu, sau `Your Hero` và Level 90 để vào `/join ultraspeaker`. Level 90 được giữ ở điều kiện vào map. Một War Blade bản đơn và Elemental Core ×3 là công thức trực tiếp của mỗi bản đôi. [Titan Strike Gear](https://aqwwiki.wikidot.com/titan-strike-gear) · [Ultra Speaker](https://aqwwiki.wikidot.com/ultra-speaker) · [Ultra Speaker Merge](https://aqwwiki.wikidot.com/ultra-speaker-merge)
- **Các route Merge khác.** Ghi Catalogue of Oddities ở `/join curio`, Zhoom ở `/join shadowduat`, Vulcar ở `/join underworld` và Barnabus ở `/join mogloween`. Đã xác minh lịch mở Vampire Lord Merge theo mùa. Stare of Greed có xác nhận Virgil ở `/join sevencircles` trên web, còn thiếu snapshot shop và map để nối vào generator trong lượt này. [Ultra Elemental Class](https://aqwwiki.wikidot.com/ultra-elemental-class) · [Shadow Duat](https://aqwwiki.wikidot.com/shadow-duat) · [Vulcar](https://aqwwiki.wikidot.com/vulcar-s-merge) · [Vampire Lord Merge](https://aqwwiki.wikidot.com/vampire-lord-merge) · [Seven Circles](https://aqwwiki.wikidot.com/seven-circles)
- Đối chiếu 68 quest registry bằng section, SHA-256 của snapshot, tên và số lượng đầu vào. Giữ riêng chi phí trực tiếp và vật phẩm tiêu hao cấp dưới. Nguồn trang item xác định 15 boost dương. Năm mục còn lại cần bằng chứng xác nhận có hoặc không có boost trang bị. [Đối chiếu quest](../../artifacts/qa/batch-013/nov29-quest-recipes.json)

## Audit và QA ngày 29/11

| Tập khóa gốc | Missing | In progress | Complete | Not applicable | Unobserved |
| --- | ---: | ---: | ---: | ---: | ---: |
| Baseline từ gói | 40 | 175 | 175 | 5 | 0 |
| Trước sửa ngày 29/11 | 19 | 182 | 193 | 0 | 1 |
| Sau sửa ngày 29/11 | 19 | 182 | 193 | 0 | 1 |

- Phiên này sửa một khoản phí trực tiếp và bổ sung bằng chứng route, metadata. Không có chuyển trạng thái audit trong 395 khóa gốc. Có 10 khóa nguyên liệu từng quest được chứng minh không áp dụng cho Merge trực tiếp, nhưng scanner coverage-v1 vẫn báo missing. Chín khóa missing khác gồm rarity của ba Class và availability của sáu War Blade. Khóa Void BattleMage cũ vẫn UNOBSERVED và khóa mới của Raask có dữ liệu. Các trường chờ còn gồm availability trực tiếp, level, năm boost chưa xác minh, nhánh nguyên liệu và tỷ lệ thưởng ngẫu nhiên. [Audit trước](audits/batch-013-nov29-before/scan/coverage.json) · [Audit sau](audits/batch-013-nov29-after/coverage-all.json) · [Ma trận còn mở](BATCH-013-unresolved.csv)
- Nguồn chuẩn ở `content-sources/farm/source-recovery/batch-013.json` và `scripts/lib/farm-batch013-recovery.mjs`. UI hiển thị chỉ dẫn mở shop trong khung hiện hữu của `FarmQuestWorkflow.tsx`. Đã sinh lại catalog qua pipeline và đối chiếu với dữ liệu trước khi sửa. Có 704 item ngoài phần thay đổi giống bản trước, gồm 703 item ngoài batch và Stare of Greed. Quest registry, index và material source được sinh với cùng nội dung trước/sau.
- Typecheck, lint, `git diff --check`, production build và prerender 1.161 tuyến cùng trang 404 đều đạt. Batch 013 đạt 5/5 test riêng. DOM đạt 20/20 item với deep link, ảnh đúng và khu vực công thức đã cập nhật. Bộ rộng đạt 85/91. Cả 6 lỗi được tái hiện trên bản trước sửa, gồm tổng số item cố định, nguồn Crulon ngoài registry nguồn của test và các hành vi điều hướng/hiển thị Farm ngoài target. Chromium dừng vì sandbox từ chối đăng ký Mach port. Công cụ Playwright kết nối yêu cầu phê duyệt mà phiên này không có. QA tổng **FAIL**. [Kết quả QA](../../artifacts/qa/batch-013/nov29-verification.json) · [Log kiểm thử](../../artifacts/qa/batch-013/nov29-postbuild-tests.log) · [Log tái hiện trước sửa](../../artifacts/qa/batch-013/nov29-baseline-tests.log) · [Log DOM](../../artifacts/qa/batch-013/nov29-dom.log)
- Checkpoint phiên này là PARTIAL. Tiếp theo theo lịch gói là Batch 014, dành cho phiên riêng. [Checkpoint](checkpoints/BATCH-013.json)

## Hồ sơ đối chiếu ngày 28/11

Đối chiếu 2026-11-28 tại checkout `/Users/wstratos/Desktop/aqw-vietnam-guide`. Gói gốc nằm tại `/Users/wstratos/Desktop/AQWVN-Codex-Batch-Recovery-20261121`. Đã đọc đủ 395 khóa, manifest, báo cáo, hướng dẫn và seed P0 liên quan. Hai bản xuất guide được tra theo từng tên. Gói Desktop hiện không chứa thư mục `research-jobs`. [Ledger theo trường](BATCH-013-evidence.csv)

## Audit trước/sau

| Tập khóa | Missing | In progress | Complete | Not applicable | Unobserved |
| --- | ---: | ---: | ---: | ---: | ---: |
| Baseline từ gói | 40 | 175 | 175 | 5 | 0 |
| Trước sửa | 40 | 175 | 175 | 5 | 0 |
| Sau sửa | 19 | 182 | 193 | 0 | 1 |

Có 1 khóa mới. Chuyển trạng thái trong lượt này gồm `missing → complete` ×17, `not_applicable → in_progress` ×5, `in_progress → complete` ×1, `missing → in_progress` ×3, `missing → UNOBSERVED` ×1. Có 10 khóa baseline missing được chứng minh N/A cho đúng bước Merge trực tiếp. Scanner vẫn có thể báo missing với bước Merge không có quest nhận thưởng. [Audit mới](audits/batch-013-after/coverage-all.json) · [Log compare](../../artifacts/qa/batch-013/compare.log)


## Nguồn và thay đổi

- **Void BattleMage.** Phân biệt The Flame Dragon của Raask tại `/join lairattack` với quest cùng tên của Galanoth. Panel của Raask nộp Flame Dragon General Defeated ×1, yêu cầu hoàn thành The Dragon Defender và liệt kê armor trong nhóm thưởng ngẫu nhiên. Dấu hạ boss là vật phẩm tạm. Tỷ lệ nhận và số lượt để ra armor còn thiếu nguồn. Khóa audit trống cũ được thay bằng khóa quest thật. [Raask's Quests](https://aqwwiki.wikidot.com/raask-s-quests) · [Map](https://aqwwiki.wikidot.com/vasalkar-lair-attack-2) · [Flame Dragon General](https://aqwwiki.wikidot.com/flame-dragon-general)
- **Void Light of Destiny.** Hai quest Sacrifice là hai lựa chọn OR, cùng bảy input theo mỗi lượt. BLoD Axe và Ascended Light of Destiny là điều kiện sở hữu của hai nhánh tương ứng. Cả hai cần Void Aura ×6 trong recipe, nên không tính ×12 cho một lần nhận. [Oblivion's Quests](https://aqwwiki.wikidot.com/oblivion-s-quests)
- **Oversoul.** Undeathly SoulReaper thuộc nhóm lựa chọn của It Calls to You với Voucher non-mem. Void Soul thuộc nhóm lựa chọn của The Swirling Abyss Gathers với Voucher member. Giữ phần thưởng lựa chọn, không gộp input giữa hai quest. The Swirling Abyss Gathers và It Calls to You đã được nối đúng recipe và map. [Oversoul Spirit's Quests](https://aqwwiki.wikidot.com/oversoul-spirit-s-quests)
- **War Blade.** Giữ công thức của từng biến thể. Bốn bản đơn mỗi bản dùng 7 Malgor Insignia. Hai bản đôi mỗi bản tiêu hao một bản đơn tương ứng và 3 Elemental Core. Insignia nằm trong chi phí của bản đơn nên không thêm lần hai vào công thức trực tiếp của bản đôi. Weekly Vohu cho 5 Insignia/lượt, cần hai lượt cho 7 từ 0 khi đủ điều kiện. Chưa có xác nhận in-game về availability hiện tại của cả sáu biến thể. [Ultra Speaker Merge](https://aqwwiki.wikidot.com/ultra-speaker-merge) · [Vohu's Quests](https://aqwwiki.wikidot.com/vohu-s-quests)
- **Merge và boost.** Đối chiếu từng công thức merge từ trang vật phẩm. Bổ sung bước merge của Undead Spawn Minion tại Vulcar. Spot-check nguồn Indulgence, Earth's Song Token, Elemental Core và Soul Sand. Xác nhận boost mục tiêu hoặc tài nguyên từ đúng trang trang bị, gồm 25% Gold của Stare of Greed. Mở lại các nhãn không có boost cũ nếu thiếu xác nhận. [Vulcar's Merge](https://aqwwiki.wikidot.com/vulcar-s-merge) · [Stare of Greed](https://aqwwiki.wikidot.com/stare-of-greed) · [Elemental Core](https://aqwwiki.wikidot.com/elemental-core)

## Trạng thái từng ID

| ID | Kết quả | Missing | In progress | Nguồn |
| --- | --- | ---: | ---: | --- |
| `stare-of-greed` | PARTIAL | 1 | 6 | [Wiki](https://aqwwiki.wikidot.com/stare-of-greed) |
| `stonecrusher-merge` | PARTIAL | 2 | 6 | [Wiki](https://aqwwiki.wikidot.com/stonecrusher-merge) |
| `storm-knight` | PARTIAL | 1 | 6 | [Wiki](https://aqwwiki.wikidot.com/storm-knight) |
| `titan-drakath-armor` | PARTIAL | 1 | 6 | [Wiki](https://aqwwiki.wikidot.com/titan-drakath-armor) |
| `titan-drakath-s-helm` | PARTIAL | 1 | 6 | [Wiki](https://aqwwiki.wikidot.com/titan-drakath-s-helm) |
| `titan-drakath-s-tentacles` | PARTIAL | 1 | 6 | [Wiki](https://aqwwiki.wikidot.com/titan-drakath-s-tentacles) |
| `ultra-elemental-warrior` | PARTIAL | 2 | 6 | [Wiki](https://aqwwiki.wikidot.com/ultra-elemental-warrior) |
| `umbral-metamorphosis-scythe-and-tome` | PARTIAL | 1 | 5 | [Wiki](https://aqwwiki.wikidot.com/umbral-metamorphosis-scythe-and-tome) |
| `undead-spawn-minion` | PARTIAL | 1 | 7 | [Wiki](https://aqwwiki.wikidot.com/undead-spawn-minion) |
| `undeathly-soulreaper-of-nulgath` | PARTIAL | 0 | 25 | [Wiki](https://aqwwiki.wikidot.com/undeathly-soulreaper-of-nulgath) |
| `vampire-lord-class-merge` | PARTIAL | 2 | 6 | [Wiki](https://aqwwiki.wikidot.com/vampire-lord-class-merge) |
| `void-battlemage` | PARTIAL | 0 | 8 | [Wiki](https://aqwwiki.wikidot.com/void-battlemage) |
| `void-light-of-destiny` | PARTIAL | 0 | 34 | [Wiki](https://aqwwiki.wikidot.com/void-light-of-destiny) |
| `void-soul-of-nulgath` | PARTIAL | 0 | 25 | [Wiki](https://aqwwiki.wikidot.com/void-soul-of-nulgath) |
| `war-blade-of-courage` | PARTIAL | 1 | 5 | [Wiki](https://aqwwiki.wikidot.com/war-blade-of-courage) |
| `war-blade-of-power` | PARTIAL | 1 | 5 | [Wiki](https://aqwwiki.wikidot.com/war-blade-of-power) |
| `war-blade-of-speed` | PARTIAL | 1 | 5 | [Wiki](https://aqwwiki.wikidot.com/war-blade-of-speed) |
| `war-blade-of-strength` | PARTIAL | 1 | 5 | [Wiki](https://aqwwiki.wikidot.com/war-blade-of-strength) |
| `war-blades-of-courage` | PARTIAL | 1 | 5 | [Wiki](https://aqwwiki.wikidot.com/war-blades-of-courage) |
| `war-blades-of-speed` | PARTIAL | 1 | 5 | [Wiki](https://aqwwiki.wikidot.com/war-blades-of-speed) |


## Kiểm thử và phần còn mở

- **20/20** ảnh local khớp URL đúng mục, hash khớp hồ sơ và đọc được kích thước. Các ảnh thiếu bằng chứng nếu có ghi theo từng ID. [Nguồn ảnh và SHA-256](../../artifacts/qa/batch-013/images.json)
- Phần còn mở gồm rarity của class, availability hiện tại, boost còn thiếu nguồn, tỷ lệ phần thưởng ngẫu nhiên và vòng lặp nguồn nguyên liệu cấp dưới. Mỗi khóa được ghi riêng, kể cả các trường complete theo cấu trúc. [Ma trận còn mở](BATCH-013-unresolved.csv)
- Thay đổi nằm ở nguồn chuẩn `content-sources/farm/source-recovery/batch-013.json`, snapshot Raask, overlay `scripts/lib/farm-batch013-recovery.mjs`, điểm tích hợp trong build Farm, catalog và quest registry được sinh. Regression Batch 013 và test bảo toàn catalog liên quan bao phủ các thay đổi. So sánh trước/sau giữ nguyên 703 item ngoài target.
- QA **PASS**. git diff --check, typecheck, lint, production build và prerender PASS. 18/18 test targeted, 41/41 test sau build, Chromium 40/40 ca ở 375px và 1440px. Registry giữ nguyên 804 quest cũ, thêm đúng một quest Raask. [Bằng chứng QA](../../artifacts/qa/batch-013/verification.json) · [Chromium](../../artifacts/qa/batch-013/browser/results.json)
- Checkpoint PARTIAL. Batch 014 chưa chạy.

## Đối chiếu từng khóa trong lượt 29/11

Cột Gốc lấy từ target CSV. Trước và Sau là hai lần chạy cùng scanner trong phiên này. Dẫn nguồn, giá trị và trường còn mở của từng khóa nằm trong [ledger](BATCH-013-evidence.csv).

<details><summary>stare-of-greed · PARTIAL</summary>

| Route | Quest | Trường | Gốc | Trước | Sau | Bằng chứng |
| --- | --- | --- | --- | --- | --- | --- |
| — | — | Thông số | in_progress | in_progress | in_progress | PENDING_METADATA |
| — | — | Thông số / Membership | in_progress | in_progress | in_progress | UNVERIFIED_MEMBERSHIP |
| — | — | Thông số / Rarity | in_progress | in_progress | in_progress | VERIFIED_RARITY |
| — | — | Thông số / Availability | in_progress | in_progress | in_progress | UNVERIFIED_LIVE_AVAILABILITY |
| — | — | Thông số / Level | in_progress | in_progress | in_progress | UNVERIFIED_ITEM_LEVEL |
| — | — | Thông số / Mô tả | complete | complete | complete | DESCRIPTION_MATCHES_WIKI |
| — | — | Boost | missing | complete | complete | VERIFIED_EQUIPPED_BOOST |
| wiki-location | — | Nguyên liệu | in_progress | in_progress | in_progress | VERIFIED_DIRECT_RECIPE_PENDING_LEAVES |
| wiki-location | — | Hướng dẫn farm | complete | complete | complete | VERIFIED_SHOP_MAP_PENDING_SNAPSHOT |
| wiki-location | — | Nguyên liệu từng quest | missing | missing | missing | N_A_DIRECT_MERGE_ONLY |

</details>

<details><summary>stonecrusher-merge · PARTIAL</summary>

| Route | Quest | Trường | Gốc | Trước | Sau | Bằng chứng |
| --- | --- | --- | --- | --- | --- | --- |
| — | — | Thông số | in_progress | in_progress | in_progress | PENDING_METADATA |
| — | — | Thông số / Membership | in_progress | in_progress | in_progress | VERIFIED_MEMBERSHIP_TAG |
| — | — | Thông số / Rarity | missing | missing | missing | UNVERIFIED_CLASS_RARITY |
| — | — | Thông số / Availability | in_progress | in_progress | in_progress | UNVERIFIED_LIVE_AVAILABILITY |
| — | — | Thông số / Level | in_progress | in_progress | in_progress | UNVERIFIED_ITEM_LEVEL |
| — | — | Thông số / Mô tả | complete | complete | complete | DESCRIPTION_MATCHES_WIKI |
| — | — | Boost | not_applicable | in_progress | in_progress | UNVERIFIED_BOOST |
| wiki-location | — | Nguyên liệu | in_progress | in_progress | in_progress | VERIFIED_DIRECT_RECIPE_PENDING_LEAVES |
| wiki-location | — | Hướng dẫn farm | complete | complete | complete | VERIFIED_MERGE_ACCESS |
| wiki-location | — | Nguyên liệu từng quest | missing | missing | missing | N_A_DIRECT_MERGE_ONLY |

</details>

<details><summary>storm-knight · PARTIAL</summary>

| Route | Quest | Trường | Gốc | Trước | Sau | Bằng chứng |
| --- | --- | --- | --- | --- | --- | --- |
| — | — | Thông số | in_progress | in_progress | in_progress | PENDING_METADATA |
| — | — | Thông số / Membership | in_progress | in_progress | in_progress | VERIFIED_MEMBERSHIP_TAG |
| — | — | Thông số / Rarity | in_progress | in_progress | in_progress | VERIFIED_RARITY |
| — | — | Thông số / Availability | in_progress | in_progress | in_progress | UNVERIFIED_LIVE_AVAILABILITY |
| — | — | Thông số / Level | in_progress | in_progress | in_progress | UNVERIFIED_ITEM_LEVEL |
| — | — | Thông số / Mô tả | complete | complete | complete | DESCRIPTION_MATCHES_WIKI |
| — | — | Boost | missing | complete | complete | VERIFIED_EQUIPPED_BOOST |
| wiki-location | — | Nguyên liệu | in_progress | in_progress | in_progress | VERIFIED_DIRECT_RECIPE_PENDING_LEAVES |
| wiki-location | — | Hướng dẫn farm | complete | complete | complete | VERIFIED_MERGE_ACCESS |
| wiki-location | — | Nguyên liệu từng quest | missing | missing | missing | N_A_DIRECT_MERGE_ONLY |

</details>

<details><summary>titan-drakath-armor · PARTIAL</summary>

| Route | Quest | Trường | Gốc | Trước | Sau | Bằng chứng |
| --- | --- | --- | --- | --- | --- | --- |
| — | — | Thông số | in_progress | in_progress | in_progress | PENDING_METADATA |
| — | — | Thông số / Membership | in_progress | in_progress | in_progress | VERIFIED_MEMBERSHIP_TAG |
| — | — | Thông số / Rarity | in_progress | in_progress | in_progress | VERIFIED_RARITY |
| — | — | Thông số / Availability | in_progress | in_progress | in_progress | UNVERIFIED_LIVE_AVAILABILITY |
| — | — | Thông số / Level | in_progress | in_progress | in_progress | UNVERIFIED_ITEM_LEVEL |
| — | — | Thông số / Mô tả | complete | complete | complete | DESCRIPTION_MATCHES_WIKI |
| — | — | Boost | missing | complete | complete | VERIFIED_EQUIPPED_BOOST |
| wiki-location | — | Nguyên liệu | in_progress | in_progress | in_progress | VERIFIED_DIRECT_RECIPE_PENDING_LEAVES |
| wiki-location | — | Hướng dẫn farm | complete | complete | complete | VERIFIED_MERGE_ACCESS |
| wiki-location | — | Nguyên liệu từng quest | missing | missing | missing | N_A_DIRECT_MERGE_ONLY |

</details>

<details><summary>titan-drakath-s-helm · PARTIAL</summary>

| Route | Quest | Trường | Gốc | Trước | Sau | Bằng chứng |
| --- | --- | --- | --- | --- | --- | --- |
| — | — | Thông số | in_progress | in_progress | in_progress | PENDING_METADATA |
| — | — | Thông số / Membership | in_progress | in_progress | in_progress | VERIFIED_MEMBERSHIP_TAG |
| — | — | Thông số / Rarity | in_progress | in_progress | in_progress | VERIFIED_RARITY |
| — | — | Thông số / Availability | in_progress | in_progress | in_progress | UNVERIFIED_LIVE_AVAILABILITY |
| — | — | Thông số / Level | in_progress | in_progress | in_progress | UNVERIFIED_ITEM_LEVEL |
| — | — | Thông số / Mô tả | complete | complete | complete | DESCRIPTION_MATCHES_WIKI |
| — | — | Boost | missing | complete | complete | VERIFIED_EQUIPPED_BOOST |
| wiki-location | — | Nguyên liệu | in_progress | in_progress | in_progress | VERIFIED_DIRECT_RECIPE_PENDING_LEAVES |
| wiki-location | — | Hướng dẫn farm | complete | complete | complete | VERIFIED_MERGE_ACCESS |
| wiki-location | — | Nguyên liệu từng quest | missing | missing | missing | N_A_DIRECT_MERGE_ONLY |

</details>

<details><summary>titan-drakath-s-tentacles · PARTIAL</summary>

| Route | Quest | Trường | Gốc | Trước | Sau | Bằng chứng |
| --- | --- | --- | --- | --- | --- | --- |
| — | — | Thông số | in_progress | in_progress | in_progress | PENDING_METADATA |
| — | — | Thông số / Membership | in_progress | in_progress | in_progress | VERIFIED_MEMBERSHIP_TAG |
| — | — | Thông số / Rarity | in_progress | in_progress | in_progress | VERIFIED_RARITY |
| — | — | Thông số / Availability | in_progress | in_progress | in_progress | UNVERIFIED_LIVE_AVAILABILITY |
| — | — | Thông số / Level | in_progress | in_progress | in_progress | UNVERIFIED_ITEM_LEVEL |
| — | — | Thông số / Mô tả | complete | complete | complete | DESCRIPTION_MATCHES_WIKI |
| — | — | Boost | missing | complete | complete | VERIFIED_EQUIPPED_BOOST |
| wiki-location | — | Nguyên liệu | in_progress | in_progress | in_progress | VERIFIED_DIRECT_RECIPE_PENDING_LEAVES |
| wiki-location | — | Hướng dẫn farm | complete | complete | complete | VERIFIED_MERGE_ACCESS |
| wiki-location | — | Nguyên liệu từng quest | missing | missing | missing | N_A_DIRECT_MERGE_ONLY |

</details>

<details><summary>ultra-elemental-warrior · PARTIAL</summary>

| Route | Quest | Trường | Gốc | Trước | Sau | Bằng chứng |
| --- | --- | --- | --- | --- | --- | --- |
| — | — | Thông số | in_progress | in_progress | in_progress | PENDING_METADATA |
| — | — | Thông số / Membership | in_progress | in_progress | in_progress | UNVERIFIED_MEMBERSHIP |
| — | — | Thông số / Rarity | missing | missing | missing | UNVERIFIED_CLASS_RARITY |
| — | — | Thông số / Availability | in_progress | in_progress | in_progress | UNVERIFIED_LIVE_AVAILABILITY |
| — | — | Thông số / Level | in_progress | in_progress | in_progress | UNVERIFIED_ITEM_LEVEL |
| — | — | Thông số / Mô tả | complete | complete | complete | DESCRIPTION_MATCHES_WIKI |
| — | — | Boost | not_applicable | in_progress | in_progress | UNVERIFIED_BOOST |
| wiki-location | — | Nguyên liệu | in_progress | in_progress | in_progress | VERIFIED_DIRECT_RECIPE_PENDING_LEAVES |
| wiki-location | — | Hướng dẫn farm | complete | complete | complete | VERIFIED_MERGE_ACCESS |
| wiki-location | — | Nguyên liệu từng quest | missing | missing | missing | N_A_DIRECT_MERGE_ONLY |

</details>

<details><summary>umbral-metamorphosis-scythe-and-tome · PARTIAL</summary>

| Route | Quest | Trường | Gốc | Trước | Sau | Bằng chứng |
| --- | --- | --- | --- | --- | --- | --- |
| — | — | Thông số | in_progress | in_progress | in_progress | PENDING_METADATA |
| — | — | Thông số / Membership | in_progress | in_progress | in_progress | VERIFIED_MEMBERSHIP_TAG |
| — | — | Thông số / Rarity | in_progress | in_progress | in_progress | VERIFIED_RARITY |
| — | — | Thông số / Availability | in_progress | in_progress | in_progress | UNVERIFIED_LIVE_AVAILABILITY |
| — | — | Thông số / Level | in_progress | complete | complete | VERIFIED_ITEM_BASE_LEVEL |
| — | — | Thông số / Mô tả | complete | complete | complete | DESCRIPTION_MATCHES_WIKI |
| — | — | Boost | missing | complete | complete | VERIFIED_EQUIPPED_BOOST |
| wiki-location | — | Nguyên liệu | in_progress | in_progress | in_progress | VERIFIED_DIRECT_RECIPE_PENDING_LEAVES |
| wiki-location | — | Hướng dẫn farm | complete | complete | complete | VERIFIED_MERGE_ACCESS |
| wiki-location | — | Nguyên liệu từng quest | missing | missing | missing | N_A_DIRECT_MERGE_ONLY |

</details>

<details><summary>undead-spawn-minion · PARTIAL</summary>

| Route | Quest | Trường | Gốc | Trước | Sau | Bằng chứng |
| --- | --- | --- | --- | --- | --- | --- |
| — | — | Thông số | in_progress | in_progress | in_progress | PENDING_METADATA |
| — | — | Thông số / Membership | in_progress | in_progress | in_progress | VERIFIED_MEMBERSHIP_TAG |
| — | — | Thông số / Rarity | in_progress | in_progress | in_progress | VERIFIED_RARITY |
| — | — | Thông số / Availability | in_progress | in_progress | in_progress | UNVERIFIED_LIVE_AVAILABILITY |
| — | — | Thông số / Level | in_progress | in_progress | in_progress | UNVERIFIED_ITEM_LEVEL |
| — | — | Thông số / Mô tả | complete | complete | complete | DESCRIPTION_MATCHES_WIKI |
| — | — | Boost | not_applicable | in_progress | in_progress | UNVERIFIED_BOOST |
| wiki-location | — | Nguyên liệu | in_progress | in_progress | in_progress | VERIFIED_DIRECT_RECIPE_PENDING_LEAVES |
| wiki-location | — | Hướng dẫn farm | missing | complete | complete | VERIFIED_MERGE_ACCESS |
| wiki-location | — | Nguyên liệu từng quest | missing | missing | missing | N_A_DIRECT_MERGE_ONLY |

</details>

<details><summary>undeathly-soulreaper-of-nulgath · PARTIAL</summary>

| Route | Quest | Trường | Gốc | Trước | Sau | Bằng chứng |
| --- | --- | --- | --- | --- | --- | --- |
| — | — | Thông số | in_progress | in_progress | in_progress | PENDING_METADATA |
| — | — | Thông số / Membership | in_progress | in_progress | in_progress | VERIFIED_MEMBERSHIP_TAG |
| — | — | Thông số / Rarity | in_progress | in_progress | in_progress | VERIFIED_RARITY |
| — | — | Thông số / Availability | in_progress | in_progress | in_progress | UNVERIFIED_LIVE_AVAILABILITY |
| — | — | Thông số / Level | in_progress | in_progress | in_progress | UNVERIFIED_ITEM_LEVEL |
| — | — | Thông số / Mô tả | complete | complete | complete | DESCRIPTION_MATCHES_WIKI |
| — | — | Boost | missing | complete | complete | VERIFIED_EQUIPPED_BOOST |
| wiki-location | — | Nguyên liệu | missing | in_progress | in_progress | VERIFIED_DIRECT_QUEST_INPUTS_PENDING_LEAVES |
| wiki-location | — | Hướng dẫn farm | in_progress | in_progress | in_progress | VERIFIED_DIRECT_QUEST_PENDING_PREPARATION |
| wiki-location | reviewed-acquire | Nguyên liệu từng quest | in_progress | in_progress | in_progress | LEGACY_TASK_MATCHES_QUEST_PANEL |
| wiki-location | memory-of-nulgath-s-quests:inquisite-the-inquisitors | Nguyên liệu từng quest | in_progress | in_progress | in_progress | VERIFIED_QUEST_PANEL_RECIPE |
| wiki-location | memory-of-nulgath-s-quests:captains-capped | Nguyên liệu từng quest | in_progress | in_progress | in_progress | VERIFIED_QUEST_PANEL_RECIPE |
| wiki-location | memory-of-nulgath-s-quests:grand-defeat | Nguyên liệu từng quest | in_progress | in_progress | in_progress | VERIFIED_QUEST_PANEL_RECIPE |
| wiki-location | memory-of-nulgath-s-quests:portal-unlocked | Nguyên liệu từng quest | in_progress | in_progress | in_progress | VERIFIED_QUEST_PANEL_RECIPE |
| wiki-location | memory-of-nulgath-s-quests:fiend-training | Nguyên liệu từng quest | in_progress | in_progress | in_progress | VERIFIED_QUEST_PANEL_RECIPE |
| wiki-location | memory-of-nulgath-s-quests:failed-fiend-shards | Nguyên liệu từng quest | in_progress | in_progress | in_progress | VERIFIED_QUEST_PANEL_RECIPE |
| wiki-location | memory-of-nulgath-s-quests:executed-tasks | Nguyên liệu từng quest | in_progress | in_progress | in_progress | VERIFIED_QUEST_PANEL_RECIPE |
| wiki-location | memory-of-nulgath-s-quests:champion-usurper | Nguyên liệu từng quest | in_progress | in_progress | in_progress | VERIFIED_QUEST_PANEL_RECIPE |
| wiki-location | memory-of-nulgath-s-quests:break-their-muti-kneecaps | Nguyên liệu từng quest | in_progress | in_progress | in_progress | VERIFIED_QUEST_PANEL_RECIPE |
| wiki-location | oversoul-spirit-s-quests:sneak-attack | Nguyên liệu từng quest | in_progress | in_progress | in_progress | VERIFIED_QUEST_PANEL_RECIPE |
| wiki-location | oversoul-spirit-s-quests:fiend-terrogation | Nguyên liệu từng quest | in_progress | in_progress | in_progress | VERIFIED_QUEST_PANEL_RECIPE |
| wiki-location | oversoul-spirit-s-quests:key-difference-between-human-and-fiend | Nguyên liệu từng quest | in_progress | in_progress | in_progress | VERIFIED_QUEST_PANEL_RECIPE |
| wiki-location | oversoul-spirit-s-quests:unlock-the-door | Nguyên liệu từng quest | in_progress | in_progress | in_progress | VERIFIED_QUEST_PANEL_RECIPE |
| wiki-location | oversoul-spirit-s-quests:dirtlicking-guards | Nguyên liệu từng quest | in_progress | in_progress | in_progress | VERIFIED_QUEST_PANEL_RECIPE |
| wiki-location | oversoul-spirit-s-quests:defeat-dirtlicker | Nguyên liệu từng quest | in_progress | in_progress | in_progress | VERIFIED_QUEST_PANEL_RECIPE |
| wiki-location | oversoul-spirit-s-quests:destroy-the-fiend-shard | Nguyên liệu từng quest | in_progress | in_progress | in_progress | VERIFIED_QUEST_PANEL_RECIPE |
| wiki-location | oversoul-spirit-s-quests:it-calls-to-you | Nguyên liệu từng quest | in_progress | in_progress | in_progress | VERIFIED_QUEST_PANEL_RECIPE |

</details>

<details><summary>vampire-lord-class-merge · PARTIAL</summary>

| Route | Quest | Trường | Gốc | Trước | Sau | Bằng chứng |
| --- | --- | --- | --- | --- | --- | --- |
| — | — | Thông số | in_progress | in_progress | in_progress | PENDING_METADATA |
| — | — | Thông số / Membership | in_progress | in_progress | in_progress | VERIFIED_MEMBERSHIP_TAG |
| — | — | Thông số / Rarity | missing | missing | missing | UNVERIFIED_CLASS_RARITY |
| — | — | Thông số / Availability | in_progress | in_progress | in_progress | VERIFIED_SEASONAL_POLICY |
| — | — | Thông số / Level | in_progress | in_progress | in_progress | UNVERIFIED_ITEM_LEVEL |
| — | — | Thông số / Mô tả | complete | complete | complete | DESCRIPTION_MATCHES_WIKI |
| — | — | Boost | not_applicable | in_progress | in_progress | UNVERIFIED_BOOST |
| wiki-location | — | Nguyên liệu | in_progress | in_progress | in_progress | VERIFIED_DIRECT_RECIPE_PENDING_LEAVES |
| wiki-location | — | Hướng dẫn farm | complete | complete | complete | VERIFIED_MERGE_ACCESS |
| wiki-location | — | Nguyên liệu từng quest | missing | missing | missing | N_A_DIRECT_MERGE_ONLY |

</details>

<details><summary>void-battlemage · PARTIAL</summary>

| Route | Quest | Trường | Gốc | Trước | Sau | Bằng chứng |
| --- | --- | --- | --- | --- | --- | --- |
| — | — | Thông số | in_progress | in_progress | in_progress | PENDING_METADATA |
| — | — | Thông số / Membership | in_progress | in_progress | in_progress | VERIFIED_MEMBERSHIP_TAG |
| — | — | Thông số / Rarity | in_progress | in_progress | in_progress | VERIFIED_RARITY |
| — | — | Thông số / Availability | in_progress | in_progress | in_progress | UNVERIFIED_LIVE_AVAILABILITY |
| — | — | Thông số / Level | in_progress | in_progress | in_progress | UNVERIFIED_ITEM_LEVEL |
| — | — | Thông số / Mô tả | complete | complete | complete | DESCRIPTION_MATCHES_WIKI |
| — | — | Boost | not_applicable | in_progress | in_progress | UNVERIFIED_BOOST |
| wiki-location | — | Nguyên liệu | missing | in_progress | in_progress | VERIFIED_DIRECT_QUEST_INPUTS_PENDING_LEAVES |
| wiki-location | — | Hướng dẫn farm | in_progress | in_progress | in_progress | VERIFIED_DIRECT_QUEST_PENDING_PREPARATION |
| wiki-location | — | Nguyên liệu từng quest | missing | UNOBSERVED | UNOBSERVED | REPLACED_BY_SOURCE_QUEST_KEY |
| wiki-location | raask-s-quests:the-flame-dragon | Nguyên liệu từng quest | NEW_KEY | in_progress | in_progress | VERIFIED_QUEST_PANEL_RECIPE |

</details>

<details><summary>void-light-of-destiny · PARTIAL</summary>

| Route | Quest | Trường | Gốc | Trước | Sau | Bằng chứng |
| --- | --- | --- | --- | --- | --- | --- |
| — | — | Thông số | in_progress | in_progress | in_progress | PENDING_METADATA |
| — | — | Thông số / Membership | in_progress | in_progress | in_progress | VERIFIED_MEMBERSHIP_TAG |
| — | — | Thông số / Rarity | in_progress | in_progress | in_progress | VERIFIED_RARITY |
| — | — | Thông số / Availability | in_progress | in_progress | in_progress | UNVERIFIED_LIVE_AVAILABILITY |
| — | — | Thông số / Level | in_progress | in_progress | in_progress | UNVERIFIED_ITEM_LEVEL |
| — | — | Thông số / Mô tả | complete | complete | complete | DESCRIPTION_MATCHES_WIKI |
| — | — | Boost | missing | complete | complete | VERIFIED_EQUIPPED_BOOST |
| wiki-location | — | Nguyên liệu | missing | complete | complete | VERIFIED_DIRECT_QUEST_INPUTS_PENDING_LEAVES |
| wiki-location | — | Hướng dẫn farm | in_progress | in_progress | in_progress | VERIFIED_DIRECT_QUEST_PENDING_PREPARATION |
| wiki-location | nulgath-s-quests:contract-with-the-abyss | Nguyên liệu từng quest | in_progress | in_progress | in_progress | VERIFIED_QUEST_PANEL_RECIPE |
| wiki-location | chaos-lord-s-quest:defeat-the-13th-lord-of-chaos | Nguyên liệu từng quest | in_progress | in_progress | in_progress | VERIFIED_QUEST_PANEL_RECIPE |
| wiki-location | final-showdown-s-quest:the-final-showdown | Nguyên liệu từng quest | in_progress | in_progress | in_progress | VERIFIED_QUEST_PANEL_RECIPE |
| wiki-location | death-s-dealer-s-quests:arrive-in-the-underworld | Nguyên liệu từng quest | in_progress | in_progress | in_progress | VERIFIED_QUEST_PANEL_RECIPE |
| wiki-location | death-s-dealer-s-quests:search-for-death-s-lair | Nguyên liệu từng quest | in_progress | in_progress | in_progress | VERIFIED_QUEST_PANEL_RECIPE |
| wiki-location | death-s-dealer-s-quests:find-your-way-to-death-s-lair | Nguyên liệu từng quest | in_progress | in_progress | in_progress | VERIFIED_QUEST_PANEL_RECIPE |
| wiki-location | death-s-dealer-s-quests:beat-death | Nguyên liệu từng quest | in_progress | in_progress | in_progress | VERIFIED_QUEST_PANEL_RECIPE |
| wiki-location | artix-s-quests:reforging-the-blinding-light | Nguyên liệu từng quest | in_progress | in_progress | in_progress | VERIFIED_QUEST_PANEL_RECIPE |
| wiki-location | artix-s-quests:secret-order-of-undead-slayers | Nguyên liệu từng quest | in_progress | in_progress | in_progress | VERIFIED_QUEST_PANEL_RECIPE |
| wiki-location | artix-s-quests:essential-essences | Nguyên liệu từng quest | in_progress | in_progress | in_progress | VERIFIED_QUEST_PANEL_RECIPE |
| wiki-location | artix-s-quests:bust-some-dust | Nguyên liệu từng quest | in_progress | in_progress | in_progress | VERIFIED_QUEST_PANEL_RECIPE |
| wiki-location | artix-s-quests:a-loyal-follower | Nguyên liệu từng quest | in_progress | in_progress | in_progress | VERIFIED_QUEST_PANEL_RECIPE |
| wiki-location | artix-s-quests:mine-crafting | Nguyên liệu từng quest | in_progress | in_progress | in_progress | VERIFIED_QUEST_PANEL_RECIPE |
| wiki-location | artix-s-quests:celestial-copper-enchantment | Nguyên liệu từng quest | in_progress | in_progress | in_progress | VERIFIED_QUEST_PANEL_RECIPE |
| wiki-location | artix-s-quests:sanctified-silver-enchantment | Nguyên liệu từng quest | in_progress | in_progress | in_progress | VERIFIED_QUEST_PANEL_RECIPE |
| wiki-location | artix-s-quests:blessed-barium-enchantment | Nguyên liệu từng quest | in_progress | in_progress | in_progress | VERIFIED_QUEST_PANEL_RECIPE |
| wiki-location | artix-s-quests:celestial-copper-of-destiny | Nguyên liệu từng quest | in_progress | in_progress | in_progress | VERIFIED_QUEST_PANEL_RECIPE |
| wiki-location | artix-s-quests:basic-weapon-kit-construction | Nguyên liệu từng quest | in_progress | in_progress | in_progress | VERIFIED_QUEST_PANEL_RECIPE |
| wiki-location | artix-s-quests:advanced-weapon-kit-construction | Nguyên liệu từng quest | in_progress | in_progress | in_progress | VERIFIED_QUEST_PANEL_RECIPE |
| wiki-location | artix-s-quests:ultimate-weapon-kit-construction | Nguyên liệu từng quest | in_progress | in_progress | in_progress | VERIFIED_QUEST_PANEL_RECIPE |
| wiki-location | artix-s-quests:finding-fragments-with-blinding-mace | Nguyên liệu từng quest | in_progress | in_progress | in_progress | VERIFIED_QUEST_PANEL_RECIPE |
| wiki-location | artix-s-quests:finding-fragments-with-blinding-bow | Nguyên liệu từng quest | in_progress | in_progress | in_progress | VERIFIED_QUEST_PANEL_RECIPE |
| wiki-location | artix-s-quests:finding-fragments-with-blinding-blade | Nguyên liệu từng quest | in_progress | in_progress | in_progress | VERIFIED_QUEST_PANEL_RECIPE |
| wiki-location | artix-s-quests:the-blinding-light-of-destiny | Nguyên liệu từng quest | in_progress | in_progress | in_progress | VERIFIED_QUEST_PANEL_RECIPE |
| wiki-location | confrontation-s-quests:build-drakath-s-armor | Nguyên liệu từng quest | in_progress | in_progress | in_progress | VERIFIED_QUEST_PANEL_RECIPE |
| wiki-location | chaorrupted-time-travel-fairy-s-quest:ascended-drakath-gear | Nguyên liệu từng quest | in_progress | in_progress | in_progress | VERIFIED_QUEST_PANEL_RECIPE |
| wiki-location | oblivion-s-quests:sacrifice-alod-version | Nguyên liệu từng quest | in_progress | in_progress | in_progress | VERIFIED_QUEST_PANEL_RECIPE |
| wiki-location | oblivion-s-quests:sacrifice-blod-version | Nguyên liệu từng quest | in_progress | in_progress | in_progress | VERIFIED_QUEST_PANEL_RECIPE |

</details>

<details><summary>void-soul-of-nulgath · PARTIAL</summary>

| Route | Quest | Trường | Gốc | Trước | Sau | Bằng chứng |
| --- | --- | --- | --- | --- | --- | --- |
| — | — | Thông số | in_progress | in_progress | in_progress | PENDING_METADATA |
| — | — | Thông số / Membership | in_progress | in_progress | in_progress | VERIFIED_MEMBERSHIP_TAG |
| — | — | Thông số / Rarity | in_progress | in_progress | in_progress | VERIFIED_RARITY |
| — | — | Thông số / Availability | in_progress | in_progress | in_progress | UNVERIFIED_LIVE_AVAILABILITY |
| — | — | Thông số / Level | in_progress | in_progress | in_progress | UNVERIFIED_ITEM_LEVEL |
| — | — | Thông số / Mô tả | complete | complete | complete | DESCRIPTION_MATCHES_WIKI |
| — | — | Boost | missing | complete | complete | VERIFIED_EQUIPPED_BOOST |
| wiki-location | — | Nguyên liệu | missing | in_progress | in_progress | VERIFIED_DIRECT_QUEST_INPUTS_PENDING_LEAVES |
| wiki-location | — | Hướng dẫn farm | in_progress | in_progress | in_progress | VERIFIED_DIRECT_QUEST_PENDING_PREPARATION |
| wiki-location | reviewed-acquire | Nguyên liệu từng quest | in_progress | in_progress | in_progress | LEGACY_TASK_MATCHES_QUEST_PANEL |
| wiki-location | memory-of-nulgath-s-quests:inquisite-the-inquisitors | Nguyên liệu từng quest | in_progress | in_progress | in_progress | VERIFIED_QUEST_PANEL_RECIPE |
| wiki-location | memory-of-nulgath-s-quests:captains-capped | Nguyên liệu từng quest | in_progress | in_progress | in_progress | VERIFIED_QUEST_PANEL_RECIPE |
| wiki-location | memory-of-nulgath-s-quests:grand-defeat | Nguyên liệu từng quest | in_progress | in_progress | in_progress | VERIFIED_QUEST_PANEL_RECIPE |
| wiki-location | memory-of-nulgath-s-quests:portal-unlocked | Nguyên liệu từng quest | in_progress | in_progress | in_progress | VERIFIED_QUEST_PANEL_RECIPE |
| wiki-location | memory-of-nulgath-s-quests:fiend-training | Nguyên liệu từng quest | in_progress | in_progress | in_progress | VERIFIED_QUEST_PANEL_RECIPE |
| wiki-location | memory-of-nulgath-s-quests:failed-fiend-shards | Nguyên liệu từng quest | in_progress | in_progress | in_progress | VERIFIED_QUEST_PANEL_RECIPE |
| wiki-location | memory-of-nulgath-s-quests:executed-tasks | Nguyên liệu từng quest | in_progress | in_progress | in_progress | VERIFIED_QUEST_PANEL_RECIPE |
| wiki-location | memory-of-nulgath-s-quests:champion-usurper | Nguyên liệu từng quest | in_progress | in_progress | in_progress | VERIFIED_QUEST_PANEL_RECIPE |
| wiki-location | memory-of-nulgath-s-quests:break-their-muti-kneecaps | Nguyên liệu từng quest | in_progress | in_progress | in_progress | VERIFIED_QUEST_PANEL_RECIPE |
| wiki-location | oversoul-spirit-s-quests:sneak-attack | Nguyên liệu từng quest | in_progress | in_progress | in_progress | VERIFIED_QUEST_PANEL_RECIPE |
| wiki-location | oversoul-spirit-s-quests:fiend-terrogation | Nguyên liệu từng quest | in_progress | in_progress | in_progress | VERIFIED_QUEST_PANEL_RECIPE |
| wiki-location | oversoul-spirit-s-quests:key-difference-between-human-and-fiend | Nguyên liệu từng quest | in_progress | in_progress | in_progress | VERIFIED_QUEST_PANEL_RECIPE |
| wiki-location | oversoul-spirit-s-quests:unlock-the-door | Nguyên liệu từng quest | in_progress | in_progress | in_progress | VERIFIED_QUEST_PANEL_RECIPE |
| wiki-location | oversoul-spirit-s-quests:dirtlicking-guards | Nguyên liệu từng quest | in_progress | in_progress | in_progress | VERIFIED_QUEST_PANEL_RECIPE |
| wiki-location | oversoul-spirit-s-quests:defeat-dirtlicker | Nguyên liệu từng quest | in_progress | in_progress | in_progress | VERIFIED_QUEST_PANEL_RECIPE |
| wiki-location | oversoul-spirit-s-quests:destroy-the-fiend-shard | Nguyên liệu từng quest | in_progress | in_progress | in_progress | VERIFIED_QUEST_PANEL_RECIPE |
| wiki-location | oversoul-spirit-s-quests:the-swirling-abyss-gathers | Nguyên liệu từng quest | in_progress | in_progress | in_progress | VERIFIED_QUEST_PANEL_RECIPE |

</details>

<details><summary>war-blade-of-courage · PARTIAL</summary>

| Route | Quest | Trường | Gốc | Trước | Sau | Bằng chứng |
| --- | --- | --- | --- | --- | --- | --- |
| — | — | Thông số | in_progress | in_progress | in_progress | PENDING_METADATA |
| — | — | Thông số / Membership | in_progress | in_progress | in_progress | VERIFIED_MEMBERSHIP_TAG |
| — | — | Thông số / Rarity | in_progress | in_progress | in_progress | VERIFIED_RARITY |
| — | — | Thông số / Availability | missing | missing | missing | UNVERIFIED_LIVE_AVAILABILITY |
| — | — | Thông số / Level | in_progress | in_progress | in_progress | UNVERIFIED_ITEM_LEVEL |
| — | — | Thông số / Mô tả | complete | complete | complete | DESCRIPTION_MATCHES_WIKI |
| — | — | Boost | missing | complete | complete | VERIFIED_EQUIPPED_BOOST |
| ultra-route-war-blade-of-courage | — | Nguyên liệu | in_progress | in_progress | in_progress | VERIFIED_DIRECT_RECIPE_PENDING_LEAVES |
| ultra-route-war-blade-of-courage | — | Hướng dẫn farm | complete | complete | complete | VERIFIED_MERGE_ACCESS |
| ultra-route-war-blade-of-courage | weekly | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_WEEKLY_PANEL |
| ultra-route-war-blade-of-courage | acquire | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_SHOP_OPERATION |
| ultra-route-war-blade-of-courage | tara-s-quests:lies-in-peace | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blade-of-courage | tara-s-quests:there-was-an-attempt | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blade-of-courage | tara-s-quests:scared-straight | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blade-of-courage | tara-s-quests:making-waves | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blade-of-courage | tara-s-quests:in-circles | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blade-of-courage | tara-s-quests:nameless-remnants | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blade-of-courage | tara-s-quests:dreams-unborn | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blade-of-courage | tara-s-quests:innocent-crafts | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blade-of-courage | tara-s-quests:cold-bedrock | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blade-of-courage | tara-s-quests:rippling-heartbeat | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blade-of-courage | tara-s-quests:stunted-growth | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blade-of-courage | tara-s-quests:tossing-and-turning | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blade-of-courage | tara-s-quests:dark-intruder | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blade-of-courage | tara-s-quests:doggy-paddle | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blade-of-courage | tara-s-quests:amethyst-memories | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blade-of-courage | tara-s-quests:crawling-darkness | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blade-of-courage | tara-s-quests:raised-veins | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blade-of-courage | tara-s-quests:in-the-eye | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blade-of-courage | tara-s-quests:cognitive-dissonance | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blade-of-courage | tara-s-quests:your-hero | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blade-of-courage | vohu-s-quests:malgor-the-first-speaker | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |

</details>

<details><summary>war-blade-of-power · PARTIAL</summary>

| Route | Quest | Trường | Gốc | Trước | Sau | Bằng chứng |
| --- | --- | --- | --- | --- | --- | --- |
| — | — | Thông số | in_progress | in_progress | in_progress | PENDING_METADATA |
| — | — | Thông số / Membership | in_progress | in_progress | in_progress | VERIFIED_MEMBERSHIP_TAG |
| — | — | Thông số / Rarity | in_progress | in_progress | in_progress | VERIFIED_RARITY |
| — | — | Thông số / Availability | missing | missing | missing | UNVERIFIED_LIVE_AVAILABILITY |
| — | — | Thông số / Level | in_progress | in_progress | in_progress | UNVERIFIED_ITEM_LEVEL |
| — | — | Thông số / Mô tả | complete | complete | complete | DESCRIPTION_MATCHES_WIKI |
| — | — | Boost | missing | complete | complete | VERIFIED_EQUIPPED_BOOST |
| ultra-route-war-blade-of-power | — | Nguyên liệu | in_progress | in_progress | in_progress | VERIFIED_DIRECT_RECIPE_PENDING_LEAVES |
| ultra-route-war-blade-of-power | — | Hướng dẫn farm | complete | complete | complete | VERIFIED_MERGE_ACCESS |
| ultra-route-war-blade-of-power | weekly | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_WEEKLY_PANEL |
| ultra-route-war-blade-of-power | acquire | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_SHOP_OPERATION |
| ultra-route-war-blade-of-power | tara-s-quests:lies-in-peace | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blade-of-power | tara-s-quests:there-was-an-attempt | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blade-of-power | tara-s-quests:scared-straight | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blade-of-power | tara-s-quests:making-waves | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blade-of-power | tara-s-quests:in-circles | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blade-of-power | tara-s-quests:nameless-remnants | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blade-of-power | tara-s-quests:dreams-unborn | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blade-of-power | tara-s-quests:innocent-crafts | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blade-of-power | tara-s-quests:cold-bedrock | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blade-of-power | tara-s-quests:rippling-heartbeat | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blade-of-power | tara-s-quests:stunted-growth | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blade-of-power | tara-s-quests:tossing-and-turning | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blade-of-power | tara-s-quests:dark-intruder | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blade-of-power | tara-s-quests:doggy-paddle | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blade-of-power | tara-s-quests:amethyst-memories | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blade-of-power | tara-s-quests:crawling-darkness | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blade-of-power | tara-s-quests:raised-veins | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blade-of-power | tara-s-quests:in-the-eye | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blade-of-power | tara-s-quests:cognitive-dissonance | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blade-of-power | tara-s-quests:your-hero | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blade-of-power | vohu-s-quests:malgor-the-first-speaker | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |

</details>

<details><summary>war-blade-of-speed · PARTIAL</summary>

| Route | Quest | Trường | Gốc | Trước | Sau | Bằng chứng |
| --- | --- | --- | --- | --- | --- | --- |
| — | — | Thông số | in_progress | in_progress | in_progress | PENDING_METADATA |
| — | — | Thông số / Membership | in_progress | in_progress | in_progress | VERIFIED_MEMBERSHIP_TAG |
| — | — | Thông số / Rarity | in_progress | in_progress | in_progress | VERIFIED_RARITY |
| — | — | Thông số / Availability | missing | missing | missing | UNVERIFIED_LIVE_AVAILABILITY |
| — | — | Thông số / Level | in_progress | in_progress | in_progress | UNVERIFIED_ITEM_LEVEL |
| — | — | Thông số / Mô tả | complete | complete | complete | DESCRIPTION_MATCHES_WIKI |
| — | — | Boost | missing | complete | complete | VERIFIED_EQUIPPED_BOOST |
| ultra-route-war-blade-of-speed | — | Nguyên liệu | in_progress | in_progress | in_progress | VERIFIED_DIRECT_RECIPE_PENDING_LEAVES |
| ultra-route-war-blade-of-speed | — | Hướng dẫn farm | complete | complete | complete | VERIFIED_MERGE_ACCESS |
| ultra-route-war-blade-of-speed | weekly | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_WEEKLY_PANEL |
| ultra-route-war-blade-of-speed | acquire | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_SHOP_OPERATION |
| ultra-route-war-blade-of-speed | tara-s-quests:lies-in-peace | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blade-of-speed | tara-s-quests:there-was-an-attempt | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blade-of-speed | tara-s-quests:scared-straight | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blade-of-speed | tara-s-quests:making-waves | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blade-of-speed | tara-s-quests:in-circles | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blade-of-speed | tara-s-quests:nameless-remnants | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blade-of-speed | tara-s-quests:dreams-unborn | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blade-of-speed | tara-s-quests:innocent-crafts | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blade-of-speed | tara-s-quests:cold-bedrock | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blade-of-speed | tara-s-quests:rippling-heartbeat | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blade-of-speed | tara-s-quests:stunted-growth | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blade-of-speed | tara-s-quests:tossing-and-turning | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blade-of-speed | tara-s-quests:dark-intruder | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blade-of-speed | tara-s-quests:doggy-paddle | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blade-of-speed | tara-s-quests:amethyst-memories | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blade-of-speed | tara-s-quests:crawling-darkness | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blade-of-speed | tara-s-quests:raised-veins | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blade-of-speed | tara-s-quests:in-the-eye | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blade-of-speed | tara-s-quests:cognitive-dissonance | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blade-of-speed | tara-s-quests:your-hero | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blade-of-speed | vohu-s-quests:malgor-the-first-speaker | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |

</details>

<details><summary>war-blade-of-strength · PARTIAL</summary>

| Route | Quest | Trường | Gốc | Trước | Sau | Bằng chứng |
| --- | --- | --- | --- | --- | --- | --- |
| — | — | Thông số | in_progress | in_progress | in_progress | PENDING_METADATA |
| — | — | Thông số / Membership | in_progress | in_progress | in_progress | VERIFIED_MEMBERSHIP_TAG |
| — | — | Thông số / Rarity | in_progress | in_progress | in_progress | VERIFIED_RARITY |
| — | — | Thông số / Availability | missing | missing | missing | UNVERIFIED_LIVE_AVAILABILITY |
| — | — | Thông số / Level | in_progress | in_progress | in_progress | UNVERIFIED_ITEM_LEVEL |
| — | — | Thông số / Mô tả | complete | complete | complete | DESCRIPTION_MATCHES_WIKI |
| — | — | Boost | missing | complete | complete | VERIFIED_EQUIPPED_BOOST |
| ultra-route-war-blade-of-strength | — | Nguyên liệu | in_progress | in_progress | in_progress | VERIFIED_DIRECT_RECIPE_PENDING_LEAVES |
| ultra-route-war-blade-of-strength | — | Hướng dẫn farm | complete | complete | complete | VERIFIED_MERGE_ACCESS |
| ultra-route-war-blade-of-strength | weekly | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_WEEKLY_PANEL |
| ultra-route-war-blade-of-strength | acquire | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_SHOP_OPERATION |
| ultra-route-war-blade-of-strength | tara-s-quests:lies-in-peace | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blade-of-strength | tara-s-quests:there-was-an-attempt | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blade-of-strength | tara-s-quests:scared-straight | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blade-of-strength | tara-s-quests:making-waves | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blade-of-strength | tara-s-quests:in-circles | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blade-of-strength | tara-s-quests:nameless-remnants | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blade-of-strength | tara-s-quests:dreams-unborn | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blade-of-strength | tara-s-quests:innocent-crafts | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blade-of-strength | tara-s-quests:cold-bedrock | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blade-of-strength | tara-s-quests:rippling-heartbeat | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blade-of-strength | tara-s-quests:stunted-growth | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blade-of-strength | tara-s-quests:tossing-and-turning | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blade-of-strength | tara-s-quests:dark-intruder | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blade-of-strength | tara-s-quests:doggy-paddle | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blade-of-strength | tara-s-quests:amethyst-memories | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blade-of-strength | tara-s-quests:crawling-darkness | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blade-of-strength | tara-s-quests:raised-veins | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blade-of-strength | tara-s-quests:in-the-eye | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blade-of-strength | tara-s-quests:cognitive-dissonance | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blade-of-strength | tara-s-quests:your-hero | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blade-of-strength | vohu-s-quests:malgor-the-first-speaker | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |

</details>

<details><summary>war-blades-of-courage · PARTIAL</summary>

| Route | Quest | Trường | Gốc | Trước | Sau | Bằng chứng |
| --- | --- | --- | --- | --- | --- | --- |
| — | — | Thông số | in_progress | in_progress | in_progress | PENDING_METADATA |
| — | — | Thông số / Membership | in_progress | in_progress | in_progress | VERIFIED_MEMBERSHIP_TAG |
| — | — | Thông số / Rarity | in_progress | in_progress | in_progress | VERIFIED_RARITY |
| — | — | Thông số / Availability | missing | missing | missing | UNVERIFIED_LIVE_AVAILABILITY |
| — | — | Thông số / Level | in_progress | in_progress | in_progress | UNVERIFIED_ITEM_LEVEL |
| — | — | Thông số / Mô tả | complete | complete | complete | DESCRIPTION_MATCHES_WIKI |
| — | — | Boost | missing | complete | complete | VERIFIED_EQUIPPED_BOOST |
| ultra-route-war-blades-of-courage | — | Nguyên liệu | in_progress | in_progress | in_progress | VERIFIED_DIRECT_RECIPE_PENDING_LEAVES |
| ultra-route-war-blades-of-courage | — | Hướng dẫn farm | complete | complete | complete | VERIFIED_MERGE_ACCESS |
| ultra-route-war-blades-of-courage | ingredient-war-blade-of-courage | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_SHOP_OPERATION |
| ultra-route-war-blades-of-courage | weekly | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_WEEKLY_PANEL |
| ultra-route-war-blades-of-courage | acquire | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_SHOP_OPERATION |
| ultra-route-war-blades-of-courage | tara-s-quests:lies-in-peace | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blades-of-courage | tara-s-quests:there-was-an-attempt | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blades-of-courage | tara-s-quests:scared-straight | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blades-of-courage | tara-s-quests:making-waves | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blades-of-courage | tara-s-quests:in-circles | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blades-of-courage | tara-s-quests:nameless-remnants | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blades-of-courage | tara-s-quests:dreams-unborn | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blades-of-courage | tara-s-quests:innocent-crafts | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blades-of-courage | tara-s-quests:cold-bedrock | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blades-of-courage | tara-s-quests:rippling-heartbeat | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blades-of-courage | tara-s-quests:stunted-growth | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blades-of-courage | tara-s-quests:tossing-and-turning | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blades-of-courage | tara-s-quests:dark-intruder | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blades-of-courage | tara-s-quests:doggy-paddle | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blades-of-courage | tara-s-quests:amethyst-memories | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blades-of-courage | tara-s-quests:crawling-darkness | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blades-of-courage | tara-s-quests:raised-veins | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blades-of-courage | tara-s-quests:in-the-eye | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blades-of-courage | tara-s-quests:cognitive-dissonance | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blades-of-courage | tara-s-quests:your-hero | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blades-of-courage | vohu-s-quests:malgor-the-first-speaker | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |

</details>

<details><summary>war-blades-of-speed · PARTIAL</summary>

| Route | Quest | Trường | Gốc | Trước | Sau | Bằng chứng |
| --- | --- | --- | --- | --- | --- | --- |
| — | — | Thông số | in_progress | in_progress | in_progress | PENDING_METADATA |
| — | — | Thông số / Membership | in_progress | in_progress | in_progress | VERIFIED_MEMBERSHIP_TAG |
| — | — | Thông số / Rarity | in_progress | in_progress | in_progress | VERIFIED_RARITY |
| — | — | Thông số / Availability | missing | missing | missing | UNVERIFIED_LIVE_AVAILABILITY |
| — | — | Thông số / Level | in_progress | in_progress | in_progress | UNVERIFIED_ITEM_LEVEL |
| — | — | Thông số / Mô tả | complete | complete | complete | DESCRIPTION_MATCHES_WIKI |
| — | — | Boost | missing | complete | complete | VERIFIED_EQUIPPED_BOOST |
| ultra-route-war-blades-of-speed | — | Nguyên liệu | in_progress | in_progress | in_progress | VERIFIED_DIRECT_RECIPE_PENDING_LEAVES |
| ultra-route-war-blades-of-speed | — | Hướng dẫn farm | complete | complete | complete | VERIFIED_MERGE_ACCESS |
| ultra-route-war-blades-of-speed | ingredient-war-blade-of-speed | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_SHOP_OPERATION |
| ultra-route-war-blades-of-speed | weekly | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_WEEKLY_PANEL |
| ultra-route-war-blades-of-speed | acquire | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_SHOP_OPERATION |
| ultra-route-war-blades-of-speed | tara-s-quests:lies-in-peace | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blades-of-speed | tara-s-quests:there-was-an-attempt | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blades-of-speed | tara-s-quests:scared-straight | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blades-of-speed | tara-s-quests:making-waves | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blades-of-speed | tara-s-quests:in-circles | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blades-of-speed | tara-s-quests:nameless-remnants | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blades-of-speed | tara-s-quests:dreams-unborn | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blades-of-speed | tara-s-quests:innocent-crafts | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blades-of-speed | tara-s-quests:cold-bedrock | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blades-of-speed | tara-s-quests:rippling-heartbeat | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blades-of-speed | tara-s-quests:stunted-growth | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blades-of-speed | tara-s-quests:tossing-and-turning | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blades-of-speed | tara-s-quests:dark-intruder | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blades-of-speed | tara-s-quests:doggy-paddle | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blades-of-speed | tara-s-quests:amethyst-memories | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blades-of-speed | tara-s-quests:crawling-darkness | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blades-of-speed | tara-s-quests:raised-veins | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blades-of-speed | tara-s-quests:in-the-eye | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blades-of-speed | tara-s-quests:cognitive-dissonance | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blades-of-speed | tara-s-quests:your-hero | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |
| ultra-route-war-blades-of-speed | vohu-s-quests:malgor-the-first-speaker | Nguyên liệu từng quest | complete | complete | complete | VERIFIED_QUEST_PANEL_RECIPE |

</details>
