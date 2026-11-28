# BATCH 013 — PARTIAL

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
