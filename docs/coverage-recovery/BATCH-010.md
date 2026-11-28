# BATCH 010 — PARTIAL

Đối chiếu ngày 2026-11-28 tại checkout `/Users/wstratos/Desktop/aqw-vietnam-guide`. Input từ `/Users/wstratos/Desktop/AQWVN-Codex-Batch-Recovery-20261121`. Đã đọc 288 khóa mục tiêu, manifest, quy định, báo cáo, hàng đợi liên quan, hai bản xuất guide và seed P0 của gói. Gói Desktop không có thư mục `research-jobs`. [Ledger từng trường](BATCH-010-evidence.csv)

| Audit trên 288 khóa | Missing | In progress | Complete | Not applicable |
| --- | ---: | ---: | ---: | ---: |
| Baseline và lượt trước sửa | 40 | 204 | 43 | 1 |
| Sau sửa | 16 | 208 | 64 | 0 |

Không mất khóa, không phát sinh khóa mới. **19** missing → complete nhờ xác nhận boost trang bị. **5** missing → in_progress nhờ xác nhận dấu pseudo-rare. **2** level → complete sau khi đối chiếu nhãn Base Level. Mở lại **1** boost N/A của Evolved Leprechaun vì skill và việc Wiki không nêu boost chưa đủ chứng minh. **5** trường missing “Nguyên liệu từng quest” được chứng minh N/A cho chính bước mua qua merge. Scanner vẫn báo missing ở 5 khóa này, và công thức merge thực tế vẫn được giữ. [Audit mới](audits/batch-010-after/coverage-all.json) · [Log compare](../../artifacts/qa/batch-010/compare.log)

## Nguồn và thay đổi

- Nguồn chuẩn pin hash cho 20 trang item và hai trang quest. Bộ sinh đọc câu xác nhận bonus để phân biệt All, Dragon, Human và tăng Gold/EXP/REP/CP. 5 marker pseudo-rare xác nhận điều kiện sở hữu, còn khả năng nhận hiện tại cần thử trong game. Hai Enchanted có Base Level 60. [Nulgath's Quests](https://aqwwiki.wikidot.com/nulgath-s-quests) · [Enchanted Kisshoten Naginata](https://aqwwiki.wikidot.com/enchanted-kisshoten-naginata) · [Enchanted Yokai Dragonslayer](https://aqwwiki.wikidot.com/enchanted-yokai-dragonslayer)
- 14 trang bị quest dùng đúng panel đã có trong registry. Đối chiếu số lượng nộp và vật phẩm thưởng, tái sử dụng recipe tree hiện hữu. Giữ đồ phải sở hữu ngoài số lượng nộp, slot thưởng lựa chọn ngoài fixed reward, và một lượng Nulgath Insignia ×25 cho mỗi lượt nâng cấp. Weekly thưởng 5 Insignia, tương ứng 5 lượt khi bắt đầu từ 0 và đủ điều kiện. Tuyến (Rare) của Charged Oblivion Blade dùng một biến thể pet khác, chưa thêm vào catalog trong lượt này. [Nulgath's Quests](https://aqwwiki.wikidot.com/nulgath-s-quests) · [Tercessuinotlim's Quests](https://aqwwiki.wikidot.com/tercessuinotlim-s-quests)
- 6 merge giữ recipe trực tiếp. Hai Enchanted dùng Haku War Shop. Hai Fabled dùng Shadow Merge. Evolved Leprechaun dùng shop mùa lễ. Exalted Duality dùng Exaltia Merge và hai vũ khí Ultima. Hai nhánh Ultima có chi phí riêng, nên 4 Insignia mỗi loại ở recipe cuối không đại diện tổng từ đầu. [Haku War Shop](https://aqwwiki.wikidot.com/haku-war-shop) · [Shadow Merge](https://aqwwiki.wikidot.com/shadow-merge) · [Lucky Day Shamrock Fair Merge Shop](https://aqwwiki.wikidot.com/lucky-day-shamrock-fair-merge-shop) · [Exaltia Merge](https://aqwwiki.wikidot.com/exaltia-merge)
- Leaf spot-check xác nhận Chaos Tentacles rơi từ Super Death, Unmoulded Fiend Essence đến từ Swindle, và Phoenix Blade có nhiều cách nhận. Chưa xác minh đủ mọi leaf, tỉ lệ rơi, điều kiện và cây chi phí tích lũy. [Chaos Tentacles](https://aqwwiki.wikidot.com/chaos-tentacles) · [Unmoulded Fiend Essence](https://aqwwiki.wikidot.com/unmoulded-fiend-essence) · [Phoenix Blade](https://aqwwiki.wikidot.com/phoenix-blade)
- Cả 20 ảnh local khớp SHA-256 và URL nguồn trên đúng trang Wiki, đọc được kích thước và hiển thị trên cả hai viewport. Tái sử dụng asset đã lưu cùng credit, không tải artwork mới. [Ảnh, hash và URL](../../artifacts/qa/batch-010/images.json) · [Chromium](../../artifacts/qa/batch-010/browser/results.json)

## Trạng thái theo ID

| ID | Trạng thái | Missing | In progress | Nguồn chính |
| --- | --- | ---: | ---: | --- |
| `empowered-charged-oblivion-blade` | PARTIAL | 0 | 12 | [Wiki](https://aqwwiki.wikidot.com/empowered-charged-oblivion-blade) |
| `empowered-evolved-blood` | PARTIAL | 1 | 19 | [Wiki](https://aqwwiki.wikidot.com/empowered-evolved-blood) |
| `empowered-evolved-fiend` | PARTIAL | 1 | 12 | [Wiki](https://aqwwiki.wikidot.com/empowered-evolved-fiend) |
| `empowered-evolved-hex` | PARTIAL | 1 | 19 | [Wiki](https://aqwwiki.wikidot.com/empowered-evolved-hex) |
| `empowered-evolved-shadow` | PARTIAL | 1 | 19 | [Wiki](https://aqwwiki.wikidot.com/empowered-evolved-shadow) |
| `empowered-evolved-void` | PARTIAL | 1 | 12 | [Wiki](https://aqwwiki.wikidot.com/empowered-evolved-void) |
| `empowered-legacy-of-nulgath` | PARTIAL | 0 | 11 | [Wiki](https://aqwwiki.wikidot.com/empowered-legacy-of-nulgath) |
| `empowered-overfiend-blade` | PARTIAL | 1 | 12 | [Wiki](https://aqwwiki.wikidot.com/empowered-overfiend-blade) |
| `empowered-prismatic-manslayer` | PARTIAL | 1 | 10 | [Wiki](https://aqwwiki.wikidot.com/empowered-prismatic-manslayer) |
| `empowered-prismatic-manslayers` | PARTIAL | 1 | 10 | [Wiki](https://aqwwiki.wikidot.com/empowered-prismatic-manslayers) |
| `empowered-shadow-spear` | PARTIAL | 0 | 11 | [Wiki](https://aqwwiki.wikidot.com/empowered-shadow-spear) |
| `empowered-sole-bloodletter` | PARTIAL | 0 | 6 | [Wiki](https://aqwwiki.wikidot.com/empowered-sole-bloodletter) |
| `empowered-ungodly-reavers` | PARTIAL | 1 | 12 | [Wiki](https://aqwwiki.wikidot.com/empowered-ungodly-reavers) |
| `empowered-worshipper-of-nulgath` | PARTIAL | 0 | 11 | [Wiki](https://aqwwiki.wikidot.com/empowered-worshipper-of-nulgath) |
| `enchanted-kisshoten-naginata` | PARTIAL | 1 | 5 | [Wiki](https://aqwwiki.wikidot.com/enchanted-kisshoten-naginata) |
| `enchanted-yokai-dragonslayer` | PARTIAL | 1 | 5 | [Wiki](https://aqwwiki.wikidot.com/enchanted-yokai-dragonslayer) |
| `evolved-leprechaun-merge` | PARTIAL | 2 | 6 | [Wiki](https://aqwwiki.wikidot.com/evolved-leprechaun-merge) |
| `exalted-duality` | PARTIAL | 1 | 4 | [Wiki](https://aqwwiki.wikidot.com/exalted-duality) |
| `fabled-doom-blade` | PARTIAL | 1 | 6 | [Wiki](https://aqwwiki.wikidot.com/fabled-doom-blade) |
| `fabled-doomknight` | PARTIAL | 1 | 6 | [Wiki](https://aqwwiki.wikidot.com/fabled-doomknight) |


## Trường còn mở và QA

- 5 khóa merge có bằng chứng N/A. 11 khóa missing còn lại cần rarity hoặc availability. Các trường in_progress chủ yếu còn thiếu điều kiện nhận, nguồn leaf, metadata hoặc mô tả. Năm armor Evolved, Overfiend, Reavers, hai Manslayer và Exalted Duality chưa có xác nhận live availability. Seasonal của Evolved Leprechaun không cung cấp lịch mở hiện hành hay rarity. [Ma trận theo trường](BATCH-010-unresolved.csv)
- Sửa `content-sources/farm/source-recovery/batch-010.json`, snapshot singular Manslayer, `scripts/lib/farm-batch010-recovery.mjs`, điểm gọi trong `scripts/build-farm-v2.mjs` và catalog sinh. Thêm regression Batch 010. Test bảo toàn của Batch 009 phát hiện đúng các chỉnh sửa Batch 010 trên fixture cũ, sau đó replay overlay mới để vẫn so khớp từng record và shared quest. So sánh độc lập catalog trước/sau ghi 703 record ngoài batch giữ nguyên.
- `git diff --check`, typecheck, lint, production build PASS. Test scoped 25/25 trước build, 37/37 sau build. Chromium PASS 40/40 tại 375px và 1440px. [Log QA](../../artifacts/qa/batch-010/verification.json)
- Checkpoint PARTIAL, QA PASS. Batch 011 chưa chạy.
