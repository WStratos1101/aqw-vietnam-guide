# BATCH 018 — Khắc phục missing Farm có chứng cứ

**PARTIAL · QA FAIL** · 2026-11-29 · 20 mục Farming.

- Bộ đầu vào gồm SHARED_RULES, MANIFEST, MASTER_POLICY_ORIGINAL, prompt 018, hai guide, research seeds và coverage-all.csv. Đã đọc cả 265 dòng của CSV mục tiêu và xác nhận khóa khớp baseline trong gói. HEAD lúc bắt đầu là `0fae104640acddfc7773593bef55a8766a056f15`. [Trạng thái Git ban đầu](../../artifacts/qa/batch-018/git-status-before.log) · [Diff ban đầu](../../artifacts/qa/batch-018/git-diff-before.log)
- Baseline trong gói có 113 complete, 120 in_progress, 20 missing, 12 not_applicable. Audit ngay trước sửa có 113 complete, 120 in_progress, 20 missing, 12 not_applicable. Audit sau sửa trên 265 khóa gốc có 132 complete, 123 in_progress, 7 missing, 2 not_applicable, 1 UNOBSERVED. Scanner v1 vẫn ghi missing cho bảy giao dịch Merge có chứng cứ N/A. Có bốn khóa mới và một khóa trùng của Ebony đã bỏ, ghi UNOBSERVED trong đối chiếu khóa gốc. [Audit trước](audits/batch-018-before/coverage-all.json) · [Audit sau](audits/batch-018-after/coverage-all.json) · [batchctl compare](../../artifacts/qa/batch-018/compare.log)
- Trong 20 missing ban đầu, đã khôi phục 10 Boost và ba cây OR của giáp Evolved. Bảy nguyên liệu từng quest có chứng cứ N/A ở bước nhận trực tiếp qua Merge. Mười nhãn cũ "không boost" được mở lại vì chưa có nguồn xác nhận âm tính.
- Đối chiếu 77 dòng quest với panel snapshot và 1 dòng Zoshi từ nguồn đọc trực tuyến. Kiểm tra bảng shop và các công thức lồng nhau qua trang nguồn đính kèm. Tên hiển thị và chuỗi số lượng được so theo đúng panel. [Sổ panel](../../artifacts/qa/batch-018/quest-panels.json) · [Nguồn chuẩn Batch 018](../../content-sources/farm/source-recovery/batch-018.json)
- Kiểm tra 20/20 ảnh đối với đường dẫn gốc trong snapshot đúng mục, hash file theo đăng ký đã có, decode lại bằng sips và đường dẫn trong DOM. Ba ảnh cũ đối chiếu thêm bằng hash của registry ứng viên V9/Recovery. Giữ attribution và căn cứ sử dụng đã có. Browser chưa render được. [Hash và xuất xứ từng ảnh](../../artifacts/qa/batch-018/assets.json) · [Hướng dẫn Artix](https://www.aq.com/lore/guides/assetusageguidelines)

## Dữ liệu và QA

- Bổ sung overlay chuẩn cho 20 mục và nguồn đọc Zoshi có hash. Generator Farm sinh lại catalog và registry. Chỉ 20 ID mục tiêu đổi trong catalog, thêm một quest và sửa hai panel Demanding Items dùng chung từ thưởng cố định thành lựa chọn. Build trong bản sao tạm sinh hai file Farm trùng byte với repo. [Diff theo entity](../../artifacts/qa/batch-018/generated-diff.json) · [Generator](../../artifacts/qa/batch-018/generator-current.log)
- Targeted 6/6, DOM 22/22, TypeScript và lint đạt. Production build trong bản sao tạm đạt, prerender 1.161 route và 404. [Targeted](../../artifacts/qa/batch-018/targeted.log) · [DOM](../../artifacts/qa/batch-018/targeted-dom.log) · [TypeScript](../../artifacts/qa/batch-018/typecheck.log) · [Lint](../../artifacts/qa/batch-018/lint.log) · [Build](../../artifacts/qa/batch-018/build.log)
- Suite liên quan 73/82; đối chiếu lỗi với baseline trong log. Chromium báo lỗi quyền Mach port, WebKit thoát lúc khởi động, công cụ browser yêu cầu phê duyệt trong phiên tắt phê duyệt. [Suite trước](../../artifacts/qa/batch-018/related-before.log) · [Suite sau](../../artifacts/qa/batch-018/related-final.log) · [Lỗi đối chiếu](../../artifacts/qa/batch-018/qa-summary.json) · [Browser](../../artifacts/qa/batch-018/browser-bundled.log)
- Checkpoint dùng PARTIAL / FAIL. Còn mở các trường về Boost âm tính, Base Level, một số Membership, availability trong game và kế hoạch nguyên liệu sâu. Wiki item Dual Skullbreaker trả lỗi redirect ở lượt đọc trực tuyến, có snapshot khớp danh tính và bảng shop để kiểm chứng. Batch kế tiếp theo manifest là 019 và chưa chạy. [Checkpoint](../../artifacts/qa/batch-018/checkpoint.log)

## Trước và sau theo khóa

[CSV có giá trị trước/sau, URL, căn cứ, ảnh và QA](BATCH-018-evidence.csv). Khóa được định danh bởi area `farming`, ID trong tiêu đề mục, route, quest và trường trong bảng.

### dual-exalted-apotheosis — PARTIAL

Exaltia Merge. Cộng toàn chuỗi được Ezrajal 38, Warden 38, Engineer 30, Exalted Node 600 và 10 mỗi loại còn lại. Giá đổi trực tiếp giữ riêng. [Wiki item](https://aqwwiki.wikidot.com/dual-exalted-apotheosis)

Ảnh đã đối chiếu `public/images/aqw/equipment/dual-exalted-apotheosis.png` · SHA-256 `bfddfe171cf74e40111e3388fdf87162fde83e20afc4ac9b00bc9cbb5de348ca`.

| Route | Quest | Trường | Baseline gói | Trước sửa | Sau sửa | Quyết định |
| --- | --- | --- | --- | --- | --- | --- |
| — | — | Thông số | complete | complete | complete | Đã đối chiếu danh tính và các trường có chứng cứ riêng. Xem dòng con cho các trường còn mở. [Nguồn](https://aqwwiki.wikidot.com/dual-exalted-apotheosis) |
| — | — | Thông số / Membership | complete | complete | complete | Đối chiếu tag gear với membership; giữ điều kiện pet/nhà/map trong route. [Nguồn](https://aqwwiki.wikidot.com/dual-exalted-apotheosis) |
| — | — | Thông số / Rarity | complete | complete | complete | Wiki Rarity đọc được là Champion Rarity. [Nguồn](https://aqwwiki.wikidot.com/dual-exalted-apotheosis) |
| — | — | Thông số / Availability | in_progress | in_progress | in_progress | Trang nguồn chỉ chứng minh đường nhận và điều kiện ghi trên Wiki. Chưa kiểm chứng truy cập trong game. [Nguồn](https://aqwwiki.wikidot.com/dual-exalted-apotheosis) |
| — | — | Thông số / Level | complete | complete | complete | Wiki ghi Base Level 95. Gate nhận quest/shop là trường riêng. [Nguồn](https://aqwwiki.wikidot.com/dual-exalted-apotheosis) |
| — | — | Thông số / Mô tả | complete | complete | complete | Bản Việt hiện có đã được đối chiếu nội dung Description. Hiệu ứng có cột Boost riêng. [Nguồn](https://aqwwiki.wikidot.com/dual-exalted-apotheosis) |
| — | — | Boost | missing | missing | complete | damageToAll 51% [Nguồn](https://aqwwiki.wikidot.com/dual-exalted-apotheosis) |
| merge-1 | — | Nguyên liệu | in_progress | in_progress | complete | Exaltia Merge. Cộng toàn chuỗi được Ezrajal 38, Warden 38, Engineer 30, Exalted Node 600 và 10 mỗi loại còn lại. Giá đổi trực tiếp giữ riêng. [Nguồn](https://aqwwiki.wikidot.com/exaltia-merge) |
| merge-1 | — | Hướng dẫn farm | complete | complete | complete | Exaltia Merge. Cộng toàn chuỗi được Ezrajal 38, Warden 38, Engineer 30, Exalted Node 600 và 10 mỗi loại còn lại. Giá đổi trực tiếp giữ riêng. [Nguồn](https://aqwwiki.wikidot.com/exaltia-merge) |
| merge-1 | sir-cole-s-quests:unlocking-the-antechamber | Nguyên liệu từng quest | complete | complete | complete | Số lượng và tên hàng khớp panel nguồn nav-0/panel-0. [Nguồn](https://aqwwiki.wikidot.com/sir-cole-s-quests) |
| merge-1 | sir-cole-s-quests:ezrajal | Nguyên liệu từng quest | complete | complete | complete | Số lượng và tên hàng khớp panel nguồn nav-0/panel-1. [Nguồn](https://aqwwiki.wikidot.com/sir-cole-s-quests) |
| merge-1 | sir-cole-s-quests:unlocking-the-reliquary | Nguyên liệu từng quest | complete | complete | complete | Số lượng và tên hàng khớp panel nguồn nav-0/panel-2. [Nguồn](https://aqwwiki.wikidot.com/sir-cole-s-quests) |
| merge-1 | sir-cole-s-quests:the-warden | Nguyên liệu từng quest | complete | complete | complete | Số lượng và tên hàng khớp panel nguồn nav-0/panel-3. [Nguồn](https://aqwwiki.wikidot.com/sir-cole-s-quests) |
| merge-1 | sir-cole-s-quests:unlocking-the-apex | Nguyên liệu từng quest | complete | complete | complete | Số lượng và tên hàng khớp panel nguồn nav-0/panel-4. [Nguồn](https://aqwwiki.wikidot.com/sir-cole-s-quests) |
| merge-1 | sir-cole-s-quests:the-engineer | Nguyên liệu từng quest | complete | complete | complete | Số lượng và tên hàng khớp panel nguồn nav-0/panel-5. [Nguồn](https://aqwwiki.wikidot.com/sir-cole-s-quests) |
| merge-1 | sir-cole-s-quests:ultra-ezrajal | Nguyên liệu từng quest | complete | complete | complete | Số lượng và tên hàng khớp panel nguồn nav-1/panel-0. [Nguồn](https://aqwwiki.wikidot.com/sir-cole-s-quests) |
| merge-1 | sir-cole-s-quests:ultra-warden | Nguyên liệu từng quest | complete | complete | complete | Số lượng và tên hàng khớp panel nguồn nav-1/panel-1. [Nguồn](https://aqwwiki.wikidot.com/sir-cole-s-quests) |
| merge-1 | sir-cole-s-quests:ultra-engineer | Nguyên liệu từng quest | complete | complete | complete | Số lượng và tên hàng khớp panel nguồn nav-1/panel-2. [Nguồn](https://aqwwiki.wikidot.com/sir-cole-s-quests) |

### dual-fatal-keraunos — PARTIAL

SoulForge. 500 Favor và 111 mỗi đá/linh hồn cùng Fatal Keraunos. Tổng từ đầu 2.000 Favor, 444 Obsidian Rock và 444 Solidified Soul. [Wiki item](https://aqwwiki.wikidot.com/dual-fatal-keraunos)

Ảnh đã đối chiếu `public/images/aqw/equipment-sets/dual-fatal-keraunos.png` · SHA-256 `092c30ecebd542bbf086839b5bcbbef9cca01bd098239c7f872b1b458b58b3c2`.

| Route | Quest | Trường | Baseline gói | Trước sửa | Sau sửa | Quyết định |
| --- | --- | --- | --- | --- | --- | --- |
| — | — | Thông số | in_progress | in_progress | in_progress | Đã đối chiếu danh tính và các trường có chứng cứ riêng. Xem dòng con cho các trường còn mở. [Nguồn](https://aqwwiki.wikidot.com/dual-fatal-keraunos) |
| — | — | Thông số / Membership | in_progress | in_progress | in_progress | Snapshot không có tag membership trực tiếp cho gear. Cần phân biệt membership của gear và điều kiện nhận. [Nguồn](https://aqwwiki.wikidot.com/dual-fatal-keraunos) |
| — | — | Thông số / Rarity | in_progress | in_progress | in_progress | Wiki Rarity đọc được là Awesome Rarity. [Nguồn](https://aqwwiki.wikidot.com/dual-fatal-keraunos) |
| — | — | Thông số / Availability | in_progress | in_progress | in_progress | Trang nguồn chỉ chứng minh đường nhận và điều kiện ghi trên Wiki. Chưa kiểm chứng truy cập trong game. [Nguồn](https://aqwwiki.wikidot.com/dual-fatal-keraunos) |
| — | — | Thông số / Level | in_progress | in_progress | in_progress | Snapshot chưa xác định Base Level. Các giới hạn Level nhận quest/map không dùng thay Base Level. [Nguồn](https://aqwwiki.wikidot.com/dual-fatal-keraunos) |
| — | — | Thông số / Mô tả | complete | complete | complete | Bản Việt hiện có đã được đối chiếu nội dung Description. Hiệu ứng có cột Boost riêng. [Nguồn](https://aqwwiki.wikidot.com/dual-fatal-keraunos) |
| — | — | Boost | not_applicable | not_applicable | in_progress | Thiếu nguồn xác nhận không có Boost trang bị. Tình trạng chờ chứng cứ dù snapshot không ghi Boost. [Nguồn](https://aqwwiki.wikidot.com/dual-fatal-keraunos) |
| wiki-location | — | Nguyên liệu | in_progress | in_progress | complete | SoulForge. 500 Favor và 111 mỗi đá/linh hồn cùng Fatal Keraunos. Tổng từ đầu 2.000 Favor, 444 Obsidian Rock và 444 Solidified Soul. [Nguồn](https://aqwwiki.wikidot.com/soulforge) |
| wiki-location | — | Hướng dẫn farm | complete | complete | complete | SoulForge. 500 Favor và 111 mỗi đá/linh hồn cùng Fatal Keraunos. Tổng từ đầu 2.000 Favor, 444 Obsidian Rock và 444 Solidified Soul. [Nguồn](https://aqwwiki.wikidot.com/soulforge) |
| wiki-location | — | Nguyên liệu từng quest | missing | missing | missing | Nhận trực tiếp từ Merge. Công thức có tại shop, scanner v1 vẫn đòi một quest. [Nguồn](https://aqwwiki.wikidot.com/soulforge) |

### dual-hollowborn-caladbolgs — PARTIAL

Pay Homage to Caladbolg (Again). Caladbolg và Altar là điều kiện sở hữu. Mỗi lượt dùng 5 Legion Token và 1 Hollow Soul. Phần thưởng ngẫu nhiên. [Wiki item](https://aqwwiki.wikidot.com/dual-hollowborn-caladbolgs)

Ảnh đã đối chiếu `public/images/aqw/equipment-sets/dual-hollowborn-caladbolgs.png` · SHA-256 `d963b74a2cb2595cd6c6998a1e666f003aac19b30e214e6e1dc2b6f10717883b`.

| Route | Quest | Trường | Baseline gói | Trước sửa | Sau sửa | Quyết định |
| --- | --- | --- | --- | --- | --- | --- |
| — | — | Thông số | in_progress | in_progress | in_progress | Đã đối chiếu danh tính và các trường có chứng cứ riêng. Xem dòng con cho các trường còn mở. [Nguồn](https://aqwwiki.wikidot.com/dual-hollowborn-caladbolgs) |
| — | — | Thông số / Membership | in_progress | in_progress | in_progress | Snapshot không có tag membership trực tiếp cho gear. Cần phân biệt membership của gear và điều kiện nhận. [Nguồn](https://aqwwiki.wikidot.com/dual-hollowborn-caladbolgs) |
| — | — | Thông số / Rarity | in_progress | in_progress | in_progress | Wiki Rarity đọc được là Champion Rarity. [Nguồn](https://aqwwiki.wikidot.com/dual-hollowborn-caladbolgs) |
| — | — | Thông số / Availability | in_progress | in_progress | in_progress | Trang nguồn chỉ chứng minh đường nhận và điều kiện ghi trên Wiki. Chưa kiểm chứng truy cập trong game. [Nguồn](https://aqwwiki.wikidot.com/dual-hollowborn-caladbolgs) |
| — | — | Thông số / Level | in_progress | in_progress | complete | Wiki ghi Base Level 95. Gate nhận quest/shop là trường riêng. [Nguồn](https://aqwwiki.wikidot.com/dual-hollowborn-caladbolgs) |
| — | — | Thông số / Mô tả | complete | complete | complete | Bản Việt hiện có đã được đối chiếu nội dung Description. Hiệu ứng có cột Boost riêng. [Nguồn](https://aqwwiki.wikidot.com/dual-hollowborn-caladbolgs) |
| — | — | Boost | missing | missing | complete | damageToAll 45% [Nguồn](https://aqwwiki.wikidot.com/dual-hollowborn-caladbolgs) |
| wiki-location | — | Nguyên liệu | in_progress | in_progress | in_progress | Pay Homage to Caladbolg (Again). Caladbolg và Altar là điều kiện sở hữu. Mỗi lượt dùng 5 Legion Token và 1 Hollow Soul. Phần thưởng ngẫu nhiên. Chưa chốt tổng nguyên liệu lồng sâu hoặc nhánh thay thế. [Nguồn](https://aqwwiki.wikidot.com/altar-of-the-hollowborn-caladbolg-s-quests) |
| wiki-location | — | Hướng dẫn farm | complete | complete | complete | Pay Homage to Caladbolg (Again). Caladbolg và Altar là điều kiện sở hữu. Mỗi lượt dùng 5 Legion Token và 1 Hollow Soul. Phần thưởng ngẫu nhiên. [Nguồn](https://aqwwiki.wikidot.com/altar-of-the-hollowborn-caladbolg-s-quests) |
| wiki-location | altar-of-the-hollowborn-caladbolg-s-quests:pay-homage-to-caladbolg-again | Nguyên liệu từng quest | complete | complete | complete | Số lượng và tên hàng khớp panel nguồn nav-0/panel-0. [Nguồn](https://aqwwiki.wikidot.com/altar-of-the-hollowborn-caladbolg-s-quests) |

### dual-hollowborn-shadows-of-fate — PARTIAL

The Post Summoning. Level 100, có Lae's Hardcore Contract và Hollowborn Shadow of Fate. Nộp 1 Shadow Seal và 50 Human Soul rồi chọn một thưởng. [Wiki item](https://aqwwiki.wikidot.com/dual-hollowborn-shadows-of-fate)

Ảnh đã đối chiếu `public/images/aqw/farm-reviewed/dual-hollowborn-shadows-of-fate.png` · SHA-256 `6fdb56efd9d82c1588ffe8c72ba6ed187d26e1afda50458c910a732d1aabb614`.

| Route | Quest | Trường | Baseline gói | Trước sửa | Sau sửa | Quyết định |
| --- | --- | --- | --- | --- | --- | --- |
| — | — | Thông số | in_progress | in_progress | in_progress | Đã đối chiếu danh tính và các trường có chứng cứ riêng. Xem dòng con cho các trường còn mở. [Nguồn](https://aqwwiki.wikidot.com/dual-hollowborn-shadows-of-fate) |
| — | — | Thông số / Membership | in_progress | in_progress | in_progress | Đối chiếu tag gear với membership; giữ điều kiện pet/nhà/map trong route. [Nguồn](https://aqwwiki.wikidot.com/dual-hollowborn-shadows-of-fate) |
| — | — | Thông số / Rarity | in_progress | in_progress | in_progress | Wiki Rarity đọc được là Epic Rarity. [Nguồn](https://aqwwiki.wikidot.com/dual-hollowborn-shadows-of-fate) |
| — | — | Thông số / Availability | in_progress | in_progress | in_progress | Trang nguồn chỉ chứng minh đường nhận và điều kiện ghi trên Wiki. Chưa kiểm chứng truy cập trong game. [Nguồn](https://aqwwiki.wikidot.com/dual-hollowborn-shadows-of-fate) |
| — | — | Thông số / Level | in_progress | in_progress | complete | Wiki ghi Base Level 65. Gate nhận quest/shop là trường riêng. [Nguồn](https://aqwwiki.wikidot.com/dual-hollowborn-shadows-of-fate) |
| — | — | Thông số / Mô tả | complete | complete | complete | Bản Việt hiện có đã được đối chiếu nội dung Description. Hiệu ứng có cột Boost riêng. [Nguồn](https://aqwwiki.wikidot.com/dual-hollowborn-shadows-of-fate) |
| — | — | Boost | missing | missing | complete | gold 25%, damageToTagged 75% Undead [Nguồn](https://aqwwiki.wikidot.com/dual-hollowborn-shadows-of-fate) |
| wiki-location | — | Nguyên liệu | in_progress | in_progress | in_progress | The Post Summoning. Level 100, có Lae's Hardcore Contract và Hollowborn Shadow of Fate. Nộp 1 Shadow Seal và 50 Human Soul rồi chọn một thưởng. Chưa chốt tổng nguyên liệu lồng sâu hoặc nhánh thay thế. [Nguồn](https://aqwwiki.wikidot.com/lae-s-quests) |
| wiki-location | — | Hướng dẫn farm | complete | complete | complete | The Post Summoning. Level 100, có Lae's Hardcore Contract và Hollowborn Shadow of Fate. Nộp 1 Shadow Seal và 50 Human Soul rồi chọn một thưởng. [Nguồn](https://aqwwiki.wikidot.com/lae-s-quests) |
| wiki-location | reviewed-acquire | Nguyên liệu từng quest | complete | complete | complete | Số lượng và tên hàng khớp panel nguồn nav-2/panel-3. [Nguồn](https://aqwwiki.wikidot.com/lae-s-quests) |
| wiki-location | lae-s-quests:now-we-re-talking | Nguyên liệu từng quest | complete | complete | complete | Số lượng và tên hàng khớp panel nguồn nav-1/panel-0. [Nguồn](https://aqwwiki.wikidot.com/lae-s-quests) |
| wiki-location | chaos-lord-s-quest:defeat-the-13th-lord-of-chaos | Nguyên liệu từng quest | complete | complete | complete | Số lượng và tên hàng khớp panel nguồn nav-0/panel-0. [Nguồn](https://aqwwiki.wikidot.com/chaos-lord-s-quest) |
| wiki-location | final-showdown-s-quest:the-final-showdown | Nguyên liệu từng quest | complete | complete | complete | Số lượng và tên hàng khớp panel nguồn nav-0/panel-0. [Nguồn](https://aqwwiki.wikidot.com/final-showdown-s-quest) |
| wiki-location | death-s-dealer-s-quests:arrive-in-the-underworld | Nguyên liệu từng quest | complete | complete | complete | Số lượng và tên hàng khớp panel nguồn nav-0/panel-0. [Nguồn](https://aqwwiki.wikidot.com/death-s-dealer-s-quests) |
| wiki-location | death-s-dealer-s-quests:search-for-death-s-lair | Nguyên liệu từng quest | complete | complete | complete | Số lượng và tên hàng khớp panel nguồn nav-0/panel-1. [Nguồn](https://aqwwiki.wikidot.com/death-s-dealer-s-quests) |
| wiki-location | death-s-dealer-s-quests:find-your-way-to-death-s-lair | Nguyên liệu từng quest | complete | complete | complete | Số lượng và tên hàng khớp panel nguồn nav-1/panel-0. [Nguồn](https://aqwwiki.wikidot.com/death-s-dealer-s-quests) |
| wiki-location | death-s-dealer-s-quests:beat-death | Nguyên liệu từng quest | complete | complete | complete | Số lượng và tên hàng khớp panel nguồn nav-1/panel-1. [Nguồn](https://aqwwiki.wikidot.com/death-s-dealer-s-quests) |
| wiki-location | artix-s-quests:reforging-the-blinding-light | Nguyên liệu từng quest | complete | complete | complete | Số lượng và tên hàng khớp panel nguồn nav-28/panel-0. [Nguồn](https://aqwwiki.wikidot.com/artix-s-quests) |
| wiki-location | artix-s-quests:secret-order-of-undead-slayers | Nguyên liệu từng quest | complete | complete | complete | Số lượng và tên hàng khớp panel nguồn nav-28/panel-1. [Nguồn](https://aqwwiki.wikidot.com/artix-s-quests) |
| wiki-location | artix-s-quests:essential-essences | Nguyên liệu từng quest | complete | complete | complete | Số lượng và tên hàng khớp panel nguồn nav-28/panel-2. [Nguồn](https://aqwwiki.wikidot.com/artix-s-quests) |
| wiki-location | artix-s-quests:bust-some-dust | Nguyên liệu từng quest | complete | complete | complete | Số lượng và tên hàng khớp panel nguồn nav-28/panel-3. [Nguồn](https://aqwwiki.wikidot.com/artix-s-quests) |
| wiki-location | artix-s-quests:a-loyal-follower | Nguyên liệu từng quest | complete | complete | complete | Số lượng và tên hàng khớp panel nguồn nav-28/panel-4. [Nguồn](https://aqwwiki.wikidot.com/artix-s-quests) |
| wiki-location | artix-s-quests:mine-crafting | Nguyên liệu từng quest | complete | complete | complete | Số lượng và tên hàng khớp panel nguồn nav-29/panel-0. [Nguồn](https://aqwwiki.wikidot.com/artix-s-quests) |
| wiki-location | artix-s-quests:celestial-copper-enchantment | Nguyên liệu từng quest | complete | complete | complete | Số lượng và tên hàng khớp panel nguồn nav-29/panel-3. [Nguồn](https://aqwwiki.wikidot.com/artix-s-quests) |
| wiki-location | artix-s-quests:sanctified-silver-enchantment | Nguyên liệu từng quest | complete | complete | complete | Số lượng và tên hàng khớp panel nguồn nav-29/panel-2. [Nguồn](https://aqwwiki.wikidot.com/artix-s-quests) |
| wiki-location | artix-s-quests:blessed-barium-enchantment | Nguyên liệu từng quest | complete | complete | complete | Số lượng và tên hàng khớp panel nguồn nav-29/panel-6. [Nguồn](https://aqwwiki.wikidot.com/artix-s-quests) |
| wiki-location | artix-s-quests:celestial-copper-of-destiny | Nguyên liệu từng quest | complete | complete | complete | Số lượng và tên hàng khớp panel nguồn nav-30/panel-4. [Nguồn](https://aqwwiki.wikidot.com/artix-s-quests) |
| wiki-location | artix-s-quests:basic-weapon-kit-construction | Nguyên liệu từng quest | complete | complete | complete | Số lượng và tên hàng khớp panel nguồn nav-31/panel-0. [Nguồn](https://aqwwiki.wikidot.com/artix-s-quests) |
| wiki-location | artix-s-quests:advanced-weapon-kit-construction | Nguyên liệu từng quest | complete | complete | complete | Số lượng và tên hàng khớp panel nguồn nav-31/panel-1. [Nguồn](https://aqwwiki.wikidot.com/artix-s-quests) |
| wiki-location | artix-s-quests:ultimate-weapon-kit-construction | Nguyên liệu từng quest | complete | complete | complete | Số lượng và tên hàng khớp panel nguồn nav-31/panel-2. [Nguồn](https://aqwwiki.wikidot.com/artix-s-quests) |
| wiki-location | artix-s-quests:finding-fragments-with-blinding-mace | Nguyên liệu từng quest | complete | complete | complete | Số lượng và tên hàng khớp panel nguồn nav-32/panel-3. [Nguồn](https://aqwwiki.wikidot.com/artix-s-quests) |
| wiki-location | artix-s-quests:finding-fragments-with-blinding-bow | Nguyên liệu từng quest | complete | complete | complete | Số lượng và tên hàng khớp panel nguồn nav-32/panel-5. [Nguồn](https://aqwwiki.wikidot.com/artix-s-quests) |
| wiki-location | artix-s-quests:finding-fragments-with-blinding-blade | Nguyên liệu từng quest | complete | complete | complete | Số lượng và tên hàng khớp panel nguồn nav-32/panel-0. [Nguồn](https://aqwwiki.wikidot.com/artix-s-quests) |
| wiki-location | artix-s-quests:the-blinding-light-of-destiny | Nguyên liệu từng quest | complete | complete | complete | Số lượng và tên hàng khớp panel nguồn nav-33/panel-0. [Nguồn](https://aqwwiki.wikidot.com/artix-s-quests) |
| wiki-location | confrontation-s-quests:build-drakath-s-armor | Nguyên liệu từng quest | complete | complete | complete | Số lượng và tên hàng khớp panel nguồn nav-0/panel-0. [Nguồn](https://aqwwiki.wikidot.com/confrontation-s-quests) |
| wiki-location | chaorrupted-time-travel-fairy-s-quest:ascended-drakath-gear | Nguyên liệu từng quest | complete | complete | complete | Số lượng và tên hàng khớp panel nguồn nav-0/panel-0. [Nguồn](https://aqwwiki.wikidot.com/chaorrupted-time-travel-fairy-s-quest) |
| wiki-location | lae-s-quests:let-s-get-you-a-suit | Nguyên liệu từng quest | complete | complete | complete | Số lượng và tên hàng khớp panel nguồn nav-2/panel-0. [Nguồn](https://aqwwiki.wikidot.com/lae-s-quests) |
| wiki-location | lae-s-quests:i-got-your-back-and-your-top | Nguyên liệu từng quest | complete | complete | complete | Số lượng và tên hàng khớp panel nguồn nav-2/panel-1. [Nguồn](https://aqwwiki.wikidot.com/lae-s-quests) |
| wiki-location | lae-s-quests:the-dark-sacrifice | Nguyên liệu từng quest | complete | complete | complete | Số lượng và tên hàng khớp panel nguồn nav-2/panel-2. [Nguồn](https://aqwwiki.wikidot.com/lae-s-quests) |
| wiki-location | lae-s-quests:the-post-summoning | Nguyên liệu từng quest | complete | complete | complete | Số lượng và tên hàng khớp panel nguồn nav-2/panel-3. [Nguồn](https://aqwwiki.wikidot.com/lae-s-quests) |

### dual-legion-soul-devourers — PARTIAL

Merge tại Vulcar. 1 Legion Soul Devourer và 10 Soul Essence. Kiếm đơn cần 2 Soul Sand và 200.000 Gold. [Wiki item](https://aqwwiki.wikidot.com/dual-legion-soul-devourers)

Ảnh đã đối chiếu `public/images/aqw/farm-reviewed/dual-legion-soul-devourers.png` · SHA-256 `164256377feb49b695e0fbf635c853732013c7bc98150de4ca55bedece09098e`.

| Route | Quest | Trường | Baseline gói | Trước sửa | Sau sửa | Quyết định |
| --- | --- | --- | --- | --- | --- | --- |
| — | — | Thông số | in_progress | in_progress | in_progress | Đã đối chiếu danh tính và các trường có chứng cứ riêng. Xem dòng con cho các trường còn mở. [Nguồn](https://aqwwiki.wikidot.com/dual-legion-soul-devourers) |
| — | — | Thông số / Membership | in_progress | in_progress | in_progress | Snapshot không có tag membership trực tiếp cho gear. Cần phân biệt membership của gear và điều kiện nhận. [Nguồn](https://aqwwiki.wikidot.com/dual-legion-soul-devourers) |
| — | — | Thông số / Rarity | in_progress | in_progress | in_progress | Wiki Rarity đọc được là Awesome Rarity. [Nguồn](https://aqwwiki.wikidot.com/dual-legion-soul-devourers) |
| — | — | Thông số / Availability | in_progress | in_progress | in_progress | Trang nguồn chỉ chứng minh đường nhận và điều kiện ghi trên Wiki. Chưa kiểm chứng truy cập trong game. [Nguồn](https://aqwwiki.wikidot.com/dual-legion-soul-devourers) |
| — | — | Thông số / Level | in_progress | in_progress | in_progress | Snapshot chưa xác định Base Level. Các giới hạn Level nhận quest/map không dùng thay Base Level. [Nguồn](https://aqwwiki.wikidot.com/dual-legion-soul-devourers) |
| — | — | Thông số / Mô tả | complete | complete | complete | Bản Việt hiện có đã được đối chiếu nội dung Description. Hiệu ứng có cột Boost riêng. [Nguồn](https://aqwwiki.wikidot.com/dual-legion-soul-devourers) |
| — | — | Boost | not_applicable | not_applicable | in_progress | Thiếu nguồn xác nhận không có Boost trang bị. Tình trạng chờ chứng cứ dù snapshot không ghi Boost. [Nguồn](https://aqwwiki.wikidot.com/dual-legion-soul-devourers) |
| wiki-location | — | Nguyên liệu | in_progress | in_progress | in_progress | Merge tại Vulcar. 1 Legion Soul Devourer và 10 Soul Essence. Kiếm đơn cần 2 Soul Sand và 200.000 Gold. Chưa chốt tổng nguyên liệu lồng sâu hoặc nhánh thay thế. [Nguồn](https://aqwwiki.wikidot.com/vulcar-s-merge) |
| wiki-location | — | Hướng dẫn farm | complete | complete | complete | Merge tại Vulcar. 1 Legion Soul Devourer và 10 Soul Essence. Kiếm đơn cần 2 Soul Sand và 200.000 Gold. [Nguồn](https://aqwwiki.wikidot.com/vulcar-s-merge) |
| wiki-location | — | Nguyên liệu từng quest | missing | missing | missing | Nhận trực tiếp từ Merge. Công thức có tại shop, scanner v1 vẫn đòi một quest. [Nguồn](https://aqwwiki.wikidot.com/vulcar-s-merge) |

### dual-skullbreaker-s-reaver — PARTIAL

Merge tại VORDRED. 20 Especially Unbroken Skull và 1 Skullbreaker's Reaver. Nếu chưa có Reaver, tổng chi phí đổi là 40 sọ. [Wiki item](https://aqwwiki.wikidot.com/dual-skullbreaker-s-reaver)

Ảnh đã đối chiếu `public/images/aqw/equipment-sets/dual-skullbreaker-s-reaver.png` · SHA-256 `6fc153c47ef9a413fade3cc66575ad16b0c67f8951be4394c4c4a04f09173b04`.

| Route | Quest | Trường | Baseline gói | Trước sửa | Sau sửa | Quyết định |
| --- | --- | --- | --- | --- | --- | --- |
| — | — | Thông số | in_progress | in_progress | in_progress | Đã đối chiếu danh tính và các trường có chứng cứ riêng. Xem dòng con cho các trường còn mở. [Nguồn](https://aqwwiki.wikidot.com/dual-skullbreaker-s-reaver) |
| — | — | Thông số / Membership | in_progress | in_progress | in_progress | Đối chiếu tag gear với membership; giữ điều kiện pet/nhà/map trong route. [Nguồn](https://aqwwiki.wikidot.com/dual-skullbreaker-s-reaver) |
| — | — | Thông số / Rarity | in_progress | in_progress | in_progress | Wiki Rarity đọc được là Awesome Rarity. [Nguồn](https://aqwwiki.wikidot.com/dual-skullbreaker-s-reaver) |
| — | — | Thông số / Availability | in_progress | in_progress | in_progress | Trang nguồn chỉ chứng minh đường nhận và điều kiện ghi trên Wiki. Chưa kiểm chứng truy cập trong game. [Nguồn](https://aqwwiki.wikidot.com/dual-skullbreaker-s-reaver) |
| — | — | Thông số / Level | in_progress | in_progress | in_progress | Snapshot chưa xác định Base Level. Các giới hạn Level nhận quest/map không dùng thay Base Level. [Nguồn](https://aqwwiki.wikidot.com/dual-skullbreaker-s-reaver) |
| — | — | Thông số / Mô tả | complete | complete | complete | Bản Việt hiện có đã được đối chiếu nội dung Description. Hiệu ứng có cột Boost riêng. [Nguồn](https://aqwwiki.wikidot.com/dual-skullbreaker-s-reaver) |
| — | — | Boost | not_applicable | not_applicable | in_progress | Thiếu nguồn xác nhận không có Boost trang bị. Tình trạng chờ chứng cứ dù snapshot không ghi Boost. [Nguồn](https://aqwwiki.wikidot.com/dual-skullbreaker-s-reaver) |
| wiki-location | — | Nguyên liệu | in_progress | in_progress | complete | Merge tại VORDRED. 20 Especially Unbroken Skull và 1 Skullbreaker's Reaver. Nếu chưa có Reaver, tổng chi phí đổi là 40 sọ. [Nguồn](https://aqwwiki.wikidot.com/skullbreaker-knight-shop) |
| wiki-location | — | Hướng dẫn farm | complete | complete | complete | Merge tại VORDRED. 20 Especially Unbroken Skull và 1 Skullbreaker's Reaver. Nếu chưa có Reaver, tổng chi phí đổi là 40 sọ. [Nguồn](https://aqwwiki.wikidot.com/skullbreaker-knight-shop) |
| wiki-location | — | Nguyên liệu từng quest | missing | missing | missing | Nhận trực tiếp từ Merge. Công thức có tại shop, scanner v1 vẫn đòi một quest. [Nguồn](https://aqwwiki.wikidot.com/skullbreaker-knight-shop) |

### ebony-dragonblade-of-nulgath — PARTIAL

Hai bên nhận Demanding Items of Nulgath có cùng bảy hàng tiêu hao. Mỗi lượt chọn một kiếm. Trang Wiki ghi lịch lặp 1/11–31/12, chưa kiểm tra trong game. [Wiki item](https://aqwwiki.wikidot.com/ebony-dragonblade-of-nulgath)

Ảnh đã đối chiếu `public/images/aqw/farm-reviewed/ebony-dragonblade-of-nulgath.png` · SHA-256 `66c790e2c1a7bda76b490c13e376e2e009b72af38ab899eaa5fd57ff533d4b57`.

| Route | Quest | Trường | Baseline gói | Trước sửa | Sau sửa | Quyết định |
| --- | --- | --- | --- | --- | --- | --- |
| — | — | Thông số | in_progress | in_progress | in_progress | Đã đối chiếu danh tính và các trường có chứng cứ riêng. Xem dòng con cho các trường còn mở. [Nguồn](https://aqwwiki.wikidot.com/ebony-dragonblade-of-nulgath) |
| — | — | Thông số / Membership | in_progress | in_progress | in_progress | Snapshot không có tag membership trực tiếp cho gear. Cần phân biệt membership của gear và điều kiện nhận. [Nguồn](https://aqwwiki.wikidot.com/ebony-dragonblade-of-nulgath) |
| — | — | Thông số / Rarity | in_progress | in_progress | in_progress | Wiki Rarity đọc được là Seasonal Rarity. [Nguồn](https://aqwwiki.wikidot.com/ebony-dragonblade-of-nulgath) |
| — | — | Thông số / Availability | in_progress | in_progress | in_progress | Wiki có lịch 1/11–31/12 hằng năm. Chưa thử truy cập trong game. [Nguồn](https://aqwwiki.wikidot.com/ebony-dragonblade-of-nulgath) |
| — | — | Thông số / Level | in_progress | in_progress | in_progress | Snapshot chưa xác định Base Level. Các giới hạn Level nhận quest/map không dùng thay Base Level. [Nguồn](https://aqwwiki.wikidot.com/ebony-dragonblade-of-nulgath) |
| — | — | Thông số / Mô tả | complete | complete | complete | Bản Việt hiện có đã được đối chiếu nội dung Description. Hiệu ứng có cột Boost riêng. [Nguồn](https://aqwwiki.wikidot.com/ebony-dragonblade-of-nulgath) |
| — | — | Boost | missing | missing | complete | damageToTagged 75% Dragon [Nguồn](https://aqwwiki.wikidot.com/ebony-dragonblade-of-nulgath) |
| wiki-reviewed-quest | — | Nguyên liệu | in_progress | in_progress | in_progress | Hai bên nhận Demanding Items of Nulgath có cùng bảy hàng tiêu hao. Mỗi lượt chọn một kiếm. Trang Wiki ghi lịch lặp 1/11–31/12, chưa kiểm tra trong game. Chưa chốt tổng nguyên liệu lồng sâu hoặc nhánh thay thế. [Nguồn](https://aqwwiki.wikidot.com/nulgath-s-quests) |
| wiki-reviewed-quest | — | Hướng dẫn farm | complete | complete | complete | Hai bên nhận Demanding Items of Nulgath có cùng bảy hàng tiêu hao. Mỗi lượt chọn một kiếm. Trang Wiki ghi lịch lặp 1/11–31/12, chưa kiểm tra trong game. [Nguồn](https://aqwwiki.wikidot.com/nulgath-s-quests) |
| wiki-reviewed-quest | reviewed-acquire | Nguyên liệu từng quest | complete | complete | UNOBSERVED | Bỏ bản sao task reviewed-acquire. Panel NPC hiện có cùng lựa chọn panel Sword of Nulgath trong registry. [Nguồn](https://aqwwiki.wikidot.com/nulgath-s-quests) |
| wiki-reviewed-quest | nulgath-s-quests:contract-with-the-abyss | Nguyên liệu từng quest | in_progress | in_progress | in_progress | Số lượng và tên hàng khớp panel nguồn nav-0/panel-0. [Nguồn](https://aqwwiki.wikidot.com/nulgath-s-quests) |
| wiki-reviewed-quest | nulgath-s-quests:demanding-items-of-nulgath | Nguyên liệu từng quest | complete | complete | complete | Số lượng và tên hàng khớp panel nguồn nav-2/panel-1. Lời thoại quy định chọn một kiếm. [Nguồn](https://aqwwiki.wikidot.com/nulgath-s-quests) |
| wiki-reviewed-quest | sword-of-nulgath-s-quests:demanding-items-of-nulgath | Nguyên liệu từng quest | NEW_KEY | NEW_KEY | complete | Số lượng và tên hàng khớp panel nguồn nav-0/panel-1. Lời thoại quy định chọn một kiếm. [Nguồn](https://aqwwiki.wikidot.com/sword-of-nulgath-s-quests) |

### empowered-chaos-avenger-s-greatsword — PARTIAL

Merge với Hero. Kiếm thường và 5 Champion Drakath Insignia. Rank 10 Chaos Militia. Map cần Level 80 và The Final Showdown!. [Wiki item](https://aqwwiki.wikidot.com/empowered-chaos-avenger-s-greatsword)

Ảnh đã đối chiếu `public/images/aqw/equipment/equipment-empowered-chaos-avenger-s-greatsword.png` · SHA-256 `40c539ea109ffb3cccaf5d0bfbcbf9271890ef624eedcc062b3c7c5e0d74aad4`.

| Route | Quest | Trường | Baseline gói | Trước sửa | Sau sửa | Quyết định |
| --- | --- | --- | --- | --- | --- | --- |
| — | — | Thông số | in_progress | in_progress | in_progress | Đã đối chiếu danh tính và các trường có chứng cứ riêng. Xem dòng con cho các trường còn mở. [Nguồn](https://aqwwiki.wikidot.com/empowered-chaos-avenger-s-greatsword) |
| — | — | Thông số / Membership | in_progress | in_progress | in_progress | Đối chiếu tag gear với membership; giữ điều kiện pet/nhà/map trong route. [Nguồn](https://aqwwiki.wikidot.com/empowered-chaos-avenger-s-greatsword) |
| — | — | Thông số / Rarity | in_progress | in_progress | in_progress | Wiki Rarity đọc được là Champion Rarity. [Nguồn](https://aqwwiki.wikidot.com/empowered-chaos-avenger-s-greatsword) |
| — | — | Thông số / Availability | in_progress | in_progress | in_progress | Trang nguồn chỉ chứng minh đường nhận và điều kiện ghi trên Wiki. Chưa kiểm chứng truy cập trong game. [Nguồn](https://aqwwiki.wikidot.com/empowered-chaos-avenger-s-greatsword) |
| — | — | Thông số / Level | in_progress | in_progress | in_progress | Snapshot chưa xác định Base Level. Các giới hạn Level nhận quest/map không dùng thay Base Level. [Nguồn](https://aqwwiki.wikidot.com/empowered-chaos-avenger-s-greatsword) |
| — | — | Thông số / Mô tả | complete | complete | complete | Bản Việt hiện có đã được đối chiếu nội dung Description. Hiệu ứng có cột Boost riêng. [Nguồn](https://aqwwiki.wikidot.com/empowered-chaos-avenger-s-greatsword) |
| — | — | Boost | missing | missing | complete | damageToTagged 75% Chaos [Nguồn](https://aqwwiki.wikidot.com/empowered-chaos-avenger-s-greatsword) |
| wiki-location | — | Nguyên liệu | in_progress | in_progress | in_progress | Merge với Hero. Kiếm thường và 5 Champion Drakath Insignia. Rank 10 Chaos Militia. Map cần Level 80 và The Final Showdown!. Chưa chốt tổng nguyên liệu lồng sâu hoặc nhánh thay thế. [Nguồn](https://aqwwiki.wikidot.com/champion-drakath-merge) |
| wiki-location | — | Hướng dẫn farm | complete | complete | complete | Merge với Hero. Kiếm thường và 5 Champion Drakath Insignia. Rank 10 Chaos Militia. Map cần Level 80 và The Final Showdown!. [Nguồn](https://aqwwiki.wikidot.com/champion-drakath-merge) |
| wiki-location | hero-s-quests:drakath-champion-of-chaos | Nguyên liệu từng quest | complete | complete | complete | Số lượng và tên hàng khớp panel nguồn nav-0/panel-0. [Nguồn](https://aqwwiki.wikidot.com/hero-s-quests) |

### empowered-undead-champion — PARTIAL

Quest của Calamitus. Cần Level 80 và Power of the Undead Legion. Bốn vật phẩm nộp được đối chiếu với panel. [Wiki item](https://aqwwiki.wikidot.com/empowered-undead-champion)

Ảnh đã đối chiếu `public/images/aqw/equipment/empowered-undead-champion.png` · SHA-256 `f155c518cee985d8c70b0311ef8c4341a6543cd288391802cba7dfec5dc26e31`.

| Route | Quest | Trường | Baseline gói | Trước sửa | Sau sửa | Quyết định |
| --- | --- | --- | --- | --- | --- | --- |
| — | — | Thông số | in_progress | in_progress | in_progress | Đã đối chiếu danh tính và các trường có chứng cứ riêng. Xem dòng con cho các trường còn mở. [Nguồn](https://aqwwiki.wikidot.com/empowered-undead-champion) |
| — | — | Thông số / Membership | in_progress | in_progress | in_progress | Snapshot không có tag membership trực tiếp cho gear. Cần phân biệt membership của gear và điều kiện nhận. [Nguồn](https://aqwwiki.wikidot.com/empowered-undead-champion) |
| — | — | Thông số / Rarity | complete | complete | complete | Wiki Rarity đọc được là Champion Rarity. [Nguồn](https://aqwwiki.wikidot.com/empowered-undead-champion) |
| — | — | Thông số / Availability | in_progress | in_progress | in_progress | Trang nguồn chỉ chứng minh đường nhận và điều kiện ghi trên Wiki. Chưa kiểm chứng truy cập trong game. [Nguồn](https://aqwwiki.wikidot.com/empowered-undead-champion) |
| — | — | Thông số / Level | in_progress | in_progress | in_progress | Snapshot chưa xác định Base Level. Các giới hạn Level nhận quest/map không dùng thay Base Level. [Nguồn](https://aqwwiki.wikidot.com/empowered-undead-champion) |
| — | — | Thông số / Mô tả | complete | complete | complete | Bản Việt hiện có đã được đối chiếu nội dung Description. Hiệu ứng có cột Boost riêng. [Nguồn](https://aqwwiki.wikidot.com/empowered-undead-champion) |
| — | — | Boost | missing | missing | complete | damageToTagged 50% Undead [Nguồn](https://aqwwiki.wikidot.com/empowered-undead-champion) |
| quest | — | Nguyên liệu | in_progress | in_progress | in_progress | Quest của Calamitus. Cần Level 80 và Power of the Undead Legion. Bốn vật phẩm nộp được đối chiếu với panel. Chưa chốt tổng nguyên liệu lồng sâu hoặc nhánh thay thế. [Nguồn](https://aqwwiki.wikidot.com/calamitus-quests) |
| quest | — | Hướng dẫn farm | complete | complete | complete | Quest của Calamitus. Cần Level 80 và Power of the Undead Legion. Bốn vật phẩm nộp được đối chiếu với panel. [Nguồn](https://aqwwiki.wikidot.com/calamitus-quests) |
| quest | reviewed-acquire | Nguyên liệu từng quest | complete | complete | complete | Số lượng và tên hàng khớp panel nguồn nav-1/panel-3. [Nguồn](https://aqwwiki.wikidot.com/calamitus-quests) |
| quest | calamitus-quests:training-with-dage | Nguyên liệu từng quest | complete | complete | complete | Số lượng và tên hàng khớp panel nguồn nav-0/panel-0. [Nguồn](https://aqwwiki.wikidot.com/calamitus-quests) |
| quest | calamitus-quests:darkness-for-darkness-sake | Nguyên liệu từng quest | complete | complete | complete | Số lượng và tên hàng khớp panel nguồn nav-0/panel-1. [Nguồn](https://aqwwiki.wikidot.com/calamitus-quests) |
| quest | calamitus-quests:power-of-the-undead-legion | Nguyên liệu từng quest | complete | complete | complete | Số lượng và tên hàng khớp panel nguồn nav-0/panel-2. [Nguồn](https://aqwwiki.wikidot.com/calamitus-quests) |
| quest | dage-the-evil-s-quests:undead-champion-initiation | Nguyên liệu từng quest | complete | complete | complete | Số lượng và tên hàng khớp panel nguồn nav-0/panel-0. [Nguồn](https://aqwwiki.wikidot.com/dage-the-evil-s-quests) |
| quest | dage-the-evil-s-quests:mourn-the-soldiers | Nguyên liệu từng quest | complete | complete | complete | Số lượng và tên hàng khớp panel nguồn nav-0/panel-1. [Nguồn](https://aqwwiki.wikidot.com/dage-the-evil-s-quests) |
| quest | dage-the-evil-s-quests:understanding-undead-champions | Nguyên liệu từng quest | complete | complete | complete | Số lượng và tên hàng khớp panel nguồn nav-0/panel-2. [Nguồn](https://aqwwiki.wikidot.com/dage-the-evil-s-quests) |
| quest | dage-the-evil-s-quests:player-vs-power | Nguyên liệu từng quest | complete | complete | complete | Số lượng và tên hàng khớp panel nguồn nav-0/panel-3. [Nguồn](https://aqwwiki.wikidot.com/dage-the-evil-s-quests) |
| quest | dage-the-evil-s-quests:fail-to-the-king | Nguyên liệu từng quest | complete | complete | complete | Số lượng và tên hàng khớp panel nguồn nav-0/panel-4. [Nguồn](https://aqwwiki.wikidot.com/dage-the-evil-s-quests) |
| quest | calamitus-quests:empowered-undead-champion | Nguyên liệu từng quest | complete | complete | complete | Số lượng và tên hàng khớp panel nguồn nav-1/panel-3. [Nguồn](https://aqwwiki.wikidot.com/calamitus-quests) |

### eternal-chaos-tassels — PARTIAL

Eternal Drakath Set. Phần thưởng cố định cùng Everlasting Blade of Chaos. Kiếm và giáp mở quest giữ trong túi. [Wiki item](https://aqwwiki.wikidot.com/eternal-chaos-tassels)

Ảnh đã đối chiếu `public/images/aqw/equipment-sets/eternal-chaos-tassels.png` · SHA-256 `b4d0c557ed20f02d4157bdab8c6eeab40d8c52b912d24900407a0e55936f9367`.

| Route | Quest | Trường | Baseline gói | Trước sửa | Sau sửa | Quyết định |
| --- | --- | --- | --- | --- | --- | --- |
| — | — | Thông số | in_progress | in_progress | in_progress | Đã đối chiếu danh tính và các trường có chứng cứ riêng. Xem dòng con cho các trường còn mở. [Nguồn](https://aqwwiki.wikidot.com/eternal-chaos-tassels) |
| — | — | Thông số / Membership | in_progress | in_progress | in_progress | Đối chiếu tag gear với membership; giữ điều kiện pet/nhà/map trong route. [Nguồn](https://aqwwiki.wikidot.com/eternal-chaos-tassels) |
| — | — | Thông số / Rarity | in_progress | in_progress | in_progress | Wiki Rarity đọc được là Awesome Rarity. [Nguồn](https://aqwwiki.wikidot.com/eternal-chaos-tassels) |
| — | — | Thông số / Availability | in_progress | in_progress | in_progress | Trang nguồn chỉ chứng minh đường nhận và điều kiện ghi trên Wiki. Chưa kiểm chứng truy cập trong game. [Nguồn](https://aqwwiki.wikidot.com/eternal-chaos-tassels) |
| — | — | Thông số / Level | in_progress | in_progress | in_progress | Snapshot chưa xác định Base Level. Các giới hạn Level nhận quest/map không dùng thay Base Level. [Nguồn](https://aqwwiki.wikidot.com/eternal-chaos-tassels) |
| — | — | Thông số / Mô tả | complete | complete | complete | Bản Việt hiện có đã được đối chiếu nội dung Description. Hiệu ứng có cột Boost riêng. [Nguồn](https://aqwwiki.wikidot.com/eternal-chaos-tassels) |
| — | — | Boost | missing | missing | complete | damageToTagged 30% Chaos [Nguồn](https://aqwwiki.wikidot.com/eternal-chaos-tassels) |
| wiki-location | — | Nguyên liệu | in_progress | in_progress | in_progress | Eternal Drakath Set. Phần thưởng cố định cùng Everlasting Blade of Chaos. Kiếm và giáp mở quest giữ trong túi. Chưa chốt tổng nguyên liệu lồng sâu hoặc nhánh thay thế. [Nguồn](https://aqwwiki.wikidot.com/hero-s-quests) |
| wiki-location | — | Hướng dẫn farm | complete | complete | complete | Eternal Drakath Set. Phần thưởng cố định cùng Everlasting Blade of Chaos. Kiếm và giáp mở quest giữ trong túi. [Nguồn](https://aqwwiki.wikidot.com/hero-s-quests) |
| wiki-location | reviewed-acquire | Nguyên liệu từng quest | complete | complete | complete | Số lượng và tên hàng khớp panel nguồn nav-2/panel-5. [Nguồn](https://aqwwiki.wikidot.com/hero-s-quests) |
| wiki-location | hero-s-quests:eternal-drakath-set | Nguyên liệu từng quest | complete | complete | complete | Số lượng và tên hàng khớp panel nguồn nav-2/panel-5. [Nguồn](https://aqwwiki.wikidot.com/hero-s-quests) |

### eternity-blade — PARTIAL

Zoshi nhận từ Level 30, một vật phẩm cùng tên rơi từ một trong 10 boss. Tách ID vật phẩm nộp và tuyến đổi ngược tại Yulgar để tránh vòng lặp. [Wiki item](https://aqwwiki.wikidot.com/eternity-blade)

Ảnh đã đối chiếu `public/images/aqw/farm-reviewed/eternity-blade.png` · SHA-256 `ea5d2e3c3d06d1ff9798d6d01bc75313c2c88115cc10fc58e7c77d0489cad83a`.

| Route | Quest | Trường | Baseline gói | Trước sửa | Sau sửa | Quyết định |
| --- | --- | --- | --- | --- | --- | --- |
| — | — | Thông số | in_progress | in_progress | in_progress | Đã đối chiếu danh tính và các trường có chứng cứ riêng. Xem dòng con cho các trường còn mở. [Nguồn](https://aqwwiki.wikidot.com/eternity-blade) |
| — | — | Thông số / Membership | in_progress | in_progress | in_progress | Đối chiếu tag gear với membership; giữ điều kiện pet/nhà/map trong route. [Nguồn](https://aqwwiki.wikidot.com/eternity-blade) |
| — | — | Thông số / Rarity | in_progress | in_progress | in_progress | Wiki Rarity đọc được là Epic Rarity. [Nguồn](https://aqwwiki.wikidot.com/eternity-blade) |
| — | — | Thông số / Availability | in_progress | in_progress | in_progress | Trang nguồn chỉ chứng minh đường nhận và điều kiện ghi trên Wiki. Chưa kiểm chứng truy cập trong game. [Nguồn](https://aqwwiki.wikidot.com/eternity-blade) |
| — | — | Thông số / Level | in_progress | in_progress | in_progress | Snapshot chưa xác định Base Level. Các giới hạn Level nhận quest/map không dùng thay Base Level. [Nguồn](https://aqwwiki.wikidot.com/eternity-blade) |
| — | — | Thông số / Mô tả | complete | complete | complete | Bản Việt hiện có đã được đối chiếu nội dung Description. Hiệu ứng có cột Boost riêng. [Nguồn](https://aqwwiki.wikidot.com/eternity-blade) |
| — | — | Boost | not_applicable | not_applicable | in_progress | Thiếu nguồn xác nhận không có Boost trang bị. Tình trạng chờ chứng cứ dù snapshot không ghi Boost. [Nguồn](https://aqwwiki.wikidot.com/eternity-blade) |
| wiki-location | — | Nguyên liệu | in_progress | in_progress | in_progress | Zoshi nhận từ Level 30, một vật phẩm cùng tên rơi từ một trong 10 boss. Tách ID vật phẩm nộp và tuyến đổi ngược tại Yulgar để tránh vòng lặp. Chưa chốt tổng nguyên liệu lồng sâu hoặc nhánh thay thế. [Nguồn](https://aqwwiki.wikidot.com/yulgar-s-dual-wield-drop-off) |
| wiki-location | — | Hướng dẫn farm | complete | complete | complete | Zoshi nhận từ Level 30, một vật phẩm cùng tên rơi từ một trong 10 boss. Tách ID vật phẩm nộp và tuyến đổi ngược tại Yulgar để tránh vòng lặp. [Nguồn](https://aqwwiki.wikidot.com/yulgar-s-dual-wield-drop-off) |
| wiki-location | — | Nguyên liệu từng quest | missing | missing | missing | Nhận trực tiếp từ Merge. Công thức có tại shop, scanner v1 vẫn đòi một quest. [Nguồn](https://aqwwiki.wikidot.com/yulgar-s-dual-wield-drop-off) |
| zoshi-quest | — | Nguyên liệu | NEW_KEY | NEW_KEY | complete | Một Eternity Blade nộp quest từ boss, ID tách khỏi kiếm thưởng. [Nguồn](https://aqwwiki.wikidot.com/zoshi-s-quests) |
| zoshi-quest | — | Hướng dẫn farm | NEW_KEY | NEW_KEY | complete | Nhận quest ở Zoshi tại Tower of Doom tầng 1 từ Level 30. Vật phẩm nộp rơi từ một trong 10 boss. [Nguồn](https://aqwwiki.wikidot.com/zoshi-s-quests) |
| zoshi-quest | zoshi-s-quests:find-the-eternity-blade | Nguyên liệu từng quest | NEW_KEY | NEW_KEY | complete | Số lượng và tên hàng khớp panel nguồn Zoshi đã đọc trực tuyến. [Nguồn](https://aqwwiki.wikidot.com/zoshi-s-quests) |

### everlasting-blade-of-chaos — PARTIAL

Eternal Drakath Set. Phần thưởng cố định cùng Eternal Chaos Tassels. Dùng chung một lần nộp để nhận cả hai. [Wiki item](https://aqwwiki.wikidot.com/everlasting-blade-of-chaos)

Ảnh đã đối chiếu `public/images/aqw/equipment-sets/everlasting-blade-of-chaos.png` · SHA-256 `9d71e7577122ec0024b6e0e34114ac7359d709a45a4a68a2f37fc710a0fada79`.

| Route | Quest | Trường | Baseline gói | Trước sửa | Sau sửa | Quyết định |
| --- | --- | --- | --- | --- | --- | --- |
| — | — | Thông số | in_progress | in_progress | in_progress | Đã đối chiếu danh tính và các trường có chứng cứ riêng. Xem dòng con cho các trường còn mở. [Nguồn](https://aqwwiki.wikidot.com/everlasting-blade-of-chaos) |
| — | — | Thông số / Membership | in_progress | in_progress | in_progress | Đối chiếu tag gear với membership; giữ điều kiện pet/nhà/map trong route. [Nguồn](https://aqwwiki.wikidot.com/everlasting-blade-of-chaos) |
| — | — | Thông số / Rarity | in_progress | in_progress | in_progress | Wiki Rarity đọc được là Awesome Rarity. [Nguồn](https://aqwwiki.wikidot.com/everlasting-blade-of-chaos) |
| — | — | Thông số / Availability | in_progress | in_progress | in_progress | Trang nguồn chỉ chứng minh đường nhận và điều kiện ghi trên Wiki. Chưa kiểm chứng truy cập trong game. [Nguồn](https://aqwwiki.wikidot.com/everlasting-blade-of-chaos) |
| — | — | Thông số / Level | in_progress | in_progress | in_progress | Snapshot chưa xác định Base Level. Các giới hạn Level nhận quest/map không dùng thay Base Level. [Nguồn](https://aqwwiki.wikidot.com/everlasting-blade-of-chaos) |
| — | — | Thông số / Mô tả | complete | complete | complete | Bản Việt hiện có đã được đối chiếu nội dung Description. Hiệu ứng có cột Boost riêng. [Nguồn](https://aqwwiki.wikidot.com/everlasting-blade-of-chaos) |
| — | — | Boost | missing | missing | complete | damageToTagged 60% Chaos [Nguồn](https://aqwwiki.wikidot.com/everlasting-blade-of-chaos) |
| wiki-location | — | Nguyên liệu | in_progress | in_progress | in_progress | Eternal Drakath Set. Phần thưởng cố định cùng Eternal Chaos Tassels. Dùng chung một lần nộp để nhận cả hai. Chưa chốt tổng nguyên liệu lồng sâu hoặc nhánh thay thế. [Nguồn](https://aqwwiki.wikidot.com/hero-s-quests) |
| wiki-location | — | Hướng dẫn farm | complete | complete | complete | Eternal Drakath Set. Phần thưởng cố định cùng Eternal Chaos Tassels. Dùng chung một lần nộp để nhận cả hai. [Nguồn](https://aqwwiki.wikidot.com/hero-s-quests) |
| wiki-location | reviewed-acquire | Nguyên liệu từng quest | complete | complete | complete | Số lượng và tên hàng khớp panel nguồn nav-2/panel-5. [Nguồn](https://aqwwiki.wikidot.com/hero-s-quests) |
| wiki-location | hero-s-quests:eternal-drakath-set | Nguyên liệu từng quest | complete | complete | complete | Số lượng và tên hàng khớp panel nguồn nav-2/panel-5. [Nguồn](https://aqwwiki.wikidot.com/hero-s-quests) |

### evolved-blood-of-nulgath — PARTIAL

Flow like Blood, AC hoặc Non-AC. Mỗi lựa chọn có điều kiện sở hữu riêng. [Wiki item](https://aqwwiki.wikidot.com/evolved-blood-of-nulgath)

Ảnh đã đối chiếu `public/images/aqw/farm-reviewed/evolved-blood-of-nulgath.png` · SHA-256 `f8d21a5b47f8123210f7973c0cf1bf20bbea158a88b1532c5042ced158141600`.

| Route | Quest | Trường | Baseline gói | Trước sửa | Sau sửa | Quyết định |
| --- | --- | --- | --- | --- | --- | --- |
| — | — | Thông số | in_progress | in_progress | in_progress | Đã đối chiếu danh tính và các trường có chứng cứ riêng. Xem dòng con cho các trường còn mở. [Nguồn](https://aqwwiki.wikidot.com/evolved-blood-of-nulgath) |
| — | — | Thông số / Membership | in_progress | in_progress | in_progress | Snapshot không có tag membership trực tiếp cho gear. Cần phân biệt membership của gear và điều kiện nhận. [Nguồn](https://aqwwiki.wikidot.com/evolved-blood-of-nulgath) |
| — | — | Thông số / Rarity | in_progress | in_progress | in_progress | Wiki Rarity đọc được là Epic Rarity. [Nguồn](https://aqwwiki.wikidot.com/evolved-blood-of-nulgath) |
| — | — | Thông số / Availability | in_progress | in_progress | in_progress | Trang nguồn chỉ chứng minh đường nhận và điều kiện ghi trên Wiki. Chưa kiểm chứng truy cập trong game. [Nguồn](https://aqwwiki.wikidot.com/evolved-blood-of-nulgath) |
| — | — | Thông số / Level | in_progress | in_progress | in_progress | Snapshot chưa xác định Base Level. Các giới hạn Level nhận quest/map không dùng thay Base Level. [Nguồn](https://aqwwiki.wikidot.com/evolved-blood-of-nulgath) |
| — | — | Thông số / Mô tả | complete | complete | complete | Bản Việt hiện có đã được đối chiếu nội dung Description. Hiệu ứng có cột Boost riêng. [Nguồn](https://aqwwiki.wikidot.com/evolved-blood-of-nulgath) |
| — | — | Boost | not_applicable | not_applicable | in_progress | Thiếu nguồn xác nhận không có Boost trang bị. Tình trạng chờ chứng cứ dù snapshot không ghi Boost. [Nguồn](https://aqwwiki.wikidot.com/evolved-blood-of-nulgath) |
| wiki-location | — | Nguyên liệu | missing | missing | complete | Flow like Blood, AC hoặc Non-AC. Mỗi lựa chọn có điều kiện sở hữu riêng. Chín công thức trực tiếp đã khôi phục. Nguồn sâu và lịch farm theo lựa chọn còn mở. [Nguồn](https://aqwwiki.wikidot.com/evolved-blood-orb-s-quests) |
| wiki-location | — | Hướng dẫn farm | in_progress | in_progress | in_progress | Flow like Blood, AC hoặc Non-AC. Mỗi lựa chọn có điều kiện sở hữu riêng. [Nguồn](https://aqwwiki.wikidot.com/evolved-blood-orb-s-quests) |
| wiki-location | evolved-blood-orb-s-quests:flow-like-blood | Nguyên liệu từng quest | in_progress | in_progress | in_progress | Số lượng và tên hàng khớp panel nguồn nav-0/panel-0. [Nguồn](https://aqwwiki.wikidot.com/evolved-blood-orb-s-quests) |
| wiki-location | evolved-blood-orb-s-quests:flow-like-blood-ac | Nguyên liệu từng quest | in_progress | in_progress | in_progress | Số lượng và tên hàng khớp panel nguồn nav-0/panel-1. [Nguồn](https://aqwwiki.wikidot.com/evolved-blood-orb-s-quests) |
| wiki-location | evolved-blood-orb-s-quests:flow-like-blood-non-ac | Nguyên liệu từng quest | in_progress | in_progress | in_progress | Số lượng và tên hàng khớp panel nguồn nav-0/panel-2. [Nguồn](https://aqwwiki.wikidot.com/evolved-blood-orb-s-quests) |

### evolved-blood-orb — PARTIAL

Merge với Dirtlicker tại Arch Portal. Chỉ chủ pet mở được quest. [Wiki item](https://aqwwiki.wikidot.com/evolved-blood-orb)

Ảnh đã đối chiếu `public/images/aqw/farm-reviewed/evolved-blood-orb.png` · SHA-256 `fb7682a50f43d3d61f918d65bfaf7ea000ef77dd88d2efade929323a279b346e`.

| Route | Quest | Trường | Baseline gói | Trước sửa | Sau sửa | Quyết định |
| --- | --- | --- | --- | --- | --- | --- |
| — | — | Thông số | in_progress | in_progress | in_progress | Đã đối chiếu danh tính và các trường có chứng cứ riêng. Xem dòng con cho các trường còn mở. [Nguồn](https://aqwwiki.wikidot.com/evolved-blood-orb) |
| — | — | Thông số / Membership | in_progress | in_progress | in_progress | Đối chiếu tag gear với membership; giữ điều kiện pet/nhà/map trong route. [Nguồn](https://aqwwiki.wikidot.com/evolved-blood-orb) |
| — | — | Thông số / Rarity | in_progress | in_progress | in_progress | Wiki Rarity đọc được là Epic Rarity. [Nguồn](https://aqwwiki.wikidot.com/evolved-blood-orb) |
| — | — | Thông số / Availability | in_progress | in_progress | in_progress | Trang nguồn chỉ chứng minh đường nhận và điều kiện ghi trên Wiki. Chưa kiểm chứng truy cập trong game. [Nguồn](https://aqwwiki.wikidot.com/evolved-blood-orb) |
| — | — | Thông số / Level | in_progress | in_progress | in_progress | Snapshot chưa xác định Base Level. Các giới hạn Level nhận quest/map không dùng thay Base Level. [Nguồn](https://aqwwiki.wikidot.com/evolved-blood-orb) |
| — | — | Thông số / Mô tả | complete | complete | complete | Bản Việt hiện có đã được đối chiếu nội dung Description. Hiệu ứng có cột Boost riêng. [Nguồn](https://aqwwiki.wikidot.com/evolved-blood-orb) |
| — | — | Boost | not_applicable | not_applicable | in_progress | Thiếu nguồn xác nhận không có Boost trang bị. Tình trạng chờ chứng cứ dù snapshot không ghi Boost. [Nguồn](https://aqwwiki.wikidot.com/evolved-blood-orb) |
| wiki-location | — | Nguyên liệu | in_progress | in_progress | in_progress | Merge với Dirtlicker tại Arch Portal. Chỉ chủ pet mở được quest. Chưa chốt tổng nguyên liệu lồng sâu hoặc nhánh thay thế. [Nguồn](https://aqwwiki.wikidot.com/dirtlicker-s-shop) |
| wiki-location | — | Hướng dẫn farm | complete | complete | complete | Merge với Dirtlicker tại Arch Portal. Chỉ chủ pet mở được quest. [Nguồn](https://aqwwiki.wikidot.com/dirtlicker-s-shop) |
| wiki-location | — | Nguyên liệu từng quest | missing | missing | missing | Nhận trực tiếp từ Merge. Công thức có tại shop, scanner v1 vẫn đòi một quest. [Nguồn](https://aqwwiki.wikidot.com/dirtlicker-s-shop) |

### evolved-hex-of-nulgath — PARTIAL

Unlock the Evolved Hex Armor, Rare hoặc Arcane. Mỗi lựa chọn có điều kiện sở hữu riêng. [Wiki item](https://aqwwiki.wikidot.com/evolved-hex-of-nulgath)

Ảnh đã đối chiếu `public/images/aqw/equipment-sets/evolved-hex-of-nulgath.png` · SHA-256 `80f0582e37c016576a7bd3c479ce31cb6c61ef0f5868a339f6ca2c5050f548be`.

| Route | Quest | Trường | Baseline gói | Trước sửa | Sau sửa | Quyết định |
| --- | --- | --- | --- | --- | --- | --- |
| — | — | Thông số | in_progress | in_progress | in_progress | Đã đối chiếu danh tính và các trường có chứng cứ riêng. Xem dòng con cho các trường còn mở. [Nguồn](https://aqwwiki.wikidot.com/evolved-hex-of-nulgath) |
| — | — | Thông số / Membership | in_progress | in_progress | in_progress | Snapshot không có tag membership trực tiếp cho gear. Cần phân biệt membership của gear và điều kiện nhận. [Nguồn](https://aqwwiki.wikidot.com/evolved-hex-of-nulgath) |
| — | — | Thông số / Rarity | in_progress | in_progress | in_progress | Wiki Rarity đọc được là Epic Rarity. [Nguồn](https://aqwwiki.wikidot.com/evolved-hex-of-nulgath) |
| — | — | Thông số / Availability | in_progress | in_progress | in_progress | Trang nguồn chỉ chứng minh đường nhận và điều kiện ghi trên Wiki. Chưa kiểm chứng truy cập trong game. [Nguồn](https://aqwwiki.wikidot.com/evolved-hex-of-nulgath) |
| — | — | Thông số / Level | in_progress | in_progress | in_progress | Snapshot chưa xác định Base Level. Các giới hạn Level nhận quest/map không dùng thay Base Level. [Nguồn](https://aqwwiki.wikidot.com/evolved-hex-of-nulgath) |
| — | — | Thông số / Mô tả | complete | complete | complete | Bản Việt hiện có đã được đối chiếu nội dung Description. Hiệu ứng có cột Boost riêng. [Nguồn](https://aqwwiki.wikidot.com/evolved-hex-of-nulgath) |
| — | — | Boost | not_applicable | not_applicable | in_progress | Thiếu nguồn xác nhận không có Boost trang bị. Tình trạng chờ chứng cứ dù snapshot không ghi Boost. [Nguồn](https://aqwwiki.wikidot.com/evolved-hex-of-nulgath) |
| wiki-location | — | Nguyên liệu | missing | missing | complete | Unlock the Evolved Hex Armor, Rare hoặc Arcane. Mỗi lựa chọn có điều kiện sở hữu riêng. Chín công thức trực tiếp đã khôi phục. Nguồn sâu và lịch farm theo lựa chọn còn mở. [Nguồn](https://aqwwiki.wikidot.com/evolved-hex-orb-s-quests) |
| wiki-location | — | Hướng dẫn farm | in_progress | in_progress | in_progress | Unlock the Evolved Hex Armor, Rare hoặc Arcane. Mỗi lựa chọn có điều kiện sở hữu riêng. [Nguồn](https://aqwwiki.wikidot.com/evolved-hex-orb-s-quests) |
| wiki-location | evolved-hex-orb-s-quests:unlock-the-evolved-hex-armor | Nguyên liệu từng quest | in_progress | in_progress | in_progress | Số lượng và tên hàng khớp panel nguồn nav-0/panel-0. [Nguồn](https://aqwwiki.wikidot.com/evolved-hex-orb-s-quests) |
| wiki-location | evolved-hex-orb-s-quests:unlock-the-evolved-hex-rare | Nguyên liệu từng quest | in_progress | in_progress | in_progress | Số lượng và tên hàng khớp panel nguồn nav-0/panel-1. [Nguồn](https://aqwwiki.wikidot.com/evolved-hex-orb-s-quests) |
| wiki-location | evolved-hex-orb-s-quests:unlock-the-evolved-hex-arcane | Nguyên liệu từng quest | in_progress | in_progress | in_progress | Số lượng và tên hàng khớp panel nguồn nav-0/panel-2. [Nguồn](https://aqwwiki.wikidot.com/evolved-hex-orb-s-quests) |

### evolved-primal-orb — PARTIAL

Nhận 0 AC từ Book of Lore khi có 6 Year Upgrade. Pet tăng 25% CP, EXP, Gold và Reputation. [Wiki item](https://aqwwiki.wikidot.com/evolved-primal-orb)

Ảnh đã đối chiếu `public/images/aqw/farm-reviewed/evolved-primal-orb.png` · SHA-256 `29879ff0a636e31bea119fcc9c269cdda167f7e1929c95e0c4ab2e0a7a929178`.

| Route | Quest | Trường | Baseline gói | Trước sửa | Sau sửa | Quyết định |
| --- | --- | --- | --- | --- | --- | --- |
| — | — | Thông số | in_progress | in_progress | in_progress | Đã đối chiếu danh tính và các trường có chứng cứ riêng. Xem dòng con cho các trường còn mở. [Nguồn](https://aqwwiki.wikidot.com/evolved-primal-orb) |
| — | — | Thông số / Membership | in_progress | in_progress | in_progress | Snapshot không có tag membership trực tiếp cho gear. Cần phân biệt membership của gear và điều kiện nhận. [Nguồn](https://aqwwiki.wikidot.com/evolved-primal-orb) |
| — | — | Thông số / Rarity | in_progress | in_progress | in_progress | Wiki Rarity đọc được là Legendary Rarity. [Nguồn](https://aqwwiki.wikidot.com/evolved-primal-orb) |
| — | — | Thông số / Availability | in_progress | in_progress | in_progress | Trang nguồn chỉ chứng minh đường nhận và điều kiện ghi trên Wiki. Chưa kiểm chứng truy cập trong game. [Nguồn](https://aqwwiki.wikidot.com/evolved-primal-orb) |
| — | — | Thông số / Level | in_progress | in_progress | in_progress | Snapshot chưa xác định Base Level. Các giới hạn Level nhận quest/map không dùng thay Base Level. [Nguồn](https://aqwwiki.wikidot.com/evolved-primal-orb) |
| — | — | Thông số / Mô tả | complete | complete | complete | Bản Việt hiện có đã được đối chiếu nội dung Description. Hiệu ứng có cột Boost riêng. [Nguồn](https://aqwwiki.wikidot.com/evolved-primal-orb) |
| — | — | Boost | missing | missing | complete | classPoints 25%, experience 25%, gold 25%, reputation 25% [Nguồn](https://aqwwiki.wikidot.com/evolved-primal-orb) |
| wiki-location | — | Nguyên liệu | not_applicable | not_applicable | not_applicable | Trực tiếp từ shop Book of Lore giá 0 AC và có điều kiện huy hiệu. [Nguồn](https://aqwwiki.wikidot.com/6-year-upgrade-badge) |
| wiki-location | — | Hướng dẫn farm | complete | complete | complete | Nhận 0 AC từ Book of Lore khi có 6 Year Upgrade. Pet tăng 25% CP, EXP, Gold và Reputation. [Nguồn](https://aqwwiki.wikidot.com/6-year-upgrade-badge) |
| wiki-location | — | Nguyên liệu từng quest | not_applicable | not_applicable | not_applicable | Trực tiếp từ shop Book of Lore giá 0 AC và có điều kiện huy hiệu. [Nguồn](https://aqwwiki.wikidot.com/6-year-upgrade-badge) |

### evolved-shadow-of-nulgath — PARTIAL

Reborn in the Dark Side, Rare hoặc Shadow. Mỗi lựa chọn có điều kiện sở hữu riêng. [Wiki item](https://aqwwiki.wikidot.com/evolved-shadow-of-nulgath)

Ảnh đã đối chiếu `public/images/aqw/farm-reviewed/evolved-shadow-of-nulgath.png` · SHA-256 `3fbb86b14863db93657edb4448b5d90f3b050cdbcc315d9833f3cda504d28acf`.

| Route | Quest | Trường | Baseline gói | Trước sửa | Sau sửa | Quyết định |
| --- | --- | --- | --- | --- | --- | --- |
| — | — | Thông số | in_progress | in_progress | in_progress | Đã đối chiếu danh tính và các trường có chứng cứ riêng. Xem dòng con cho các trường còn mở. [Nguồn](https://aqwwiki.wikidot.com/evolved-shadow-of-nulgath) |
| — | — | Thông số / Membership | in_progress | in_progress | in_progress | Snapshot không có tag membership trực tiếp cho gear. Cần phân biệt membership của gear và điều kiện nhận. [Nguồn](https://aqwwiki.wikidot.com/evolved-shadow-of-nulgath) |
| — | — | Thông số / Rarity | in_progress | in_progress | in_progress | Wiki Rarity đọc được là Epic Rarity. [Nguồn](https://aqwwiki.wikidot.com/evolved-shadow-of-nulgath) |
| — | — | Thông số / Availability | in_progress | in_progress | in_progress | Trang nguồn chỉ chứng minh đường nhận và điều kiện ghi trên Wiki. Chưa kiểm chứng truy cập trong game. [Nguồn](https://aqwwiki.wikidot.com/evolved-shadow-of-nulgath) |
| — | — | Thông số / Level | in_progress | in_progress | in_progress | Snapshot chưa xác định Base Level. Các giới hạn Level nhận quest/map không dùng thay Base Level. [Nguồn](https://aqwwiki.wikidot.com/evolved-shadow-of-nulgath) |
| — | — | Thông số / Mô tả | complete | complete | complete | Bản Việt hiện có đã được đối chiếu nội dung Description. Hiệu ứng có cột Boost riêng. [Nguồn](https://aqwwiki.wikidot.com/evolved-shadow-of-nulgath) |
| — | — | Boost | not_applicable | not_applicable | in_progress | Thiếu nguồn xác nhận không có Boost trang bị. Tình trạng chờ chứng cứ dù snapshot không ghi Boost. [Nguồn](https://aqwwiki.wikidot.com/evolved-shadow-of-nulgath) |
| wiki-location | — | Nguyên liệu | missing | missing | complete | Reborn in the Dark Side, Rare hoặc Shadow. Mỗi lựa chọn có điều kiện sở hữu riêng. Chín công thức trực tiếp đã khôi phục. Nguồn sâu và lịch farm theo lựa chọn còn mở. [Nguồn](https://aqwwiki.wikidot.com/evolved-shadow-orb-s-quests) |
| wiki-location | — | Hướng dẫn farm | in_progress | in_progress | in_progress | Reborn in the Dark Side, Rare hoặc Shadow. Mỗi lựa chọn có điều kiện sở hữu riêng. [Nguồn](https://aqwwiki.wikidot.com/evolved-shadow-orb-s-quests) |
| wiki-location | evolved-shadow-orb-s-quests:reborn-in-the-dark-side | Nguyên liệu từng quest | in_progress | in_progress | in_progress | Số lượng và tên hàng khớp panel nguồn nav-0/panel-0. [Nguồn](https://aqwwiki.wikidot.com/evolved-shadow-orb-s-quests) |
| wiki-location | evolved-shadow-orb-s-quests:reborn-in-the-dark-side-rare | Nguyên liệu từng quest | in_progress | in_progress | in_progress | Số lượng và tên hàng khớp panel nguồn nav-0/panel-1. [Nguồn](https://aqwwiki.wikidot.com/evolved-shadow-orb-s-quests) |
| wiki-location | evolved-shadow-orb-s-quests:reborn-in-the-dark-side-shadow | Nguyên liệu từng quest | in_progress | in_progress | in_progress | Số lượng và tên hàng khớp panel nguồn nav-0/panel-2. [Nguồn](https://aqwwiki.wikidot.com/evolved-shadow-orb-s-quests) |

### evolved-shadow-orb — PARTIAL

Merge với Dirtlicker. Pet yêu cầu Membership. Công thức dùng hai Voucher Nulgath thuộc hai phiên bản. [Wiki item](https://aqwwiki.wikidot.com/evolved-shadow-orb)

Ảnh đã đối chiếu `public/images/aqw/farm-reviewed/evolved-shadow-orb.png` · SHA-256 `32bea387debd987de80647b1673b4ec8a397bd3c05b0d569e091a3ed2b3c1312`.

| Route | Quest | Trường | Baseline gói | Trước sửa | Sau sửa | Quyết định |
| --- | --- | --- | --- | --- | --- | --- |
| — | — | Thông số | in_progress | in_progress | in_progress | Đã đối chiếu danh tính và các trường có chứng cứ riêng. Xem dòng con cho các trường còn mở. [Nguồn](https://aqwwiki.wikidot.com/evolved-shadow-orb) |
| — | — | Thông số / Membership | in_progress | in_progress | in_progress | Đối chiếu tag gear với membership; giữ điều kiện pet/nhà/map trong route. [Nguồn](https://aqwwiki.wikidot.com/evolved-shadow-orb) |
| — | — | Thông số / Rarity | in_progress | in_progress | in_progress | Wiki Rarity đọc được là Epic Rarity. [Nguồn](https://aqwwiki.wikidot.com/evolved-shadow-orb) |
| — | — | Thông số / Availability | in_progress | in_progress | in_progress | Trang nguồn chỉ chứng minh đường nhận và điều kiện ghi trên Wiki. Chưa kiểm chứng truy cập trong game. [Nguồn](https://aqwwiki.wikidot.com/evolved-shadow-orb) |
| — | — | Thông số / Level | in_progress | in_progress | in_progress | Snapshot chưa xác định Base Level. Các giới hạn Level nhận quest/map không dùng thay Base Level. [Nguồn](https://aqwwiki.wikidot.com/evolved-shadow-orb) |
| — | — | Thông số / Mô tả | complete | complete | complete | Bản Việt hiện có đã được đối chiếu nội dung Description. Hiệu ứng có cột Boost riêng. [Nguồn](https://aqwwiki.wikidot.com/evolved-shadow-orb) |
| — | — | Boost | not_applicable | not_applicable | in_progress | Thiếu nguồn xác nhận không có Boost trang bị. Tình trạng chờ chứng cứ dù snapshot không ghi Boost. [Nguồn](https://aqwwiki.wikidot.com/evolved-shadow-orb) |
| wiki-location | — | Nguyên liệu | in_progress | in_progress | in_progress | Merge với Dirtlicker. Pet yêu cầu Membership. Công thức dùng hai Voucher Nulgath thuộc hai phiên bản. Chưa chốt tổng nguyên liệu lồng sâu hoặc nhánh thay thế. [Nguồn](https://aqwwiki.wikidot.com/dirtlicker-s-shop) |
| wiki-location | — | Hướng dẫn farm | complete | complete | complete | Merge với Dirtlicker. Pet yêu cầu Membership. Công thức dùng hai Voucher Nulgath thuộc hai phiên bản. [Nguồn](https://aqwwiki.wikidot.com/dirtlicker-s-shop) |
| wiki-location | — | Nguyên liệu từng quest | missing | missing | missing | Nhận trực tiếp từ Merge. Công thức có tại shop, scanner v1 vẫn đòi một quest. [Nguồn](https://aqwwiki.wikidot.com/dirtlicker-s-shop) |

### exalted-apotheosis — PARTIAL

Exaltia Merge. Tổng là Ezrajal 24, Warden 24, Engineer 16, Exalted Node 600 và 10 mỗi loại còn lại. [Wiki item](https://aqwwiki.wikidot.com/exalted-apotheosis)

Ảnh đã đối chiếu `public/images/aqw/weapons/item-apotheosis.png` · SHA-256 `7a01754e411cd7f65504a0f3ee0d85cccd91c75bda22ffc3b4485ce4b503f09a`.

| Route | Quest | Trường | Baseline gói | Trước sửa | Sau sửa | Quyết định |
| --- | --- | --- | --- | --- | --- | --- |
| — | — | Thông số | complete | complete | complete | Đã đối chiếu danh tính và các trường có chứng cứ riêng. Xem dòng con cho các trường còn mở. [Nguồn](https://aqwwiki.wikidot.com/exalted-apotheosis) |
| — | — | Thông số / Membership | complete | complete | complete | Đối chiếu tag gear với membership; giữ điều kiện pet/nhà/map trong route. [Nguồn](https://aqwwiki.wikidot.com/exalted-apotheosis) |
| — | — | Thông số / Rarity | complete | complete | complete | Wiki Rarity đọc được là Champion Rarity. [Nguồn](https://aqwwiki.wikidot.com/exalted-apotheosis) |
| — | — | Thông số / Availability | in_progress | in_progress | in_progress | Trang nguồn chỉ chứng minh đường nhận và điều kiện ghi trên Wiki. Chưa kiểm chứng truy cập trong game. [Nguồn](https://aqwwiki.wikidot.com/exalted-apotheosis) |
| — | — | Thông số / Level | complete | complete | complete | Wiki ghi Base Level 95. Gate nhận quest/shop là trường riêng. [Nguồn](https://aqwwiki.wikidot.com/exalted-apotheosis) |
| — | — | Thông số / Mô tả | complete | complete | complete | Bản Việt hiện có đã được đối chiếu nội dung Description. Hiệu ứng có cột Boost riêng. [Nguồn](https://aqwwiki.wikidot.com/exalted-apotheosis) |
| — | — | Boost | missing | missing | complete | damageToAll 51% [Nguồn](https://aqwwiki.wikidot.com/exalted-apotheosis) |
| merge-1 | — | Nguyên liệu | in_progress | in_progress | complete | Exaltia Merge. Tổng là Ezrajal 24, Warden 24, Engineer 16, Exalted Node 600 và 10 mỗi loại còn lại. [Nguồn](https://aqwwiki.wikidot.com/exaltia-merge) |
| merge-1 | — | Hướng dẫn farm | complete | complete | complete | Exaltia Merge. Tổng là Ezrajal 24, Warden 24, Engineer 16, Exalted Node 600 và 10 mỗi loại còn lại. [Nguồn](https://aqwwiki.wikidot.com/exaltia-merge) |
| merge-1 | sir-cole-s-quests:unlocking-the-antechamber | Nguyên liệu từng quest | complete | complete | complete | Số lượng và tên hàng khớp panel nguồn nav-0/panel-0. [Nguồn](https://aqwwiki.wikidot.com/sir-cole-s-quests) |
| merge-1 | sir-cole-s-quests:ezrajal | Nguyên liệu từng quest | complete | complete | complete | Số lượng và tên hàng khớp panel nguồn nav-0/panel-1. [Nguồn](https://aqwwiki.wikidot.com/sir-cole-s-quests) |
| merge-1 | sir-cole-s-quests:unlocking-the-reliquary | Nguyên liệu từng quest | complete | complete | complete | Số lượng và tên hàng khớp panel nguồn nav-0/panel-2. [Nguồn](https://aqwwiki.wikidot.com/sir-cole-s-quests) |
| merge-1 | sir-cole-s-quests:the-warden | Nguyên liệu từng quest | complete | complete | complete | Số lượng và tên hàng khớp panel nguồn nav-0/panel-3. [Nguồn](https://aqwwiki.wikidot.com/sir-cole-s-quests) |
| merge-1 | sir-cole-s-quests:unlocking-the-apex | Nguyên liệu từng quest | complete | complete | complete | Số lượng và tên hàng khớp panel nguồn nav-0/panel-4. [Nguồn](https://aqwwiki.wikidot.com/sir-cole-s-quests) |
| merge-1 | sir-cole-s-quests:the-engineer | Nguyên liệu từng quest | complete | complete | complete | Số lượng và tên hàng khớp panel nguồn nav-0/panel-5. [Nguồn](https://aqwwiki.wikidot.com/sir-cole-s-quests) |
| merge-1 | sir-cole-s-quests:ultra-ezrajal | Nguyên liệu từng quest | complete | complete | complete | Số lượng và tên hàng khớp panel nguồn nav-1/panel-0. [Nguồn](https://aqwwiki.wikidot.com/sir-cole-s-quests) |
| merge-1 | sir-cole-s-quests:ultra-warden | Nguyên liệu từng quest | complete | complete | complete | Số lượng và tên hàng khớp panel nguồn nav-1/panel-1. [Nguồn](https://aqwwiki.wikidot.com/sir-cole-s-quests) |
| merge-1 | sir-cole-s-quests:ultra-engineer | Nguyên liệu từng quest | complete | complete | complete | Số lượng và tên hàng khớp panel nguồn nav-1/panel-2. [Nguồn](https://aqwwiki.wikidot.com/sir-cole-s-quests) |

### fatal-keraunos — PARTIAL

SoulForge. Cần SoulForge Hammer để mở shop. Công thức gồm 1.500 Favor, 333 Obsidian Rock và 333 Solidified Soul. [Wiki item](https://aqwwiki.wikidot.com/fatal-keraunos)

Ảnh đã đối chiếu `public/images/aqw/equipment-sets/fatal-keraunos.png` · SHA-256 `efad5b886f84110feae3f72751ff8879d2a112aaac35117f152fbf2c77023f8d`.

| Route | Quest | Trường | Baseline gói | Trước sửa | Sau sửa | Quyết định |
| --- | --- | --- | --- | --- | --- | --- |
| — | — | Thông số | in_progress | in_progress | in_progress | Đã đối chiếu danh tính và các trường có chứng cứ riêng. Xem dòng con cho các trường còn mở. [Nguồn](https://aqwwiki.wikidot.com/fatal-keraunos) |
| — | — | Thông số / Membership | in_progress | in_progress | in_progress | Snapshot không có tag membership trực tiếp cho gear. Cần phân biệt membership của gear và điều kiện nhận. [Nguồn](https://aqwwiki.wikidot.com/fatal-keraunos) |
| — | — | Thông số / Rarity | in_progress | in_progress | in_progress | Wiki Rarity đọc được là Awesome Rarity. [Nguồn](https://aqwwiki.wikidot.com/fatal-keraunos) |
| — | — | Thông số / Availability | in_progress | in_progress | in_progress | Trang nguồn chỉ chứng minh đường nhận và điều kiện ghi trên Wiki. Chưa kiểm chứng truy cập trong game. [Nguồn](https://aqwwiki.wikidot.com/fatal-keraunos) |
| — | — | Thông số / Level | in_progress | in_progress | in_progress | Snapshot chưa xác định Base Level. Các giới hạn Level nhận quest/map không dùng thay Base Level. [Nguồn](https://aqwwiki.wikidot.com/fatal-keraunos) |
| — | — | Thông số / Mô tả | complete | complete | complete | Bản Việt hiện có đã được đối chiếu nội dung Description. Hiệu ứng có cột Boost riêng. [Nguồn](https://aqwwiki.wikidot.com/fatal-keraunos) |
| — | — | Boost | not_applicable | not_applicable | in_progress | Thiếu nguồn xác nhận không có Boost trang bị. Tình trạng chờ chứng cứ dù snapshot không ghi Boost. [Nguồn](https://aqwwiki.wikidot.com/fatal-keraunos) |
| wiki-location | — | Nguyên liệu | in_progress | in_progress | complete | SoulForge. Cần SoulForge Hammer để mở shop. Công thức gồm 1.500 Favor, 333 Obsidian Rock và 333 Solidified Soul. [Nguồn](https://aqwwiki.wikidot.com/soulforge) |
| wiki-location | — | Hướng dẫn farm | complete | complete | complete | SoulForge. Cần SoulForge Hammer để mở shop. Công thức gồm 1.500 Favor, 333 Obsidian Rock và 333 Solidified Soul. [Nguồn](https://aqwwiki.wikidot.com/soulforge) |
| wiki-location | — | Nguyên liệu từng quest | missing | missing | missing | Nhận trực tiếp từ Merge. Công thức có tại shop, scanner v1 vẫn đòi một quest. [Nguồn](https://aqwwiki.wikidot.com/soulforge) |
