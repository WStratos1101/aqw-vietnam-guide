# Batch 017 — Khôi phục dữ liệu Farm

**PARTIAL · QA FAIL · 2026-11-29 (ICT)**

Đã rà 20 vật phẩm và 285 khóa. Audit sau có **158 complete, 119 in_progress và 8 missing**. Đã xác minh 12 Boost có hiệu lực, bốn Base Level mới và hai tổng nguyên liệu. Có sáu khóa Merge và ba khóa Contract With the Abyss có bằng chứng N/A. Scanner v1 vẫn giữ trạng thái cấu trúc của chín khóa này. Tám nhãn “không boost” thiếu bằng chứng được mở lại.

## Nguồn và thay đổi

- Xác minh Git root và HEAD 0fae104640acddfc7773593bef55a8766a056f15. Đã đọc prompt 017, SHARED_RULES, MASTER_POLICY_ORIGINAL, mục 017 trong manifest, research seeds, hai guide và snapshot Wiki đúng ID. Cả 285 khóa khớp coverage-all.csv trong gói và audit trước sửa trong repo. Seed Class có Doom Metal Necro làm đầu mối. Curl trực tiếp lỗi DNS. Công cụ web và snapshot trong repo cung cấp chứng cứ. [Git trước sửa](../../artifacts/qa/batch-017/git-status-before.log) · [Audit trước](audits/batch-017-before/coverage-all.json)
- Xác nhận 20 ảnh giải mã bằng sips. URL gốc nằm trong snapshot đúng vật phẩm, SHA-256 khớp registry Farm hoặc bản ghi ảnh Class và có credit của Artix. [Bằng chứng ảnh](../../artifacts/qa/batch-017/assets.json) · [Quy định Artix](https://www.aq.com/lore/guides/assetusageguidelines)
- Đối chiếu 62 quest ID với panel snapshot về số lượng, phần thưởng cố định và phần thưởng chọn. Nulgath Demands Work trao một trang bị được chọn mỗi lượt. Cyber Void Paladin Set, Lumina Elementi và Eternal Drakath Set trao các món cùng lượt. [Panel đã rà](../../artifacts/qa/batch-017/quests-reviewed.json)
- Sửa generator cho đúng 20 ID. Lumina Elementi cần Valiance ×1 và Elysium ×1. Chỉnh nguồn shop và NPC, tách giao dịch khỏi quest và quy đổi recipe Recovered một lần ở Reconstructed. Chênh lệch JSON xác nhận 723 ID, đúng 20 hồ sơ thay đổi và registry quest trùng ở trước/sau. [Dữ liệu nguồn](../../content-sources/farm/source-recovery/batch-017.json) · [Generator](../../scripts/lib/farm-batch017-recovery.mjs) · [Diff phát sinh](../../artifacts/qa/batch-017/generated-diff.json)

## QA và checkpoint

- 5/5 test batch 017, 20/20 ca DOM qua thư mục Farm, TypeScript, lint và git diff --check đạt. Ca DOM kiểm tra tìm kiếm, deep link, ảnh và bảng nguyên liệu đóng mặc định. [Test](../../artifacts/qa/batch-017/targeted.log) · [DOM](../../artifacts/qa/batch-017/targeted-dom.log) · [TypeScript](../../artifacts/qa/batch-017/typecheck.log) · [Lint](../../artifacts/qa/batch-017/lint.log)
- Bộ Farm trước sửa có 241/268 đạt. Suite liên quan sau sửa có 90/95 đạt, năm ca lỗi trùng baseline về số mục, nguồn quest Crulon và ba assertion DOM đã tồn tại. [Baseline suite](../../artifacts/qa/batch-017/farm-before.log) · [Suite liên quan](../../artifacts/qa/batch-017/related-after.log) · [So lỗi](../../artifacts/qa/batch-017/related-failures.json)
- Production build trong bản sao tạm **đạt, prerender 1.161 route và trang 404**. Chromium dừng với SIGTRAP lúc mở và WebKit dừng với Abort trap. QA trang trong browser còn mở. Catalog Farm và registry trong bản build trùng byte với repo. [Build](../../artifacts/qa/batch-017/build.log) · [Chromium](../../artifacts/qa/batch-017/browser-launch.log) · [WebKit](../../artifacts/qa/batch-017/browser-webkit.log)
- Scanner AQW Neos schema v1 dùng chung trước/sau. batchctl.py compare 017 báo 26 thay đổi trạng thái, 127 khóa còn mở, 0 UNOBSERVED và 0 khóa mới. Checkpoint dùng PARTIAL / FAIL. [Audit sau](audits/batch-017-after/coverage-all.json) · [Compare](../../artifacts/qa/batch-017/compare.log) · [Lệnh checkpoint](../../artifacts/qa/batch-017/checkpoint.log)

## Các mục còn mở

- Hai Rarity Class và tám Boost âm tính cần nguồn. Các Base Level thiếu dữ liệu còn mở. Availability cần đối chiếu máy chủ. Các tuyến có nguyên liệu lồng cần kiểm tra nhánh và điều kiện còn thiếu.
- Batch kế tiếp trong manifest là 018. Phiên này thực hiện Batch 017.

## Sổ kiểm theo từng vật phẩm

[CSV đủ 285 khóa, giá trị và bằng chứng](BATCH-017-evidence.csv). Các trạng thái trước/sau lấy từ audit. Cột cuối ghi quyết định theo nguồn.

### Cyber Crystal Phoenix Blade · PARTIAL

farming/cyber-crystal-phoenix-blade · 2 complete, 7 in_progress, 1 missing. Farm guide dòng 4563

Một điểm đổi là Nulgath Diamond Shop của En'ntröpy tại /join dreadrock. Đổi Crystal Phoenix Blade of Nulgath ×1 và Diamond of Nulgath ×100. [Wiki vật phẩm](https://aqwwiki.wikidot.com/cyber-crystal-phoenix-blade) · [Nguồn nhận](https://aqwwiki.wikidot.com/nulgath-diamond-shop)

Ảnh public/images/aqw/farm-reviewed/cyber-crystal-phoenix-blade.png, SHA-256 6248e8624909e8045eec210b42000025c49244dba44ba08aa18ab51715c83dd9. [Ảnh gốc](http://i.imgur.com/Pz4PH4n.png)

| Route | Quest | Trường | Trước | Sau | Bằng chứng và quyết định |
|---|---|---|---|---|---|
| ∅ | ∅ | Thông số | in_progress | in_progress | Danh tính, membership và mô tả đã đối chiếu. Hồ sơ tổng quan còn trường chờ nguồn. [partial](https://aqwwiki.wikidot.com/cyber-crystal-phoenix-blade) |
| ∅ | ∅ | Thông số / Membership | in_progress | in_progress | Thẻ freeplayer trên đúng trang item. [verified](https://aqwwiki.wikidot.com/cyber-crystal-phoenix-blade) |
| ∅ | ∅ | Thông số / Rarity | in_progress | in_progress | Rarity Weird Rarity tại trang item. [verified](https://aqwwiki.wikidot.com/cyber-crystal-phoenix-blade) |
| ∅ | ∅ | Thông số / Availability | in_progress | in_progress | Wiki có tuyến nhận. Cần thử khả năng nhận trực tiếp trên máy chủ. [BLOCKED_LIVE_AVAILABILITY](https://aqwwiki.wikidot.com/diamond-of-nulgath) |
| ∅ | ∅ | Thông số / Level | in_progress | in_progress | Trang item thiếu Base Level. Cấp nhận quest/shop có bằng chứng được lưu ở tuyến nhận. [BLOCKED_BASE_LEVEL](https://aqwwiki.wikidot.com/cyber-crystal-phoenix-blade) |
| ∅ | ∅ | Thông số / Mô tả | complete | complete | Kiểm tra mô tả tiếng Việt với Description của đúng biến thể. [verified](https://aqwwiki.wikidot.com/cyber-crystal-phoenix-blade) |
| ∅ | ∅ | Boost | not_applicable | in_progress | Cần chứng cứ âm tính về boost trang bị. [BLOCKED_NO_BOOST_EVIDENCE](https://aqwwiki.wikidot.com/cyber-crystal-phoenix-blade) |
| wiki-location | ∅ | Nguyên liệu | in_progress | in_progress | Công thức trực tiếp: Crystal Phoenix Blade of Nulgath ×1, Diamond of Nulgath ×100. Còn mở: crystal-phoenix-blade-of-nulgath. [BLOCKED_NESTED_SOURCES](https://aqwwiki.wikidot.com/nulgath-diamond-shop) |
| wiki-location | ∅ | Hướng dẫn farm | complete | complete | Một điểm đổi là Nulgath Diamond Shop của En'ntröpy tại /join dreadrock. Đổi Crystal Phoenix Blade of Nulgath ×1 và Diamond of Nulgath ×100. [verified_acquisition](https://aqwwiki.wikidot.com/nulgath-diamond-shop) |
| wiki-location | ∅ | Nguyên liệu từng quest | missing | missing | Giao dịch Merge, có công thức shop. Không áp dụng bảng nguyên liệu quest cho bước nhận trực tiếp. Scanner v1 vẫn ghi missing. [N_A_DIRECT_MERGE](https://aqwwiki.wikidot.com/nulgath-diamond-shop) |

### Cyber Void Light of Destiny · PARTIAL

farming/cyber-void-light-of-destiny · 34 complete, 7 in_progress. Farm guide dòng 637, 3845

Hoàn thành Contract With the Abyss, mang đủ năm món Void Paladin được yêu cầu trong túi đồ, rồi giao Powerpack ×5 cho Oblivion. Cyber Void Paladin Set trao cả bốn món cùng lượt. [Wiki vật phẩm](https://aqwwiki.wikidot.com/cyber-void-light-of-destiny) · [Nguồn nhận](https://aqwwiki.wikidot.com/oblivion-s-quests)

Ảnh public/images/aqw/farm-reviewed/cyber-void-light-of-destiny.png, SHA-256 183f557099f0d2639d96b87723777fcf20151ea92d82c8f52c6ac8e5759a384d. [Ảnh gốc](https://i.imgur.com/QF6YKdP.png)

| Route | Quest | Trường | Trước | Sau | Bằng chứng và quyết định |
|---|---|---|---|---|---|
| ∅ | ∅ | Thông số | in_progress | in_progress | Danh tính, membership và mô tả đã đối chiếu. Hồ sơ tổng quan còn trường chờ nguồn. [partial](https://aqwwiki.wikidot.com/cyber-void-light-of-destiny) |
| ∅ | ∅ | Thông số / Membership | in_progress | in_progress | Thẻ freeplayer trên đúng trang item. [verified](https://aqwwiki.wikidot.com/cyber-void-light-of-destiny) |
| ∅ | ∅ | Thông số / Rarity | in_progress | in_progress | Rarity Epic Rarity tại trang item. [verified](https://aqwwiki.wikidot.com/cyber-void-light-of-destiny) |
| ∅ | ∅ | Thông số / Availability | in_progress | in_progress | Wiki có tuyến nhận. Cần thử khả năng nhận trực tiếp trên máy chủ. [BLOCKED_LIVE_AVAILABILITY](https://aqwwiki.wikidot.com/undead-space-warrior) |
| ∅ | ∅ | Thông số / Level | in_progress | in_progress | Trang item thiếu Base Level. Cấp nhận quest/shop có bằng chứng được lưu ở tuyến nhận. [BLOCKED_BASE_LEVEL](https://aqwwiki.wikidot.com/cyber-void-light-of-destiny) |
| ∅ | ∅ | Thông số / Mô tả | complete | complete | Kiểm tra mô tả tiếng Việt với Description của đúng biến thể. [verified](https://aqwwiki.wikidot.com/cyber-void-light-of-destiny) |
| ∅ | ∅ | Boost | missing | complete | 75% sát thương lên Undead [verified](https://aqwwiki.wikidot.com/cyber-void-light-of-destiny) |
| wiki-location | ∅ | Nguyên liệu | in_progress | in_progress | Công thức trực tiếp: Powerpack ×5. Còn mở: void-light-of-destiny. [BLOCKED_NESTED_SOURCES](https://aqwwiki.wikidot.com/oblivion-s-quests) |
| wiki-location | ∅ | Hướng dẫn farm | complete | complete | Hoàn thành Contract With the Abyss, mang đủ năm món Void Paladin được yêu cầu trong túi đồ, rồi giao Powerpack ×5 cho Oblivion. Cyber Void Paladin Set trao cả bốn món cùng lượt. [verified_acquisition](https://aqwwiki.wikidot.com/oblivion-s-quests) |
| wiki-location | reviewed-acquire | Nguyên liệu từng quest | complete | complete | Bảng khớp panel Cyber Void Paladin Set về số lượng và kiểu phần thưởng. Xem sổ panel để đối chiếu snapshot. [verified](https://aqwwiki.wikidot.com/oblivion-s-quests) |
| wiki-location | nulgath-s-quests:contract-with-the-abyss | Nguyên liệu từng quest | in_progress | in_progress | Panel ghi Items Required = N/A. Quest làm một lần, nhận The Contract of Nulgath ×1. Scanner v1 vẫn ghi in_progress. [N_A_NO_QUEST_ITEMS](https://aqwwiki.wikidot.com/nulgath-s-quests) |
| wiki-location | oblivion-s-quests:deeper-and-deeper-into-darkness | Nguyên liệu từng quest | complete | complete | Bảng khớp panel Deeper and Deeper into Darkness về số lượng và kiểu phần thưởng. Xem sổ panel để đối chiếu snapshot. [verified](https://aqwwiki.wikidot.com/oblivion-s-quests) |
| wiki-location | oblivion-s-quests:a-dark-temptation | Nguyên liệu từng quest | complete | complete | Bảng khớp panel A Dark Temptation về số lượng và kiểu phần thưởng. Xem sổ panel để đối chiếu snapshot. [verified](https://aqwwiki.wikidot.com/oblivion-s-quests) |
| wiki-location | chaos-lord-s-quest:defeat-the-13th-lord-of-chaos | Nguyên liệu từng quest | complete | complete | Bảng khớp panel Defeat the 13th Lord of Chaos về số lượng và kiểu phần thưởng. Xem sổ panel để đối chiếu snapshot. [verified](https://aqwwiki.wikidot.com/chaos-lord-s-quest) |
| wiki-location | final-showdown-s-quest:the-final-showdown | Nguyên liệu từng quest | complete | complete | Bảng khớp panel The Final Showdown! về số lượng và kiểu phần thưởng. Xem sổ panel để đối chiếu snapshot. [verified](https://aqwwiki.wikidot.com/final-showdown-s-quest) |
| wiki-location | death-s-dealer-s-quests:arrive-in-the-underworld | Nguyên liệu từng quest | complete | complete | Bảng khớp panel Arrive in the Underworld về số lượng và kiểu phần thưởng. Xem sổ panel để đối chiếu snapshot. [verified](https://aqwwiki.wikidot.com/death-s-dealer-s-quests) |
| wiki-location | death-s-dealer-s-quests:search-for-death-s-lair | Nguyên liệu từng quest | complete | complete | Bảng khớp panel Search for Death's Lair về số lượng và kiểu phần thưởng. Xem sổ panel để đối chiếu snapshot. [verified](https://aqwwiki.wikidot.com/death-s-dealer-s-quests) |
| wiki-location | death-s-dealer-s-quests:find-your-way-to-death-s-lair | Nguyên liệu từng quest | complete | complete | Bảng khớp panel Find Your Way to Death's Lair về số lượng và kiểu phần thưởng. Xem sổ panel để đối chiếu snapshot. [verified](https://aqwwiki.wikidot.com/death-s-dealer-s-quests) |
| wiki-location | death-s-dealer-s-quests:beat-death | Nguyên liệu từng quest | complete | complete | Bảng khớp panel Beat Death! về số lượng và kiểu phần thưởng. Xem sổ panel để đối chiếu snapshot. [verified](https://aqwwiki.wikidot.com/death-s-dealer-s-quests) |
| wiki-location | artix-s-quests:reforging-the-blinding-light | Nguyên liệu từng quest | complete | complete | Bảng khớp panel Reforging the Blinding Light về số lượng và kiểu phần thưởng. Xem sổ panel để đối chiếu snapshot. [verified](https://aqwwiki.wikidot.com/artix-s-quests) |
| wiki-location | artix-s-quests:secret-order-of-undead-slayers | Nguyên liệu từng quest | complete | complete | Bảng khớp panel Secret Order of Undead Slayers về số lượng và kiểu phần thưởng. Xem sổ panel để đối chiếu snapshot. [verified](https://aqwwiki.wikidot.com/artix-s-quests) |
| wiki-location | artix-s-quests:essential-essences | Nguyên liệu từng quest | complete | complete | Bảng khớp panel Essential Essences về số lượng và kiểu phần thưởng. Xem sổ panel để đối chiếu snapshot. [verified](https://aqwwiki.wikidot.com/artix-s-quests) |
| wiki-location | artix-s-quests:bust-some-dust | Nguyên liệu từng quest | complete | complete | Bảng khớp panel Bust some Dust về số lượng và kiểu phần thưởng. Xem sổ panel để đối chiếu snapshot. [verified](https://aqwwiki.wikidot.com/artix-s-quests) |
| wiki-location | artix-s-quests:a-loyal-follower | Nguyên liệu từng quest | complete | complete | Bảng khớp panel A Loyal Follower về số lượng và kiểu phần thưởng. Xem sổ panel để đối chiếu snapshot. [verified](https://aqwwiki.wikidot.com/artix-s-quests) |
| wiki-location | artix-s-quests:mine-crafting | Nguyên liệu từng quest | complete | complete | Bảng khớp panel Mine Crafting về số lượng và kiểu phần thưởng. Xem sổ panel để đối chiếu snapshot. [verified](https://aqwwiki.wikidot.com/artix-s-quests) |
| wiki-location | artix-s-quests:celestial-copper-enchantment | Nguyên liệu từng quest | complete | complete | Bảng khớp panel Celestial Copper Enchantment về số lượng và kiểu phần thưởng. Xem sổ panel để đối chiếu snapshot. [verified](https://aqwwiki.wikidot.com/artix-s-quests) |
| wiki-location | artix-s-quests:sanctified-silver-enchantment | Nguyên liệu từng quest | complete | complete | Bảng khớp panel Sanctified Silver Enchantment về số lượng và kiểu phần thưởng. Xem sổ panel để đối chiếu snapshot. [verified](https://aqwwiki.wikidot.com/artix-s-quests) |
| wiki-location | artix-s-quests:blessed-barium-enchantment | Nguyên liệu từng quest | complete | complete | Bảng khớp panel Blessed Barium Enchantment về số lượng và kiểu phần thưởng. Xem sổ panel để đối chiếu snapshot. [verified](https://aqwwiki.wikidot.com/artix-s-quests) |
| wiki-location | artix-s-quests:celestial-copper-of-destiny | Nguyên liệu từng quest | complete | complete | Bảng khớp panel Celestial Copper of Destiny về số lượng và kiểu phần thưởng. Xem sổ panel để đối chiếu snapshot. [verified](https://aqwwiki.wikidot.com/artix-s-quests) |
| wiki-location | artix-s-quests:basic-weapon-kit-construction | Nguyên liệu từng quest | complete | complete | Bảng khớp panel Basic Weapon Kit Construction về số lượng và kiểu phần thưởng. Xem sổ panel để đối chiếu snapshot. [verified](https://aqwwiki.wikidot.com/artix-s-quests) |
| wiki-location | artix-s-quests:advanced-weapon-kit-construction | Nguyên liệu từng quest | complete | complete | Bảng khớp panel Advanced Weapon Kit Construction về số lượng và kiểu phần thưởng. Xem sổ panel để đối chiếu snapshot. [verified](https://aqwwiki.wikidot.com/artix-s-quests) |
| wiki-location | artix-s-quests:ultimate-weapon-kit-construction | Nguyên liệu từng quest | complete | complete | Bảng khớp panel Ultimate Weapon Kit Construction về số lượng và kiểu phần thưởng. Xem sổ panel để đối chiếu snapshot. [verified](https://aqwwiki.wikidot.com/artix-s-quests) |
| wiki-location | artix-s-quests:finding-fragments-with-blinding-mace | Nguyên liệu từng quest | complete | complete | Bảng khớp panel Finding Fragments with Blinding Mace về số lượng và kiểu phần thưởng. Xem sổ panel để đối chiếu snapshot. [verified](https://aqwwiki.wikidot.com/artix-s-quests) |
| wiki-location | artix-s-quests:finding-fragments-with-blinding-bow | Nguyên liệu từng quest | complete | complete | Bảng khớp panel Finding Fragments with Blinding Bow về số lượng và kiểu phần thưởng. Xem sổ panel để đối chiếu snapshot. [verified](https://aqwwiki.wikidot.com/artix-s-quests) |
| wiki-location | artix-s-quests:finding-fragments-with-blinding-blade | Nguyên liệu từng quest | complete | complete | Bảng khớp panel Finding Fragments with Blinding Blade về số lượng và kiểu phần thưởng. Xem sổ panel để đối chiếu snapshot. [verified](https://aqwwiki.wikidot.com/artix-s-quests) |
| wiki-location | artix-s-quests:the-blinding-light-of-destiny | Nguyên liệu từng quest | complete | complete | Bảng khớp panel The Blinding Light of Destiny về số lượng và kiểu phần thưởng. Xem sổ panel để đối chiếu snapshot. [verified](https://aqwwiki.wikidot.com/artix-s-quests) |
| wiki-location | confrontation-s-quests:build-drakath-s-armor | Nguyên liệu từng quest | complete | complete | Bảng khớp panel Build Drakath's Armor về số lượng và kiểu phần thưởng. Xem sổ panel để đối chiếu snapshot. [verified](https://aqwwiki.wikidot.com/confrontation-s-quests) |
| wiki-location | chaorrupted-time-travel-fairy-s-quest:ascended-drakath-gear | Nguyên liệu từng quest | complete | complete | Bảng khớp panel Ascended Drakath Gear về số lượng và kiểu phần thưởng. Xem sổ panel để đối chiếu snapshot. [verified](https://aqwwiki.wikidot.com/chaorrupted-time-travel-fairy-s-quest) |
| wiki-location | oblivion-s-quests:sacrifice-alod-version | Nguyên liệu từng quest | complete | complete | Bảng khớp panel Sacrifice (ALoD Version) về số lượng và kiểu phần thưởng. Xem sổ panel để đối chiếu snapshot. [verified](https://aqwwiki.wikidot.com/oblivion-s-quests) |
| wiki-location | oblivion-s-quests:sacrifice-blod-version | Nguyên liệu từng quest | complete | complete | Bảng khớp panel Sacrifice (BLoD Version) về số lượng và kiểu phần thưởng. Xem sổ panel để đối chiếu snapshot. [verified](https://aqwwiki.wikidot.com/oblivion-s-quests) |
| wiki-location | oblivion-s-quests:cyber-void-paladin-set | Nguyên liệu từng quest | complete | complete | Bảng khớp panel Cyber Void Paladin Set về số lượng và kiểu phần thưởng. Xem sổ panel để đối chiếu snapshot. [verified](https://aqwwiki.wikidot.com/oblivion-s-quests) |

### Daggers of Destruction · PARTIAL

farming/daggers-of-destruction · 2 complete, 7 in_progress, 1 missing. Farm guide dòng 1354, 1355, 1356, 1357, 1358, 1359, 1363, 1366, 1369, 1482, 1483

Gặp Vayle tại /join necropolis. Merge DoomSquire Weapon Kit ×1, Accursed Arsenic of Doom ×1 và Dark Spirit Orb ×50. Daggers of Destruction yêu cầu Legend. [Wiki vật phẩm](https://aqwwiki.wikidot.com/daggers-of-destruction) · [Nguồn nhận](https://aqwwiki.wikidot.com/doom-merge-1)

Ảnh public/images/aqw/farm-reviewed/daggers-of-destruction.png, SHA-256 94a7e9986fcea5369e0b8f04f230148ef6d91f826706bf401532ab8498582239. [Ảnh gốc](https://imgur.com/kGD4Mkj.png)

| Route | Quest | Trường | Trước | Sau | Bằng chứng và quyết định |
|---|---|---|---|---|---|
| ∅ | ∅ | Thông số | in_progress | in_progress | Danh tính, membership và mô tả đã đối chiếu. Hồ sơ tổng quan còn trường chờ nguồn. [partial](https://aqwwiki.wikidot.com/daggers-of-destruction) |
| ∅ | ∅ | Thông số / Membership | in_progress | in_progress | Tag Legend và shop đánh dấu member. Từng dành cho free player. [verified](https://aqwwiki.wikidot.com/daggers-of-destruction) |
| ∅ | ∅ | Thông số / Rarity | in_progress | in_progress | Rarity Weird Rarity tại trang item. [verified](https://aqwwiki.wikidot.com/daggers-of-destruction) |
| ∅ | ∅ | Thông số / Availability | in_progress | in_progress | Wiki có tuyến nhận. Cần thử khả năng nhận trực tiếp trên máy chủ. [BLOCKED_LIVE_AVAILABILITY](https://aqwwiki.wikidot.com/dark-spirit-orb) |
| ∅ | ∅ | Thông số / Level | in_progress | in_progress | Trang item thiếu Base Level. Cấp nhận quest/shop có bằng chứng được lưu ở tuyến nhận. [BLOCKED_BASE_LEVEL](https://aqwwiki.wikidot.com/daggers-of-destruction) |
| ∅ | ∅ | Thông số / Mô tả | complete | complete | Kiểm tra mô tả tiếng Việt với Description của đúng biến thể. [verified](https://aqwwiki.wikidot.com/daggers-of-destruction) |
| ∅ | ∅ | Boost | not_applicable | in_progress | Cần chứng cứ âm tính về boost trang bị. [BLOCKED_NO_BOOST_EVIDENCE](https://aqwwiki.wikidot.com/daggers-of-destruction) |
| wiki-location | ∅ | Nguyên liệu | in_progress | in_progress | Công thức trực tiếp: DoomSquire Weapon Kit ×1, Accursed Arsenic of Doom ×1, Dark Spirit Orb ×50. Còn mở: doomsquire-weapon-kit, accursed-arsenic-of-doom, dark-spirit-orb. [BLOCKED_NESTED_SOURCES](https://aqwwiki.wikidot.com/doom-merge-1) |
| wiki-location | ∅ | Hướng dẫn farm | complete | complete | Gặp Vayle tại /join necropolis. Merge DoomSquire Weapon Kit ×1, Accursed Arsenic of Doom ×1 và Dark Spirit Orb ×50. Daggers of Destruction yêu cầu Legend. [verified_acquisition](https://aqwwiki.wikidot.com/doom-merge-1) |
| wiki-location | ∅ | Nguyên liệu từng quest | missing | missing | Giao dịch Merge, có công thức shop. Không áp dụng bảng nguyên liệu quest cho bước nhận trực tiếp. Scanner v1 vẫn ghi missing. [N_A_DIRECT_MERGE](https://aqwwiki.wikidot.com/doom-merge-1) |

### Darkon's Debris 1 · PARTIAL

farming/darkon-s-debris-1 · 3 complete, 6 in_progress, 1 missing.

Sau quest The World, gặp Song Rivale ở /join theworld. Đổi Gold Voucher 25k ×3 và Unfinished Musical Score ×22. Encore Darkon rơi Unfinished Musical Score. [Wiki vật phẩm](https://aqwwiki.wikidot.com/darkon-s-debris-1) · [Nguồn nhận](https://aqwwiki.wikidot.com/the-world-merge)

Ảnh public/images/aqw/equipment-sets/darkon-s-debris-1.png, SHA-256 b7a4761e37c4a76526b69325e67b312e79671aafaad330ebef2772bca3bd217f. [Ảnh gốc](https://i.imgur.com/EBDFfoC.png)

| Route | Quest | Trường | Trước | Sau | Bằng chứng và quyết định |
|---|---|---|---|---|---|
| ∅ | ∅ | Thông số | in_progress | in_progress | Danh tính, membership và mô tả đã đối chiếu. Hồ sơ tổng quan còn trường chờ nguồn. [partial](https://aqwwiki.wikidot.com/darkon-s-debris-1) |
| ∅ | ∅ | Thông số / Membership | in_progress | in_progress | Thẻ freeplayer trên đúng trang item. [verified](https://aqwwiki.wikidot.com/darkon-s-debris-1) |
| ∅ | ∅ | Thông số / Rarity | in_progress | in_progress | Rarity Awesome Rarity tại trang item. [verified](https://aqwwiki.wikidot.com/darkon-s-debris-1) |
| ∅ | ∅ | Thông số / Availability | in_progress | in_progress | Wiki có tuyến nhận. Cần thử khả năng nhận trực tiếp trên máy chủ. [BLOCKED_LIVE_AVAILABILITY](https://aqwwiki.wikidot.com/unfinished-musical-score) |
| ∅ | ∅ | Thông số / Level | in_progress | in_progress | Trang item thiếu Base Level. Cấp nhận quest/shop có bằng chứng được lưu ở tuyến nhận. [BLOCKED_BASE_LEVEL](https://aqwwiki.wikidot.com/darkon-s-debris-1) |
| ∅ | ∅ | Thông số / Mô tả | complete | complete | Kiểm tra mô tả tiếng Việt với Description của đúng biến thể. [verified](https://aqwwiki.wikidot.com/darkon-s-debris-1) |
| ∅ | ∅ | Boost | not_applicable | in_progress | Cần chứng cứ âm tính về boost trang bị. [BLOCKED_NO_BOOST_EVIDENCE](https://aqwwiki.wikidot.com/darkon-s-debris-1) |
| wiki-location | ∅ | Nguyên liệu | in_progress | complete | Công thức trực tiếp: Gold Voucher 25k ×3, Unfinished Musical Score ×22. Quy đổi 75,000 Gold. [verified](https://aqwwiki.wikidot.com/the-world-merge) |
| wiki-location | ∅ | Hướng dẫn farm | complete | complete | Sau quest The World, gặp Song Rivale ở /join theworld. Đổi Gold Voucher 25k ×3 và Unfinished Musical Score ×22. Encore Darkon rơi Unfinished Musical Score. [verified_acquisition](https://aqwwiki.wikidot.com/the-world-merge) |
| wiki-location | ∅ | Nguyên liệu từng quest | missing | missing | Giao dịch Merge, có công thức shop. Không áp dụng bảng nguyên liệu quest cho bước nhận trực tiếp. Scanner v1 vẫn ghi missing. [N_A_DIRECT_MERGE](https://aqwwiki.wikidot.com/the-world-merge) |

### Darkon's Debris 2 (Reconstructed) · PARTIAL

farming/darkon-s-debris-2-reconstructed · 11 complete, 5 in_progress. Farm guide dòng 77, 2605

Gặp La tại /join ultradarkon. Cần Darkon Insignia ×20, tức 4 lượt weekly nếu bắt đầu từ 0. Darkon’s Debris 2 (Recovered) cần Gold Voucher 25k ×2 và Unfinished Musical Score ×22 ở The World Merge. Tổng quy đổi tính công thức Recovered một lần. [Wiki vật phẩm](https://aqwwiki.wikidot.com/darkon-s-debris-2-reconstructed) · [Nguồn nhận](https://aqwwiki.wikidot.com/darkon-ultra-merge)

Ảnh public/images/aqw/equipment/equipment-darkon-s-debris-2-reconstructed.png, SHA-256 f74d742abadc884f7c9f76bfd89c5bbd84883f52729a2e986c28da156f426cf7. [Ảnh gốc](https://i.imgur.com/BabvENF.png)

| Route | Quest | Trường | Trước | Sau | Bằng chứng và quyết định |
|---|---|---|---|---|---|
| ∅ | ∅ | Thông số | in_progress | in_progress | Danh tính, membership và mô tả đã đối chiếu. Hồ sơ tổng quan còn trường chờ nguồn. [partial](https://aqwwiki.wikidot.com/darkon-s-debris-2-reconstructed) |
| ∅ | ∅ | Thông số / Membership | in_progress | in_progress | Thẻ freeplayer trên đúng trang item. [verified](https://aqwwiki.wikidot.com/darkon-s-debris-2-reconstructed) |
| ∅ | ∅ | Thông số / Rarity | in_progress | in_progress | Rarity Champion Rarity tại trang item. [verified](https://aqwwiki.wikidot.com/darkon-s-debris-2-reconstructed) |
| ∅ | ∅ | Thông số / Availability | in_progress | in_progress | Wiki có tuyến nhận. Cần thử khả năng nhận trực tiếp trên máy chủ. [BLOCKED_LIVE_AVAILABILITY](https://aqwwiki.wikidot.com/unfinished-musical-score) |
| ∅ | ∅ | Thông số / Level | in_progress | complete | Base Level 80 tại trang item. [verified](https://aqwwiki.wikidot.com/darkon-s-debris-2-reconstructed) |
| ∅ | ∅ | Thông số / Mô tả | complete | complete | Kiểm tra mô tả tiếng Việt với Description của đúng biến thể. [verified](https://aqwwiki.wikidot.com/darkon-s-debris-2-reconstructed) |
| ∅ | ∅ | Boost | missing | complete | 75% sát thương lên Human [verified](https://aqwwiki.wikidot.com/darkon-s-debris-2-reconstructed) |
| wiki-location | ∅ | Nguyên liệu | in_progress | in_progress | Công thức trực tiếp: Darkon's Debris 2 (Recovered) ×1, Bandit's Correspondence ×22, Suki's Prestige (Misc) ×22, Ancient Remnant ×22, Mourning Flower ×22, Darkon Insignia ×20. Quy đổi 50,000 Gold. Recovered quy đổi một lần. 20 Insignia và 4 lượt boss là hai cách biểu diễn cùng chi phí. Còn mở: bandit-s-correspondence, suki-s-prestige-misc, ancient-remnant, mourning-flower. [BLOCKED_NESTED_SOURCES](https://aqwwiki.wikidot.com/darkon-ultra-merge) |
| wiki-location | ∅ | Hướng dẫn farm | complete | complete | Gặp La tại /join ultradarkon. Cần Darkon Insignia ×20, tức 4 lượt weekly nếu bắt đầu từ 0. Darkon’s Debris 2 (Recovered) cần Gold Voucher 25k ×2 và Unfinished Musical Score ×22 ở The World Merge. Tổng quy đổi tính công thức Recovered một lần. [verified_acquisition](https://aqwwiki.wikidot.com/darkon-ultra-merge) |
| wiki-location | re-s-quests:the-tower | Nguyên liệu từng quest | complete | complete | Bảng khớp panel The Tower về số lượng và kiểu phần thưởng. Xem sổ panel để đối chiếu snapshot. [verified](https://aqwwiki.wikidot.com/re-s-quests) |
| wiki-location | re-s-quests:the-star | Nguyên liệu từng quest | complete | complete | Bảng khớp panel The Star về số lượng và kiểu phần thưởng. Xem sổ panel để đối chiếu snapshot. [verified](https://aqwwiki.wikidot.com/re-s-quests) |
| wiki-location | re-s-quests:the-moon-reversed | Nguyên liệu từng quest | complete | complete | Bảng khớp panel The Moon, Reversed về số lượng và kiểu phần thưởng. Xem sổ panel để đối chiếu snapshot. [verified](https://aqwwiki.wikidot.com/re-s-quests) |
| wiki-location | re-s-quests:the-sun-reversed | Nguyên liệu từng quest | complete | complete | Bảng khớp panel The Sun, Reversed về số lượng và kiểu phần thưởng. Xem sổ panel để đối chiếu snapshot. [verified](https://aqwwiki.wikidot.com/re-s-quests) |
| wiki-location | re-s-quests:judgement | Nguyên liệu từng quest | complete | complete | Bảng khớp panel Judgement về số lượng và kiểu phần thưởng. Xem sổ panel để đối chiếu snapshot. [verified](https://aqwwiki.wikidot.com/re-s-quests) |
| wiki-location | re-s-quests:the-world | Nguyên liệu từng quest | complete | complete | Bảng khớp panel The World về số lượng và kiểu phần thưởng. Xem sổ panel để đối chiếu snapshot. [verified](https://aqwwiki.wikidot.com/re-s-quests) |
| wiki-location | la-s-quests:darkon-the-conductor | Nguyên liệu từng quest | complete | complete | Bảng khớp panel Darkon, the Conductor về số lượng và kiểu phần thưởng. Xem sổ panel để đối chiếu snapshot. [verified](https://aqwwiki.wikidot.com/la-s-quests) |

### Darkon's Debris 2 (Recovered) · PARTIAL

farming/darkon-s-debris-2-recovered · 3 complete, 6 in_progress, 1 missing.

Sau quest The World, gặp Song Rivale ở /join theworld. Đổi Gold Voucher 25k ×2 và Unfinished Musical Score ×22. Encore Darkon rơi Unfinished Musical Score. [Wiki vật phẩm](https://aqwwiki.wikidot.com/darkon-s-debris-2-recovered) · [Nguồn nhận](https://aqwwiki.wikidot.com/the-world-merge)

Ảnh public/images/aqw/equipment-sets/darkon-s-debris-2-recovered.png, SHA-256 4535e75acb264076364465ff0c9d7c3ac3b3ad1305520386376b412cf7188f8c. [Ảnh gốc](https://i.imgur.com/xhwH4i2.png)

| Route | Quest | Trường | Trước | Sau | Bằng chứng và quyết định |
|---|---|---|---|---|---|
| ∅ | ∅ | Thông số | in_progress | in_progress | Danh tính, membership và mô tả đã đối chiếu. Hồ sơ tổng quan còn trường chờ nguồn. [partial](https://aqwwiki.wikidot.com/darkon-s-debris-2-recovered) |
| ∅ | ∅ | Thông số / Membership | in_progress | in_progress | Thẻ freeplayer trên đúng trang item. [verified](https://aqwwiki.wikidot.com/darkon-s-debris-2-recovered) |
| ∅ | ∅ | Thông số / Rarity | in_progress | in_progress | Rarity Epic Rarity tại trang item. [verified](https://aqwwiki.wikidot.com/darkon-s-debris-2-recovered) |
| ∅ | ∅ | Thông số / Availability | in_progress | in_progress | Wiki có tuyến nhận. Cần thử khả năng nhận trực tiếp trên máy chủ. [BLOCKED_LIVE_AVAILABILITY](https://aqwwiki.wikidot.com/unfinished-musical-score) |
| ∅ | ∅ | Thông số / Level | in_progress | in_progress | Trang item thiếu Base Level. Cấp nhận quest/shop có bằng chứng được lưu ở tuyến nhận. [BLOCKED_BASE_LEVEL](https://aqwwiki.wikidot.com/darkon-s-debris-2-recovered) |
| ∅ | ∅ | Thông số / Mô tả | complete | complete | Kiểm tra mô tả tiếng Việt với Description của đúng biến thể. [verified](https://aqwwiki.wikidot.com/darkon-s-debris-2-recovered) |
| ∅ | ∅ | Boost | not_applicable | in_progress | Cần chứng cứ âm tính về boost trang bị. [BLOCKED_NO_BOOST_EVIDENCE](https://aqwwiki.wikidot.com/darkon-s-debris-2-recovered) |
| wiki-location | ∅ | Nguyên liệu | in_progress | complete | Công thức trực tiếp: Gold Voucher 25k ×2, Unfinished Musical Score ×22. Quy đổi 50,000 Gold. [verified](https://aqwwiki.wikidot.com/the-world-merge) |
| wiki-location | ∅ | Hướng dẫn farm | complete | complete | Sau quest The World, gặp Song Rivale ở /join theworld. Đổi Gold Voucher 25k ×2 và Unfinished Musical Score ×22. Encore Darkon rơi Unfinished Musical Score. [verified_acquisition](https://aqwwiki.wikidot.com/the-world-merge) |
| wiki-location | ∅ | Nguyên liệu từng quest | missing | missing | Giao dịch Merge, có công thức shop. Không áp dụng bảng nguyên liệu quest cho bước nhận trực tiếp. Scanner v1 vẫn ghi missing. [N_A_DIRECT_MERGE](https://aqwwiki.wikidot.com/the-world-merge) |

### Dene's Axe · PARTIAL

farming/dene-s-axe · 5 complete, 5 in_progress.

Gặp Re tại /join ultradrago và đổi 5 King Drago Insignia. Quest weekly Drago, Tyrant of Astravia cho 5 Insignia mỗi lượt. [Wiki vật phẩm](https://aqwwiki.wikidot.com/dene-s-axe) · [Nguồn nhận](https://aqwwiki.wikidot.com/ultra-drago-merge)

Ảnh public/images/aqw/equipment/equipment-dene-s-axe.png, SHA-256 ce8fd202ff7e7a9ef557b84bb146e987247e587606582f4fa37f89f855ccf866. [Ảnh gốc](https://imgur.com/RrombIy.png)

| Route | Quest | Trường | Trước | Sau | Bằng chứng và quyết định |
|---|---|---|---|---|---|
| ∅ | ∅ | Thông số | in_progress | in_progress | Danh tính, membership và mô tả đã đối chiếu. Hồ sơ tổng quan còn trường chờ nguồn. [partial](https://aqwwiki.wikidot.com/dene-s-axe) |
| ∅ | ∅ | Thông số / Membership | in_progress | in_progress | Thẻ freeplayer trên đúng trang item. [verified](https://aqwwiki.wikidot.com/dene-s-axe) |
| ∅ | ∅ | Thông số / Rarity | in_progress | in_progress | Rarity Champion Rarity tại trang item. [verified](https://aqwwiki.wikidot.com/dene-s-axe) |
| ∅ | ∅ | Thông số / Availability | in_progress | in_progress | Wiki có tuyến nhận. Cần thử khả năng nhận trực tiếp trên máy chủ. [BLOCKED_LIVE_AVAILABILITY](https://aqwwiki.wikidot.com/king-drago-insignia) |
| ∅ | ∅ | Thông số / Level | in_progress | complete | Base Level 80 tại trang item. [verified](https://aqwwiki.wikidot.com/dene-s-axe) |
| ∅ | ∅ | Thông số / Mô tả | complete | complete | Kiểm tra mô tả tiếng Việt với Description của đúng biến thể. [verified](https://aqwwiki.wikidot.com/dene-s-axe) |
| ∅ | ∅ | Boost | missing | complete | 40% sát thương lên Human [verified](https://aqwwiki.wikidot.com/dene-s-axe) |
| wiki-location | ∅ | Nguyên liệu | in_progress | in_progress | Công thức trực tiếp: King Drago Insignia ×5. Cần kiểm tra nguồn và điều kiện của toàn bộ nguyên liệu phụ. [BLOCKED_NESTED_SOURCES](https://aqwwiki.wikidot.com/ultra-drago-merge) |
| wiki-location | ∅ | Hướng dẫn farm | complete | complete | Gặp Re tại /join ultradrago và đổi 5 King Drago Insignia. Quest weekly Drago, Tyrant of Astravia cho 5 Insignia mỗi lượt. [verified_acquisition](https://aqwwiki.wikidot.com/ultra-drago-merge) |
| wiki-location | re-s-quests:drago-tyrant-of-astravia | Nguyên liệu từng quest | complete | complete | Bảng khớp panel Drago, Tyrant of Astravia về số lượng và kiểu phần thưởng. Xem sổ panel để đối chiếu snapshot. [verified](https://aqwwiki.wikidot.com/re-s-quests) |

### Divine Mantle · PARTIAL

farming/divine-mantle · 15 complete, 6 in_progress. Farm guide dòng 6432

Sau Archmage’s Ascension, gặp Warlic tại /join archmage để làm Lumina Elementi. Một lượt nhận đồng thời tám món. Công thức cần Valiance ×1 và Elysium ×1. [Wiki vật phẩm](https://aqwwiki.wikidot.com/divine-mantle) · [Nguồn nhận](https://aqwwiki.wikidot.com/warlic-s-quests)

Ảnh public/images/aqw/farm-reviewed/divine-mantle.png, SHA-256 355d63984a5b899011ba2a3849b8110ee577e0600eae5073308c9438ae6bc129. [Ảnh gốc](https://i.imgur.com/Ng90Up7.png)

| Route | Quest | Trường | Trước | Sau | Bằng chứng và quyết định |
|---|---|---|---|---|---|
| ∅ | ∅ | Thông số | in_progress | in_progress | Danh tính, membership và mô tả đã đối chiếu. Hồ sơ tổng quan còn trường chờ nguồn. [partial](https://aqwwiki.wikidot.com/divine-mantle) |
| ∅ | ∅ | Thông số / Membership | in_progress | in_progress | Thẻ freeplayer trên đúng trang item. [verified](https://aqwwiki.wikidot.com/divine-mantle) |
| ∅ | ∅ | Thông số / Rarity | in_progress | in_progress | Rarity Champion Rarity tại trang item. [verified](https://aqwwiki.wikidot.com/divine-mantle) |
| ∅ | ∅ | Thông số / Availability | in_progress | in_progress | Wiki có tuyến nhận. Cần thử khả năng nhận trực tiếp trên máy chủ. [BLOCKED_LIVE_AVAILABILITY](https://aqwwiki.wikidot.com/forge-weapon-enhancements) |
| ∅ | ∅ | Thông số / Level | in_progress | in_progress | Trang item thiếu Base Level. Cấp nhận quest/shop có bằng chứng được lưu ở tuyến nhận. [BLOCKED_BASE_LEVEL](https://aqwwiki.wikidot.com/divine-mantle) |
| ∅ | ∅ | Thông số / Mô tả | complete | complete | Kiểm tra mô tả tiếng Việt với Description của đúng biến thể. [verified](https://aqwwiki.wikidot.com/divine-mantle) |
| ∅ | ∅ | Boost | missing | complete | 30% sát thương lên Dragon, Human, Undead, Chaos, Elemental [verified](https://aqwwiki.wikidot.com/divine-mantle) |
| wiki-location | ∅ | Nguyên liệu | in_progress | in_progress | Công thức trực tiếp: Valiance ×1, Elysium ×1, Prismatic Seams ×2000, Unbound Thread ×100, Unbound Tome ×30, Book of Arcana ×1, Elemental Binding ×2500. Còn mở: valiance, elysium. [BLOCKED_NESTED_SOURCES](https://aqwwiki.wikidot.com/warlic-s-quests) |
| wiki-location | ∅ | Hướng dẫn farm | complete | complete | Sau Archmage’s Ascension, gặp Warlic tại /join archmage để làm Lumina Elementi. Một lượt nhận đồng thời tám món. Công thức cần Valiance ×1 và Elysium ×1. [verified_acquisition](https://aqwwiki.wikidot.com/warlic-s-quests) |
| wiki-location | reviewed-acquire | Nguyên liệu từng quest | complete | complete | Bảng khớp panel Lumina Elementi về số lượng và kiểu phần thưởng. Xem sổ panel để đối chiếu snapshot. [verified](https://aqwwiki.wikidot.com/warlic-s-quests) |
| wiki-location | warlic-s-quests:tapping-into-the-arcane | Nguyên liệu từng quest | complete | complete | Bảng khớp panel Tapping Into the Arcane về số lượng và kiểu phần thưởng. Xem sổ panel để đối chiếu snapshot. [verified](https://aqwwiki.wikidot.com/warlic-s-quests) |
| wiki-location | warlic-s-quests:aethereal-flow | Nguyên liệu từng quest | complete | complete | Bảng khớp panel Aethereal Flow về số lượng và kiểu phần thưởng. Xem sổ panel để đối chiếu snapshot. [verified](https://aqwwiki.wikidot.com/warlic-s-quests) |
| wiki-location | warlic-s-quests:tracing-ley-lines | Nguyên liệu từng quest | complete | complete | Bảng khớp panel Tracing Ley Lines về số lượng và kiểu phần thưởng. Xem sổ panel để đối chiếu snapshot. [verified](https://aqwwiki.wikidot.com/warlic-s-quests) |
| wiki-location | warlic-s-quests:thaumaturgy | Nguyên liệu từng quest | complete | complete | Bảng khớp panel Thaumaturgy về số lượng và kiểu phần thưởng. Xem sổ panel để đối chiếu snapshot. [verified](https://aqwwiki.wikidot.com/warlic-s-quests) |
| wiki-location | warlic-s-quests:book-of-magus-incantation | Nguyên liệu từng quest | complete | complete | Bảng khớp panel Book of Magus: Incantation về số lượng và kiểu phần thưởng. Xem sổ panel để đối chiếu snapshot. [verified](https://aqwwiki.wikidot.com/warlic-s-quests) |
| wiki-location | warlic-s-quests:book-of-fire-immolation | Nguyên liệu từng quest | complete | complete | Bảng khớp panel Book of Fire: Immolation về số lượng và kiểu phần thưởng. Xem sổ panel để đối chiếu snapshot. [verified](https://aqwwiki.wikidot.com/warlic-s-quests) |
| wiki-location | warlic-s-quests:book-of-ice-glacial-impact | Nguyên liệu từng quest | complete | complete | Bảng khớp panel Book of Ice: Glacial Impact về số lượng và kiểu phần thưởng. Xem sổ panel để đối chiếu snapshot. [verified](https://aqwwiki.wikidot.com/warlic-s-quests) |
| wiki-location | warlic-s-quests:book-of-aether-supernova | Nguyên liệu từng quest | complete | complete | Bảng khớp panel Book of Aether: Supernova về số lượng và kiểu phần thưởng. Xem sổ panel để đối chiếu snapshot. [verified](https://aqwwiki.wikidot.com/warlic-s-quests) |
| wiki-location | warlic-s-quests:book-of-arcana-arcane-sigil | Nguyên liệu từng quest | complete | complete | Bảng khớp panel Book of Arcana: Arcane Sigil về số lượng và kiểu phần thưởng. Xem sổ panel để đối chiếu snapshot. [verified](https://aqwwiki.wikidot.com/warlic-s-quests) |
| wiki-location | warlic-s-quests:archmage-s-ascension | Nguyên liệu từng quest | complete | complete | Bảng khớp panel Archmage's Ascension về số lượng và kiểu phần thưởng. Xem sổ panel để đối chiếu snapshot. [verified](https://aqwwiki.wikidot.com/warlic-s-quests) |
| wiki-location | warlic-s-quests:lumina-elementi | Nguyên liệu từng quest | complete | complete | Bảng khớp panel Lumina Elementi về số lượng và kiểu phần thưởng. Xem sổ panel để đối chiếu snapshot. [verified](https://aqwwiki.wikidot.com/warlic-s-quests) |

### Divine Veil · PARTIAL

farming/divine-veil · 15 complete, 6 in_progress. Farm guide dòng 6433, 6434

Sau Archmage’s Ascension, gặp Warlic tại /join archmage để làm Lumina Elementi. Một lượt nhận đồng thời tám món. Công thức cần Valiance ×1 và Elysium ×1. [Wiki vật phẩm](https://aqwwiki.wikidot.com/divine-veil) · [Nguồn nhận](https://aqwwiki.wikidot.com/warlic-s-quests)

Ảnh public/images/aqw/farm-reviewed/divine-veil.png, SHA-256 bdf59bc1c2bbe5037898654ef2cda076d04d8b505c8465284ea794c3d9166b31. [Ảnh gốc](https://i.imgur.com/knoW3WZ.png)

| Route | Quest | Trường | Trước | Sau | Bằng chứng và quyết định |
|---|---|---|---|---|---|
| ∅ | ∅ | Thông số | in_progress | in_progress | Danh tính, membership và mô tả đã đối chiếu. Hồ sơ tổng quan còn trường chờ nguồn. [partial](https://aqwwiki.wikidot.com/divine-veil) |
| ∅ | ∅ | Thông số / Membership | in_progress | in_progress | Thẻ freeplayer trên đúng trang item. [verified](https://aqwwiki.wikidot.com/divine-veil) |
| ∅ | ∅ | Thông số / Rarity | in_progress | in_progress | Rarity Champion Rarity tại trang item. [verified](https://aqwwiki.wikidot.com/divine-veil) |
| ∅ | ∅ | Thông số / Availability | in_progress | in_progress | Wiki có tuyến nhận. Cần thử khả năng nhận trực tiếp trên máy chủ. [BLOCKED_LIVE_AVAILABILITY](https://aqwwiki.wikidot.com/forge-weapon-enhancements) |
| ∅ | ∅ | Thông số / Level | in_progress | in_progress | Trang item thiếu Base Level. Cấp nhận quest/shop có bằng chứng được lưu ở tuyến nhận. [BLOCKED_BASE_LEVEL](https://aqwwiki.wikidot.com/divine-veil) |
| ∅ | ∅ | Thông số / Mô tả | complete | complete | Kiểm tra mô tả tiếng Việt với Description của đúng biến thể. [verified](https://aqwwiki.wikidot.com/divine-veil) |
| ∅ | ∅ | Boost | missing | complete | 50% Class Points, 50% Reputation, 30% Gold [verified](https://aqwwiki.wikidot.com/divine-veil) |
| wiki-location | ∅ | Nguyên liệu | in_progress | in_progress | Công thức trực tiếp: Valiance ×1, Elysium ×1, Prismatic Seams ×2000, Unbound Thread ×100, Unbound Tome ×30, Book of Arcana ×1, Elemental Binding ×2500. Còn mở: valiance, elysium. [BLOCKED_NESTED_SOURCES](https://aqwwiki.wikidot.com/warlic-s-quests) |
| wiki-location | ∅ | Hướng dẫn farm | complete | complete | Sau Archmage’s Ascension, gặp Warlic tại /join archmage để làm Lumina Elementi. Một lượt nhận đồng thời tám món. Công thức cần Valiance ×1 và Elysium ×1. [verified_acquisition](https://aqwwiki.wikidot.com/warlic-s-quests) |
| wiki-location | reviewed-acquire | Nguyên liệu từng quest | complete | complete | Bảng khớp panel Lumina Elementi về số lượng và kiểu phần thưởng. Xem sổ panel để đối chiếu snapshot. [verified](https://aqwwiki.wikidot.com/warlic-s-quests) |
| wiki-location | warlic-s-quests:tapping-into-the-arcane | Nguyên liệu từng quest | complete | complete | Bảng khớp panel Tapping Into the Arcane về số lượng và kiểu phần thưởng. Xem sổ panel để đối chiếu snapshot. [verified](https://aqwwiki.wikidot.com/warlic-s-quests) |
| wiki-location | warlic-s-quests:aethereal-flow | Nguyên liệu từng quest | complete | complete | Bảng khớp panel Aethereal Flow về số lượng và kiểu phần thưởng. Xem sổ panel để đối chiếu snapshot. [verified](https://aqwwiki.wikidot.com/warlic-s-quests) |
| wiki-location | warlic-s-quests:tracing-ley-lines | Nguyên liệu từng quest | complete | complete | Bảng khớp panel Tracing Ley Lines về số lượng và kiểu phần thưởng. Xem sổ panel để đối chiếu snapshot. [verified](https://aqwwiki.wikidot.com/warlic-s-quests) |
| wiki-location | warlic-s-quests:thaumaturgy | Nguyên liệu từng quest | complete | complete | Bảng khớp panel Thaumaturgy về số lượng và kiểu phần thưởng. Xem sổ panel để đối chiếu snapshot. [verified](https://aqwwiki.wikidot.com/warlic-s-quests) |
| wiki-location | warlic-s-quests:book-of-magus-incantation | Nguyên liệu từng quest | complete | complete | Bảng khớp panel Book of Magus: Incantation về số lượng và kiểu phần thưởng. Xem sổ panel để đối chiếu snapshot. [verified](https://aqwwiki.wikidot.com/warlic-s-quests) |
| wiki-location | warlic-s-quests:book-of-fire-immolation | Nguyên liệu từng quest | complete | complete | Bảng khớp panel Book of Fire: Immolation về số lượng và kiểu phần thưởng. Xem sổ panel để đối chiếu snapshot. [verified](https://aqwwiki.wikidot.com/warlic-s-quests) |
| wiki-location | warlic-s-quests:book-of-ice-glacial-impact | Nguyên liệu từng quest | complete | complete | Bảng khớp panel Book of Ice: Glacial Impact về số lượng và kiểu phần thưởng. Xem sổ panel để đối chiếu snapshot. [verified](https://aqwwiki.wikidot.com/warlic-s-quests) |
| wiki-location | warlic-s-quests:book-of-aether-supernova | Nguyên liệu từng quest | complete | complete | Bảng khớp panel Book of Aether: Supernova về số lượng và kiểu phần thưởng. Xem sổ panel để đối chiếu snapshot. [verified](https://aqwwiki.wikidot.com/warlic-s-quests) |
| wiki-location | warlic-s-quests:book-of-arcana-arcane-sigil | Nguyên liệu từng quest | complete | complete | Bảng khớp panel Book of Arcana: Arcane Sigil về số lượng và kiểu phần thưởng. Xem sổ panel để đối chiếu snapshot. [verified](https://aqwwiki.wikidot.com/warlic-s-quests) |
| wiki-location | warlic-s-quests:archmage-s-ascension | Nguyên liệu từng quest | complete | complete | Bảng khớp panel Archmage's Ascension về số lượng và kiểu phần thưởng. Xem sổ panel để đối chiếu snapshot. [verified](https://aqwwiki.wikidot.com/warlic-s-quests) |
| wiki-location | warlic-s-quests:lumina-elementi | Nguyên liệu từng quest | complete | complete | Bảng khớp panel Lumina Elementi về số lượng và kiểu phần thưởng. Xem sổ panel để đối chiếu snapshot. [verified](https://aqwwiki.wikidot.com/warlic-s-quests) |

### Divine Veil and Locks · PARTIAL

farming/divine-veil-and-locks · 15 complete, 6 in_progress. Farm guide dòng 6434

Sau Archmage’s Ascension, gặp Warlic tại /join archmage để làm Lumina Elementi. Một lượt nhận đồng thời tám món. Công thức cần Valiance ×1 và Elysium ×1. [Wiki vật phẩm](https://aqwwiki.wikidot.com/divine-veil-and-locks) · [Nguồn nhận](https://aqwwiki.wikidot.com/warlic-s-quests)

Ảnh public/images/aqw/farm-reviewed/divine-veil-and-locks.png, SHA-256 8c0ce3fafe52b1c8f3022d093a58e807e4b63b70bbe4d4c720ce0f6d5ddd116e. [Ảnh gốc](https://i.imgur.com/lc9zkmY.png)

| Route | Quest | Trường | Trước | Sau | Bằng chứng và quyết định |
|---|---|---|---|---|---|
| ∅ | ∅ | Thông số | in_progress | in_progress | Danh tính, membership và mô tả đã đối chiếu. Hồ sơ tổng quan còn trường chờ nguồn. [partial](https://aqwwiki.wikidot.com/divine-veil-and-locks) |
| ∅ | ∅ | Thông số / Membership | in_progress | in_progress | Thẻ freeplayer trên đúng trang item. [verified](https://aqwwiki.wikidot.com/divine-veil-and-locks) |
| ∅ | ∅ | Thông số / Rarity | in_progress | in_progress | Rarity Champion Rarity tại trang item. [verified](https://aqwwiki.wikidot.com/divine-veil-and-locks) |
| ∅ | ∅ | Thông số / Availability | in_progress | in_progress | Wiki có tuyến nhận. Cần thử khả năng nhận trực tiếp trên máy chủ. [BLOCKED_LIVE_AVAILABILITY](https://aqwwiki.wikidot.com/forge-weapon-enhancements) |
| ∅ | ∅ | Thông số / Level | in_progress | in_progress | Trang item thiếu Base Level. Cấp nhận quest/shop có bằng chứng được lưu ở tuyến nhận. [BLOCKED_BASE_LEVEL](https://aqwwiki.wikidot.com/divine-veil-and-locks) |
| ∅ | ∅ | Thông số / Mô tả | complete | complete | Kiểm tra mô tả tiếng Việt với Description của đúng biến thể. [verified](https://aqwwiki.wikidot.com/divine-veil-and-locks) |
| ∅ | ∅ | Boost | missing | complete | 50% Class Points, 50% Reputation, 30% Gold [verified](https://aqwwiki.wikidot.com/divine-veil-and-locks) |
| wiki-location | ∅ | Nguyên liệu | in_progress | in_progress | Công thức trực tiếp: Valiance ×1, Elysium ×1, Prismatic Seams ×2000, Unbound Thread ×100, Unbound Tome ×30, Book of Arcana ×1, Elemental Binding ×2500. Còn mở: valiance, elysium. [BLOCKED_NESTED_SOURCES](https://aqwwiki.wikidot.com/warlic-s-quests) |
| wiki-location | ∅ | Hướng dẫn farm | complete | complete | Sau Archmage’s Ascension, gặp Warlic tại /join archmage để làm Lumina Elementi. Một lượt nhận đồng thời tám món. Công thức cần Valiance ×1 và Elysium ×1. [verified_acquisition](https://aqwwiki.wikidot.com/warlic-s-quests) |
| wiki-location | reviewed-acquire | Nguyên liệu từng quest | complete | complete | Bảng khớp panel Lumina Elementi về số lượng và kiểu phần thưởng. Xem sổ panel để đối chiếu snapshot. [verified](https://aqwwiki.wikidot.com/warlic-s-quests) |
| wiki-location | warlic-s-quests:tapping-into-the-arcane | Nguyên liệu từng quest | complete | complete | Bảng khớp panel Tapping Into the Arcane về số lượng và kiểu phần thưởng. Xem sổ panel để đối chiếu snapshot. [verified](https://aqwwiki.wikidot.com/warlic-s-quests) |
| wiki-location | warlic-s-quests:aethereal-flow | Nguyên liệu từng quest | complete | complete | Bảng khớp panel Aethereal Flow về số lượng và kiểu phần thưởng. Xem sổ panel để đối chiếu snapshot. [verified](https://aqwwiki.wikidot.com/warlic-s-quests) |
| wiki-location | warlic-s-quests:tracing-ley-lines | Nguyên liệu từng quest | complete | complete | Bảng khớp panel Tracing Ley Lines về số lượng và kiểu phần thưởng. Xem sổ panel để đối chiếu snapshot. [verified](https://aqwwiki.wikidot.com/warlic-s-quests) |
| wiki-location | warlic-s-quests:thaumaturgy | Nguyên liệu từng quest | complete | complete | Bảng khớp panel Thaumaturgy về số lượng và kiểu phần thưởng. Xem sổ panel để đối chiếu snapshot. [verified](https://aqwwiki.wikidot.com/warlic-s-quests) |
| wiki-location | warlic-s-quests:book-of-magus-incantation | Nguyên liệu từng quest | complete | complete | Bảng khớp panel Book of Magus: Incantation về số lượng và kiểu phần thưởng. Xem sổ panel để đối chiếu snapshot. [verified](https://aqwwiki.wikidot.com/warlic-s-quests) |
| wiki-location | warlic-s-quests:book-of-fire-immolation | Nguyên liệu từng quest | complete | complete | Bảng khớp panel Book of Fire: Immolation về số lượng và kiểu phần thưởng. Xem sổ panel để đối chiếu snapshot. [verified](https://aqwwiki.wikidot.com/warlic-s-quests) |
| wiki-location | warlic-s-quests:book-of-ice-glacial-impact | Nguyên liệu từng quest | complete | complete | Bảng khớp panel Book of Ice: Glacial Impact về số lượng và kiểu phần thưởng. Xem sổ panel để đối chiếu snapshot. [verified](https://aqwwiki.wikidot.com/warlic-s-quests) |
| wiki-location | warlic-s-quests:book-of-aether-supernova | Nguyên liệu từng quest | complete | complete | Bảng khớp panel Book of Aether: Supernova về số lượng và kiểu phần thưởng. Xem sổ panel để đối chiếu snapshot. [verified](https://aqwwiki.wikidot.com/warlic-s-quests) |
| wiki-location | warlic-s-quests:book-of-arcana-arcane-sigil | Nguyên liệu từng quest | complete | complete | Bảng khớp panel Book of Arcana: Arcane Sigil về số lượng và kiểu phần thưởng. Xem sổ panel để đối chiếu snapshot. [verified](https://aqwwiki.wikidot.com/warlic-s-quests) |
| wiki-location | warlic-s-quests:archmage-s-ascension | Nguyên liệu từng quest | complete | complete | Bảng khớp panel Archmage's Ascension về số lượng và kiểu phần thưởng. Xem sổ panel để đối chiếu snapshot. [verified](https://aqwwiki.wikidot.com/warlic-s-quests) |
| wiki-location | warlic-s-quests:lumina-elementi | Nguyên liệu từng quest | complete | complete | Bảng khớp panel Lumina Elementi về số lượng và kiểu phần thưởng. Xem sổ panel để đối chiếu snapshot. [verified](https://aqwwiki.wikidot.com/warlic-s-quests) |

### Doom Metal Necro · PARTIAL

farming/doom-metal-necro · 5 complete, 5 in_progress, 1 missing. Farm guide dòng 1828, 1872, 1885 · Class guide dòng 6688, 6694

Ở cấp 60, đạt Rank 10 Mythsong và có Neo Metal Necro Rank 10 trong túi. Gặp Johnny Trax ở /join skulldome, nộp bảy nguyên liệu để nhận Doom Metal Necro. [Wiki vật phẩm](https://aqwwiki.wikidot.com/doom-metal-necro) · [Nguồn nhận](https://aqwwiki.wikidot.com/johnny-trax-s-quest)

Ảnh public/images/aqw/equipment-sets/doom-metal-necro.png, SHA-256 e5565cd07989685abdc910e89414435ba53b086f00f32099b1e41aff499095da. [Ảnh gốc](https://i.imgur.com/rV1VaH3.png)

| Route | Quest | Trường | Trước | Sau | Bằng chứng và quyết định |
|---|---|---|---|---|---|
| ∅ | ∅ | Thông số | in_progress | in_progress | Danh tính, membership và mô tả đã đối chiếu. Hồ sơ tổng quan còn trường chờ nguồn. [partial](https://aqwwiki.wikidot.com/doom-metal-necro) |
| ∅ | ∅ | Thông số / Membership | in_progress | in_progress | Thẻ freeplayer trên đúng trang item. [verified](https://aqwwiki.wikidot.com/doom-metal-necro) |
| ∅ | ∅ | Thông số / Rarity | missing | missing | Trang class ghi Base Level và để trống Rarity. Hai guide và trang class chưa có nhãn Rarity. [BLOCKED_RARITY](https://aqwwiki.wikidot.com/doom-metal-necro) |
| ∅ | ∅ | Thông số / Availability | in_progress | in_progress | Wiki có tuyến nhận. Cần thử khả năng nhận trực tiếp trên máy chủ. [BLOCKED_LIVE_AVAILABILITY](https://aqwwiki.wikidot.com/skull-dome) |
| ∅ | ∅ | Thông số / Level | in_progress | complete | Base Level 60 tại trang item. [verified](https://aqwwiki.wikidot.com/doom-metal-necro) |
| ∅ | ∅ | Thông số / Mô tả | complete | complete | Kiểm tra mô tả tiếng Việt với Description của đúng biến thể. [verified](https://aqwwiki.wikidot.com/doom-metal-necro) |
| ∅ | ∅ | Boost | not_applicable | in_progress | Cần chứng cứ âm tính về boost trang bị. [BLOCKED_NO_BOOST_EVIDENCE](https://aqwwiki.wikidot.com/doom-metal-necro) |
| wiki-location | ∅ | Nguyên liệu | in_progress | in_progress | Công thức trực tiếp: Darkness Sigil ×1, Arch DoomKnight ×1, Neverborn Ritual ×1, Bone Pick ×150, Doom Metal Ore ×200, Voiduminance Necrock-Morph Spell ×1, Rotting Ectoplasm ×100. Còn mở: neo-metal-necro, arch-doomknight, neverborn-ritual. [BLOCKED_NESTED_SOURCES](https://aqwwiki.wikidot.com/johnny-trax-s-quest) |
| wiki-location | ∅ | Hướng dẫn farm | complete | complete | Ở cấp 60, đạt Rank 10 Mythsong và có Neo Metal Necro Rank 10 trong túi. Gặp Johnny Trax ở /join skulldome, nộp bảy nguyên liệu để nhận Doom Metal Necro. [verified_acquisition](https://aqwwiki.wikidot.com/johnny-trax-s-quest) |
| wiki-location | reviewed-acquire | Nguyên liệu từng quest | complete | complete | Bảng khớp panel Doom Metal Necro Class về số lượng và kiểu phần thưởng. Xem sổ panel để đối chiếu snapshot. [verified](https://aqwwiki.wikidot.com/johnny-trax-s-quest) |
| wiki-location | johnny-trax-s-quest:doom-metal-necro-class | Nguyên liệu từng quest | complete | complete | Bảng khớp panel Doom Metal Necro Class về số lượng và kiểu phần thưởng. Xem sổ panel để đối chiếu snapshot. [verified](https://aqwwiki.wikidot.com/johnny-trax-s-quest) |

### Doomblade of Destruction · PARTIAL

farming/doomblade-of-destruction · 4 complete, 7 in_progress. Farm guide dòng 3655, 3710, 4109 · Class guide dòng 655

Sau Contract With the Abyss và ở cấp 75 trở lên, gặp Oblivion để làm Nulgath Demands Work. Mỗi lần chỉ chọn một trang bị. Muốn lấy cả kiếm và mũ cần nộp công thức hai lượt. [Wiki vật phẩm](https://aqwwiki.wikidot.com/doomblade-of-destruction) · [Nguồn nhận](https://aqwwiki.wikidot.com/oblivion-s-quests)

Ảnh public/images/aqw/equipment-sets/doomblade-of-destruction.png, SHA-256 31b8684931800e1b3701763820249910b945aef004f584f476197bf28058fa7a. [Ảnh gốc](http://i.imgur.com/XHdn26o.png)

| Route | Quest | Trường | Trước | Sau | Bằng chứng và quyết định |
|---|---|---|---|---|---|
| ∅ | ∅ | Thông số | in_progress | in_progress | Danh tính, membership và mô tả đã đối chiếu. Hồ sơ tổng quan còn trường chờ nguồn. [partial](https://aqwwiki.wikidot.com/doomblade-of-destruction) |
| ∅ | ∅ | Thông số / Membership | in_progress | in_progress | Thẻ freeplayer trên đúng trang item. [verified](https://aqwwiki.wikidot.com/doomblade-of-destruction) |
| ∅ | ∅ | Thông số / Rarity | in_progress | in_progress | Rarity Epic Rarity tại trang item. [verified](https://aqwwiki.wikidot.com/doomblade-of-destruction) |
| ∅ | ∅ | Thông số / Availability | in_progress | in_progress | Wiki có tuyến nhận. Cần thử khả năng nhận trực tiếp trên máy chủ. [BLOCKED_LIVE_AVAILABILITY](https://aqwwiki.wikidot.com/nulgath-s-quests) |
| ∅ | ∅ | Thông số / Level | in_progress | in_progress | Trang item thiếu Base Level. Cấp nhận quest/shop có bằng chứng được lưu ở tuyến nhận. [BLOCKED_BASE_LEVEL](https://aqwwiki.wikidot.com/doomblade-of-destruction) |
| ∅ | ∅ | Thông số / Mô tả | complete | complete | Kiểm tra mô tả tiếng Việt với Description của đúng biến thể. [verified](https://aqwwiki.wikidot.com/doomblade-of-destruction) |
| ∅ | ∅ | Boost | missing | complete | 15% sát thương mọi quái, 25% Class Points, 25% EXP, 25% Gold, 25% Reputation [verified](https://aqwwiki.wikidot.com/doomblade-of-destruction) |
| wiki-location | ∅ | Nguyên liệu | in_progress | in_progress | Công thức trực tiếp: Unidentified 34: "Ball of Malignant Essence" ×10, Unidentified 13: "The Contract of Nulgath" ×1, Unidentified 27: "Chameleon Cape" ×1, Voucher of Nulgath ×1, Gem of Nulgath ×15, Blood Gem of the Archfiend ×2, Golden Hanzo Void ×1. Còn mở: golden-hanzo-void, ball-of-malignant-essence. [BLOCKED_NESTED_SOURCES](https://aqwwiki.wikidot.com/oblivion-s-quests) |
| wiki-location | ∅ | Hướng dẫn farm | complete | complete | Sau Contract With the Abyss và ở cấp 75 trở lên, gặp Oblivion để làm Nulgath Demands Work. Mỗi lần chỉ chọn một trang bị. Muốn lấy cả kiếm và mũ cần nộp công thức hai lượt. [verified_acquisition](https://aqwwiki.wikidot.com/oblivion-s-quests) |
| wiki-location | nulgath-s-quests:contract-with-the-abyss | Nguyên liệu từng quest | in_progress | in_progress | Panel ghi Items Required = N/A. Quest làm một lần, nhận The Contract of Nulgath ×1. Scanner v1 vẫn ghi in_progress. [N_A_NO_QUEST_ITEMS](https://aqwwiki.wikidot.com/nulgath-s-quests) |
| wiki-location | oblivion-s-quests:nulgath-demands-work | Nguyên liệu từng quest | complete | complete | Bảng khớp panel Nulgath Demands Work về số lượng và kiểu phần thưởng. Xem sổ panel để đối chiếu snapshot. [verified](https://aqwwiki.wikidot.com/oblivion-s-quests) |

### DoomLord's War Mask · PARTIAL

farming/doomlord-s-war-mask · 4 complete, 7 in_progress. Farm guide dòng 3710

Sau Contract With the Abyss và ở cấp 75 trở lên, gặp Oblivion để làm Nulgath Demands Work. Mỗi lần chỉ chọn một trang bị. Muốn lấy cả kiếm và mũ cần nộp công thức hai lượt. [Wiki vật phẩm](https://aqwwiki.wikidot.com/doomlord-s-war-mask) · [Nguồn nhận](https://aqwwiki.wikidot.com/oblivion-s-quests)

Ảnh public/images/aqw/equipment-sets/doomlord-s-war-mask.png, SHA-256 91187a2f535c8ee95d5dde287887dc9435260d28154fb6da481abc07cd048585. [Ảnh gốc](http://i.imgur.com/4QNiIJj.png)

| Route | Quest | Trường | Trước | Sau | Bằng chứng và quyết định |
|---|---|---|---|---|---|
| ∅ | ∅ | Thông số | in_progress | in_progress | Danh tính, membership và mô tả đã đối chiếu. Hồ sơ tổng quan còn trường chờ nguồn. [partial](https://aqwwiki.wikidot.com/doomlord-s-war-mask) |
| ∅ | ∅ | Thông số / Membership | in_progress | in_progress | Thẻ freeplayer trên đúng trang item. [verified](https://aqwwiki.wikidot.com/doomlord-s-war-mask) |
| ∅ | ∅ | Thông số / Rarity | in_progress | in_progress | Rarity Epic Rarity tại trang item. [verified](https://aqwwiki.wikidot.com/doomlord-s-war-mask) |
| ∅ | ∅ | Thông số / Availability | in_progress | in_progress | Wiki có tuyến nhận. Cần thử khả năng nhận trực tiếp trên máy chủ. [BLOCKED_LIVE_AVAILABILITY](https://aqwwiki.wikidot.com/nulgath-s-quests) |
| ∅ | ∅ | Thông số / Level | in_progress | in_progress | Trang item thiếu Base Level. Cấp nhận quest/shop có bằng chứng được lưu ở tuyến nhận. [BLOCKED_BASE_LEVEL](https://aqwwiki.wikidot.com/doomlord-s-war-mask) |
| ∅ | ∅ | Thông số / Mô tả | complete | complete | Kiểm tra mô tả tiếng Việt với Description của đúng biến thể. [verified](https://aqwwiki.wikidot.com/doomlord-s-war-mask) |
| ∅ | ∅ | Boost | missing | complete | 15% sát thương mọi quái, 25% Class Points, 25% EXP, 25% Gold, 25% Reputation [verified](https://aqwwiki.wikidot.com/doomlord-s-war-mask) |
| wiki-location | ∅ | Nguyên liệu | in_progress | in_progress | Công thức trực tiếp: Unidentified 34: "Ball of Malignant Essence" ×10, Unidentified 13: "The Contract of Nulgath" ×1, Unidentified 27: "Chameleon Cape" ×1, Voucher of Nulgath ×1, Gem of Nulgath ×15, Blood Gem of the Archfiend ×2, Golden Hanzo Void ×1. Còn mở: golden-hanzo-void, ball-of-malignant-essence. [BLOCKED_NESTED_SOURCES](https://aqwwiki.wikidot.com/oblivion-s-quests) |
| wiki-location | ∅ | Hướng dẫn farm | complete | complete | Sau Contract With the Abyss và ở cấp 75 trở lên, gặp Oblivion để làm Nulgath Demands Work. Mỗi lần chỉ chọn một trang bị. Muốn lấy cả kiếm và mũ cần nộp công thức hai lượt. [verified_acquisition](https://aqwwiki.wikidot.com/oblivion-s-quests) |
| wiki-location | nulgath-s-quests:contract-with-the-abyss | Nguyên liệu từng quest | in_progress | in_progress | Panel ghi Items Required = N/A. Quest làm một lần, nhận The Contract of Nulgath ×1. Scanner v1 vẫn ghi in_progress. [N_A_NO_QUEST_ITEMS](https://aqwwiki.wikidot.com/nulgath-s-quests) |
| wiki-location | oblivion-s-quests:nulgath-demands-work | Nguyên liệu từng quest | complete | complete | Bảng khớp panel Nulgath Demands Work về số lượng và kiểu phần thưởng. Xem sổ panel để đối chiếu snapshot. [verified](https://aqwwiki.wikidot.com/oblivion-s-quests) |

### DoomTech DoomKnight · PARTIAL

farming/doomtech-doomknight · 2 complete, 7 in_progress, 1 missing. Farm guide dòng 1633

Trong mùa Talk Like a Pirate Day, gặp Dusk ở /join doompirate. Sau Chasing Crimson October, làm Dead Men’s Jumping 8 lượt. Mỗi lượt cần 8 Hydra Crew Defeated và 1 Commander Gallaeon Defeated, nhận 1 Gallaeon’s Piece of Eight. Đổi 8 mảnh tại DoomPirate Haul. [Wiki vật phẩm](https://aqwwiki.wikidot.com/doomtech-doomknight) · [Nguồn nhận](https://aqwwiki.wikidot.com/doompirate-haul)

Ảnh public/images/aqw/farm-reviewed/doomtech-doomknight.png, SHA-256 fd29b582a7d551f94df9de2ff71d3d2e6e055e0cc8babef9bfec368ebbc9ae63. [Ảnh gốc](https://i.imgur.com/oqBkML8.png)

| Route | Quest | Trường | Trước | Sau | Bằng chứng và quyết định |
|---|---|---|---|---|---|
| ∅ | ∅ | Thông số | in_progress | in_progress | Danh tính, membership và mô tả đã đối chiếu. Hồ sơ tổng quan còn trường chờ nguồn. [partial](https://aqwwiki.wikidot.com/doomtech-doomknight) |
| ∅ | ∅ | Thông số / Membership | in_progress | in_progress | Thẻ freeplayer trên đúng trang item. [verified](https://aqwwiki.wikidot.com/doomtech-doomknight) |
| ∅ | ∅ | Thông số / Rarity | in_progress | in_progress | Rarity Awesome Rarity tại trang item. [verified](https://aqwwiki.wikidot.com/doomtech-doomknight) |
| ∅ | ∅ | Thông số / Availability | in_progress | in_progress | Map và giao dịch gắn mùa Talk Like a Pirate Day. Chưa thử truy cập máy chủ trong game. [verified_seasonal](https://aqwwiki.wikidot.com/doom-pirate) |
| ∅ | ∅ | Thông số / Level | in_progress | in_progress | Trang item thiếu Base Level. Cấp nhận quest/shop có bằng chứng được lưu ở tuyến nhận. [BLOCKED_BASE_LEVEL](https://aqwwiki.wikidot.com/doomtech-doomknight) |
| ∅ | ∅ | Thông số / Mô tả | complete | complete | Kiểm tra mô tả tiếng Việt với Description của đúng biến thể. [verified](https://aqwwiki.wikidot.com/doomtech-doomknight) |
| ∅ | ∅ | Boost | not_applicable | in_progress | Cần chứng cứ âm tính về boost trang bị. [BLOCKED_NO_BOOST_EVIDENCE](https://aqwwiki.wikidot.com/doomtech-doomknight) |
| wiki-location | ∅ | Nguyên liệu | in_progress | in_progress | Công thức trực tiếp: Gallaeon's Piece of Eight ×8. Cần kiểm tra nguồn và điều kiện của toàn bộ nguyên liệu phụ. [BLOCKED_NESTED_SOURCES](https://aqwwiki.wikidot.com/doompirate-haul) |
| wiki-location | ∅ | Hướng dẫn farm | complete | complete | Trong mùa Talk Like a Pirate Day, gặp Dusk ở /join doompirate. Sau Chasing Crimson October, làm Dead Men’s Jumping 8 lượt. Mỗi lượt cần 8 Hydra Crew Defeated và 1 Commander Gallaeon Defeated, nhận 1 Gallaeon’s Piece of Eight. Đổi 8 mảnh tại DoomPirate Haul. [verified_acquisition](https://aqwwiki.wikidot.com/doompirate-haul) |
| wiki-location | ∅ | Nguyên liệu từng quest | missing | missing | Giao dịch Merge, có công thức shop. Không áp dụng bảng nguyên liệu quest cho bước nhận trực tiếp. Scanner v1 vẫn ghi missing. [N_A_DIRECT_MERGE](https://aqwwiki.wikidot.com/doompirate-haul) |

### Drago's Royal Guard · PARTIAL

farming/drago-s-royal-guard · 8 complete, 2 in_progress. Farm guide dòng 223

Gặp Re tại /join ultradrago và đổi 5 King Drago Insignia. Quest weekly Drago, Tyrant of Astravia cho 5 Insignia mỗi lượt. [Wiki vật phẩm](https://aqwwiki.wikidot.com/drago-s-royal-guard) · [Nguồn nhận](https://aqwwiki.wikidot.com/ultra-drago-merge)

Ảnh public/images/aqw/equipment/drago-s-royal-guard.png, SHA-256 3f2d6045bb653f754d8da863d129742d4e8ce4e4aeda7d929bbed914e09bad7f. [Ảnh gốc](https://imgur.com/HbI8ShN.png)

| Route | Quest | Trường | Trước | Sau | Bằng chứng và quyết định |
|---|---|---|---|---|---|
| ∅ | ∅ | Thông số | complete | complete | Danh tính, membership và mô tả đã đối chiếu. Hồ sơ tổng quan còn trường chờ nguồn. [partial](https://aqwwiki.wikidot.com/drago-s-royal-guard) |
| ∅ | ∅ | Thông số / Membership | complete | complete | Thẻ freeplayer trên đúng trang item. [verified](https://aqwwiki.wikidot.com/drago-s-royal-guard) |
| ∅ | ∅ | Thông số / Rarity | complete | complete | Rarity Champion Rarity tại trang item. [verified](https://aqwwiki.wikidot.com/drago-s-royal-guard) |
| ∅ | ∅ | Thông số / Availability | in_progress | in_progress | Wiki có tuyến nhận. Cần thử khả năng nhận trực tiếp trên máy chủ. [BLOCKED_LIVE_AVAILABILITY](https://aqwwiki.wikidot.com/king-drago-insignia) |
| ∅ | ∅ | Thông số / Level | complete | complete | Base Level 80 tại trang item. [verified](https://aqwwiki.wikidot.com/drago-s-royal-guard) |
| ∅ | ∅ | Thông số / Mô tả | complete | complete | Kiểm tra mô tả tiếng Việt với Description của đúng biến thể. [verified](https://aqwwiki.wikidot.com/drago-s-royal-guard) |
| ∅ | ∅ | Boost | missing | complete | 35% Class Points, 35% EXP [verified](https://aqwwiki.wikidot.com/drago-s-royal-guard) |
| merge-1 | ∅ | Nguyên liệu | in_progress | in_progress | Công thức trực tiếp: King Drago Insignia ×5. Cần kiểm tra nguồn và điều kiện của toàn bộ nguyên liệu phụ. [BLOCKED_NESTED_SOURCES](https://aqwwiki.wikidot.com/ultra-drago-merge) |
| merge-1 | ∅ | Hướng dẫn farm | complete | complete | Gặp Re tại /join ultradrago và đổi 5 King Drago Insignia. Quest weekly Drago, Tyrant of Astravia cho 5 Insignia mỗi lượt. [verified_acquisition](https://aqwwiki.wikidot.com/ultra-drago-merge) |
| merge-1 | re-s-quests:drago-tyrant-of-astravia | Nguyên liệu từng quest | complete | complete | Bảng khớp panel Drago, Tyrant of Astravia về số lượng và kiểu phần thưởng. Xem sổ panel để đối chiếu snapshot. [verified](https://aqwwiki.wikidot.com/re-s-quests) |

### Dragon of Time (Class) · PARTIAL

farming/dragon-of-time-class · 13 complete, 5 in_progress, 1 missing. Class guide dòng 3679, 3680

Ở cấp 75, mang Blade of Awe trong túi. Hoàn thành chuỗi Kro’nar tới Hero’s Heartbeat. Nộp bốn nguyên liệu để nhận Class và hai phụ kiện cùng lượt. [Wiki vật phẩm](https://aqwwiki.wikidot.com/dragon-of-time-class) · [Nguồn nhận](https://aqwwiki.wikidot.com/kro-nar-s-quests)

Ảnh public/images/aqw/classes/5b95fad548430be49e22ea07.png, SHA-256 5b95fad548430be49e22ea07af8e1c682f8009181d6c2096ac19bee38b048480. [Ảnh gốc](https://i.imgur.com/GIz1bra.png)

| Route | Quest | Trường | Trước | Sau | Bằng chứng và quyết định |
|---|---|---|---|---|---|
| ∅ | ∅ | Thông số | in_progress | in_progress | Danh tính, membership và mô tả đã đối chiếu. Hồ sơ tổng quan còn trường chờ nguồn. [partial](https://aqwwiki.wikidot.com/dragon-of-time-class) |
| ∅ | ∅ | Thông số / Membership | in_progress | in_progress | Thẻ freeplayer trên đúng trang item. [verified](https://aqwwiki.wikidot.com/dragon-of-time-class) |
| ∅ | ∅ | Thông số / Rarity | missing | missing | Trang class ghi Base Level và để trống Rarity. Hai guide và trang class chưa có nhãn Rarity. [BLOCKED_RARITY](https://aqwwiki.wikidot.com/dragon-of-time-class) |
| ∅ | ∅ | Thông số / Availability | in_progress | in_progress | Wiki có tuyến nhận. Cần thử khả năng nhận trực tiếp trên máy chủ. [BLOCKED_LIVE_AVAILABILITY](https://aqwwiki.wikidot.com/inn-at-the-edge-of-time) |
| ∅ | ∅ | Thông số / Level | in_progress | complete | Base Level 75 tại trang item. [verified](https://aqwwiki.wikidot.com/dragon-of-time-class) |
| ∅ | ∅ | Thông số / Mô tả | complete | complete | Kiểm tra mô tả tiếng Việt với Description của đúng biến thể. [verified](https://aqwwiki.wikidot.com/dragon-of-time-class) |
| ∅ | ∅ | Boost | not_applicable | in_progress | Cần chứng cứ âm tính về boost trang bị. [BLOCKED_NO_BOOST_EVIDENCE](https://aqwwiki.wikidot.com/dragon-of-time-class) |
| wiki-location | ∅ | Nguyên liệu | in_progress | in_progress | Công thức trực tiếp: Mysterious Egg (Pet) ×1, Conquered Past ×1, Slugbutter Trophy ×100, Icewing's Laurel ×30. Còn mở: blade-of-awe, mysterious-egg-pet, conquered-past. [BLOCKED_NESTED_SOURCES](https://aqwwiki.wikidot.com/kro-nar-s-quests) |
| wiki-location | ∅ | Hướng dẫn farm | complete | complete | Ở cấp 75, mang Blade of Awe trong túi. Hoàn thành chuỗi Kro’nar tới Hero’s Heartbeat. Nộp bốn nguyên liệu để nhận Class và hai phụ kiện cùng lượt. [verified_acquisition](https://aqwwiki.wikidot.com/kro-nar-s-quests) |
| wiki-location | reviewed-acquire | Nguyên liệu từng quest | complete | complete | Bảng khớp panel Hero's Heartbeat về số lượng và kiểu phần thưởng. Xem sổ panel để đối chiếu snapshot. [verified](https://aqwwiki.wikidot.com/kro-nar-s-quests) |
| wiki-location | kro-nar-s-quests:acquiring-ancient-secrets | Nguyên liệu từng quest | complete | complete | Bảng khớp panel Acquiring Ancient Secrets về số lượng và kiểu phần thưởng. Xem sổ panel để đối chiếu snapshot. [verified](https://aqwwiki.wikidot.com/kro-nar-s-quests) |
| wiki-location | kro-nar-s-quests:time-to-train-yourself | Nguyên liệu từng quest | complete | complete | Bảng khớp panel Time to Train Yourself về số lượng và kiểu phần thưởng. Xem sổ panel để đối chiếu snapshot. [verified](https://aqwwiki.wikidot.com/kro-nar-s-quests) |
| wiki-location | kro-nar-s-quests:do-you-have-the-time | Nguyên liệu từng quest | complete | complete | Bảng khớp panel Do You Have the Time? về số lượng và kiểu phần thưởng. Xem sổ panel để đối chiếu snapshot. [verified](https://aqwwiki.wikidot.com/kro-nar-s-quests) |
| wiki-location | kro-nar-s-quests:through-the-wormhole | Nguyên liệu từng quest | complete | complete | Bảng khớp panel Through the Wormhole về số lượng và kiểu phần thưởng. Xem sổ panel để đối chiếu snapshot. [verified](https://aqwwiki.wikidot.com/kro-nar-s-quests) |
| wiki-location | kro-nar-s-quests:rend | Nguyên liệu từng quest | complete | complete | Bảng khớp panel Rend về số lượng và kiểu phần thưởng. Xem sổ panel để đối chiếu snapshot. [verified](https://aqwwiki.wikidot.com/kro-nar-s-quests) |
| wiki-location | kro-nar-s-quests:confluence-of-fates | Nguyên liệu từng quest | complete | complete | Bảng khớp panel Confluence of Fates về số lượng và kiểu phần thưởng. Xem sổ panel để đối chiếu snapshot. [verified](https://aqwwiki.wikidot.com/kro-nar-s-quests) |
| wiki-location | kro-nar-s-quests:dragon-s-will | Nguyên liệu từng quest | complete | complete | Bảng khớp panel Dragon's Will về số lượng và kiểu phần thưởng. Xem sổ panel để đối chiếu snapshot. [verified](https://aqwwiki.wikidot.com/kro-nar-s-quests) |
| wiki-location | kro-nar-s-quests:burning-fates | Nguyên liệu từng quest | complete | complete | Bảng khớp panel Burning Fates về số lượng và kiểu phần thưởng. Xem sổ panel để đối chiếu snapshot. [verified](https://aqwwiki.wikidot.com/kro-nar-s-quests) |
| wiki-location | kro-nar-s-quests:hero-s-heartbeat | Nguyên liệu từng quest | complete | complete | Bảng khớp panel Hero's Heartbeat về số lượng và kiểu phần thưởng. Xem sổ panel để đối chiếu snapshot. [verified](https://aqwwiki.wikidot.com/kro-nar-s-quests) |

### Dragonlord of Evil · PARTIAL

farming/dragonlord-of-evil · 2 complete, 7 in_progress, 1 missing. Farm guide dòng 1629

Gặp Lady Celestia tại /join terminatemple. Đổi Void Aura ×60, Gold Voucher 25k ×4 và Termina Sigil ×60. [Wiki vật phẩm](https://aqwwiki.wikidot.com/dragonlord-of-evil) · [Nguồn nhận](https://aqwwiki.wikidot.com/termina-temple-merge)

Ảnh public/images/aqw/farm-reviewed/dragonlord-of-evil.png, SHA-256 a2b3b144950f78f02856872f7e5d99b23ec34d04e983ab91be20ccceb9e5874a. [Ảnh gốc](https://i.imgur.com/fPifNBq.png)

| Route | Quest | Trường | Trước | Sau | Bằng chứng và quyết định |
|---|---|---|---|---|---|
| ∅ | ∅ | Thông số | in_progress | in_progress | Danh tính, membership và mô tả đã đối chiếu. Hồ sơ tổng quan còn trường chờ nguồn. [partial](https://aqwwiki.wikidot.com/dragonlord-of-evil) |
| ∅ | ∅ | Thông số / Membership | in_progress | in_progress | Thẻ freeplayer trên đúng trang item. [verified](https://aqwwiki.wikidot.com/dragonlord-of-evil) |
| ∅ | ∅ | Thông số / Rarity | in_progress | in_progress | Rarity Awesome Rarity tại trang item. [verified](https://aqwwiki.wikidot.com/dragonlord-of-evil) |
| ∅ | ∅ | Thông số / Availability | in_progress | in_progress | Wiki có tuyến nhận. Cần thử khả năng nhận trực tiếp trên máy chủ. [BLOCKED_LIVE_AVAILABILITY](https://aqwwiki.wikidot.com/void-aura) |
| ∅ | ∅ | Thông số / Level | in_progress | in_progress | Trang item thiếu Base Level. Cấp nhận quest/shop có bằng chứng được lưu ở tuyến nhận. [BLOCKED_BASE_LEVEL](https://aqwwiki.wikidot.com/dragonlord-of-evil) |
| ∅ | ∅ | Thông số / Mô tả | complete | complete | Kiểm tra mô tả tiếng Việt với Description của đúng biến thể. [verified](https://aqwwiki.wikidot.com/dragonlord-of-evil) |
| ∅ | ∅ | Boost | not_applicable | in_progress | Cần chứng cứ âm tính về boost trang bị. [BLOCKED_NO_BOOST_EVIDENCE](https://aqwwiki.wikidot.com/dragonlord-of-evil) |
| wiki-location | ∅ | Nguyên liệu | in_progress | in_progress | Công thức trực tiếp: Void Aura ×60, Gold Voucher 25k ×4, Termina Sigil ×60. Quy đổi 100,000 Gold. Còn mở: void-aura, termina-sigil. [BLOCKED_NESTED_SOURCES](https://aqwwiki.wikidot.com/termina-temple-merge) |
| wiki-location | ∅ | Hướng dẫn farm | complete | complete | Gặp Lady Celestia tại /join terminatemple. Đổi Void Aura ×60, Gold Voucher 25k ×4 và Termina Sigil ×60. [verified_acquisition](https://aqwwiki.wikidot.com/termina-temple-merge) |
| wiki-location | ∅ | Nguyên liệu từng quest | missing | missing | Giao dịch Merge, có công thức shop. Không áp dụng bảng nguyên liệu quest cho bước nhận trực tiếp. Scanner v1 vẫn ghi missing. [N_A_DIRECT_MERGE](https://aqwwiki.wikidot.com/termina-temple-merge) |

### Drakath the Eternal · PARTIAL

farming/drakath-the-eternal · 5 complete, 6 in_progress. Farm guide dòng 159, 1989, 2548, 7162

Mang Drakath’s Sword (Free Player) và Drakath Armor (Permanent) trong túi. Gặp Hero ở /join eternalchaos để làm Eternal Drakath Set. Một lượt nhận cả năm món. Có thể lấy Reality Shard qua What Could Have Been, mỗi lượt nhận 3. [Wiki vật phẩm](https://aqwwiki.wikidot.com/drakath-the-eternal) · [Nguồn nhận](https://aqwwiki.wikidot.com/hero-s-quests)

Ảnh public/images/aqw/farm-reviewed/drakath-the-eternal.png, SHA-256 e3e77cc2e06f09fe4403aa57418825ad43c780450d9177420afea0f286a7f247. [Ảnh gốc](https://i.imgur.com/nTcdDDp.png)

| Route | Quest | Trường | Trước | Sau | Bằng chứng và quyết định |
|---|---|---|---|---|---|
| ∅ | ∅ | Thông số | in_progress | in_progress | Danh tính, membership và mô tả đã đối chiếu. Hồ sơ tổng quan còn trường chờ nguồn. [partial](https://aqwwiki.wikidot.com/drakath-the-eternal) |
| ∅ | ∅ | Thông số / Membership | in_progress | in_progress | Thẻ freeplayer trên đúng trang item. [verified](https://aqwwiki.wikidot.com/drakath-the-eternal) |
| ∅ | ∅ | Thông số / Rarity | in_progress | in_progress | Rarity Awesome Rarity tại trang item. [verified](https://aqwwiki.wikidot.com/drakath-the-eternal) |
| ∅ | ∅ | Thông số / Availability | in_progress | in_progress | Wiki có tuyến nhận. Cần thử khả năng nhận trực tiếp trên máy chủ. [BLOCKED_LIVE_AVAILABILITY](https://aqwwiki.wikidot.com/reality-shard) |
| ∅ | ∅ | Thông số / Level | in_progress | in_progress | Trang item thiếu Base Level. Cấp nhận quest/shop có bằng chứng được lưu ở tuyến nhận. [BLOCKED_BASE_LEVEL](https://aqwwiki.wikidot.com/drakath-the-eternal) |
| ∅ | ∅ | Thông số / Mô tả | complete | complete | Kiểm tra mô tả tiếng Việt với Description của đúng biến thể. [verified](https://aqwwiki.wikidot.com/drakath-the-eternal) |
| ∅ | ∅ | Boost | missing | complete | 40% sát thương lên Chaos (ghi chú đính chính 40% so với 30% trong mô tả). [verified](https://aqwwiki.wikidot.com/drakath-the-eternal) |
| wiki-location | ∅ | Nguyên liệu | in_progress | in_progress | Công thức trực tiếp: Spirit Orb (Misc) ×2000, Crystallized Chaos ×800, Star Fragment ×33, Death's Oversight ×5, Reality Shard ×200. Còn mở: drakath-s-sword-free-player, drakath-armor-permanent, star-fragment, death-s-oversight, reality-shard. [BLOCKED_NESTED_SOURCES](https://aqwwiki.wikidot.com/hero-s-quests) |
| wiki-location | ∅ | Hướng dẫn farm | complete | complete | Mang Drakath’s Sword (Free Player) và Drakath Armor (Permanent) trong túi. Gặp Hero ở /join eternalchaos để làm Eternal Drakath Set. Một lượt nhận cả năm món. Có thể lấy Reality Shard qua What Could Have Been, mỗi lượt nhận 3. [verified_acquisition](https://aqwwiki.wikidot.com/hero-s-quests) |
| wiki-location | reviewed-acquire | Nguyên liệu từng quest | complete | complete | Bảng khớp panel Eternal Drakath Set về số lượng và kiểu phần thưởng. Xem sổ panel để đối chiếu snapshot. [verified](https://aqwwiki.wikidot.com/hero-s-quests) |
| wiki-location | hero-s-quests:eternal-drakath-set | Nguyên liệu từng quest | complete | complete | Bảng khớp panel Eternal Drakath Set về số lượng và kiểu phần thưởng. Xem sổ panel để đối chiếu snapshot. [verified](https://aqwwiki.wikidot.com/hero-s-quests) |

### Drakath the Eternal's Visor · PARTIAL

farming/drakath-the-eternal-s-visor · 5 complete, 6 in_progress.

Mang Drakath’s Sword (Free Player) và Drakath Armor (Permanent) trong túi. Gặp Hero ở /join eternalchaos để làm Eternal Drakath Set. Một lượt nhận cả năm món. Có thể lấy Reality Shard qua What Could Have Been, mỗi lượt nhận 3. [Wiki vật phẩm](https://aqwwiki.wikidot.com/drakath-the-eternal-s-visor) · [Nguồn nhận](https://aqwwiki.wikidot.com/hero-s-quests)

Ảnh public/images/aqw/equipment-sets/drakath-the-eternal-s-visor.png, SHA-256 13fb6d2f7d5978a33e007205b37bb33b0b439944f86123058a743bd5060adc75. [Ảnh gốc](https://i.imgur.com/IhAUwPk.png)

| Route | Quest | Trường | Trước | Sau | Bằng chứng và quyết định |
|---|---|---|---|---|---|
| ∅ | ∅ | Thông số | in_progress | in_progress | Danh tính, membership và mô tả đã đối chiếu. Hồ sơ tổng quan còn trường chờ nguồn. [partial](https://aqwwiki.wikidot.com/drakath-the-eternal-s-visor) |
| ∅ | ∅ | Thông số / Membership | in_progress | in_progress | Thẻ freeplayer trên đúng trang item. [verified](https://aqwwiki.wikidot.com/drakath-the-eternal-s-visor) |
| ∅ | ∅ | Thông số / Rarity | in_progress | in_progress | Rarity Awesome Rarity tại trang item. [verified](https://aqwwiki.wikidot.com/drakath-the-eternal-s-visor) |
| ∅ | ∅ | Thông số / Availability | in_progress | in_progress | Wiki có tuyến nhận. Cần thử khả năng nhận trực tiếp trên máy chủ. [BLOCKED_LIVE_AVAILABILITY](https://aqwwiki.wikidot.com/reality-shard) |
| ∅ | ∅ | Thông số / Level | in_progress | in_progress | Trang item thiếu Base Level. Cấp nhận quest/shop có bằng chứng được lưu ở tuyến nhận. [BLOCKED_BASE_LEVEL](https://aqwwiki.wikidot.com/drakath-the-eternal-s-visor) |
| ∅ | ∅ | Thông số / Mô tả | complete | complete | Kiểm tra mô tả tiếng Việt với Description của đúng biến thể. [verified](https://aqwwiki.wikidot.com/drakath-the-eternal-s-visor) |
| ∅ | ∅ | Boost | missing | complete | 30% sát thương lên Chaos [verified](https://aqwwiki.wikidot.com/drakath-the-eternal-s-visor) |
| wiki-location | ∅ | Nguyên liệu | in_progress | in_progress | Công thức trực tiếp: Spirit Orb (Misc) ×2000, Crystallized Chaos ×800, Star Fragment ×33, Death's Oversight ×5, Reality Shard ×200. Còn mở: drakath-s-sword-free-player, drakath-armor-permanent, star-fragment, death-s-oversight, reality-shard. [BLOCKED_NESTED_SOURCES](https://aqwwiki.wikidot.com/hero-s-quests) |
| wiki-location | ∅ | Hướng dẫn farm | complete | complete | Mang Drakath’s Sword (Free Player) và Drakath Armor (Permanent) trong túi. Gặp Hero ở /join eternalchaos để làm Eternal Drakath Set. Một lượt nhận cả năm món. Có thể lấy Reality Shard qua What Could Have Been, mỗi lượt nhận 3. [verified_acquisition](https://aqwwiki.wikidot.com/hero-s-quests) |
| wiki-location | reviewed-acquire | Nguyên liệu từng quest | complete | complete | Bảng khớp panel Eternal Drakath Set về số lượng và kiểu phần thưởng. Xem sổ panel để đối chiếu snapshot. [verified](https://aqwwiki.wikidot.com/hero-s-quests) |
| wiki-location | hero-s-quests:eternal-drakath-set | Nguyên liệu từng quest | complete | complete | Bảng khớp panel Eternal Drakath Set về số lượng và kiểu phần thưởng. Xem sổ panel để đối chiếu snapshot. [verified](https://aqwwiki.wikidot.com/hero-s-quests) |

### Dual Everlasting Blades of Chaos · PARTIAL

farming/dual-everlasting-blades-of-chaos · 5 complete, 6 in_progress.

Mang Drakath’s Sword (Free Player) và Drakath Armor (Permanent) trong túi. Gặp Hero ở /join eternalchaos để làm Eternal Drakath Set. Một lượt nhận cả năm món. Có thể lấy Reality Shard qua What Could Have Been, mỗi lượt nhận 3. [Wiki vật phẩm](https://aqwwiki.wikidot.com/dual-everlasting-blades-of-chaos) · [Nguồn nhận](https://aqwwiki.wikidot.com/hero-s-quests)

Ảnh public/images/aqw/equipment-sets/dual-everlasting-blades-of-chaos.png, SHA-256 065183f09566da3a50e3f77680918c7277f885326a0302a2d64e56b2353401b9. [Ảnh gốc](https://i.imgur.com/Auqo1T0.png)

| Route | Quest | Trường | Trước | Sau | Bằng chứng và quyết định |
|---|---|---|---|---|---|
| ∅ | ∅ | Thông số | in_progress | in_progress | Danh tính, membership và mô tả đã đối chiếu. Hồ sơ tổng quan còn trường chờ nguồn. [partial](https://aqwwiki.wikidot.com/dual-everlasting-blades-of-chaos) |
| ∅ | ∅ | Thông số / Membership | in_progress | in_progress | Thẻ freeplayer trên đúng trang item. [verified](https://aqwwiki.wikidot.com/dual-everlasting-blades-of-chaos) |
| ∅ | ∅ | Thông số / Rarity | in_progress | in_progress | Rarity Awesome Rarity tại trang item. [verified](https://aqwwiki.wikidot.com/dual-everlasting-blades-of-chaos) |
| ∅ | ∅ | Thông số / Availability | in_progress | in_progress | Wiki có tuyến nhận. Cần thử khả năng nhận trực tiếp trên máy chủ. [BLOCKED_LIVE_AVAILABILITY](https://aqwwiki.wikidot.com/reality-shard) |
| ∅ | ∅ | Thông số / Level | in_progress | in_progress | Trang item thiếu Base Level. Cấp nhận quest/shop có bằng chứng được lưu ở tuyến nhận. [BLOCKED_BASE_LEVEL](https://aqwwiki.wikidot.com/dual-everlasting-blades-of-chaos) |
| ∅ | ∅ | Thông số / Mô tả | complete | complete | Kiểm tra mô tả tiếng Việt với Description của đúng biến thể. [verified](https://aqwwiki.wikidot.com/dual-everlasting-blades-of-chaos) |
| ∅ | ∅ | Boost | missing | complete | 60% sát thương lên Chaos [verified](https://aqwwiki.wikidot.com/dual-everlasting-blades-of-chaos) |
| wiki-location | ∅ | Nguyên liệu | in_progress | in_progress | Công thức trực tiếp: Spirit Orb (Misc) ×2000, Crystallized Chaos ×800, Star Fragment ×33, Death's Oversight ×5, Reality Shard ×200. Còn mở: drakath-s-sword-free-player, drakath-armor-permanent, star-fragment, death-s-oversight, reality-shard. [BLOCKED_NESTED_SOURCES](https://aqwwiki.wikidot.com/hero-s-quests) |
| wiki-location | ∅ | Hướng dẫn farm | complete | complete | Mang Drakath’s Sword (Free Player) và Drakath Armor (Permanent) trong túi. Gặp Hero ở /join eternalchaos để làm Eternal Drakath Set. Một lượt nhận cả năm món. Có thể lấy Reality Shard qua What Could Have Been, mỗi lượt nhận 3. [verified_acquisition](https://aqwwiki.wikidot.com/hero-s-quests) |
| wiki-location | reviewed-acquire | Nguyên liệu từng quest | complete | complete | Bảng khớp panel Eternal Drakath Set về số lượng và kiểu phần thưởng. Xem sổ panel để đối chiếu snapshot. [verified](https://aqwwiki.wikidot.com/hero-s-quests) |
| wiki-location | hero-s-quests:eternal-drakath-set | Nguyên liệu từng quest | complete | complete | Bảng khớp panel Eternal Drakath Set về số lượng và kiểu phần thưởng. Xem sổ panel để đối chiếu snapshot. [verified](https://aqwwiki.wikidot.com/hero-s-quests) |
