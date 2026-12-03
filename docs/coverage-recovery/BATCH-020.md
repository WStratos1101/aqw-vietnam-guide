# BATCH 020 — Khắc phục dữ liệu Farm

**Trạng thái Batch 020 là PARTIAL / QA FAIL.** Đã xử lý 20 ID và lưu đủ 310 khóa gốc theo `area, id, route_id, quest_id, field` trong [sổ bằng chứng](BATCH-020-evidence.csv). Mỗi hàng có trạng thái trước và sau, giá trị, URL, snapshot/hash của item, quyết định và kết quả QA. Đối chiếu nguồn ngày 30/11/2026.

## Audit và thay đổi dữ liệu

- Baseline gói batch và audit trước tại checkout khớp cả 310 trạng thái. Sau sửa có **153 complete, 129 in_progress, 4 missing, 2 not_applicable, 22 UNOBSERVED**. `batchctl.py compare 020` ghi 46 khóa đổi trạng thái, 0 khóa mới. [Audit trước](audits/batch-020-before/coverage.json) · [Audit sau](audits/batch-020-after/coverage-all.json) · [Log compare](../../artifacts/qa/batch-020/compare.log)
- Trong 20 khóa missing ban đầu, 14 Boost Hollowborn chuyển complete, hai chi phí Goliath chuyển in_progress vì đã có chi phí trực tiếp và còn phụ thuộc sở hữu. Ba khóa nguyên liệu quest được chứng minh N/A ở giao dịch Merge, scanner vẫn ghi missing. Rarity hiện hành của Heroic Naval Commander vẫn thiếu. Boost có nguồn dương tính của Higure cũng chuyển complete. Năm Boost từng mang nhãn xác minh âm tính được đưa về chờ nguồn.
- `Image of Dage` thưởng cả hai biến thể Goliath trong một lượt. Quest yêu cầu giữ Ultimate Lich King (Permanent), Palace Map, Indulgence và Rune of Radiance trong túi. Năm Soul ×1 là chi phí nộp. Bỏ 11 liên kết quest trực tiếp cho mỗi biến thể vì panel không nêu chúng là quest điều kiện. 22 khóa tương ứng vẫn được ghi UNOBSERVED trong sổ và cảnh báo của scanner. Các vật phẩm sở hữu còn cần cây riêng. [Image of Dage](https://aqwwiki.wikidot.com/dage-the-evil-s-quests)
- Harvest Merge có hai công thức sáu nguyên liệu với lượng Harvest Golem Parfait riêng cho cape và head. Deep Trobble Shop có công thức Higure gồm tám loại ×66 và Bounty Hunter Dubloon ×222. Hai shop đều đổi trực tiếp. [Harvest Merge](https://aqwwiki.wikidot.com/harvest-merge) · [Deep Trobble Shop](https://aqwwiki.wikidot.com/deep-trobble-shop)
- Caladbolg tiêu hao 5 Legion Token và 1 Hollow Soul mỗi lượt. Caladbolg và Altar là điều kiện đã sở hữu. Phần thưởng ngẫu nhiên nên cây để mở số lượt và tổng. [Quest của Altar](https://aqwwiki.wikidot.com/altar-of-the-hollowborn-caladbolg-s-quests)
- Heroic Naval Commander là bản mua 2.000 AC vào mùa TLaPD. Lore Artix dùng nhãn historical seasonal rare và Design Notes xác nhận tên bản AC. Công bố 05/2026 ghi đã thôi dùng nhãn Seasonal Rare. Chưa có nguồn ghi Rarity hiện hành của riêng Class này. [Shop](https://aqwwiki.wikidot.com/tlapd-yarrr-ly-shop) · [Lore Artix](https://www.aq.com/lore/classes/navalcommander) · [Đổi tên Class](https://www.aq.com/gamedesignnotes/date/2017/10) · [Đổi nhãn Rarity](https://www.aq.com/gamedesignnotes/date/2026/05)
- Đối chiếu 25 panel quest đang dùng với snapshot trùng hash và đúng mục panel. 25/25 danh sách tên và lượng nguyên liệu khớp. Cả 16 tuyến Quest trỏ đúng biến thể thưởng, gồm 10 phần thưởng cố định, 5 phần thưởng chọn và 1 phần thưởng ngẫu nhiên. Hai món từ Persisting Mayhem đều là phần thưởng chọn và cần lượt riêng. Đọc Farming Item Guide, Class Guide và hai seed theo phạm vi target. Farming Item Guide dòng 7186, 7462, 7476 và 8802 hỗ trợ các boost và tuyến mua Class. Hai seed không chứa ID Batch 020. [Kết quả từng panel](../../artifacts/qa/batch-020/quest-panel-review.json) · [Đối chiếu phần thưởng](../../artifacts/qa/batch-020/reward-review.log)

## Ảnh và QA

- Rà **20/20 ảnh local** theo URL trong snapshot đúng biến thể, SHA-256 của file và registry, decode bằng `sips` và attribution/trạng thái sử dụng có sẵn trong registry. Kiểm tra tĩnh xác nhận cả 20 trang prerender tham chiếu đúng ảnh và bản build giữ nguyên hash. [Audit ảnh](BATCH-020-image-audit.csv) · [Prerender smoke](../../artifacts/qa/batch-020/prerender-smoke.log)
- Targeted Batch 020 đạt 5/5. TypeScript và lint đạt. Production build trong bản sao cô lập hoàn tất Vite và prerender 1.161 tuyến. Hai file Farm đưa vào checkout trùng từng byte với build. Diff dữ liệu chỉ đổi 20 item và một registry quest. Giữ nguyên Farm index đã sửa trước khi tiếp tục phiên. [Targeted](../../artifacts/qa/batch-020/targeted.log) · [TypeScript](../../artifacts/qa/batch-020/typecheck-final.log) · [Lint](../../artifacts/qa/batch-020/lint-final.log) · [Build](../../artifacts/qa/batch-020/build.log)
- Suite liên quan đạt 83/86. Ba lỗi đã xuất hiện trong baseline của batch: hai assertion kỳ vọng 696 thay vì 723 mục và một assertion thiếu nguồn đăng ký cho `crulon-s-quests:armor-of-zular`. Chromium và WebKit dừng khi khởi chạy, thử phục vụ preview cũng bị chặn bind localhost. QA tương tác và ảnh render trên trình duyệt chưa xác minh. [Baseline](../../artifacts/qa/batch-020/targeted-before.log) · [Suite sau](../../artifacts/qa/batch-020/related.log) · [Browser](../../artifacts/qa/batch-020/browser.log) · [Preview](../../artifacts/qa/batch-020/preview.log)

## Tình trạng từng ID

| ID | Trạng thái | Complete | In progress | Missing | N/A | UNOBSERVED | Việc còn lại |
|---|---|---:|---:|---:|---:|---:|---|
| `hateful-goliath` | PARTIAL | 1 | 10 | 0 | 0 | 11 | Availability trong client; Base Level; Membership; chứng cứ Boost; cây bốn vật phẩm sở hữu; 11 khóa trực tiếp đã bỏ |
| `hateful-goliaths` | PARTIAL | 1 | 10 | 0 | 0 | 11 | Availability trong client; Base Level; Membership; chứng cứ Boost; cây bốn vật phẩm sở hữu; 11 khóa trực tiếp đã bỏ |
| `headless-pumpkin-cape` | PARTIAL | 2 | 7 | 1 | 0 | 0 | Availability trong client; Base Level; chứng cứ Boost; tuyến farm nguyên liệu; scanner còn báo missing quest |
| `headless-pumpkin-s-head` | PARTIAL | 2 | 7 | 1 | 0 | 0 | Availability trong client; Base Level; chứng cứ Boost; tuyến farm nguyên liệu; scanner còn báo missing quest |
| `heroic-naval-commander` | PARTIAL | 2 | 5 | 1 | 2 | 0 | Availability trong client; Base Level; chứng cứ Boost; Rarity hiện hành |
| `higure` | PARTIAL | 4 | 5 | 1 | 0 | 0 | Availability trong client; tuyến farm nguyên liệu; scanner còn báo missing quest |
| `hollowborn-archfiend` | PARTIAL | 15 | 7 | 0 | 0 | 0 | Availability trong client; Base Level; tổng và nhánh phụ thuộc |
| `hollowborn-blade-of-chaos` | PARTIAL | 11 | 6 | 0 | 0 | 0 | Availability trong client; Base Level; tổng và nhánh phụ thuộc |
| `hollowborn-blade-of-chaos-cape` | PARTIAL | 11 | 6 | 0 | 0 | 0 | Availability trong client; Base Level; tổng và nhánh phụ thuộc |
| `hollowborn-blades-of-chaos` | PARTIAL | 12 | 6 | 0 | 0 | 0 | Availability trong client; Base Level; tổng và nhánh phụ thuộc |
| `hollowborn-caladbolg` | PARTIAL | 5 | 5 | 0 | 0 | 0 | Availability trong client; Membership; cây điều kiện sở hữu và tổng của phần thưởng ngẫu nhiên |
| `hollowborn-chaos-unlocker` | PARTIAL | 7 | 6 | 0 | 0 | 0 | Availability trong client; Base Level; tổng và nhánh phụ thuộc |
| `hollowborn-chaos-unlockers` | PARTIAL | 12 | 6 | 0 | 0 | 0 | Availability trong client; Base Level; tổng và nhánh phụ thuộc |
| `hollowborn-chaos-warrior` | PARTIAL | 6 | 6 | 0 | 0 | 0 | Availability trong client; Base Level; tổng và nhánh phụ thuộc |
| `hollowborn-claw-of-chaos` | PARTIAL | 11 | 6 | 0 | 0 | 0 | Availability trong client; Base Level; tổng và nhánh phụ thuộc |
| `hollowborn-envoy-of-chaos` | PARTIAL | 11 | 6 | 0 | 0 | 0 | Availability trong client; Base Level; tổng và nhánh phụ thuộc |
| `hollowborn-eye-of-chaos` | PARTIAL | 9 | 6 | 0 | 0 | 0 | Availability trong client; Base Level; tổng và nhánh phụ thuộc |
| `hollowborn-legacy-of-nulgath` | PARTIAL | 14 | 7 | 0 | 0 | 0 | Availability trong client; Base Level; tổng và nhánh phụ thuộc |
| `hollowborn-lich-king` | PARTIAL | 8 | 6 | 0 | 0 | 0 | Availability trong client; Base Level; Membership; tổng và nhánh phụ thuộc |
| `hollowborn-lich-king-s-pride` | PARTIAL | 9 | 6 | 0 | 0 | 0 | Availability trong client; Base Level; Membership; tổng và nhánh phụ thuộc |

## Nguồn chuẩn và bàn giao

- Phần xử lý Batch 020 ở `content-sources/farm/source-recovery/batch-020.json`, `scripts/lib/farm-batch020-recovery.mjs` và điểm gọi trong `scripts/build-farm-v2.mjs`. Đầu ra là `src/content/farm/catalog-v2.generated.json` và `src/content/farm/quest-workflows.generated.json`. Kiểm thử hồi quy ở `tests/farm-batch-020.test.mjs`.
- Các hạng mục còn lại nằm trong bảng và sổ bằng chứng. Batch kế tiếp theo manifest là 021.
