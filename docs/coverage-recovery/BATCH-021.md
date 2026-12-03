# BATCH 021 — Phục hồi dữ liệu Farm

**PARTIAL / QA FAIL.** Phạm vi gồm 20 ID Farm. Sổ bằng chứng ghi đủ 344 khóa gốc và 5 khóa mới, với giá trị trước/sau, trạng thái audit, nguồn, ngày đối chiếu và hash ảnh. Baseline của checkout khớp trạng thái cả 344 khóa CSV. Đối chiếu ngày 30/11/2026. [Sổ bằng chứng](BATCH-021-evidence.csv) · [Audit trước](audits/batch-021-before/scan/coverage.json) · [Audit sau](audits/batch-021-after/coverage-all.json) · [Log batchctl compare](../../artifacts/qa/batch-021/compare.log)

## Kết quả đối chiếu

- Trong 20 khóa missing ban đầu, 12 Boost chuyển complete và 3 Availability chuyển in_progress sau khi xác nhận giao dịch được Wiki liệt kê. Legion Forge Visor có chứng cứ để xếp **nguyên liệu quest nhận trực tiếp** vào N/A. Scanner bên ngoài vẫn ghi khóa này là missing. Bốn Class chưa có nguồn ghi Rarity hiện hành. Tám Boost mang nhãn `none` trước đó chuyển về chờ xác minh vì nguồn hiện có thiếu khẳng định về boost âm tính. [Sổ bằng chứng theo trường](BATCH-021-evidence.csv)
- Năm món FireAvatar có công thức lần lượt là Claws (2 Insignia + 10 Favor), Hood (2 + 15), Khopesh (14 + 40), Pyromancer (20 + 75) và Runes (2 + 10). Mỗi lượt Daily Ultra Avatar Tyndarius cho 2 Insignia và mỗi lượt Avatar's Rage cho 1 Favor. Bảng tổng chế độ Insignia dùng đầu vào của hai quest và để công thức đổi ở bảng trực tiếp để tránh cộng cả token lẫn nguyên liệu kiếm token. Avatar of Fire là điều kiện mở khóa. [FireAvatar Merge](https://aqwwiki.wikidot.com/fireavatar-merge) · [Galanoth's Quests](https://aqwwiki.wikidot.com/galanoth-s-quests)
- Legion Forge Visor đổi bằng Legion Undead Visor ×1 và Soul Essence ×3. Từ 0 nguyên liệu, ba lượt Let it Burn đủ 3 Essence và có thể chọn Visor trong một trong ba lượt. Chi phí cho ba lượt là Grrberus’ Flame ×3 và Soul Sand ×9. Legion Bonfire thuộc điều kiện sở hữu và chi phí lấy Bonfire còn nằm ngoài tổng đã kiểm chứng. Legion DragonBlade tiêu hao DragonBlade of Nulgath ×1 và Legion Token ×5.000 tại Undead Legion Merge. Các bước gia nhập Legion giữ vai trò mở khóa. [Vulcar’s Merge](https://aqwwiki.wikidot.com/vulcar-s-merge) · [Let it Burn](https://aqwwiki.wikidot.com/legion-bonfire-s-quest) · [Undead Legion Merge](https://aqwwiki.wikidot.com/undead-legion-merge)
- Các món từ In the Beasts’ Shadow, Wavering Illusions và Persisting Mayhem dùng phần thưởng chọn. Let's Get You a Suit và The Dark Sacrifice có phần thưởng cố định. Counterblow và Tug and Pull trao đồng thời nhiều món cố định. Đã đối chiếu 71 panel theo SHA-256, panel ID, tên và lượng nguyên liệu. Contract with the Abyss có panel khớp danh sách trống và scanner vẫn xếp in_progress. Chưa rà xong chi phí phụ thuộc và mọi điều kiện sở hữu. [Lae’s Quests](https://aqwwiki.wikidot.com/lae-s-quests) · [Kết quả theo panel](../../artifacts/qa/batch-021/quest-panel-review.json)
- Kathool Adept yêu cầu một trong hai quest Bottom Feeder hoặc Top of the Food Chain trước Call of Kathool. Khóa cũ đưa Top of the Food Chain vào danh sách trực tiếp hiện là UNOBSERVED. King’s Echo cần Echo of the King để mở Alteon’s Gear và mua với 0 AC. Infinity Titan Class nhận với 0 AC trong Book of Lore sau khi chọn gói Upgrade Bonus. Wiki hiện ghi Legendary Naval Commander giá 0 AC tại TLaPD YARRR’LY Shop cho tài khoản Membership. Giữ quầy Quibble trong lịch sử và ghi rõ tình trạng đã đóng. Farming Item Guide dòng 8800 mô tả đường mua 100.000 Gold, khác giao dịch theo mùa đang được Wiki ghi nhận. [Kathool](https://aqwwiki.wikidot.com/the-depths-of-your-madness-quests) · [Alteon’s Gear](https://aqwwiki.wikidot.com/alteon-s-gear) · [Infinity Titan Upgrade Bonus](https://aqwwiki.wikidot.com/infinity-titan-upgrade-bonus) · [TLaPD YARRR’LY Shop](https://aqwwiki.wikidot.com/tlapd-yarrr-ly-shop)
- Đã đọc các đoạn Farming Item Guide liên quan tại dòng 732–799, 5740–5747, 5874–5890, 6549–6633, 6823–6920, 7076–7209, 7312, 7481 và 8800–8801. Class Guide cung cấp diễn giải class ở dòng 238–239, 5229, 5295, 6166 và 7429–7488. Hai research seed không có mục trùng danh tính batch. Một số URL trực tiếp trả lỗi redirect loop qua web, gồm ba Omega, Claws, Hood, Runes và Legion Forge Visor. Đã dùng snapshot địa phương, bảng Wiki của shop và bản JSON nguồn Runes để xác minh các dữ kiện được nhập.

## QA và ảnh

- **20/20** ảnh local khớp URL artwork của đúng biến thể, SHA-256 registry và decode `sips`. Quyền sử dụng và credit lấy từ registry hiện có, gồm hai portrait Class và bản Khopesh có bản ghi đầy đủ trong `src/data/aqw-assets.json`. [Audit ảnh](BATCH-021-image-audit.csv)
- Targeted đạt 5/5. TypeScript và lint đạt. Suite liên quan đạt 33/37. Cả bốn lỗi trong `tests/farm-v2.test.mjs` đều lặp lại từ baseline 28/32 và liên quan đến URL Burning Blade, material tree Hollowborn Oblivion Blade, map shop bị mượn và số route của adapter. Sau chỉnh bảng tổng FireAvatar, đã chạy lại targeted và kiểm tra giao diện riêng cho bảng đó. [Targeted](../../artifacts/qa/batch-021/targeted.log) · [TypeScript](../../artifacts/qa/batch-021/typecheck-final.log) · [Lint](../../artifacts/qa/batch-021/lint.log) · [Suite trước](../../artifacts/qa/batch-021/targeted-before.log) · [Suite sau](../../artifacts/qa/batch-021/related-final.log)
- Production build cô lập hoàn tất Vite và prerender 1.161 tuyến. Kiểm tra tĩnh đạt 20/20 trang mục tiêu và SHA-256 ảnh trong output. Happy DOM mở tab Hướng dẫn Farm trên sáu trang, kiểm tra điều kiện, phương thức nhận và bảng tổng FireAvatar. Hai đầu ra Farm trong checkout trùng từng byte với bản build. [Build](../../artifacts/qa/batch-021/build-material-totals.log) · [Prerender](../../artifacts/qa/batch-021/prerender-smoke.log) · [Happy DOM](../../artifacts/qa/batch-021/dom-smoke.log) · [Diff generator](../../artifacts/qa/batch-021/generated-diff.log)
- Chromium dừng do lỗi Mach port `Permission denied (1100)`. WebKit cũng thoát ở bước launch. Công cụ Playwright MCP yêu cầu phê duyệt và cấu hình phiên không cho phép cấp phê duyệt. Chưa chạy tương tác hoặc xác nhận render ảnh trên trình duyệt thật. [Log trình duyệt](../../artifacts/qa/batch-021/browser.log)

## Tình trạng từng ID

| ID | Trạng thái | Complete | In progress | Missing | N/A | Unobserved | Việc còn lại chính |
|---|---|---:|---:|---:|---:|---:|---|
| `hollowborn-omega-blades` | PARTIAL | 7 | 6 | 0 | 0 | 0 | Base Level, availability và tổng cây |
| `hollowborn-omega-sword` | PARTIAL | 7 | 6 | 0 | 0 | 0 | Base Level, availability và tổng cây |
| `hollowborn-omega-swords` | PARTIAL | 12 | 6 | 0 | 0 | 0 | Base Level, availability và tổng cây |
| `hollowborn-paladin` | PARTIAL | 7 | 5 | 0 | 0 | 0 | Availability và tổng cây |
| `hollowborn-shadow-of-fate` | PARTIAL | 34 | 5 | 0 | 0 | 0 | Availability và tổng cây gồm trang bị phải sở hữu |
| `hollowborn-shadow-of-the-legion` | PARTIAL | 9 | 6 | 0 | 0 | 0 | Membership, Base Level, availability và tổng cây |
| `hollowborn-shadows-of-the-oversoul` | PARTIAL | 15 | 7 | 0 | 0 | 0 | Base Level, availability, tổng cây và khóa quest trống |
| `hollowborn-wings-of-chaos` | PARTIAL | 9 | 6 | 0 | 0 | 0 | Base Level, availability và tổng cây |
| `idle-hollowborn-envoy-of-chaos` | PARTIAL | 12 | 6 | 0 | 0 | 0 | Base Level, availability và tổng cây |
| `infernal-flame-claws` | PARTIAL | 16 | 7 | 0 | 0 | 0 | Base Level, Boost và tổng từ đầu sau các điều kiện mở khóa |
| `infernal-flame-hood` | PARTIAL | 16 | 7 | 0 | 0 | 0 | Base Level, Boost và tổng từ đầu sau các điều kiện mở khóa |
| `infernal-flame-khopesh` | PARTIAL | 19 | 3 | 0 | 0 | 0 | Base Level và tổng từ đầu sau các điều kiện mở khóa |
| `infernal-flame-pyromancer` | PARTIAL | 16 | 6 | 0 | 0 | 0 | Base Level và tổng từ đầu sau các điều kiện mở khóa |
| `infernal-flame-runes` | PARTIAL | 16 | 7 | 0 | 0 | 0 | Base Level, Boost và tổng từ đầu sau các điều kiện mở khóa |
| `infinity-titan-class` | PARTIAL | 2 | 5 | 1 | 2 | 0 | Rarity, Membership, availability, Base Level và Boost |
| `kathool-adept` | PARTIAL | 4 | 6 | 1 | 0 | 1 | Rarity, Boost, Base Level, availability, hai cây mở khóa và khóa cũ UNOBSERVED |
| `king-s-echo` | PARTIAL | 3 | 4 | 1 | 2 | 0 | Rarity, Boost và availability |
| `legendary-naval-commander` | PARTIAL | 2 | 5 | 1 | 2 | 0 | Rarity, Boost, Base Level và lịch mở lại shop trong client |
| `legion-dragonblade-of-nulgath` | PARTIAL | 8 | 6 | 0 | 0 | 0 | Base Level, availability và nguồn/tổng hai thành phần Merge |
| `legion-forge-visor` | PARTIAL | 2 | 7 | 1 | 0 | 0 | Scanner cần đọc applicability. Còn Membership, Base Level, Boost, availability và cây Legion Bonfire |

## Tệp thay đổi và bàn giao

- Nguồn chuẩn Batch 021 ở `content-sources/farm/source-recovery/batch-021.json` và `scripts/lib/farm-batch021-recovery.mjs`, được gọi từ `scripts/build-farm-v2.mjs`. Hai đầu ra là `src/content/farm/catalog-v2.generated.json` và `src/content/farm/quest-workflows.generated.json`. Diff nội dung chỉ đổi 20 item mục tiêu và registry của Call of Kathool. Kiểm thử nằm ở `tests/farm-batch-021.test.mjs`.
- Audit sau ghi 216 complete, 116 in_progress, 5 missing, 6 N/A và 1 UNOBSERVED trên 344 khóa gốc. 5 khóa mới của Avatar's Rage đều complete. Thiếu xác minh nguồn/QA để hoàn tất. Mục kế tiếp theo manifest là 022.
