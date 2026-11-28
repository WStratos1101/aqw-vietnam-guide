# BATCH 012 — PARTIAL

Đối chiếu 2026-11-28 tại checkout `/Users/wstratos/Desktop/aqw-vietnam-guide`, với input gốc tại `/Users/wstratos/Desktop/AQWVN-Codex-Batch-Recovery-20261121`. Đã đọc 286 khóa trong CSV, manifest, quy định, báo cáo, hàng đợi, tài liệu Farming/Class gốc và seed P0. Gói trên Desktop không chứa thư mục `research-jobs`. Seed chỉ dùng để tìm nguồn. [Ledger đủ 286 khóa](BATCH-012-evidence.csv)

## Audit trước/sau

| Tập khóa | Missing | In progress | Complete | Not applicable | Unobserved |
| --- | ---: | ---: | ---: | ---: | ---: |
| Baseline từ gói | 40 | 127 | 113 | 6 | 0 |
| Trước khi sửa | 40 | 127 | 113 | 6 | 0 |
| Sau khi sửa | 22 | 131 | 133 | 0 | 0 |

Có 0 khóa mới. Chuyển trạng thái trong lượt này: `missing → complete` ×17, `not_applicable → in_progress` ×6, `in_progress → complete` ×3, `missing → in_progress` ×1. Có 16 khóa baseline missing được chứng minh N/A cho đúng bước nhận qua shop/merge. Scanner hiện vẫn có thể báo missing cho các bước đó. [Audit mới](audits/batch-012-after/coverage-all.json) · [Log compare](../../artifacts/qa/batch-012/compare.log)


## Nguồn và thay đổi

- Ba món Infernal tại Fiend Shard shop có giá 0 AC và cùng gate **The Fiend Shard's Finale**. Nguyên liệu nộp nằm ở quest mở shop. Original Drakath Armor có giá 0 AC tại Book of Lore sau **Build Drakath's Armor**, giữ cả chuỗi mở khóa. Overlay gắn bằng chứng N/A cho nguyên liệu mua trực tiếp. [Fiend Shard Shop](https://aqwwiki.wikidot.com/fiend-shard-shop) · [Confrontation's Quests](https://aqwwiki.wikidot.com/confrontation-s-quests) · [Drakath's Armor](https://aqwwiki.wikidot.com/drakath-s-armor)
- Hollowborn Oblivion Blade giữ ba quest Lae độc lập theo OR. Summoning nộp Fresh Soul ×350, hai nhánh Trading mỗi nhánh ×100. Single và Dual có điều kiện sở hữu đúng biến thể Oblivion Blade; các điều kiện này không được nhập vào recipe tiêu hao. Đã ghi nhận đường reverse merge dùng Dual Hollowborn Oblivion Blade ở Nostalgia Quest, cần xử lý như route riêng để tránh vòng lặp với route tạo bản Dual. [Lae's Quests](https://aqwwiki.wikidot.com/lae-s-quests) · [Hollowborn Oblivion Blade](https://aqwwiki.wikidot.com/hollowborn-oblivion-blade)
- Soul Jacker dùng 7 nguyên liệu của **It Calls to You** tại Fiendshard. Vật phẩm là một lựa chọn reward trên một lượt nộp. Giữ các quest mở khóa riêng khỏi recipe. [Oversoul Spirit's Quests](https://aqwwiki.wikidot.com/oversoul-spirit-s-quests)
- Từng công thức merge được đối chiếu với danh sách có số lượng trên trang item. Bổ sung bước merge cho Legion Soul Devourer và Scythe of Scourge. Spot-check leaf cho Soul Sand, Soul Essence, Pernicious Palladium of Doom, Void Essentia, Condensed Grace, Shadow Shield và Dragon Shinobi Token. Còn mở số lượt hoặc điều kiện ở các leaf chưa xác minh. [Soul Essence](https://aqwwiki.wikidot.com/soul-essence) · [Pernicious Palladium of Doom](https://aqwwiki.wikidot.com/pernicious-palladium-of-doom) · [Void Essentia](https://aqwwiki.wikidot.com/void-essentia)
- Đối chiếu boost All, đúng nhóm quái và bonus tài nguyên. Ví dụ, Shadow Blade of Despair tăng 20% XP và Infernal Claws + Runes tăng 15% All Monsters cùng 25% Gold/EXP/REP/Class Points. Có các hồ sơ boost N/A cũ thiếu bằng chứng khẳng định nên được mở lại để kiểm chứng. [Shadow Blade of Despair](https://aqwwiki.wikidot.com/shadow-blade-of-despair) · [Bảng All Monsters](https://aqwwiki.wikidot.com/boosted-items-sorted-by-boost#toc2)

## Trạng thái theo ID

| ID | Trạng thái | Missing | In progress | Nguồn |
| --- | --- | ---: | ---: | --- |
| `hollowborn-oblivion-blade` | PARTIAL | 0 | 9 | [Wiki](https://aqwwiki.wikidot.com/hollowborn-oblivion-blade) |
| `hollowborn-vindicator` | PARTIAL | 2 | 6 | [Wiki](https://aqwwiki.wikidot.com/hollowborn-vindicator) |
| `infernal-abyss-blade` | PARTIAL | 1 | 5 | [Wiki](https://aqwwiki.wikidot.com/infernal-abyss-blade) |
| `infernal-archfiend` | PARTIAL | 1 | 5 | [Wiki](https://aqwwiki.wikidot.com/infernal-archfiend) |
| `infernal-blade-of-judgement` | PARTIAL | 1 | 5 | [Wiki](https://aqwwiki.wikidot.com/infernal-blade-of-judgement) |
| `infernal-claws-runes` | PARTIAL | 1 | 5 | [Wiki](https://aqwwiki.wikidot.com/infernal-claws-runes) |
| `infernal-flame-horns` | PARTIAL | 1 | 5 | [Wiki](https://aqwwiki.wikidot.com/infernal-flame-horns) |
| `legendary-elemental-warrior` | PARTIAL | 2 | 6 | [Wiki](https://aqwwiki.wikidot.com/legendary-elemental-warrior) |
| `legion-bonfire-altar` | PARTIAL | 1 | 6 | [Wiki](https://aqwwiki.wikidot.com/legion-bonfire-altar) |
| `legion-forge-spawn` | PARTIAL | 1 | 6 | [Wiki](https://aqwwiki.wikidot.com/legion-forge-spawn) |
| `legion-soul-devourer` | PARTIAL | 1 | 7 | [Wiki](https://aqwwiki.wikidot.com/legion-soul-devourer) |
| `necrotic-blade-of-doom` | PARTIAL | 1 | 6 | [Wiki](https://aqwwiki.wikidot.com/necrotic-blade-of-doom) |
| `necrotic-sword-of-the-abyss` | PARTIAL | 1 | 5 | [Wiki](https://aqwwiki.wikidot.com/necrotic-sword-of-the-abyss) |
| `original-drakath-armor` | PARTIAL | 1 | 1 | [Wiki](https://aqwwiki.wikidot.com/original-drakath-armor) |
| `ouroboros-warlock` | PARTIAL | 1 | 5 | [Wiki](https://aqwwiki.wikidot.com/ouroboros-warlock) |
| `scythe-of-scourge` | PARTIAL | 1 | 7 | [Wiki](https://aqwwiki.wikidot.com/scythe-of-scourge) |
| `shadow-blade-of-despair` | PARTIAL | 1 | 5 | [Wiki](https://aqwwiki.wikidot.com/shadow-blade-of-despair) |
| `shadow-dragon-shinobi-class-merge` | PARTIAL | 2 | 6 | [Wiki](https://aqwwiki.wikidot.com/shadow-dragon-shinobi-class-merge) |
| `shadowscythe-general-class-merge` | PARTIAL | 2 | 6 | [Wiki](https://aqwwiki.wikidot.com/shadowscythe-general-class-merge) |
| `soul-jacker-of-nulgath` | PARTIAL | 0 | 25 | [Wiki](https://aqwwiki.wikidot.com/soul-jacker-of-nulgath) |


## Bằng chứng còn thiếu và QA

- Các ô chưa có rarity, live availability, từng material leaf, thời điểm mở seasonal hoặc bằng chứng xác nhận không có boost giữ trạng thái chờ. CSV tách trạng thái scanner khỏi kết luận nguồn và lưu cả các khóa complete ban đầu. [Ma trận theo trường](BATCH-012-unresolved.csv)
- **20/20** ảnh khớp URL nguồn đúng item, SHA-256 khớp hồ sơ và đọc được kích thước. Các ảnh còn lại nếu có được ghi chú theo ảnh. Tái sử dụng artwork local có credit. [Ảnh và hash](../../artifacts/qa/batch-012/images.json)
- Chỉnh nguồn chuẩn `content-sources/farm/source-recovery/batch-012.json`, bộ áp dụng `scripts/lib/farm-batch012-recovery.mjs`, điểm tích hợp ở build-farm-v2 và catalog sinh. Thêm regression Batch 012 và replay overlay mới ở test bảo toàn dựa trên fixture Batch 009. So sánh trước/sau giữ **703** record ngoài batch.
- QA **PASS**. git diff --check, typecheck, lint và production build PASS. Regenerate Farm, bundle và prerender cuối thành công. 17/17 test targeted, 40/40 test sau build và 40/40 ca Chromium tại 375px/1440px. [Kết quả QA](../../artifacts/qa/batch-012/verification.json) · [Chromium](../../artifacts/qa/batch-012/browser/results.json)
- Checkpoint PARTIAL. Batch 013 chưa chạy.
