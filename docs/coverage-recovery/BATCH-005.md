# BATCH-005 — Khắc phục missing Farm có chứng cứ

**PARTIAL · QA FAIL · 2026-11-22.** Phạm vi 20 ID. [CSV bằng chứng](BATCH-005-evidence.csv) chứa toàn bộ 330 khóa baseline với trường và giá trị trước/sau, cộng chín khóa quest mới.

## REOPEN

Repo kiểm tra bằng Git ở /Volumes/WS-2/Project/aqw-vietnam-guide, HEAD a0617a253def622b79030056f02ca68f207fc0e5. Có 6.850 dòng working tree trước phiên. Chưa có báo cáo hoặc checkpoint 005 cũ. Coverage-v1 trước phiên khớp trạng thái của cả 330 khóa frozen. Graphify được thử trên graph có sẵn của Class, rồi truy trực tiếp generator và dữ liệu Farm.

Khi đường dẫn ban đầu bị gián đoạn, sổ bằng chứng được hoàn thiện từ bản audit frozen trong repo. Sau khi gói Wiki V2 có lại trong Downloads, đã xác nhận hash của baseline và đối chiếu trực tiếp toàn bộ 330 khóa và trạng thái giữa CSV target, CSV research và sổ bằng chứng.

## IMPLEMENT

| ID | Trạng thái | Đối chiếu trước/sau | Missing / in progress thực tế |
|---|---|---|---:|
| `crag-bamboozle` | PARTIAL | Shop trực tiếp 5.000 AC. Assistance of Nulgath là quest Legend cũ, nộp Drudgen ×1. Không tự động lần theo vòng đổi pet qua lại. [Wiki](https://aqwwiki.wikidot.com/crag-bamboozle) | 0 / 7 |
| `drudgen-the-assistant` | PARTIAL | Shop trực tiếp 5.000 AC. Chọn Fired & Re-Hired (Crag ×1, Tainted Gem ×13, Dark Crystal Shard ×13) hoặc Purchase Drudgen the Assistant (Voucher ×1). Cả hai dùng hệ quest Legend/Rare cũ. [Wiki](https://aqwwiki.wikidot.com/drudgen-the-assistant) | 0 / 6 |
| `dual-blinding-light-of-destiny` | PARTIAL | Boost +75% Undead. Yulgar đổi Axe ×1 AND Weapon Reflection ×1. Guide ghi cổng badge 8 năm. Luồng Farm công khai hiện loại route Nostalgia khỏi hồ sơ này. [Wiki](https://aqwwiki.wikidot.com/dual-blinding-light-of-destiny) | 3 / 5 |
| `aureate-shield-aegis` | PARTIAL | +30% Gold. The Empty Mountains Cold tại Gole Den yêu cầu Level 75, Rank 10 Dwarfhold và năm input AND. 60 voucher là 30 triệu Gold tương đương. [Wiki](https://aqwwiki.wikidot.com/aureate-shield-aegis) | 0 / 3 |
| `blaze-of-awe` | PARTIAL | Anina, tuyến mùa hè, +30% lên Dragon, Human, Undead, Chaos và Elemental. Có Blade of Awe trong túi và nộp bốn loại vật liệu. [Wiki](https://aqwwiki.wikidot.com/blaze-of-awe) | 0 / 6 |
| `burning-sword-of-doom` | PARTIAL | Anina, tuyến mùa hè, +51% All Monsters. Có Necrotic Sword of Doom (Sword) trong túi và nộp năm loại vật liệu. [Wiki](https://aqwwiki.wikidot.com/burning-sword-of-doom) | 0 / 6 |
| `deathknight-lord-merge` | PARTIAL | Merge Armor ×1 và Shadow Skull ×30. Chef Ramskull nhận sáu nguyên liệu và thưởng Shadow Skull ×1 cùng Bonecastle Amulet ngẫu nhiên. Legend áp dụng cho bước quest. Wiki Class không nêu rarity rõ ràng. [Wiki](https://aqwwiki.wikidot.com/deathknight-lord-merge) | 1 / 6 |
| `dragonlord-grandmaster` | PARTIAL | Galanoth tại /join lairdefend. Hai quest thưởng ngẫu nhiên nằm sau Flamefang Medals hoặc Mega Flamefang Medals và SoulSucking Enemy. Quest thứ hai mở sau quest thứ nhất. [Wiki](https://aqwwiki.wikidot.com/dragonlord-grandmaster) | 0 / 6 |
| `empowered-blademaster` | PARTIAL | +35% All Monsters và +25% Gold, EXP, Rep, CP. Calamitus chọn một trong ba reward, cần sở hữu ba vật phẩm mở quest. [Wiki](https://aqwwiki.wikidot.com/empowered-blademaster) | 1 / 5 |
| `empowered-blademaster-s-katana` | PARTIAL | +51% All Monsters. Một lựa chọn của cùng quest Empowered BladeMaster, cần đủ ba món sở hữu. [Wiki](https://aqwwiki.wikidot.com/empowered-blademaster-s-katana) | 1 / 5 |
| `empowered-bonfire-altar` | PARTIAL | +35% All Monsters và +25% Gold, EXP, Rep, CP. Chọn một trong hai reward của Empowered Forge Spawn, dùng 1.000 Legion Token và 25 Insignia. [Wiki](https://aqwwiki.wikidot.com/empowered-bonfire-altar) | 2 / 4 |
| `empowered-caladbolg` | PARTIAL | +51% All Monsters, base Level 40. Quest Level 95, yêu cầu sở hữu cả hai vũ khí gốc, nộp 25.000 Legion Token và 35 Insignia, chọn một reward. [Wiki](https://aqwwiki.wikidot.com/empowered-caladbolg) | 2 / 3 |
| `empowered-dark-caster` | PARTIAL | +35% All Monsters và +25% Gold, EXP, Rep, CP. Quest Level 80, cần Classic Dark Caster, nộp 25.000 Legion Token và 25 Insignia. [Wiki](https://aqwwiki.wikidot.com/empowered-dark-caster) | 1 / 5 |
| `empowered-dual-caladbolgs` | PARTIAL | +51% All Monsters, base Level 40. Một lựa chọn của Empowered Caladbolg. Phân biệt bản đôi với sword đơn. [Wiki](https://aqwwiki.wikidot.com/empowered-dual-caladbolgs) | 2 / 3 |
| `empowered-dual-hollowborn-caladbolgs` | PARTIAL | +51% All Monsters, base Level 95. Calamitus merge hai bản đôi tại Dage Challenge Merge. Truy cập từ hai map. [Wiki](https://aqwwiki.wikidot.com/empowered-dual-hollowborn-caladbolgs) | 2 / 3 |
| `empowered-dual-katanas` | PARTIAL | +51% All Monsters. Một lựa chọn của Empowered BladeMaster, khác katana đơn. [Wiki](https://aqwwiki.wikidot.com/empowered-dual-katanas) | 1 / 5 |
| `empowered-forge-spawn` | PARTIAL | +35% All Monsters và +25% Gold, EXP, Rep, CP. Một lựa chọn của cùng quest với Bonfire Altar, cần sở hữu ba món gốc. [Wiki](https://aqwwiki.wikidot.com/empowered-forge-spawn) | 2 / 4 |
| `empowered-hollowborn-caladbolg` | PARTIAL | +51% All Monsters, base Level 95. Calamitus merge hai sword đơn tại Dage Challenge Merge. Truy cập từ hai map. [Wiki](https://aqwwiki.wikidot.com/empowered-hollowborn-caladbolg) | 2 / 3 |
| `empowered-lich-king` | PARTIAL | +35% All Monsters và +25% Gold, EXP, Rep, CP. Base Level 30, quest Level 80, cần bản Ultimate Lich King (Permanent), không dùng bản Temporary. [Wiki](https://aqwwiki.wikidot.com/empowered-lich-king) | 2 / 3 |
| `empowered-oblivion-blade` | PARTIAL | +51% All Monsters. Giữ quest Level 95 của Nulgath, phân biệt sword gốc với hai Charged rewards và các phiên bản pet. [Wiki](https://aqwwiki.wikidot.com/empowered-oblivion-blade) | 1 / 10 |

Source canonical nằm ở `content-sources/farm/source-recovery/batch-005.json`. Generator gắn theo đúng item ID và Wiki URL. Route Shop giữ giá AC và dùng component Farm hiện có. Quest graph giữ lựa chọn OR, mỗi lựa chọn nộp các hàng AND riêng. Bảng tổng tính phương án đã chọn, bỏ đồ sở hữu và vật phẩm tạm khỏi tổng tiêu hao. Quest lấy Shadow Skull dùng chung với material guide, giữ chi phí merge riêng.

Đã xác nhận 20 ảnh hiện có. Đối chiếu filename trên trang chính xác, provenance, chính sách Artix, PNG, kích thước và SHA-256. Class portrait registry cung cấp thêm bằng chứng cho ảnh DeathKnight Lord. Đường dẫn, hash và attribution cho từng item có trong CSV. [Artix Asset Usage](https://www.aq.com/lore/guides/assetusageguidelines)

## SOURCES_CHECKED

- Đã đọc prompt 005, quy định chung, protocol V2, manifest, seeds và baseline reports/priorities. Hai CSV 005 có cùng 330 khóa. Guide gốc và Class Guide được giữ theo dòng ở CSV. Hai bản Farming online không đọc được qua web tool, nên việc đối chiếu dùng bản xuất của người dùng. [Farming Guide](https://docs.google.com/document/d/1yPGo5Qa6hS70jy8AIHhUUnosSknAY9N_qH6m1NETIEA/edit) · [Class Guide](https://docs.google.com/document/d/1KgDAxEoTEHvzaNqiPRMZPqnekKVXG6JGwKPyk83Pk78/edit) · [VNCollector](https://sites.google.com/view/vncollector/adventure-quest-worlds/farming-guide)
- Mở trang Wiki đúng 20 item và đối chiếu snapshot trong repo. Với trang leaf trả redirect hoặc timeout, CSV giữ riêng URL đã tra, đối chiếu với quest/shop trực tiếp và để phần còn thiếu trong matrix. Nguồn boss/NPC/map/ingredients chính nằm theo dòng trong CSV.
- Nulgath Shop ghi hai pet giá 5.000 AC. Quest Legend lịch sử yêu cầu voucher và Dragonslayer Reward. Nguồn quest dùng pet và quy đổi gem giữ riêng với đường mua. Các quest đổi pet yêu cầu nộp pet đang có. [Shop](https://aqwwiki.wikidot.com/nulgath-shop) · [Quests](https://aqwwiki.wikidot.com/nulgath-s-minions-quests) · [Voucher](https://aqwwiki.wikidot.com/nulgath-minion-voucher)
- Anina nhận nguyên liệu tại Lavarock Bay và Lavarock Shore. The Molten Heart cho một Volcanic Essence mỗi lượt daily. 99 Scroll of Scorched Steel dùng Elemental Ink, mua hoặc kiếm quill theo hai hướng tại shop. [Anina](https://aqwwiki.wikidot.com/anina-s-quests) · [Scroll](https://aqwwiki.wikidot.com/scroll-of-scorched-steel) · [Ink](https://aqwwiki.wikidot.com/elemental-ink) · [Essence](https://aqwwiki.wikidot.com/volcanic-essence)
- Bonecastle Armor dùng năm mảnh và 30 Bonecastle Amulet. My Final Recipe có sáu hàng, thưởng một Shadow Skull và một lượng Amulet ngẫu nhiên. Cây recipe không được cộng Amulet một lần mỗi nhánh khi cùng lượt đã thưởng cả hai. [Armor](https://aqwwiki.wikidot.com/deathknight-lord-armor) · [Chef](https://aqwwiki.wikidot.com/chef-ramskull-s-quests) · [Bonecastle Tower](https://aqwwiki.wikidot.com/bonecastle-tower-merge)
- Calamitus phân biệt bộ ba chọn một của BladeMaster, bộ đôi của Forge Spawn, bộ đôi của Caladbolg, cùng yêu cầu sở hữu và nguyên liệu nộp. Hai bản Hollowborn có hai shop locations của cùng recipe. [Calamitus](https://aqwwiki.wikidot.com/calamitus-quests) · [Merge](https://aqwwiki.wikidot.com/dage-challenge-merge) · [Artix Dage](https://www.aq.com/gamedesignnotes/date/2022/03/1000) · [Artix Oblivion](https://www.aq.com/gamedesignnotes/date/2026/01)

## UNRESOLVED_FIELD_MATRIX

CSV ghi từng khóa, URL, dòng guide và hành động tiếp theo. Các nhóm dưới đây giải thích phần còn mở.

| Phạm vi | Bằng chứng và điểm còn mở | Hành động khi mở lại |
|---|---|---|
| 12 Empowered · Membership | Exact page có nhãn AC. Nguồn đang dùng chưa xác nhận rõ quyền trang bị độc lập với điều kiện mở quest. | Kiểm tra tooltip đúng phiên bản với tài khoản free và Legend. |
| 20 ID · Availability và Level | 5 Empowered có nhãn pseudo-rare. Hai kiếm Anina có nhãn seasonal. Cổng live và base level còn thiếu được ghi theo item trong CSV. | Kiểm tra từng cổng, event/quest shop và tooltip. |
| Crag, Drudgen, DeathKnight, DragonLord · Boost | Nhãn none cũ dựa vào sự vắng mặt của mô tả boost. Bốn mục được mở lại thành unverified. | Đo boost khi trang bị trong client hoặc đối chiếu nguồn game ghi rõ. |
| DeathKnight Lord Merge · Rarity và leaf | Wiki Class chính không ghi rarity. Các trang mảnh trả redirect ở lần thử, Guide 1909–1929 chỉ nguồn mảnh Vaden và các gate. | Kiểm tra tooltip đúng bản Merge, từng mảnh và lượng rớt. [Class](https://aqwwiki.wikidot.com/deathknight-lord-merge) |
| Dual Blinding Light of Destiny · 3 trường route | Wiki chứng minh Axe ×1 và Weapon Reflection ×1 tại Yulgar. Weapon Reflection cần Reflected Glory ×5 và Divided Light ×5. Guide 590–599 ghi badge 8 năm. Baseline app và test loại route Nostalgia khỏi item này. | Kiểm tra đủ gate live và điều kiện mở ngoại lệ trong Farm công khai. [Shop](https://aqwwiki.wikidot.com/yulgar-s-dual-wield-shop) · [Forge](https://aqwwiki.wikidot.com/yulgar-s-quests) |
| Hai Hollowborn Caladbolg · thao tác merge và quest đầu vào | Dage Challenge Merge đổi trực tiếp 2 vũ khí. Hai field quest cũ còn biểu diễn cả bước merge và bước làm nguyên liệu như task. Bằng chứng hiện tại xác nhận thao tác merge và quest của nhánh đầu vào. | Xác minh và biểu diễn thao tác merge riêng, giữ quest Empowered đúng ở nhánh phụ. [Shop](https://aqwwiki.wikidot.com/dage-challenge-merge) |
| Quest và merge · nguyên liệu lồng sâu | Các hàng trực tiếp có định lượng, tên và source. Còn cổng badge lịch sử, các nhánh tài nguyên Legend và bảng tổng cuối của một số route. | Xác minh cổng live, nguồn và lượng mỗi lần của từng lá và dùng OR cho các đường thay thế. |

## VERIFY / AUDIT / CHECKPOINT

- TypeScript PASS. Build production PASS, prerender 1.159 route. QA dữ liệu riêng PASS cho 20 item, gồm nguồn quest, OR theo phương án, đồ sở hữu và loại vật phẩm tạm khỏi tổng. Chromium PASS 40 lượt item ở 390 px và 1.440 px, gồm deep link, ảnh decode, tìm tên, các lựa chọn quest, tab nguyên liệu đóng mặc định và nguồn daily Volcanic Essence. Bộ test Farm chạy 101 bài với 98 pass và 3 fail. Ba assertion đếm catalog/URL/isolation Enhancement đã tái hiện trước thay đổi, giữ nguyên QA.
- Baseline và audit mở lại có 171 complete, 88 in_progress, 63 missing, 8 N/A. Sau batch trên 330 khóa đó có **198 complete, 98 in_progress, 23 missing, 4 N/A, 7 UNOBSERVED**.
- Sửa 24 missing → complete và 9 missing → in_progress. Bảy khóa quest ID trống đổi sang chín khóa quest thật (9 complete, 0 in_progress, 0 missing, 0 N/A). Coverage-v1 cũ trả UNOBSERVED cho bảy khóa trống. CSV gắn từng khóa cũ với khóa thay thế, tránh tính khóa biến mất như đã sửa trực tiếp.
- 3 mục đang xử lý chuyển sang complete. Giữ bốn N/A Shop đã được chứng minh bằng cách mua trực tiếp. Bốn N/A boost thiếu chứng cứ được mở lại. Không sinh N/A mới.
- Audit coverage-v1 chạy lại trên repo và lưu tại `~/Downloads/AQWVN-Codex-Batch-Recovery-Wiki-V2/outcomes/coverage-005/coverage-all.json`. Compare và checkpoint BATCH-005 sử dụng `scripts/batchctl.py` trong gói Wiki V2. Bản checkpoint phục hồi và các log QA của phiên trước vẫn có tại `~/Downloads/AQWVN-BATCH-005-outcome/`.
- Tiếp theo theo manifest là BATCH-006 (Farming, 20 ID). Phiên dừng sau BATCH-005.
