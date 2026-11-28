# BATCH 014 — PARTIAL

Đối chiếu 2026-11-28 tại checkout `/Users/wstratos/Desktop/aqw-vietnam-guide`, dùng gói gốc tại `/Users/wstratos/Desktop/AQWVN-Codex-Batch-Recovery-20261121`. Đã đọc 296 khóa mục tiêu, manifest, hướng dẫn, báo cáo, hàng đợi, seed P0 và đối chiếu hai bản xuất Farming/Class Guide theo tên. Gói Desktop không chứa thư mục `research-jobs`. [Ledger đủ 296 khóa](BATCH-014-evidence.csv)

## Audit trước/sau

| Tập khóa | Missing | In progress | Complete | Not applicable | Unobserved |
| --- | ---: | ---: | ---: | ---: | ---: |
| Baseline từ gói | 20 | 118 | 154 | 4 | 0 |
| Trước sửa | 20 | 118 | 154 | 4 | 0 |
| Sau sửa | 6 | 115 | 171 | 0 | 4 |

Có 0 khóa mới. Chuyển trạng thái trong lượt này gồm `in_progress → complete` ×7, `complete → UNOBSERVED` ×4, `missing → complete` ×14, `not_applicable → in_progress` ×4. Có 5 khóa baseline missing có chứng cứ N/A đúng bước Shop hoặc Merge. Scanner có thể tiếp tục ghi missing ở bước nhận trực tiếp. Khóa unobserved do gỡ quest ngoài tuyến được lưu riêng trong ledger. [Audit mới](audits/batch-014-after/coverage-all.json) · [Log compare](../../artifacts/qa/batch-014/compare.log)


## Đối chiếu nguồn và cập nhật

- **Adept of Awe và Battle Armblades.** Hai offer có giá 0 AC sau Artifact Hunting. Nối sáu quest trong chuỗi tới đúng gate, bỏ What Does Lore Have in Store? và Awe-scention khỏi hai tuyến này. Các quest vẫn còn trong registry. Nguyên liệu hoàn thành Artifact Hunting ở riêng trong panel quest. Boost trang bị là 10% lên năm nhóm quái có tag với armor và 15% All Monsters với Armblades. [Trissa's Shop](https://aqwwiki.wikidot.com/trissa-s-shop) · [Trissa's Quests](https://aqwwiki.wikidot.com/trissa-s-quests)
- **Astral Mantle và ArchMage.** Lumina Elementi dùng Valiance ×1 và Elysium ×1. Hai nguyên liệu có chung URL Forge nên dữ liệu cũ bị gộp thành Elysium ×2. Đã tách theo identity, giữ các leaf khác. Astral Mantle là fixed reward của Lumina Elementi. ArchMage là fixed reward của Archmage's Ascension và có điều kiện Rank 10 Loremaster. Trang class thiếu nhãn rarity rõ ràng. [Warlic's Quests](https://aqwwiki.wikidot.com/warlic-s-quests) · [ArchMage](https://aqwwiki.wikidot.com/archmage-class)
- **Arch DoomKnight.** Giữ bốn panel nguồn và nhóm đồng thưởng cố định. A Means to an End trả armor cùng hai helm trong một lượt. Death's Door trả Cape Sword và Polearm, Chaotic Lords trả Sword và Edge. Giữ cùng quest ID để không nhân chi phí theo số phần thưởng. Armor có 30% Dragon/Human, bảy trang bị còn lại trong nhóm có 25% Dragon/Human. [Ancient Doomknight's Quests](https://aqwwiki.wikidot.com/ancient-doomknight-s-quests)
- **Archangel, ArchFiend và Avatar.** Xác nhận Archangel armor dùng Merge, Companion nhận trong Luctus in Perpetuum với ba món Archangel cần sở hữu. ArchFiend DoomLord nhận từ Enough DOOM for an Archfiend, giữ bốn đồ cần sở hữu riêng khỏi mười input. Avatar Of Death's Scythe nhận từ quest của Aranx sau Celestial Realm at War, nộp 500 Energy of Death. [Infernal Paradise Merge](https://aqwwiki.wikidot.com/infernal-paradise-merge) · [Aranx's Quests](https://aqwwiki.wikidot.com/aranx-s-quests) · [Oblivion's Quests](https://aqwwiki.wikidot.com/oblivion-s-quests)
- **Merge trực tiếp.** Đối chiếu công thức của Ancient Shogun Back Arms, Ancient Shogun Helm, ArchFiend Enchanted Orbs và Algie's Bow. Algie's Bow nộp 5 King Drago Insignia, bằng một weekly của Re từ 0 khi đủ điều kiện. Spot-check Energy of Death, Mirror Shield Fragment, Archfiend's Favor, Doom Heart, Unbound Tome và Prismatic Seams. Các leaf và access chưa đủ nguồn giữ trạng thái chờ. [Dilligas' Merge Shop](https://aqwwiki.wikidot.com/dilligas-merge-shop) · [ArchFiend Warlord Merge](https://aqwwiki.wikidot.com/archfiend-warlord-merge) · [Ultra Drago Merge](https://aqwwiki.wikidot.com/ultra-drago-merge) · [Re's Quests](https://aqwwiki.wikidot.com/re-s-quests)

## Trạng thái từng ID

| ID | Kết quả | Missing | In progress | Unobserved | Nguồn |
| --- | --- | ---: | ---: | ---: | --- |
| `adept-of-awe` | PARTIAL | 1 | 4 | 2 | [Wiki](https://aqwwiki.wikidot.com/adept-of-awe) |
| `adept-of-awe-battle-armblades` | PARTIAL | 1 | 4 | 2 | [Wiki](https://aqwwiki.wikidot.com/adept-of-awe-battle-armblades) |
| `algie-s-bow` | PARTIAL | 0 | 5 | 0 | [Wiki](https://aqwwiki.wikidot.com/algie-s-bow) |
| `ancient-shogun-back-arms` | PARTIAL | 1 | 7 | 0 | [Wiki](https://aqwwiki.wikidot.com/ancient-shogun-back-arms) |
| `ancient-shogun-helm` | PARTIAL | 1 | 7 | 0 | [Wiki](https://aqwwiki.wikidot.com/ancient-shogun-helm) |
| `arch-doomknight` | PARTIAL | 0 | 6 | 0 | [Wiki](https://aqwwiki.wikidot.com/arch-doomknight) |
| `arch-doomknight-cape` | PARTIAL | 0 | 6 | 0 | [Wiki](https://aqwwiki.wikidot.com/arch-doomknight-cape) |
| `arch-doomknight-cape-sword` | PARTIAL | 0 | 6 | 0 | [Wiki](https://aqwwiki.wikidot.com/arch-doomknight-cape-sword) |
| `arch-doomknight-helm` | PARTIAL | 0 | 6 | 0 | [Wiki](https://aqwwiki.wikidot.com/arch-doomknight-helm) |
| `arch-doomknight-open-helm` | PARTIAL | 0 | 6 | 0 | [Wiki](https://aqwwiki.wikidot.com/arch-doomknight-open-helm) |
| `arch-doomknight-polearm` | PARTIAL | 0 | 6 | 0 | [Wiki](https://aqwwiki.wikidot.com/arch-doomknight-polearm) |
| `arch-doomknight-sword` | PARTIAL | 0 | 6 | 0 | [Wiki](https://aqwwiki.wikidot.com/arch-doomknight-sword) |
| `arch-doomknight-s-edge` | PARTIAL | 0 | 6 | 0 | [Wiki](https://aqwwiki.wikidot.com/arch-doomknight-s-edge) |
| `archangel-of-mysteries` | PARTIAL | 0 | 5 | 0 | [Wiki](https://aqwwiki.wikidot.com/archangel-of-mysteries) |
| `archangel-of-mysteries-companion` | PARTIAL | 0 | 5 | 0 | [Wiki](https://aqwwiki.wikidot.com/archangel-of-mysteries-companion) |
| `archfiend-doomlord` | PARTIAL | 0 | 5 | 0 | [Wiki](https://aqwwiki.wikidot.com/archfiend-doomlord) |
| `archfiend-enchanted-orbs` | PARTIAL | 1 | 7 | 0 | [Wiki](https://aqwwiki.wikidot.com/archfiend-enchanted-orbs) |
| `archmage-class` | PARTIAL | 1 | 6 | 0 | [Wiki](https://aqwwiki.wikidot.com/archmage-class) |
| `astral-mantle` | PARTIAL | 0 | 6 | 0 | [Wiki](https://aqwwiki.wikidot.com/astral-mantle) |
| `avatar-of-death-s-scythe` | PARTIAL | 0 | 6 | 0 | [Wiki](https://aqwwiki.wikidot.com/avatar-of-death-s-scythe) |


## QA và phần còn mở

- **20/20** ảnh local khớp URL trên đúng trang Wiki, hash phù hợp registry và đọc được kích thước. Giữ credit và asset trong repo. [Ảnh, URL và SHA-256](../../artifacts/qa/batch-014/images.json)
- Rarity của ArchMage, boost chưa đủ nguồn, live availability và độ phủ leaf/access còn mở. Ledger giữ riêng trạng thái scanner, kết luận nguồn và các khóa complete từ baseline. [Ma trận còn mở](BATCH-014-unresolved.csv)
- Thay đổi ở nguồn chuẩn `content-sources/farm/source-recovery/batch-014.json`, overlay `scripts/lib/farm-batch014-recovery.mjs`, điểm tích hợp build-farm-v2 và catalog sinh. Thêm test Batch 014 và replay overlay mới ở kiểm tra fixture Batch 009. Đối chiếu đảm bảo 703 item ngoài target và mọi quest registry cũ giữ nguyên.
- QA **PASS**. git diff --check, typecheck, lint, production build và prerender PASS. 18/18 test targeted, 41/41 test sau build, Chromium 40/40 ca ở 375px và 1440px. [Kết quả QA](../../artifacts/qa/batch-014/verification.json) · [Chromium](../../artifacts/qa/batch-014/browser/results.json)
- Checkpoint PARTIAL. Batch 015 chưa chạy.
