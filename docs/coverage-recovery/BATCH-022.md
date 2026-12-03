# Batch 022 · Khắc phục missing Farm có chứng cứ

**PARTIAL / QA FAIL** · Đối chiếu ngày 30/11/2026. Phạm vi thực tế gồm 20 thực thể Farm và đủ 298 khóa từ CSV. Có 8 khóa thiếu chuyển complete theo scanner gồm 7 Boost và cây nguyên liệu của Lineage of Devastation. Có bằng chứng N/A cho 5 khóa quest nhận trực tiếp tại Merge, scanner hiện vẫn báo missing. Audit sau ghi **162 complete, 118 in_progress, 12 missing, 6 not_applicable, 0 UNOBSERVED**, không có khóa mới. Baseline checkout khác trạng thái manifest ở 0 khóa. [Sổ bằng chứng](BATCH-022-evidence.csv) · [Audit trước](audits/batch-022-before/baseline/coverage.json) · [Audit sau](audits/batch-022-after/coverage-all.json) · [So sánh batchctl](../../artifacts/qa/batch-022/compare.log)

## Phạm vi và nguồn

- Đã xác nhận checkout và trạng thái Git trước khi sửa. Git HEAD `ebcee9608b1c410ad4f0464516cf4829c570806b`. Có thay đổi sẵn trong generator, dữ liệu Farm và module Ultra. Không commit, push hoặc deploy.
- Đã đọc prompt, SHARED_RULES, MASTER_POLICY, manifest mục 022, toàn bộ CSV 298 dòng và phần tương ứng trong hai guide. Seed nghiên cứu P0 không chứa 20 ID đích. Dùng Farming Guide dòng 462–477, 1354–1435, 2621, 3710, 5271–5466, 5747, 5992, 6458, 6512–6527 và 7493 để đối chiếu. Snapshot local được kiểm hash. Wiki truy cập được qua web. Curl trực tiếp bị lỗi phân giải DNS.
- Bảy Boost được xác nhận từ mô tả/ghi chú khi trang bị. Mười ba nhãn cũ `none` thiếu bằng chứng âm tính được chuyển sang chờ xác minh. Base Level 95 của Lesser Hollowborn Caladbolg được bổ sung. Wiki hiện hành và snapshot của bảy Class chưa nêu Rarity cho đúng variant.
- Hai shop trong Necropolis dùng công thức riêng. Năm route Merge có chứng cứ N/A cho trường quest nhận trực tiếp. Chuỗi Doom Merge giữ bước vũ khí cơ bản, Shadow và Necrotic. Tổng ở tầng shop cộng đầu vào của ba bước và loại vũ khí trung gian đã sản xuất. ShadowScythe cần Dark Spirit Orb ×150 tại tầng Shadow và ×10 ở tầng cơ bản. Guide gốc ghi Dark Energy ở tầng Shadow. Dữ liệu dùng số và tên ở bảng shop hiện hành. [Light Merge](https://aqwwiki.wikidot.com/light-merge) · [Doom Merge (1)](https://aqwwiki.wikidot.com/doom-merge-1)
- Sáu Daily Exercise của Lineage mỗi quest có một đầu vào riêng, giới hạn Daily và phần thưởng ngẫu nhiên. Cây OR và bảng tổng theo lựa chọn. Chưa xác minh toàn bộ chi phí mở khóa hay số lượt đến khi rơi. Quest 5 yêu cầu level 80, và map boss `/join kathooldepths` theo Wiki. Cần đưa map/gate của boss này vào dữ liệu route trong lượt tiếp theo. [Daily Exercise](https://aqwwiki.wikidot.com/dage-the-evil-s-champion-quests) · [God of the Depths Bonus Zone](https://aqwwiki.wikidot.com/god-of-the-depths-bonus-zone)
- 72 quest registry riêng biệt xuất hiện trong 20 ID đã đối chiếu tên panel và số lượng đầu vào với snapshot đúng hash. Đây là phép kiểm chi phí từng lượt. Các mắt xích unlock, alternate và tổng nguyên liệu từ 0 vẫn còn trong sổ. Contract With the Abyss ghi Items Required N/A và có gate Beyond the Portal để vào khu vực. [Kết quả kiểm panel](../../artifacts/qa/batch-022/quest-panel-review.json) · [Nulgath’s Quests](https://aqwwiki.wikidot.com/nulgath-s-quests)
- 20/20 ảnh local khớp danh tính, URL artwork và hash registry, giải mã thành công bằng `sips`. 20/20 ảnh xuất hiện trong trang prerender với cùng SHA-256. Credit và chính sách sử dụng lưu theo hồ sơ asset. Tình trạng render trên trình duyệt thực còn mở. [Sổ ảnh](BATCH-022-image-audit.csv)

## File và kiểm thử

- Nguồn chuẩn `content-sources/farm/source-recovery/batch-022.json` và overlay `scripts/lib/farm-batch022-recovery.mjs` được gọi trong `scripts/build-farm-v2.mjs`. Generator đổi đúng 20 item trong catalog và 6 quest Daily Exercise trong registry. Hai đầu ra Farm trùng từng byte giữa checkout và bản build cô lập. [Diff generator](../../artifacts/qa/batch-022/generated-diff.log)
- Targeted `tests/farm-batch-022.test.mjs` đạt 4/4. `npm run typecheck`, `npm run lint` và `npm run build` cô lập đều đạt. Vite hoàn thành và prerender 1.161 tuyến. `git diff --check` đạt. [Targeted](../../artifacts/qa/batch-022/targeted.log) · [TypeScript](../../artifacts/qa/batch-022/typecheck.log) · [Lint](../../artifacts/qa/batch-022/lint.log) · [Build](../../artifacts/qa/batch-022/build.log)
- Suite liên quan đạt 87/91. Bốn lỗi đã tái hiện trên catalog/registry trước batch trong hai suite tương ứng gồm số inventory 723/696, nguồn `crulon-s-quests:armor-of-zular` chưa đăng ký, độ phủ isolation 696/723 và kiểm số lượng danh tính 700/723. [Suite sau](../../artifacts/qa/batch-022/related.log) · [Hai suite trước](../../artifacts/qa/batch-022/failing-suites-before.log)
- Chromium dừng ở MachPort rendezvous với Permission denied 1100. WebKit abort code 134 lúc mở. QA tổng FAIL. Happy DOM đã qua 20/20 trang trong lần kiểm cuối. [Trình duyệt](../../artifacts/qa/batch-022/browser.log) · [Happy DOM](../../artifacts/qa/batch-022/dom-smoke-verified.log)

## Trạng thái từng ID

| ID | Trạng thái | Kiểm tra còn mở theo audit | Kết quả đối chiếu |
| --- | --- | ---: | --- |
| `legion-revenant-class` | PARTIAL | 7 | Legion Fealty 4 thuộc tuyến Quest. Rarity và nguồn chứng minh Boost âm tính còn thiếu. [Wiki](https://aqwwiki.wikidot.com/legion-revenant-class) |
| `legion-undead-spawn` | PARTIAL | 6 | Boost sát thương mọi quái 15%. Đã trích nguyên liệu Let it Burn, phần thưởng chọn và gate. [Wiki](https://aqwwiki.wikidot.com/legion-undead-spawn) |
| `lesser-hollowborn-caladbolg` | PARTIAL | 5 | Boost sát thương mọi quái 45%, Base Level 95. Còn Membership và điều kiện Altar. [Wiki](https://aqwwiki.wikidot.com/lesser-hollowborn-caladbolg) |
| `lich-class` | PARTIAL | 7 | Lich Class là Quest. Rarity và nguồn chứng minh Boost âm tính còn thiếu. [Wiki](https://aqwwiki.wikidot.com/lich-class) |
| `lightcaster-class` | PARTIAL | 7 | LightCaster Class là Quest. Rarity, Membership và nguồn chứng minh Boost âm tính còn thiếu. [Wiki](https://aqwwiki.wikidot.com/lightcaster-class) |
| `lineage-of-devastation` | PARTIAL | 6 | Đã sửa 6 nhánh Daily độc lập, thu một vật phẩm mỗi lượt và thưởng ngẫu nhiên. Còn đường mở Legion Promotion, map/gate của God of the Depths và nguồn Boost. [Wiki](https://aqwwiki.wikidot.com/lineage-of-devastation) |
| `locks-of-the-doomlord` | PARTIAL | 7 | Boost 15% sát thương mọi quái, 25% mỗi CP, EXP, Gold, Reputation. Contract With the Abyss có chứng cứ N/A cho chi phí, scanner còn pending. [Wiki](https://aqwwiki.wikidot.com/locks-of-the-doomlord) |
| `lord-of-order-quest` | PARTIAL | 7 | The Final Challenge thuộc variant Quest. Rarity và nguồn chứng minh Boost âm tính còn thiếu. [Wiki](https://aqwwiki.wikidot.com/lord-of-order-quest) |
| `mace-of-destiny` | PARTIAL | 8 | Light Merge tại Artix. Có chứng cứ N/A cho quest nhận trực tiếp. Chưa mở rộng các nguồn phụ. [Wiki](https://aqwwiki.wikidot.com/mace-of-destiny) |
| `malgor-s-shadowflame-blade` | PARTIAL | 2 | Boost sát thương mọi quái 51%, Base Level 95. Còn rà role của Your Hero và nguồn từng nhánh. [Wiki](https://aqwwiki.wikidot.com/malgor-s-shadowflame-blade) |
| `martial-artist-class` | PARTIAL | 6 | Shop Haku Village 0 AC. Rarity, nguồn Boost và điều kiện mở shop còn cần xác nhận đầy đủ. [Wiki](https://aqwwiki.wikidot.com/martial-artist-class) |
| `miraculous-orb-of-divination` | PARTIAL | 6 | Boost 25% mỗi CP, EXP, Gold, Reputation. Đã đối chiếu Worlds Core Merge, còn nguồn phụ/gates. [Wiki](https://aqwwiki.wikidot.com/miraculous-orb-of-divination) |
| `mystical-devotee-of-mana` | PARTIAL | 6 | Boost 40% sát thương Elemental. Đã đối chiếu Worlds Core Merge, còn nguồn phụ/gates. [Wiki](https://aqwwiki.wikidot.com/mystical-devotee-of-mana) |
| `mythic-elemental-warrior-class` | PARTIAL | 6 | Book of Lore 0 AC là variant từ gói Upgrade Bonus. Rarity, nguồn Boost và quy tắc gói hiện hành còn thiếu. [Wiki](https://aqwwiki.wikidot.com/mythic-elemental-warrior-class) |
| `naval-commander-class` | PARTIAL | 6 | Bản shop Naval Commander Chest 0 AC. Rarity, nguồn Boost và quyền mở chest còn thiếu. [Wiki](https://aqwwiki.wikidot.com/naval-commander-class) |
| `necrotic-blade-of-the-underworld` | PARTIAL | 6 | Boost 51% sát thương mọi quái và 25% Gold. Quest Calamitus đã đối chiếu đầu vào; còn nhánh phụ và Membership. [Wiki](https://aqwwiki.wikidot.com/necrotic-blade-of-the-underworld) |
| `necrotic-bow-of-the-shadow` | PARTIAL | 8 | Ba bước Doom Merge. Có chứng cứ N/A cho quest nhận trực tiếp. Còn nguồn phụ và Boost. [Wiki](https://aqwwiki.wikidot.com/necrotic-bow-of-the-shadow) |
| `necrotic-broadsword-of-bane` | PARTIAL | 8 | Ba bước Doom Merge, Corrupt Spirit Orb ×2 cho hai bước. Có chứng cứ N/A cho quest nhận trực tiếp. [Wiki](https://aqwwiki.wikidot.com/necrotic-broadsword-of-bane) |
| `necrotic-daggers-of-destruction` | PARTIAL | 8 | Ba bước Doom Merge, Dark Spirit Orb ×50. Có chứng cứ N/A cho quest nhận trực tiếp. [Wiki](https://aqwwiki.wikidot.com/necrotic-daggers-of-destruction) |
| `necrotic-scythe-of-scourge` | PARTIAL | 8 | Ba bước Doom Merge, Dark Spirit Orb ×160. Có chứng cứ N/A cho quest nhận trực tiếp. [Wiki](https://aqwwiki.wikidot.com/necrotic-scythe-of-scourge) |

## Khóa trước và sau

Cột gốc lấy từ CSV. Cột trước và sau lấy từ cùng scanner. URL nguồn, giá trị cũ/mới, snapshot và nguyên nhân theo từng dòng nằm trong [sổ bằng chứng](BATCH-022-evidence.csv).

<details>
<summary>legion-revenant-class · 26 khóa</summary>

| Route | Quest | Trường | Gốc | Trước | Sau |
| --- | --- | --- | --- | --- | --- |
| — | — | Thông số | in_progress | in_progress | in_progress |
| — | — | Thông số / Membership | in_progress | in_progress | in_progress |
| — | — | Thông số / Rarity | missing | missing | missing |
| — | — | Thông số / Availability | in_progress | in_progress | in_progress |
| — | — | Thông số / Level | in_progress | in_progress | in_progress |
| — | — | Thông số / Mô tả | complete | complete | complete |
| — | — | Boost | not_applicable | not_applicable | in_progress |
| `wiki-location` | — | Nguyên liệu | in_progress | in_progress | in_progress |
| `wiki-location` | — | Hướng dẫn farm | complete | complete | complete |
| `wiki-location` | `legion-fealty-1` | Nguyên liệu từng quest | complete | complete | complete |
| `wiki-location` | `legion-fealty-2` | Nguyên liệu từng quest | complete | complete | complete |
| `wiki-location` | `legion-fealty-3` | Nguyên liệu từng quest | complete | complete | complete |
| `wiki-location` | `legion-fealty-4` | Nguyên liệu từng quest | complete | complete | complete |
| `wiki-location` | `legion-revenant-s-quests:legion-fealty-1` | Nguyên liệu từng quest | complete | complete | complete |
| `wiki-location` | `legion-revenant-s-quests:legion-fealty-2` | Nguyên liệu từng quest | complete | complete | complete |
| `wiki-location` | `legion-revenant-s-quests:legion-fealty-3` | Nguyên liệu từng quest | complete | complete | complete |
| `wiki-location` | `legion-revenant-s-quests:legion-fealty-4` | Nguyên liệu từng quest | complete | complete | complete |
| `wiki-location` | `calamitus-quests:training-with-dage` | Nguyên liệu từng quest | complete | complete | complete |
| `wiki-location` | `calamitus-quests:darkness-for-darkness-sake` | Nguyên liệu từng quest | complete | complete | complete |
| `wiki-location` | `calamitus-quests:power-of-the-undead-legion` | Nguyên liệu từng quest | complete | complete | complete |
| `wiki-location` | `dage-the-evil-s-quests:undead-champion-initiation` | Nguyên liệu từng quest | complete | complete | complete |
| `wiki-location` | `dage-the-evil-s-quests:mourn-the-soldiers` | Nguyên liệu từng quest | complete | complete | complete |
| `wiki-location` | `dage-the-evil-s-quests:understanding-undead-champions` | Nguyên liệu từng quest | complete | complete | complete |
| `wiki-location` | `dage-the-evil-s-quests:player-vs-power` | Nguyên liệu từng quest | complete | complete | complete |
| `wiki-location` | `dage-the-evil-s-quests:fail-to-the-king` | Nguyên liệu từng quest | complete | complete | complete |
| `wiki-location` | `calamitus-quests:dage-lord-of-the-undead-legion` | Nguyên liệu từng quest | complete | complete | complete |

</details>

<details>
<summary>legion-undead-spawn · 10 khóa</summary>

| Route | Quest | Trường | Gốc | Trước | Sau |
| --- | --- | --- | --- | --- | --- |
| — | — | Thông số | in_progress | in_progress | in_progress |
| — | — | Thông số / Membership | in_progress | in_progress | in_progress |
| — | — | Thông số / Rarity | in_progress | in_progress | in_progress |
| — | — | Thông số / Availability | in_progress | in_progress | in_progress |
| — | — | Thông số / Level | in_progress | in_progress | in_progress |
| — | — | Thông số / Mô tả | complete | complete | complete |
| — | — | Boost | missing | missing | complete |
| `wiki-location` | — | Nguyên liệu | in_progress | in_progress | in_progress |
| `wiki-location` | — | Hướng dẫn farm | complete | complete | complete |
| `wiki-location` | `legion-bonfire-s-quest:let-it-burn` | Nguyên liệu từng quest | complete | complete | complete |

</details>

<details>
<summary>lesser-hollowborn-caladbolg · 10 khóa</summary>

| Route | Quest | Trường | Gốc | Trước | Sau |
| --- | --- | --- | --- | --- | --- |
| — | — | Thông số | in_progress | in_progress | in_progress |
| — | — | Thông số / Membership | in_progress | in_progress | in_progress |
| — | — | Thông số / Rarity | in_progress | in_progress | in_progress |
| — | — | Thông số / Availability | in_progress | in_progress | in_progress |
| — | — | Thông số / Level | in_progress | in_progress | complete |
| — | — | Thông số / Mô tả | complete | complete | complete |
| — | — | Boost | missing | missing | complete |
| `wiki-location` | — | Nguyên liệu | in_progress | in_progress | in_progress |
| `wiki-location` | — | Hướng dẫn farm | complete | complete | complete |
| `wiki-location` | `altar-of-the-hollowborn-caladbolg-s-quests:how-much-for-one-rib` | Nguyên liệu từng quest | complete | complete | complete |

</details>

<details>
<summary>lich-class · 11 khóa</summary>

| Route | Quest | Trường | Gốc | Trước | Sau |
| --- | --- | --- | --- | --- | --- |
| — | — | Thông số | in_progress | in_progress | in_progress |
| — | — | Thông số / Membership | in_progress | in_progress | in_progress |
| — | — | Thông số / Rarity | missing | missing | missing |
| — | — | Thông số / Availability | in_progress | in_progress | in_progress |
| — | — | Thông số / Level | in_progress | in_progress | in_progress |
| — | — | Thông số / Mô tả | complete | complete | complete |
| — | — | Boost | not_applicable | not_applicable | in_progress |
| `wiki-location` | — | Nguyên liệu | in_progress | in_progress | in_progress |
| `wiki-location` | — | Hướng dẫn farm | complete | complete | complete |
| `wiki-location` | `reviewed-acquire` | Nguyên liệu từng quest | complete | complete | complete |
| `wiki-location` | `grimskull-noxus-quests:lich-class` | Nguyên liệu từng quest | complete | complete | complete |

</details>

<details>
<summary>lightcaster-class · 28 khóa</summary>

| Route | Quest | Trường | Gốc | Trước | Sau |
| --- | --- | --- | --- | --- | --- |
| — | — | Thông số | in_progress | in_progress | in_progress |
| — | — | Thông số / Membership | in_progress | in_progress | in_progress |
| — | — | Thông số / Rarity | missing | missing | missing |
| — | — | Thông số / Availability | in_progress | in_progress | in_progress |
| — | — | Thông số / Level | in_progress | in_progress | in_progress |
| — | — | Thông số / Mô tả | complete | complete | complete |
| — | — | Boost | not_applicable | not_applicable | in_progress |
| `wiki-location` | — | Nguyên liệu | in_progress | in_progress | in_progress |
| `wiki-location` | — | Hướng dẫn farm | complete | complete | complete |
| `wiki-location` | `reviewed-acquire` | Nguyên liệu từng quest | complete | complete | complete |
| `wiki-location` | `aranx-s-quests:summon-help` | Nguyên liệu từng quest | complete | complete | complete |
| `wiki-location` | `aranx-s-quests:power-up` | Nguyên liệu từng quest | complete | complete | complete |
| `wiki-location` | `aranx-s-quests:the-final-spell-fragment` | Nguyên liệu từng quest | complete | complete | complete |
| `wiki-location` | `aranx-s-quests:find-the-map` | Nguyên liệu từng quest | complete | complete | complete |
| `wiki-location` | `aranx-s-quests:reveal-the-portal` | Nguyên liệu từng quest | complete | complete | complete |
| `wiki-location` | `aranx-s-quests:investigate-the-ruins` | Nguyên liệu từng quest | complete | complete | complete |
| `wiki-location` | `aranx-s-quests:take-out-the-knights` | Nguyên liệu từng quest | complete | complete | complete |
| `wiki-location` | `aranx-s-quests:find-the-clues` | Nguyên liệu từng quest | complete | complete | complete |
| `wiki-location` | `aranx-s-quests:recover-the-cage-key` | Nguyên liệu từng quest | complete | complete | complete |
| `wiki-location` | `aranx-s-quests:protect-them` | Nguyên liệu từng quest | complete | complete | complete |
| `wiki-location` | `aranx-s-quests:break-the-spell` | Nguyên liệu từng quest | complete | complete | complete |
| `wiki-location` | `aranx-s-quests:open-the-cage` | Nguyên liệu từng quest | complete | complete | complete |
| `wiki-location` | `aranx-s-quests:defeat-the-infernal-warlord` | Nguyên liệu từng quest | complete | complete | complete |
| `wiki-location` | `aranx-s-quests:celestial-realm-at-war` | Nguyên liệu từng quest | complete | complete | complete |
| `wiki-location` | `aranx-s-quests:guardian-of-spirits-blade` | Nguyên liệu từng quest | complete | complete | complete |
| `wiki-location` | `aranx-s-quests:avatar-of-death-s-scythe` | Nguyên liệu từng quest | complete | complete | complete |
| `wiki-location` | `aranx-s-quests:spear-of-time` | Nguyên liệu từng quest | complete | complete | complete |
| `wiki-location` | `aranx-s-quests:lightcaster-class` | Nguyên liệu từng quest | complete | complete | complete |

</details>

<details>
<summary>lineage-of-devastation · 15 khóa</summary>

| Route | Quest | Trường | Gốc | Trước | Sau |
| --- | --- | --- | --- | --- | --- |
| — | — | Thông số | in_progress | in_progress | in_progress |
| — | — | Thông số / Membership | in_progress | in_progress | in_progress |
| — | — | Thông số / Rarity | in_progress | in_progress | in_progress |
| — | — | Thông số / Availability | in_progress | in_progress | in_progress |
| — | — | Thông số / Level | in_progress | in_progress | in_progress |
| — | — | Thông số / Mô tả | complete | complete | complete |
| — | — | Boost | not_applicable | not_applicable | in_progress |
| `wiki-reviewed-quest` | — | Nguyên liệu | missing | missing | complete |
| `wiki-reviewed-quest` | — | Hướng dẫn farm | in_progress | in_progress | complete |
| `wiki-reviewed-quest` | `dage-the-evil-s-champion-quests:daily-exercise-1-ultra-aeacus` | Nguyên liệu từng quest | in_progress | in_progress | complete |
| `wiki-reviewed-quest` | `dage-the-evil-s-champion-quests:daily-exercise-2-legion-lich-lord` | Nguyên liệu từng quest | in_progress | in_progress | complete |
| `wiki-reviewed-quest` | `dage-the-evil-s-champion-quests:daily-exercise-3-the-beast` | Nguyên liệu từng quest | in_progress | in_progress | complete |
| `wiki-reviewed-quest` | `dage-the-evil-s-champion-quests:daily-exercise-4-devastator-deimos` | Nguyên liệu từng quest | in_progress | in_progress | complete |
| `wiki-reviewed-quest` | `dage-the-evil-s-champion-quests:daily-exercise-5-god-of-the-depths` | Nguyên liệu từng quest | in_progress | in_progress | complete |
| `wiki-reviewed-quest` | `dage-the-evil-s-champion-quests:daily-exercise-6-dage-the-dark-lord` | Nguyên liệu từng quest | in_progress | in_progress | complete |

</details>

<details>
<summary>locks-of-the-doomlord · 11 khóa</summary>

| Route | Quest | Trường | Gốc | Trước | Sau |
| --- | --- | --- | --- | --- | --- |
| — | — | Thông số | in_progress | in_progress | in_progress |
| — | — | Thông số / Membership | in_progress | in_progress | in_progress |
| — | — | Thông số / Rarity | in_progress | in_progress | in_progress |
| — | — | Thông số / Availability | in_progress | in_progress | in_progress |
| — | — | Thông số / Level | in_progress | in_progress | in_progress |
| — | — | Thông số / Mô tả | complete | complete | complete |
| — | — | Boost | missing | missing | complete |
| `wiki-location` | — | Nguyên liệu | in_progress | in_progress | in_progress |
| `wiki-location` | — | Hướng dẫn farm | complete | complete | complete |
| `wiki-location` | `nulgath-s-quests:contract-with-the-abyss` | Nguyên liệu từng quest | in_progress | in_progress | in_progress |
| `wiki-location` | `oblivion-s-quests:nulgath-demands-work` | Nguyên liệu từng quest | complete | complete | complete |

</details>

<details>
<summary>lord-of-order-quest · 20 khóa</summary>

| Route | Quest | Trường | Gốc | Trước | Sau |
| --- | --- | --- | --- | --- | --- |
| — | — | Thông số | in_progress | in_progress | in_progress |
| — | — | Thông số / Membership | in_progress | in_progress | in_progress |
| — | — | Thông số / Rarity | missing | missing | missing |
| — | — | Thông số / Availability | in_progress | in_progress | in_progress |
| — | — | Thông số / Level | in_progress | in_progress | in_progress |
| — | — | Thông số / Mô tả | complete | complete | complete |
| — | — | Boost | not_applicable | not_applicable | in_progress |
| `wiki-location` | — | Nguyên liệu | in_progress | in_progress | in_progress |
| `wiki-location` | — | Hướng dẫn farm | complete | complete | complete |
| `wiki-location` | `reviewed-acquire` | Nguyên liệu từng quest | complete | complete | complete |
| `wiki-location` | `mirror-drakath-s-quests:heart-of-servitude` | Nguyên liệu từng quest | complete | complete | complete |
| `wiki-location` | `mirror-drakath-s-quests:spirit-of-justice` | Nguyên liệu từng quest | complete | complete | complete |
| `wiki-location` | `mirror-drakath-s-quests:purification-of-chaos` | Nguyên liệu từng quest | complete | complete | complete |
| `wiki-location` | `mirror-drakath-s-quests:steadfast-will` | Nguyên liệu từng quest | complete | complete | complete |
| `wiki-location` | `mirror-drakath-s-quests:strike-of-order` | Nguyên liệu từng quest | complete | complete | complete |
| `wiki-location` | `mirror-drakath-s-quests:harmony` | Nguyên liệu từng quest | complete | complete | complete |
| `wiki-location` | `mirror-drakath-s-quests:ordinance` | Nguyên liệu từng quest | complete | complete | complete |
| `wiki-location` | `mirror-drakath-s-quests:axiom` | Nguyên liệu từng quest | complete | complete | complete |
| `wiki-location` | `mirror-drakath-s-quests:blessing-of-order` | Nguyên liệu từng quest | complete | complete | complete |
| `wiki-location` | `mirror-drakath-s-quests:the-final-challenge` | Nguyên liệu từng quest | complete | complete | complete |

</details>

<details>
<summary>mace-of-destiny · 10 khóa</summary>

| Route | Quest | Trường | Gốc | Trước | Sau |
| --- | --- | --- | --- | --- | --- |
| — | — | Thông số | in_progress | in_progress | in_progress |
| — | — | Thông số / Membership | in_progress | in_progress | in_progress |
| — | — | Thông số / Rarity | in_progress | in_progress | in_progress |
| — | — | Thông số / Availability | in_progress | in_progress | in_progress |
| — | — | Thông số / Level | in_progress | in_progress | in_progress |
| — | — | Thông số / Mô tả | complete | complete | complete |
| — | — | Boost | not_applicable | not_applicable | in_progress |
| `wiki-location` | — | Nguyên liệu | in_progress | in_progress | in_progress |
| `wiki-location` | — | Hướng dẫn farm | complete | complete | complete |
| `wiki-location` | — | Nguyên liệu từng quest | missing | missing | missing |

</details>

<details>
<summary>malgor-s-shadowflame-blade · 30 khóa</summary>

| Route | Quest | Trường | Gốc | Trước | Sau |
| --- | --- | --- | --- | --- | --- |
| — | — | Thông số | in_progress | in_progress | complete |
| — | — | Thông số / Membership | complete | complete | complete |
| — | — | Thông số / Rarity | complete | complete | complete |
| — | — | Thông số / Availability | in_progress | in_progress | in_progress |
| — | — | Thông số / Level | complete | complete | complete |
| — | — | Thông số / Mô tả | complete | complete | complete |
| — | — | Boost | missing | missing | complete |
| `merge-1` | — | Nguyên liệu | in_progress | in_progress | in_progress |
| `merge-1` | — | Hướng dẫn farm | complete | complete | complete |
| `merge-1` | `tara-s-quests:lies-in-peace` | Nguyên liệu từng quest | complete | complete | complete |
| `merge-1` | `tara-s-quests:there-was-an-attempt` | Nguyên liệu từng quest | complete | complete | complete |
| `merge-1` | `tara-s-quests:scared-straight` | Nguyên liệu từng quest | complete | complete | complete |
| `merge-1` | `tara-s-quests:making-waves` | Nguyên liệu từng quest | complete | complete | complete |
| `merge-1` | `tara-s-quests:in-circles` | Nguyên liệu từng quest | complete | complete | complete |
| `merge-1` | `tara-s-quests:nameless-remnants` | Nguyên liệu từng quest | complete | complete | complete |
| `merge-1` | `tara-s-quests:dreams-unborn` | Nguyên liệu từng quest | complete | complete | complete |
| `merge-1` | `tara-s-quests:innocent-crafts` | Nguyên liệu từng quest | complete | complete | complete |
| `merge-1` | `tara-s-quests:cold-bedrock` | Nguyên liệu từng quest | complete | complete | complete |
| `merge-1` | `tara-s-quests:rippling-heartbeat` | Nguyên liệu từng quest | complete | complete | complete |
| `merge-1` | `tara-s-quests:stunted-growth` | Nguyên liệu từng quest | complete | complete | complete |
| `merge-1` | `tara-s-quests:tossing-and-turning` | Nguyên liệu từng quest | complete | complete | complete |
| `merge-1` | `tara-s-quests:dark-intruder` | Nguyên liệu từng quest | complete | complete | complete |
| `merge-1` | `tara-s-quests:doggy-paddle` | Nguyên liệu từng quest | complete | complete | complete |
| `merge-1` | `tara-s-quests:amethyst-memories` | Nguyên liệu từng quest | complete | complete | complete |
| `merge-1` | `tara-s-quests:crawling-darkness` | Nguyên liệu từng quest | complete | complete | complete |
| `merge-1` | `tara-s-quests:raised-veins` | Nguyên liệu từng quest | complete | complete | complete |
| `merge-1` | `tara-s-quests:in-the-eye` | Nguyên liệu từng quest | complete | complete | complete |
| `merge-1` | `tara-s-quests:cognitive-dissonance` | Nguyên liệu từng quest | complete | complete | complete |
| `merge-1` | `tara-s-quests:your-hero` | Nguyên liệu từng quest | complete | complete | complete |
| `merge-1` | `vohu-s-quests:malgor-the-first-speaker` | Nguyên liệu từng quest | complete | complete | complete |

</details>

<details>
<summary>martial-artist-class · 10 khóa</summary>

| Route | Quest | Trường | Gốc | Trước | Sau |
| --- | --- | --- | --- | --- | --- |
| — | — | Thông số | in_progress | in_progress | in_progress |
| — | — | Thông số / Membership | in_progress | in_progress | in_progress |
| — | — | Thông số / Rarity | missing | missing | missing |
| — | — | Thông số / Availability | in_progress | in_progress | in_progress |
| — | — | Thông số / Level | in_progress | in_progress | in_progress |
| — | — | Thông số / Mô tả | complete | complete | complete |
| — | — | Boost | not_applicable | not_applicable | in_progress |
| `wiki-location` | — | Nguyên liệu | not_applicable | not_applicable | not_applicable |
| `wiki-location` | — | Hướng dẫn farm | complete | complete | complete |
| `wiki-location` | — | Nguyên liệu từng quest | not_applicable | not_applicable | not_applicable |

</details>

<details>
<summary>miraculous-orb-of-divination · 19 khóa</summary>

| Route | Quest | Trường | Gốc | Trước | Sau |
| --- | --- | --- | --- | --- | --- |
| — | — | Thông số | in_progress | in_progress | in_progress |
| — | — | Thông số / Membership | in_progress | in_progress | in_progress |
| — | — | Thông số / Rarity | in_progress | in_progress | in_progress |
| — | — | Thông số / Availability | in_progress | in_progress | in_progress |
| — | — | Thông số / Level | in_progress | in_progress | in_progress |
| — | — | Thông số / Mô tả | complete | complete | complete |
| — | — | Boost | missing | missing | complete |
| `wiki-location` | — | Nguyên liệu | in_progress | in_progress | in_progress |
| `wiki-location` | — | Hướng dẫn farm | complete | complete | complete |
| `wiki-location` | `tara-s-quests:lies-in-peace` | Nguyên liệu từng quest | complete | complete | complete |
| `wiki-location` | `tara-s-quests:there-was-an-attempt` | Nguyên liệu từng quest | complete | complete | complete |
| `wiki-location` | `tara-s-quests:scared-straight` | Nguyên liệu từng quest | complete | complete | complete |
| `wiki-location` | `tara-s-quests:making-waves` | Nguyên liệu từng quest | complete | complete | complete |
| `wiki-location` | `tara-s-quests:in-circles` | Nguyên liệu từng quest | complete | complete | complete |
| `wiki-location` | `tara-s-quests:nameless-remnants` | Nguyên liệu từng quest | complete | complete | complete |
| `wiki-location` | `tara-s-quests:dreams-unborn` | Nguyên liệu từng quest | complete | complete | complete |
| `wiki-location` | `tara-s-quests:innocent-crafts` | Nguyên liệu từng quest | complete | complete | complete |
| `wiki-location` | `tara-s-quests:cold-bedrock` | Nguyên liệu từng quest | complete | complete | complete |
| `wiki-location` | `tara-s-quests:rippling-heartbeat` | Nguyên liệu từng quest | complete | complete | complete |

</details>

<details>
<summary>mystical-devotee-of-mana · 19 khóa</summary>

| Route | Quest | Trường | Gốc | Trước | Sau |
| --- | --- | --- | --- | --- | --- |
| — | — | Thông số | in_progress | in_progress | in_progress |
| — | — | Thông số / Membership | in_progress | in_progress | in_progress |
| — | — | Thông số / Rarity | in_progress | in_progress | in_progress |
| — | — | Thông số / Availability | in_progress | in_progress | in_progress |
| — | — | Thông số / Level | in_progress | in_progress | in_progress |
| — | — | Thông số / Mô tả | complete | complete | complete |
| — | — | Boost | missing | missing | complete |
| `wiki-location` | — | Nguyên liệu | in_progress | in_progress | in_progress |
| `wiki-location` | — | Hướng dẫn farm | complete | complete | complete |
| `wiki-location` | `tara-s-quests:lies-in-peace` | Nguyên liệu từng quest | complete | complete | complete |
| `wiki-location` | `tara-s-quests:there-was-an-attempt` | Nguyên liệu từng quest | complete | complete | complete |
| `wiki-location` | `tara-s-quests:scared-straight` | Nguyên liệu từng quest | complete | complete | complete |
| `wiki-location` | `tara-s-quests:making-waves` | Nguyên liệu từng quest | complete | complete | complete |
| `wiki-location` | `tara-s-quests:in-circles` | Nguyên liệu từng quest | complete | complete | complete |
| `wiki-location` | `tara-s-quests:nameless-remnants` | Nguyên liệu từng quest | complete | complete | complete |
| `wiki-location` | `tara-s-quests:dreams-unborn` | Nguyên liệu từng quest | complete | complete | complete |
| `wiki-location` | `tara-s-quests:innocent-crafts` | Nguyên liệu từng quest | complete | complete | complete |
| `wiki-location` | `tara-s-quests:cold-bedrock` | Nguyên liệu từng quest | complete | complete | complete |
| `wiki-location` | `tara-s-quests:rippling-heartbeat` | Nguyên liệu từng quest | complete | complete | complete |

</details>

<details>
<summary>mythic-elemental-warrior-class · 10 khóa</summary>

| Route | Quest | Trường | Gốc | Trước | Sau |
| --- | --- | --- | --- | --- | --- |
| — | — | Thông số | in_progress | in_progress | in_progress |
| — | — | Thông số / Membership | in_progress | in_progress | in_progress |
| — | — | Thông số / Rarity | missing | missing | missing |
| — | — | Thông số / Availability | in_progress | in_progress | in_progress |
| — | — | Thông số / Level | in_progress | in_progress | in_progress |
| — | — | Thông số / Mô tả | complete | complete | complete |
| — | — | Boost | not_applicable | not_applicable | in_progress |
| `wiki-location` | — | Nguyên liệu | not_applicable | not_applicable | not_applicable |
| `wiki-location` | — | Hướng dẫn farm | complete | complete | complete |
| `wiki-location` | — | Nguyên liệu từng quest | not_applicable | not_applicable | not_applicable |

</details>

<details>
<summary>naval-commander-class · 10 khóa</summary>

| Route | Quest | Trường | Gốc | Trước | Sau |
| --- | --- | --- | --- | --- | --- |
| — | — | Thông số | in_progress | in_progress | in_progress |
| — | — | Thông số / Membership | in_progress | in_progress | in_progress |
| — | — | Thông số / Rarity | missing | missing | missing |
| — | — | Thông số / Availability | in_progress | in_progress | in_progress |
| — | — | Thông số / Level | in_progress | in_progress | in_progress |
| — | — | Thông số / Mô tả | complete | complete | complete |
| — | — | Boost | not_applicable | not_applicable | in_progress |
| `wiki-location` | — | Nguyên liệu | not_applicable | not_applicable | not_applicable |
| `wiki-location` | — | Hướng dẫn farm | complete | complete | complete |
| `wiki-location` | — | Nguyên liệu từng quest | not_applicable | not_applicable | not_applicable |

</details>

<details>
<summary>necrotic-blade-of-the-underworld · 19 khóa</summary>

| Route | Quest | Trường | Gốc | Trước | Sau |
| --- | --- | --- | --- | --- | --- |
| — | — | Thông số | in_progress | in_progress | in_progress |
| — | — | Thông số / Membership | in_progress | in_progress | in_progress |
| — | — | Thông số / Rarity | in_progress | in_progress | in_progress |
| — | — | Thông số / Availability | in_progress | in_progress | in_progress |
| — | — | Thông số / Level | in_progress | in_progress | in_progress |
| — | — | Thông số / Mô tả | complete | complete | complete |
| — | — | Boost | missing | missing | complete |
| `wiki-location` | — | Nguyên liệu | in_progress | in_progress | in_progress |
| `wiki-location` | — | Hướng dẫn farm | complete | complete | complete |
| `wiki-location` | `reviewed-acquire` | Nguyên liệu từng quest | complete | complete | complete |
| `wiki-location` | `calamitus-quests:training-with-dage` | Nguyên liệu từng quest | complete | complete | complete |
| `wiki-location` | `calamitus-quests:darkness-for-darkness-sake` | Nguyên liệu từng quest | complete | complete | complete |
| `wiki-location` | `calamitus-quests:power-of-the-undead-legion` | Nguyên liệu từng quest | complete | complete | complete |
| `wiki-location` | `dage-the-evil-s-quests:undead-champion-initiation` | Nguyên liệu từng quest | complete | complete | complete |
| `wiki-location` | `dage-the-evil-s-quests:mourn-the-soldiers` | Nguyên liệu từng quest | complete | complete | complete |
| `wiki-location` | `dage-the-evil-s-quests:understanding-undead-champions` | Nguyên liệu từng quest | complete | complete | complete |
| `wiki-location` | `dage-the-evil-s-quests:player-vs-power` | Nguyên liệu từng quest | complete | complete | complete |
| `wiki-location` | `dage-the-evil-s-quests:fail-to-the-king` | Nguyên liệu từng quest | complete | complete | complete |
| `wiki-location` | `calamitus-quests:necrotic-sword-of-the-underworld` | Nguyên liệu từng quest | complete | complete | complete |

</details>

<details>
<summary>necrotic-bow-of-the-shadow · 10 khóa</summary>

| Route | Quest | Trường | Gốc | Trước | Sau |
| --- | --- | --- | --- | --- | --- |
| — | — | Thông số | in_progress | in_progress | in_progress |
| — | — | Thông số / Membership | in_progress | in_progress | in_progress |
| — | — | Thông số / Rarity | in_progress | in_progress | in_progress |
| — | — | Thông số / Availability | in_progress | in_progress | in_progress |
| — | — | Thông số / Level | in_progress | in_progress | in_progress |
| — | — | Thông số / Mô tả | complete | complete | complete |
| — | — | Boost | not_applicable | not_applicable | in_progress |
| `wiki-location` | — | Nguyên liệu | in_progress | in_progress | in_progress |
| `wiki-location` | — | Hướng dẫn farm | complete | complete | complete |
| `wiki-location` | — | Nguyên liệu từng quest | missing | missing | missing |

</details>

<details>
<summary>necrotic-broadsword-of-bane · 10 khóa</summary>

| Route | Quest | Trường | Gốc | Trước | Sau |
| --- | --- | --- | --- | --- | --- |
| — | — | Thông số | in_progress | in_progress | in_progress |
| — | — | Thông số / Membership | in_progress | in_progress | in_progress |
| — | — | Thông số / Rarity | in_progress | in_progress | in_progress |
| — | — | Thông số / Availability | in_progress | in_progress | in_progress |
| — | — | Thông số / Level | in_progress | in_progress | in_progress |
| — | — | Thông số / Mô tả | complete | complete | complete |
| — | — | Boost | not_applicable | not_applicable | in_progress |
| `wiki-location` | — | Nguyên liệu | in_progress | in_progress | in_progress |
| `wiki-location` | — | Hướng dẫn farm | complete | complete | complete |
| `wiki-location` | — | Nguyên liệu từng quest | missing | missing | missing |

</details>

<details>
<summary>necrotic-daggers-of-destruction · 10 khóa</summary>

| Route | Quest | Trường | Gốc | Trước | Sau |
| --- | --- | --- | --- | --- | --- |
| — | — | Thông số | in_progress | in_progress | in_progress |
| — | — | Thông số / Membership | in_progress | in_progress | in_progress |
| — | — | Thông số / Rarity | in_progress | in_progress | in_progress |
| — | — | Thông số / Availability | in_progress | in_progress | in_progress |
| — | — | Thông số / Level | in_progress | in_progress | in_progress |
| — | — | Thông số / Mô tả | complete | complete | complete |
| — | — | Boost | not_applicable | not_applicable | in_progress |
| `wiki-location` | — | Nguyên liệu | in_progress | in_progress | in_progress |
| `wiki-location` | — | Hướng dẫn farm | complete | complete | complete |
| `wiki-location` | — | Nguyên liệu từng quest | missing | missing | missing |

</details>

<details>
<summary>necrotic-scythe-of-scourge · 10 khóa</summary>

| Route | Quest | Trường | Gốc | Trước | Sau |
| --- | --- | --- | --- | --- | --- |
| — | — | Thông số | in_progress | in_progress | in_progress |
| — | — | Thông số / Membership | in_progress | in_progress | in_progress |
| — | — | Thông số / Rarity | in_progress | in_progress | in_progress |
| — | — | Thông số / Availability | in_progress | in_progress | in_progress |
| — | — | Thông số / Level | in_progress | in_progress | in_progress |
| — | — | Thông số / Mô tả | complete | complete | complete |
| — | — | Boost | not_applicable | not_applicable | in_progress |
| `wiki-location` | — | Nguyên liệu | in_progress | in_progress | in_progress |
| `wiki-location` | — | Hướng dẫn farm | complete | complete | complete |
| `wiki-location` | — | Nguyên liệu từng quest | missing | missing | missing |

</details>

## Việc còn lại

- Xác minh 7 Rarity Class, 13 trường Boost chờ nguồn, 18 Base Level và 20 Availability trong client. Rà Membership theo từng biến thể, các gate sở hữu, nguồn farm và tổng vật liệu cho 16 route còn in_progress.
- Đối chiếu scanner với năm route Merge có chứng cứ N/A và một quest ghi Items Required N/A. Cần kiểm thử có regression trước khi chỉnh scanner. Script scanner ở ngoài repo. Còn QA trình duyệt và bốn lỗi baseline.
- Checkpoint ghi `PARTIAL / FAIL` qua batchctl, đối chiếu SHA-256 của báo cáo và audit trong log checkpoint. Mục kế tiếp theo manifest là **023**.
