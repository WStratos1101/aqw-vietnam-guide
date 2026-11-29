# BATCH 014 — PARTIAL

## Kiểm tra lại 2026-11-29

Tiếp tục checkpoint ngày 28/11 trên đúng checkout `/Users/wstratos/Desktop/aqw-vietnam-guide`. Đã đọc 296 khóa mục tiêu và đối chiếu từng khóa với baseline của gói Batch 014, manifest, quy tắc chung, chính sách gốc, hai bản Guide và seed P0. Đã đối chiếu đúng 20 trang item Wiki và 54 panel quest từ snapshot có SHA-256. CSV ghi giá trị trước/sau, URL, số dòng Guide, chứng cứ nguồn, ảnh, mức xác minh và việc còn mở. [Evidence CSV](BATCH-014-evidence.csv) · [Bảng nguyên liệu từng panel](../../artifacts/qa/batch-014/nov29-quest-recipes.json)

### Dữ liệu đã sửa và chứng cứ

- Ancient Shogun Helm có ba Merge liên tiếp trước bước đổi mũ cuối. Tổng từ kho trống đến Ancient Shogun Helm là 120 Tainted Gem, 50 Dark Crystal Shard, 190 Diamond of Nulgath và 10 Blood Gem of the Archfiend. Công thức đổi trực tiếp giữ Crypt Samurai Helmet ×1. Ancient Shogun Back Arms dùng công thức riêng, không có mũ trung gian. Guide gốc, dòng 4998–5014, khớp ba công thức. [Dilligas’ Merge Shop](https://aqwwiki.wikidot.com/dilligas-merge-shop)
- ArchFiend Enchanted Orbs đổi tại Lae sau khi mở Tercessuinotlim bằng Beyond the Portal. Từ kho trống, 10 lượt Let’s Make a Deal dùng 100 Fresh Soul? và trả 100 Fresh Soul cùng 10 Unidentified 36. Công thức cuối dùng 100 Fresh Soul và một Unidentified 36. Đã bỏ vòng lặp do hai tên trùng sau khi chuẩn hóa dấu hỏi. Unidentified 25 vẫn có lựa chọn Merge hoặc The Assistant và chưa có tổng phụ bắt buộc. [Lae’s Quests](https://aqwwiki.wikidot.com/lae-s-quests) · [Fresh Soul](https://aqwwiki.wikidot.com/fresh-soul) · [Unidentified 25](https://aqwwiki.wikidot.com/unidentified-25) · [Tercessuinotlim](https://aqwwiki.wikidot.com/tercessuinotlim) · [ArchFiend Warlord Merge](https://aqwwiki.wikidot.com/archfiend-warlord-merge)
- Algie’s Bow đổi từ Re ở Ultra Drago, sau Mahapadma và từ cấp 80. Một weekly trả 5 King Drago Insignia, đủ đổi cung từ 0. Archangel of Mysteries đổi từ Arthelyn sau Azalith the Disavowed. Hai món Adept về Trissa tại Museum sau Artifact Hunting và có giá 0 AC. [Ultra Drago](https://aqwwiki.wikidot.com/ultra-drago) · [Re’s Quests](https://aqwwiki.wikidot.com/re-s-quests) · [Infernal Paradise Merge](https://aqwwiki.wikidot.com/infernal-paradise-merge) · [Trissa’s Shop](https://aqwwiki.wikidot.com/trissa-s-shop)
- Avatar Of Death’s Scythe bổ sung Lost Ruins War và Underworld Hound (1) cho Energy of Death ×500. Đã đối chiếu cả Lost Ruins là map rơi thay thế. Astral Mantle bổ sung map và điều kiện mở Lumina Elementi sau Archmage’s Ascension ở cấp 100, giữ hai loại cuộn Forge riêng. ArchMage nhận ở Archmage’s Ascension với Rank 10 Loremaster. Official Design Notes xác nhận có điều kiện cấp trong chuỗi, còn rarity của chính Class chưa có nhãn. [Energy of Death](https://aqwwiki.wikidot.com/energy-of-death) · [Aranx’s Quests](https://aqwwiki.wikidot.com/aranx-s-quests) · [Warlic’s Quests](https://aqwwiki.wikidot.com/warlic-s-quests) · [Thiết kế ArchMage của Artix](https://www.aq.com/gamedesignnotes/aqw-18oct22-archmageclass-8947)
- Đã bổ sung liên kết nguồn membership cho 18 item và đối chiếu đủ 20, cùng 19 rarity, 5 Base Level và 16 item có boost dương. Bốn boost âm tính, 15 Base Level, availability thực tế và các nhánh nguyên liệu còn thiếu nguồn giữ trạng thái chờ. 20 mô tả tiếng Việt được đối chiếu phần lore. 20/20 ảnh khớp đường dẫn gốc trên đúng trang Wiki, SHA-256 và kích thước do `sips` đọc. Giữ credit và quy định dùng phi thương mại của Artix. [Ảnh, SHA-256 và URL](../../artifacts/qa/batch-014/nov29-images.json) · [Chính sách Artix](https://www.artix.com/community/brand-and-assets-usage/)
- Các sửa đổi nằm trong `content-sources/farm/source-recovery/batch-014.json`, `scripts/lib/farm-batch014-recovery.mjs`, `scripts/lib/farm-review-parser.mjs` và `tests/farm-batch-014.test.mjs`. Catalog sinh lại từ generator có đúng 20 item mục tiêu thay đổi. Đối chiếu giữ 703 item ngoài batch, quest registry, material source và index. [Đối chiếu generator](../../artifacts/qa/batch-014/nov29-preservation.json)

### Audit và checkpoint

| Tập khóa | Missing | In progress | Complete | Not applicable | Unobserved |
| --- | ---: | ---: | ---: | ---: | ---: |
| Baseline trong gói | 20 | 118 | 154 | 4 | 0 |
| Trước lượt kiểm tra lại | 6 | 115 | 171 | 0 | 4 |
| Sau lượt kiểm tra lại | 5 | 115 | 171 | 0 | 5 |

Một khóa gốc của Orbs đi từ missing sang UNOBSERVED khi route có panel Lae thật. Scanner tạo một khóa complete mới cho panel đó. Lượt này có 0 khóa gốc mới chuyển thẳng sang complete. So với baseline của gói có 14 khóa missing → complete. Năm khóa gốc có chứng cứ N/A ở bước Shop/Merge, gồm khóa cũ của Orbs. Trong 5 khóa đang hiện missing, bốn khóa đã được chứng minh N/A ở bước nhận chính. Khóa còn lại là rarity của ArchMage. Bốn khóa UNOBSERVED khác thuộc hai quest không mở hai món Adept. [Audit trước](audits/batch-014-nov29-before/scan/coverage.json) · [Audit sau](audits/batch-014-nov29-verified/coverage-all.json) · [Compare 014](../../artifacts/qa/batch-014/nov29-compare-verified.log) · [Trường chưa giải quyết](BATCH-014-unresolved.csv)

### QA

- 7/7 test Batch 014, TypeScript và lint đạt. `npm run build` chạy trong bản sao cách ly. Tái sinh Farm, Vite build và prerender sau lần sửa cuối đạt, gồm 1161 tuyến và 404. 20/20 ca happy-dom đạt. [Nhật ký QA](../../artifacts/qa/batch-014/nov29-verification.json) · [Kiểm tra DOM](../../artifacts/qa/batch-014/nov29-dom.log)
- Bộ hồi quy đạt 90/96. Sáu ca lỗi tương ứng với sáu ca đã tái hiện trên baseline 83/89, liên quan equipment, Nostalgia, nguồn quest dùng chung và thao tác Farm. Chromium dừng khi sandbox từ chối đăng ký Mach port. WebKit abort khi khởi chạy. QA tổng **FAIL**. [Baseline](../../artifacts/qa/batch-014/nov29-baseline-regressions.log) · [Hồi quy sau build](../../artifacts/qa/batch-014/nov29-final-regressions.log) · [Chromium](../../artifacts/qa/batch-014/nov29-chromium.log) · [WebKit](../../artifacts/qa/batch-014/nov29-webkit.log)
- Batch 014 là **PARTIAL**. Checkpoint dùng audit sau lần sinh cuối và hash của báo cáo này. Batch kế tiếp trong manifest là 015. Phiên này kết thúc ở 014. [Checkpoint](checkpoints/BATCH-014.json) · [Nhật ký checkpoint](../../artifacts/qa/batch-014/nov29-checkpoint.log)

### Kết quả từng ID

| ID | Kết quả | Missing | In progress | Complete | Unobserved |
| --- | --- | ---: | ---: | ---: | ---: |
| `adept-of-awe` | PARTIAL | 1 | 4 | 10 | 2 |
| `adept-of-awe-battle-armblades` | PARTIAL | 1 | 4 | 10 | 2 |
| `algie-s-bow` | PARTIAL | 0 | 5 | 5 | 0 |
| `ancient-shogun-back-arms` | PARTIAL | 1 | 7 | 2 | 0 |
| `ancient-shogun-helm` | PARTIAL | 1 | 7 | 2 | 0 |
| `arch-doomknight` | PARTIAL | 0 | 6 | 8 | 0 |
| `arch-doomknight-cape` | PARTIAL | 0 | 6 | 5 | 0 |
| `arch-doomknight-cape-sword` | PARTIAL | 0 | 6 | 6 | 0 |
| `arch-doomknight-helm` | PARTIAL | 0 | 6 | 8 | 0 |
| `arch-doomknight-open-helm` | PARTIAL | 0 | 6 | 8 | 0 |
| `arch-doomknight-polearm` | PARTIAL | 0 | 6 | 6 | 0 |
| `arch-doomknight-sword` | PARTIAL | 0 | 6 | 7 | 0 |
| `arch-doomknight-s-edge` | PARTIAL | 0 | 6 | 7 | 0 |
| `archangel-of-mysteries` | PARTIAL | 0 | 5 | 14 | 0 |
| `archangel-of-mysteries-companion` | PARTIAL | 0 | 5 | 16 | 0 |
| `archfiend-doomlord` | PARTIAL | 0 | 5 | 8 | 0 |
| `archfiend-enchanted-orbs` | PARTIAL | 0 | 7 | 2 | 1 |
| `archmage-class` | PARTIAL | 1 | 6 | 13 | 0 |
| `astral-mantle` | PARTIAL | 0 | 6 | 15 | 0 |
| `avatar-of-death-s-scythe` | PARTIAL | 0 | 6 | 19 | 0 |

### Đối chiếu từng khóa

Các cột trạng thái lần lượt là baseline trong gói, audit trước và audit sau của phiên này. Cột quest rỗng chỉ trường cấp item hoặc route. Giá trị, URL và bằng chứng từng ô có trong CSV trên.

| Area | ID | Route | Quest | Trường | Gốc | Trước | Sau |
| --- | --- | --- | --- | --- | --- | --- | --- |
| farming | adept-of-awe | — | — | Thông số | in_progress | in_progress | in_progress |
| farming | adept-of-awe | — | — | Thông số / Membership | in_progress | in_progress | in_progress |
| farming | adept-of-awe | — | — | Thông số / Rarity | in_progress | in_progress | in_progress |
| farming | adept-of-awe | — | — | Thông số / Availability | in_progress | in_progress | in_progress |
| farming | adept-of-awe | — | — | Thông số / Level | in_progress | complete | complete |
| farming | adept-of-awe | — | — | Thông số / Mô tả | complete | complete | complete |
| farming | adept-of-awe | — | — | Boost | in_progress | complete | complete |
| farming | adept-of-awe | wiki-location | — | Nguyên liệu | missing | missing | missing |
| farming | adept-of-awe | wiki-location | — | Hướng dẫn farm | complete | complete | complete |
| farming | adept-of-awe | wiki-location | trissa-s-quests:the-dawn-of-lore | Nguyên liệu từng quest | complete | complete | complete |
| farming | adept-of-awe | wiki-location | trissa-s-quests:mystical-magics | Nguyên liệu từng quest | complete | complete | complete |
| farming | adept-of-awe | wiki-location | trissa-s-quests:science-rules | Nguyên liệu từng quest | complete | complete | complete |
| farming | adept-of-awe | wiki-location | trissa-s-quests:war-what-is-it-good-for | Nguyên liệu từng quest | complete | complete | complete |
| farming | adept-of-awe | wiki-location | trissa-s-quests:which-came-first-the-dragon-or-the-dragonoid | Nguyên liệu từng quest | complete | complete | complete |
| farming | adept-of-awe | wiki-location | trissa-s-quests:artifact-hunting | Nguyên liệu từng quest | complete | complete | complete |
| farming | adept-of-awe | wiki-location | trissa-s-quests:what-does-lore-have-in-store | Nguyên liệu từng quest | complete | UNOBSERVED | UNOBSERVED |
| farming | adept-of-awe | wiki-location | trissa-s-quests:awe-scention | Nguyên liệu từng quest | complete | UNOBSERVED | UNOBSERVED |
| farming | adept-of-awe-battle-armblades | — | — | Thông số | in_progress | in_progress | in_progress |
| farming | adept-of-awe-battle-armblades | — | — | Thông số / Membership | in_progress | in_progress | in_progress |
| farming | adept-of-awe-battle-armblades | — | — | Thông số / Rarity | in_progress | in_progress | in_progress |
| farming | adept-of-awe-battle-armblades | — | — | Thông số / Availability | in_progress | in_progress | in_progress |
| farming | adept-of-awe-battle-armblades | — | — | Thông số / Level | in_progress | complete | complete |
| farming | adept-of-awe-battle-armblades | — | — | Thông số / Mô tả | complete | complete | complete |
| farming | adept-of-awe-battle-armblades | — | — | Boost | in_progress | complete | complete |
| farming | adept-of-awe-battle-armblades | wiki-location | — | Nguyên liệu | missing | missing | missing |
| farming | adept-of-awe-battle-armblades | wiki-location | — | Hướng dẫn farm | complete | complete | complete |
| farming | adept-of-awe-battle-armblades | wiki-location | trissa-s-quests:the-dawn-of-lore | Nguyên liệu từng quest | complete | complete | complete |
| farming | adept-of-awe-battle-armblades | wiki-location | trissa-s-quests:mystical-magics | Nguyên liệu từng quest | complete | complete | complete |
| farming | adept-of-awe-battle-armblades | wiki-location | trissa-s-quests:science-rules | Nguyên liệu từng quest | complete | complete | complete |
| farming | adept-of-awe-battle-armblades | wiki-location | trissa-s-quests:war-what-is-it-good-for | Nguyên liệu từng quest | complete | complete | complete |
| farming | adept-of-awe-battle-armblades | wiki-location | trissa-s-quests:which-came-first-the-dragon-or-the-dragonoid | Nguyên liệu từng quest | complete | complete | complete |
| farming | adept-of-awe-battle-armblades | wiki-location | trissa-s-quests:artifact-hunting | Nguyên liệu từng quest | complete | complete | complete |
| farming | adept-of-awe-battle-armblades | wiki-location | trissa-s-quests:what-does-lore-have-in-store | Nguyên liệu từng quest | complete | UNOBSERVED | UNOBSERVED |
| farming | adept-of-awe-battle-armblades | wiki-location | trissa-s-quests:awe-scention | Nguyên liệu từng quest | complete | UNOBSERVED | UNOBSERVED |
| farming | algie-s-bow | — | — | Thông số | in_progress | in_progress | in_progress |
| farming | algie-s-bow | — | — | Thông số / Membership | in_progress | in_progress | in_progress |
| farming | algie-s-bow | — | — | Thông số / Rarity | in_progress | in_progress | in_progress |
| farming | algie-s-bow | — | — | Thông số / Availability | in_progress | in_progress | in_progress |
| farming | algie-s-bow | — | — | Thông số / Level | in_progress | complete | complete |
| farming | algie-s-bow | — | — | Thông số / Mô tả | complete | complete | complete |
| farming | algie-s-bow | — | — | Boost | missing | complete | complete |
| farming | algie-s-bow | wiki-location | — | Nguyên liệu | in_progress | in_progress | in_progress |
| farming | algie-s-bow | wiki-location | — | Hướng dẫn farm | complete | complete | complete |
| farming | algie-s-bow | wiki-location | re-s-quests:drago-tyrant-of-astravia | Nguyên liệu từng quest | complete | complete | complete |
| farming | ancient-shogun-back-arms | — | — | Thông số | in_progress | in_progress | in_progress |
| farming | ancient-shogun-back-arms | — | — | Thông số / Membership | in_progress | in_progress | in_progress |
| farming | ancient-shogun-back-arms | — | — | Thông số / Rarity | in_progress | in_progress | in_progress |
| farming | ancient-shogun-back-arms | — | — | Thông số / Availability | in_progress | in_progress | in_progress |
| farming | ancient-shogun-back-arms | — | — | Thông số / Level | in_progress | in_progress | in_progress |
| farming | ancient-shogun-back-arms | — | — | Thông số / Mô tả | complete | complete | complete |
| farming | ancient-shogun-back-arms | — | — | Boost | not_applicable | in_progress | in_progress |
| farming | ancient-shogun-back-arms | wiki-location | — | Nguyên liệu | in_progress | in_progress | in_progress |
| farming | ancient-shogun-back-arms | wiki-location | — | Hướng dẫn farm | complete | complete | complete |
| farming | ancient-shogun-back-arms | wiki-location | — | Nguyên liệu từng quest | missing | missing | missing |
| farming | ancient-shogun-helm | — | — | Thông số | in_progress | in_progress | in_progress |
| farming | ancient-shogun-helm | — | — | Thông số / Membership | in_progress | in_progress | in_progress |
| farming | ancient-shogun-helm | — | — | Thông số / Rarity | in_progress | in_progress | in_progress |
| farming | ancient-shogun-helm | — | — | Thông số / Availability | in_progress | in_progress | in_progress |
| farming | ancient-shogun-helm | — | — | Thông số / Level | in_progress | in_progress | in_progress |
| farming | ancient-shogun-helm | — | — | Thông số / Mô tả | complete | complete | complete |
| farming | ancient-shogun-helm | — | — | Boost | not_applicable | in_progress | in_progress |
| farming | ancient-shogun-helm | wiki-location | — | Nguyên liệu | in_progress | in_progress | in_progress |
| farming | ancient-shogun-helm | wiki-location | — | Hướng dẫn farm | complete | complete | complete |
| farming | ancient-shogun-helm | wiki-location | — | Nguyên liệu từng quest | missing | missing | missing |
| farming | arch-doomknight | — | — | Thông số | in_progress | in_progress | in_progress |
| farming | arch-doomknight | — | — | Thông số / Membership | in_progress | in_progress | in_progress |
| farming | arch-doomknight | — | — | Thông số / Rarity | in_progress | in_progress | in_progress |
| farming | arch-doomknight | — | — | Thông số / Availability | in_progress | in_progress | in_progress |
| farming | arch-doomknight | — | — | Thông số / Level | in_progress | in_progress | in_progress |
| farming | arch-doomknight | — | — | Thông số / Mô tả | complete | complete | complete |
| farming | arch-doomknight | — | — | Boost | missing | complete | complete |
| farming | arch-doomknight | wiki-location | — | Nguyên liệu | in_progress | in_progress | in_progress |
| farming | arch-doomknight | wiki-location | — | Hướng dẫn farm | complete | complete | complete |
| farming | arch-doomknight | wiki-location | reviewed-acquire | Nguyên liệu từng quest | complete | complete | complete |
| farming | arch-doomknight | wiki-location | ancient-doomknight-s-quests:gathering-power | Nguyên liệu từng quest | complete | complete | complete |
| farming | arch-doomknight | wiki-location | ancient-doomknight-s-quests:death-s-door | Nguyên liệu từng quest | complete | complete | complete |
| farming | arch-doomknight | wiki-location | ancient-doomknight-s-quests:chaotic-lords | Nguyên liệu từng quest | complete | complete | complete |
| farming | arch-doomknight | wiki-location | ancient-doomknight-s-quests:a-means-to-an-end | Nguyên liệu từng quest | complete | complete | complete |
| farming | arch-doomknight-cape | — | — | Thông số | in_progress | in_progress | in_progress |
| farming | arch-doomknight-cape | — | — | Thông số / Membership | in_progress | in_progress | in_progress |
| farming | arch-doomknight-cape | — | — | Thông số / Rarity | in_progress | in_progress | in_progress |
| farming | arch-doomknight-cape | — | — | Thông số / Availability | in_progress | in_progress | in_progress |
| farming | arch-doomknight-cape | — | — | Thông số / Level | in_progress | in_progress | in_progress |
| farming | arch-doomknight-cape | — | — | Thông số / Mô tả | complete | complete | complete |
| farming | arch-doomknight-cape | — | — | Boost | missing | complete | complete |
| farming | arch-doomknight-cape | wiki-location | — | Nguyên liệu | in_progress | in_progress | in_progress |
| farming | arch-doomknight-cape | wiki-location | — | Hướng dẫn farm | complete | complete | complete |
| farming | arch-doomknight-cape | wiki-location | reviewed-acquire | Nguyên liệu từng quest | complete | complete | complete |
| farming | arch-doomknight-cape | wiki-location | ancient-doomknight-s-quests:gathering-power | Nguyên liệu từng quest | complete | complete | complete |
| farming | arch-doomknight-cape-sword | — | — | Thông số | in_progress | in_progress | in_progress |
| farming | arch-doomknight-cape-sword | — | — | Thông số / Membership | in_progress | in_progress | in_progress |
| farming | arch-doomknight-cape-sword | — | — | Thông số / Rarity | in_progress | in_progress | in_progress |
| farming | arch-doomknight-cape-sword | — | — | Thông số / Availability | in_progress | in_progress | in_progress |
| farming | arch-doomknight-cape-sword | — | — | Thông số / Level | in_progress | in_progress | in_progress |
| farming | arch-doomknight-cape-sword | — | — | Thông số / Mô tả | complete | complete | complete |
| farming | arch-doomknight-cape-sword | — | — | Boost | missing | complete | complete |
| farming | arch-doomknight-cape-sword | wiki-location | — | Nguyên liệu | in_progress | in_progress | in_progress |
| farming | arch-doomknight-cape-sword | wiki-location | — | Hướng dẫn farm | complete | complete | complete |
| farming | arch-doomknight-cape-sword | wiki-location | reviewed-acquire | Nguyên liệu từng quest | complete | complete | complete |
| farming | arch-doomknight-cape-sword | wiki-location | ancient-doomknight-s-quests:gathering-power | Nguyên liệu từng quest | complete | complete | complete |
| farming | arch-doomknight-cape-sword | wiki-location | ancient-doomknight-s-quests:death-s-door | Nguyên liệu từng quest | complete | complete | complete |
| farming | arch-doomknight-helm | — | — | Thông số | in_progress | in_progress | in_progress |
| farming | arch-doomknight-helm | — | — | Thông số / Membership | in_progress | in_progress | in_progress |
| farming | arch-doomknight-helm | — | — | Thông số / Rarity | in_progress | in_progress | in_progress |
| farming | arch-doomknight-helm | — | — | Thông số / Availability | in_progress | in_progress | in_progress |
| farming | arch-doomknight-helm | — | — | Thông số / Level | in_progress | in_progress | in_progress |
| farming | arch-doomknight-helm | — | — | Thông số / Mô tả | complete | complete | complete |
| farming | arch-doomknight-helm | — | — | Boost | missing | complete | complete |
| farming | arch-doomknight-helm | wiki-location | — | Nguyên liệu | in_progress | in_progress | in_progress |
| farming | arch-doomknight-helm | wiki-location | — | Hướng dẫn farm | complete | complete | complete |
| farming | arch-doomknight-helm | wiki-location | reviewed-acquire | Nguyên liệu từng quest | complete | complete | complete |
| farming | arch-doomknight-helm | wiki-location | ancient-doomknight-s-quests:gathering-power | Nguyên liệu từng quest | complete | complete | complete |
| farming | arch-doomknight-helm | wiki-location | ancient-doomknight-s-quests:death-s-door | Nguyên liệu từng quest | complete | complete | complete |
| farming | arch-doomknight-helm | wiki-location | ancient-doomknight-s-quests:chaotic-lords | Nguyên liệu từng quest | complete | complete | complete |
| farming | arch-doomknight-helm | wiki-location | ancient-doomknight-s-quests:a-means-to-an-end | Nguyên liệu từng quest | complete | complete | complete |
| farming | arch-doomknight-open-helm | — | — | Thông số | in_progress | in_progress | in_progress |
| farming | arch-doomknight-open-helm | — | — | Thông số / Membership | in_progress | in_progress | in_progress |
| farming | arch-doomknight-open-helm | — | — | Thông số / Rarity | in_progress | in_progress | in_progress |
| farming | arch-doomknight-open-helm | — | — | Thông số / Availability | in_progress | in_progress | in_progress |
| farming | arch-doomknight-open-helm | — | — | Thông số / Level | in_progress | in_progress | in_progress |
| farming | arch-doomknight-open-helm | — | — | Thông số / Mô tả | complete | complete | complete |
| farming | arch-doomknight-open-helm | — | — | Boost | missing | complete | complete |
| farming | arch-doomknight-open-helm | wiki-location | — | Nguyên liệu | in_progress | in_progress | in_progress |
| farming | arch-doomknight-open-helm | wiki-location | — | Hướng dẫn farm | complete | complete | complete |
| farming | arch-doomknight-open-helm | wiki-location | reviewed-acquire | Nguyên liệu từng quest | complete | complete | complete |
| farming | arch-doomknight-open-helm | wiki-location | ancient-doomknight-s-quests:gathering-power | Nguyên liệu từng quest | complete | complete | complete |
| farming | arch-doomknight-open-helm | wiki-location | ancient-doomknight-s-quests:death-s-door | Nguyên liệu từng quest | complete | complete | complete |
| farming | arch-doomknight-open-helm | wiki-location | ancient-doomknight-s-quests:chaotic-lords | Nguyên liệu từng quest | complete | complete | complete |
| farming | arch-doomknight-open-helm | wiki-location | ancient-doomknight-s-quests:a-means-to-an-end | Nguyên liệu từng quest | complete | complete | complete |
| farming | arch-doomknight-polearm | — | — | Thông số | in_progress | in_progress | in_progress |
| farming | arch-doomknight-polearm | — | — | Thông số / Membership | in_progress | in_progress | in_progress |
| farming | arch-doomknight-polearm | — | — | Thông số / Rarity | in_progress | in_progress | in_progress |
| farming | arch-doomknight-polearm | — | — | Thông số / Availability | in_progress | in_progress | in_progress |
| farming | arch-doomknight-polearm | — | — | Thông số / Level | in_progress | in_progress | in_progress |
| farming | arch-doomknight-polearm | — | — | Thông số / Mô tả | complete | complete | complete |
| farming | arch-doomknight-polearm | — | — | Boost | missing | complete | complete |
| farming | arch-doomknight-polearm | wiki-location | — | Nguyên liệu | in_progress | in_progress | in_progress |
| farming | arch-doomknight-polearm | wiki-location | — | Hướng dẫn farm | complete | complete | complete |
| farming | arch-doomknight-polearm | wiki-location | reviewed-acquire | Nguyên liệu từng quest | complete | complete | complete |
| farming | arch-doomknight-polearm | wiki-location | ancient-doomknight-s-quests:gathering-power | Nguyên liệu từng quest | complete | complete | complete |
| farming | arch-doomknight-polearm | wiki-location | ancient-doomknight-s-quests:death-s-door | Nguyên liệu từng quest | complete | complete | complete |
| farming | arch-doomknight-sword | — | — | Thông số | in_progress | in_progress | in_progress |
| farming | arch-doomknight-sword | — | — | Thông số / Membership | in_progress | in_progress | in_progress |
| farming | arch-doomknight-sword | — | — | Thông số / Rarity | in_progress | in_progress | in_progress |
| farming | arch-doomknight-sword | — | — | Thông số / Availability | in_progress | in_progress | in_progress |
| farming | arch-doomknight-sword | — | — | Thông số / Level | in_progress | in_progress | in_progress |
| farming | arch-doomknight-sword | — | — | Thông số / Mô tả | complete | complete | complete |
| farming | arch-doomknight-sword | — | — | Boost | missing | complete | complete |
| farming | arch-doomknight-sword | wiki-location | — | Nguyên liệu | in_progress | in_progress | in_progress |
| farming | arch-doomknight-sword | wiki-location | — | Hướng dẫn farm | complete | complete | complete |
| farming | arch-doomknight-sword | wiki-location | reviewed-acquire | Nguyên liệu từng quest | complete | complete | complete |
| farming | arch-doomknight-sword | wiki-location | ancient-doomknight-s-quests:gathering-power | Nguyên liệu từng quest | complete | complete | complete |
| farming | arch-doomknight-sword | wiki-location | ancient-doomknight-s-quests:death-s-door | Nguyên liệu từng quest | complete | complete | complete |
| farming | arch-doomknight-sword | wiki-location | ancient-doomknight-s-quests:chaotic-lords | Nguyên liệu từng quest | complete | complete | complete |
| farming | arch-doomknight-s-edge | — | — | Thông số | in_progress | in_progress | in_progress |
| farming | arch-doomknight-s-edge | — | — | Thông số / Membership | in_progress | in_progress | in_progress |
| farming | arch-doomknight-s-edge | — | — | Thông số / Rarity | in_progress | in_progress | in_progress |
| farming | arch-doomknight-s-edge | — | — | Thông số / Availability | in_progress | in_progress | in_progress |
| farming | arch-doomknight-s-edge | — | — | Thông số / Level | in_progress | in_progress | in_progress |
| farming | arch-doomknight-s-edge | — | — | Thông số / Mô tả | complete | complete | complete |
| farming | arch-doomknight-s-edge | — | — | Boost | missing | complete | complete |
| farming | arch-doomknight-s-edge | wiki-location | — | Nguyên liệu | in_progress | in_progress | in_progress |
| farming | arch-doomknight-s-edge | wiki-location | — | Hướng dẫn farm | complete | complete | complete |
| farming | arch-doomknight-s-edge | wiki-location | reviewed-acquire | Nguyên liệu từng quest | complete | complete | complete |
| farming | arch-doomknight-s-edge | wiki-location | ancient-doomknight-s-quests:gathering-power | Nguyên liệu từng quest | complete | complete | complete |
| farming | arch-doomknight-s-edge | wiki-location | ancient-doomknight-s-quests:death-s-door | Nguyên liệu từng quest | complete | complete | complete |
| farming | arch-doomknight-s-edge | wiki-location | ancient-doomknight-s-quests:chaotic-lords | Nguyên liệu từng quest | complete | complete | complete |
| farming | archangel-of-mysteries | — | — | Thông số | in_progress | in_progress | in_progress |
| farming | archangel-of-mysteries | — | — | Thông số / Membership | in_progress | in_progress | in_progress |
| farming | archangel-of-mysteries | — | — | Thông số / Rarity | in_progress | in_progress | in_progress |
| farming | archangel-of-mysteries | — | — | Thông số / Availability | in_progress | in_progress | in_progress |
| farming | archangel-of-mysteries | — | — | Thông số / Level | in_progress | complete | complete |
| farming | archangel-of-mysteries | — | — | Thông số / Mô tả | complete | complete | complete |
| farming | archangel-of-mysteries | — | — | Boost | missing | complete | complete |
| farming | archangel-of-mysteries | wiki-location | — | Nguyên liệu | in_progress | in_progress | in_progress |
| farming | archangel-of-mysteries | wiki-location | — | Hướng dẫn farm | complete | complete | complete |
| farming | archangel-of-mysteries | wiki-location | aranx-s-quests:revoked-devotion | Nguyên liệu từng quest | complete | complete | complete |
| farming | archangel-of-mysteries | wiki-location | aranx-s-quests:reverence-is-fear | Nguyên liệu từng quest | complete | complete | complete |
| farming | archangel-of-mysteries | wiki-location | aranx-s-quests:incidental-fall | Nguyên liệu từng quest | complete | complete | complete |
| farming | archangel-of-mysteries | wiki-location | aranx-s-quests:knight-erratic | Nguyên liệu từng quest | complete | complete | complete |
| farming | archangel-of-mysteries | wiki-location | aranx-s-quests:terrified-terrors | Nguyên liệu từng quest | complete | complete | complete |
| farming | archangel-of-mysteries | wiki-location | aranx-s-quests:eudaimonia | Nguyên liệu từng quest | complete | complete | complete |
| farming | archangel-of-mysteries | wiki-location | aranx-s-quests:giver-and-redeemer | Nguyên liệu từng quest | complete | complete | complete |
| farming | archangel-of-mysteries | wiki-location | aranx-s-quests:losing-the-cause | Nguyên liệu từng quest | complete | complete | complete |
| farming | archangel-of-mysteries | wiki-location | aranx-s-quests:building-doubts | Nguyên liệu từng quest | complete | complete | complete |
| farming | archangel-of-mysteries | wiki-location | aranx-s-quests:azalith-the-disavowed | Nguyên liệu từng quest | complete | complete | complete |
| farming | archangel-of-mysteries-companion | — | — | Thông số | in_progress | in_progress | in_progress |
| farming | archangel-of-mysteries-companion | — | — | Thông số / Membership | in_progress | in_progress | in_progress |
| farming | archangel-of-mysteries-companion | — | — | Thông số / Rarity | in_progress | in_progress | in_progress |
| farming | archangel-of-mysteries-companion | — | — | Thông số / Availability | in_progress | in_progress | in_progress |
| farming | archangel-of-mysteries-companion | — | — | Thông số / Level | in_progress | complete | complete |
| farming | archangel-of-mysteries-companion | — | — | Thông số / Mô tả | complete | complete | complete |
| farming | archangel-of-mysteries-companion | — | — | Boost | missing | complete | complete |
| farming | archangel-of-mysteries-companion | wiki-location | — | Nguyên liệu | in_progress | in_progress | in_progress |
| farming | archangel-of-mysteries-companion | wiki-location | — | Hướng dẫn farm | complete | complete | complete |
| farming | archangel-of-mysteries-companion | wiki-location | reviewed-acquire | Nguyên liệu từng quest | complete | complete | complete |
| farming | archangel-of-mysteries-companion | wiki-location | aranx-s-quests:revoked-devotion | Nguyên liệu từng quest | complete | complete | complete |
| farming | archangel-of-mysteries-companion | wiki-location | aranx-s-quests:reverence-is-fear | Nguyên liệu từng quest | complete | complete | complete |
| farming | archangel-of-mysteries-companion | wiki-location | aranx-s-quests:incidental-fall | Nguyên liệu từng quest | complete | complete | complete |
| farming | archangel-of-mysteries-companion | wiki-location | aranx-s-quests:knight-erratic | Nguyên liệu từng quest | complete | complete | complete |
| farming | archangel-of-mysteries-companion | wiki-location | aranx-s-quests:terrified-terrors | Nguyên liệu từng quest | complete | complete | complete |
| farming | archangel-of-mysteries-companion | wiki-location | aranx-s-quests:eudaimonia | Nguyên liệu từng quest | complete | complete | complete |
| farming | archangel-of-mysteries-companion | wiki-location | aranx-s-quests:giver-and-redeemer | Nguyên liệu từng quest | complete | complete | complete |
| farming | archangel-of-mysteries-companion | wiki-location | aranx-s-quests:losing-the-cause | Nguyên liệu từng quest | complete | complete | complete |
| farming | archangel-of-mysteries-companion | wiki-location | aranx-s-quests:building-doubts | Nguyên liệu từng quest | complete | complete | complete |
| farming | archangel-of-mysteries-companion | wiki-location | aranx-s-quests:azalith-the-disavowed | Nguyên liệu từng quest | complete | complete | complete |
| farming | archangel-of-mysteries-companion | wiki-location | aranx-s-quests:luctus-in-perpetuum | Nguyên liệu từng quest | complete | complete | complete |
| farming | archfiend-doomlord | — | — | Thông số | in_progress | in_progress | in_progress |
| farming | archfiend-doomlord | — | — | Thông số / Membership | complete | complete | complete |
| farming | archfiend-doomlord | — | — | Thông số / Rarity | complete | complete | complete |
| farming | archfiend-doomlord | — | — | Thông số / Availability | in_progress | in_progress | in_progress |
| farming | archfiend-doomlord | — | — | Thông số / Level | in_progress | in_progress | in_progress |
| farming | archfiend-doomlord | — | — | Thông số / Mô tả | complete | complete | complete |
| farming | archfiend-doomlord | — | — | Boost | missing | complete | complete |
| farming | archfiend-doomlord | quest | — | Nguyên liệu | in_progress | in_progress | in_progress |
| farming | archfiend-doomlord | quest | — | Hướng dẫn farm | complete | complete | complete |
| farming | archfiend-doomlord | quest | reviewed-acquire | Nguyên liệu từng quest | complete | complete | complete |
| farming | archfiend-doomlord | quest | nulgath-s-quests:contract-with-the-abyss | Nguyên liệu từng quest | in_progress | in_progress | in_progress |
| farming | archfiend-doomlord | quest | oblivion-s-quests:nulgath-demands-work | Nguyên liệu từng quest | complete | complete | complete |
| farming | archfiend-doomlord | quest | oblivion-s-quests:enough-doom-for-an-archfiend | Nguyên liệu từng quest | complete | complete | complete |
| farming | archfiend-enchanted-orbs | — | — | Thông số | in_progress | in_progress | in_progress |
| farming | archfiend-enchanted-orbs | — | — | Thông số / Membership | in_progress | in_progress | in_progress |
| farming | archfiend-enchanted-orbs | — | — | Thông số / Rarity | in_progress | in_progress | in_progress |
| farming | archfiend-enchanted-orbs | — | — | Thông số / Availability | in_progress | in_progress | in_progress |
| farming | archfiend-enchanted-orbs | — | — | Thông số / Level | in_progress | in_progress | in_progress |
| farming | archfiend-enchanted-orbs | — | — | Thông số / Mô tả | complete | complete | complete |
| farming | archfiend-enchanted-orbs | — | — | Boost | not_applicable | in_progress | in_progress |
| farming | archfiend-enchanted-orbs | wiki-location | — | Nguyên liệu | in_progress | in_progress | in_progress |
| farming | archfiend-enchanted-orbs | wiki-location | — | Hướng dẫn farm | complete | complete | complete |
| farming | archfiend-enchanted-orbs | wiki-location | — | Nguyên liệu từng quest | missing | missing | UNOBSERVED |
| farming | archmage-class | — | — | Thông số | in_progress | in_progress | in_progress |
| farming | archmage-class | — | — | Thông số / Membership | in_progress | in_progress | in_progress |
| farming | archmage-class | — | — | Thông số / Rarity | missing | missing | missing |
| farming | archmage-class | — | — | Thông số / Availability | in_progress | in_progress | in_progress |
| farming | archmage-class | — | — | Thông số / Level | in_progress | in_progress | in_progress |
| farming | archmage-class | — | — | Thông số / Mô tả | complete | complete | complete |
| farming | archmage-class | — | — | Boost | not_applicable | in_progress | in_progress |
| farming | archmage-class | wiki-location | — | Nguyên liệu | in_progress | in_progress | in_progress |
| farming | archmage-class | wiki-location | — | Hướng dẫn farm | complete | complete | complete |
| farming | archmage-class | wiki-location | reviewed-acquire | Nguyên liệu từng quest | complete | complete | complete |
| farming | archmage-class | wiki-location | warlic-s-quests:tapping-into-the-arcane | Nguyên liệu từng quest | complete | complete | complete |
| farming | archmage-class | wiki-location | warlic-s-quests:aethereal-flow | Nguyên liệu từng quest | complete | complete | complete |
| farming | archmage-class | wiki-location | warlic-s-quests:tracing-ley-lines | Nguyên liệu từng quest | complete | complete | complete |
| farming | archmage-class | wiki-location | warlic-s-quests:thaumaturgy | Nguyên liệu từng quest | complete | complete | complete |
| farming | archmage-class | wiki-location | warlic-s-quests:book-of-magus-incantation | Nguyên liệu từng quest | complete | complete | complete |
| farming | archmage-class | wiki-location | warlic-s-quests:book-of-fire-immolation | Nguyên liệu từng quest | complete | complete | complete |
| farming | archmage-class | wiki-location | warlic-s-quests:book-of-ice-glacial-impact | Nguyên liệu từng quest | complete | complete | complete |
| farming | archmage-class | wiki-location | warlic-s-quests:book-of-aether-supernova | Nguyên liệu từng quest | complete | complete | complete |
| farming | archmage-class | wiki-location | warlic-s-quests:book-of-arcana-arcane-sigil | Nguyên liệu từng quest | complete | complete | complete |
| farming | archmage-class | wiki-location | warlic-s-quests:archmage-s-ascension | Nguyên liệu từng quest | complete | complete | complete |
| farming | astral-mantle | — | — | Thông số | in_progress | in_progress | in_progress |
| farming | astral-mantle | — | — | Thông số / Membership | in_progress | in_progress | in_progress |
| farming | astral-mantle | — | — | Thông số / Rarity | in_progress | in_progress | in_progress |
| farming | astral-mantle | — | — | Thông số / Availability | in_progress | in_progress | in_progress |
| farming | astral-mantle | — | — | Thông số / Level | in_progress | in_progress | in_progress |
| farming | astral-mantle | — | — | Thông số / Mô tả | complete | complete | complete |
| farming | astral-mantle | — | — | Boost | missing | complete | complete |
| farming | astral-mantle | wiki-location | — | Nguyên liệu | in_progress | in_progress | in_progress |
| farming | astral-mantle | wiki-location | — | Hướng dẫn farm | complete | complete | complete |
| farming | astral-mantle | wiki-location | reviewed-acquire | Nguyên liệu từng quest | complete | complete | complete |
| farming | astral-mantle | wiki-location | warlic-s-quests:tapping-into-the-arcane | Nguyên liệu từng quest | complete | complete | complete |
| farming | astral-mantle | wiki-location | warlic-s-quests:aethereal-flow | Nguyên liệu từng quest | complete | complete | complete |
| farming | astral-mantle | wiki-location | warlic-s-quests:tracing-ley-lines | Nguyên liệu từng quest | complete | complete | complete |
| farming | astral-mantle | wiki-location | warlic-s-quests:thaumaturgy | Nguyên liệu từng quest | complete | complete | complete |
| farming | astral-mantle | wiki-location | warlic-s-quests:book-of-magus-incantation | Nguyên liệu từng quest | complete | complete | complete |
| farming | astral-mantle | wiki-location | warlic-s-quests:book-of-fire-immolation | Nguyên liệu từng quest | complete | complete | complete |
| farming | astral-mantle | wiki-location | warlic-s-quests:book-of-ice-glacial-impact | Nguyên liệu từng quest | complete | complete | complete |
| farming | astral-mantle | wiki-location | warlic-s-quests:book-of-aether-supernova | Nguyên liệu từng quest | complete | complete | complete |
| farming | astral-mantle | wiki-location | warlic-s-quests:book-of-arcana-arcane-sigil | Nguyên liệu từng quest | complete | complete | complete |
| farming | astral-mantle | wiki-location | warlic-s-quests:archmage-s-ascension | Nguyên liệu từng quest | complete | complete | complete |
| farming | astral-mantle | wiki-location | warlic-s-quests:lumina-elementi | Nguyên liệu từng quest | complete | complete | complete |
| farming | avatar-of-death-s-scythe | — | — | Thông số | in_progress | in_progress | in_progress |
| farming | avatar-of-death-s-scythe | — | — | Thông số / Membership | in_progress | in_progress | in_progress |
| farming | avatar-of-death-s-scythe | — | — | Thông số / Rarity | in_progress | in_progress | in_progress |
| farming | avatar-of-death-s-scythe | — | — | Thông số / Availability | in_progress | in_progress | in_progress |
| farming | avatar-of-death-s-scythe | — | — | Thông số / Level | in_progress | in_progress | in_progress |
| farming | avatar-of-death-s-scythe | — | — | Thông số / Mô tả | complete | complete | complete |
| farming | avatar-of-death-s-scythe | — | — | Boost | missing | complete | complete |
| farming | avatar-of-death-s-scythe | wiki-location | — | Nguyên liệu | in_progress | in_progress | in_progress |
| farming | avatar-of-death-s-scythe | wiki-location | — | Hướng dẫn farm | complete | complete | complete |
| farming | avatar-of-death-s-scythe | wiki-location | reviewed-acquire | Nguyên liệu từng quest | complete | complete | complete |
| farming | avatar-of-death-s-scythe | wiki-location | aranx-s-quests:summon-help | Nguyên liệu từng quest | complete | complete | complete |
| farming | avatar-of-death-s-scythe | wiki-location | aranx-s-quests:power-up | Nguyên liệu từng quest | complete | complete | complete |
| farming | avatar-of-death-s-scythe | wiki-location | aranx-s-quests:the-final-spell-fragment | Nguyên liệu từng quest | complete | complete | complete |
| farming | avatar-of-death-s-scythe | wiki-location | aranx-s-quests:find-the-map | Nguyên liệu từng quest | complete | complete | complete |
| farming | avatar-of-death-s-scythe | wiki-location | aranx-s-quests:reveal-the-portal | Nguyên liệu từng quest | complete | complete | complete |
| farming | avatar-of-death-s-scythe | wiki-location | aranx-s-quests:investigate-the-ruins | Nguyên liệu từng quest | complete | complete | complete |
| farming | avatar-of-death-s-scythe | wiki-location | aranx-s-quests:take-out-the-knights | Nguyên liệu từng quest | complete | complete | complete |
| farming | avatar-of-death-s-scythe | wiki-location | aranx-s-quests:find-the-clues | Nguyên liệu từng quest | complete | complete | complete |
| farming | avatar-of-death-s-scythe | wiki-location | aranx-s-quests:recover-the-cage-key | Nguyên liệu từng quest | complete | complete | complete |
| farming | avatar-of-death-s-scythe | wiki-location | aranx-s-quests:protect-them | Nguyên liệu từng quest | complete | complete | complete |
| farming | avatar-of-death-s-scythe | wiki-location | aranx-s-quests:break-the-spell | Nguyên liệu từng quest | complete | complete | complete |
| farming | avatar-of-death-s-scythe | wiki-location | aranx-s-quests:open-the-cage | Nguyên liệu từng quest | complete | complete | complete |
| farming | avatar-of-death-s-scythe | wiki-location | aranx-s-quests:defeat-the-infernal-warlord | Nguyên liệu từng quest | complete | complete | complete |
| farming | avatar-of-death-s-scythe | wiki-location | aranx-s-quests:celestial-realm-at-war | Nguyên liệu từng quest | complete | complete | complete |
| farming | avatar-of-death-s-scythe | wiki-location | aranx-s-quests:avatar-of-death-s-scythe | Nguyên liệu từng quest | complete | complete | complete |
| farming | archfiend-enchanted-orbs | wiki-location | lae-s-quests:let-s-make-a-deal | Nguyên liệu từng quest | ABSENT_BASELINE | UNOBSERVED | complete |

## Bản ghi lần chạy 2026-11-28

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
