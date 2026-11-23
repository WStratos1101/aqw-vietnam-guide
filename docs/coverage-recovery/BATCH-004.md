# BATCH-004 — Sửa kỹ năng và combo Class ưu tiên

**PARTIAL · 2026-11-22 (Asia/Ho_Chi_Minh).** Phạm vi 12 Class, 108 khóa baseline. [Sổ bằng chứng](BATCH-004-evidence.csv) giữ từng `(area,id,route_id,quest_id,field)` cùng giá trị trước/sau, nguồn, path/hash và hành động tiếp theo.

## REOPEN

Repo `/Volumes/WS-2/Project/aqw-vietnam-guide`, HEAD `a0617a253def622b79030056f02ca68f207fc0e5`, 6.849 dòng status trước khi thay đổi. Chưa có báo cáo/checkpoint 004. Rà diff của hai Class generator, catalog, body, skill registry và dữ liệu BATCH-003 hiện có. Graphify dùng graph hiện hữu để xác định luồng review → generator → Class UI. Audit read-only trước khi chỉnh giữ 59 complete và 49 in_progress trên 108 khóa.

## RESEARCH / IMPLEMENT

| ID | Trạng thái | Kết quả và nguồn |
|---|---|---|
| `legion-paladin-lp` | PARTIAL | Phục hồi nhịp 3 rồi 2/4/5, giữ Soul Converter cho hồi nhóm hoặc làm mới Spirits. Shop Book of Lore yêu cầu cả hai áo HeroMart. [Class](https://aqwwiki.wikidot.com/legion-paladin-class) · [Shop](https://aqwwiki.wikidot.com/legion-paladin-shop) |
| `not-a-mod-nam` | PARTIAL | Slot 3 hiện là Reasonable Strike (0 MP, CD 4 giây, Rank 2), hồi đầy MP theo Wiki. Giữ Reasonable Attack ở quarantine, phục hồi Gamer Rage/Caffeinated và cơ chế Button Mash. Book of Lore có quyền từ áo HeroMart. [Wiki](https://aqwwiki.wikidot.com/not-a-mod) · [Artix rework](https://www.aq.com/gamedesignnotes/aqw-30jan2024-notamodupdates-9449) · [Shop](https://aqwwiki.wikidot.com/not-a-mod-shirt) |
| `paladin-silver-paladin` | PARTIAL | Combo mở Abolish để tích kháng, giữ Healing Word cho khi cần hồi. Tách Paladin Shop của Artix/Lady Speedstyk và đường mua Silver Paladin. [Paladin](https://aqwwiki.wikidot.com/paladin-class) · [Silver](https://aqwwiki.wikidot.com/silver-paladin) · [Shop](https://aqwwiki.wikidot.com/paladin-shop) |
| `paladinslayer-ps` | PARTIAL | Khôi phục choáng và debuff Shadow Grasp từ đoạn Wiki gắn nhãn Range. Nhánh Morph → Fear the Light có chứng cứ cơ chế. Guide bỏ trống vòng đầy đủ. Hai method PaladinSlayer Gear có điều kiện lịch sử mua cả hai Mod Pack trước 2014. [Class](https://aqwwiki.wikidot.com/paladinslayer) · [Bản 2](https://aqwwiki.wikidot.com/paladinslayer-2) · [Gear](https://aqwwiki.wikidot.com/paladinslayer-gear) |
| `pyromancer-pyro-pink-romancer-pr` | PARTIAL | Gắn slot 2 với Scorch trước các đòn tiêu hoặc Ward. Đường merge dùng 84 Shurpu Blaze Token, tách shop AC và Pink Romancer. [AC](https://aqwwiki.wikidot.com/pyromancer-class-ac) · [Merge](https://aqwwiki.wikidot.com/pyromancer-class-merge) · [Pink](https://aqwwiki.wikidot.com/pink-romancer-class) · [Token](https://aqwwiki.wikidot.com/shurpu-blaze-token) |
| `rogue-renegade` | PARTIAL | Mở Footwork, canh Opportunity’s Strike khi Viper’s Kiss gần hết. Giữ tạo nhân vật và shop Metrea là các đường riêng. [Rogue](https://aqwwiki.wikidot.com/rogue) · [Renegade](https://aqwwiki.wikidot.com/renegade) · [Shop](https://aqwwiki.wikidot.com/metrea-s-shop) |
| `scion-of-flames-sof` | PARTIAL | Bổ sung các nhánh cường hóa Rubedo và Citrinitas. Ghi tương tác Fuel the Flames → Rubedo, giữ combo pending vì guide chưa có rotation. Bổ sung Level 80 và năm armor cần sở hữu khi nhận quest của Aleister; Flame Sigil ×1 là phần nộp. [Class](https://aqwwiki.wikidot.com/scion-of-flames-class) · [Quest](https://aqwwiki.wikidot.com/aleister-s-quests#ScionClass) · [Sigil](https://aqwwiki.wikidot.com/flame-sigil) |
| `skycharged-grenadier-scg` | PARTIAL | Phục hồi vòng với Bombard tự động và Conducted Rank 10. Đường Stratos có điều kiện Evolved Grenadier đang sở hữu, quest trước và Charged Grenade ×50. Mốc Membership tích lũy 9 năm có Design Notes. [Class](https://aqwwiki.wikidot.com/skycharged-grenadier) · [Quest](https://aqwwiki.wikidot.com/captain-stratos-quests#SkyCharged) · [Artix](https://www.aq.com/gamedesignnotes/loyaltyclassskills-6006) |
| `skyguard-grenadier-sgg` | PARTIAL | Phục hồi vòng riêng cho Blinded/Gassed và Reload, giữ thứ tự slot 2 trước 3 theo guide. Bản 0 AC đi qua Skyguard Rep Shop, NPC thay đổi theo quest. [AC](https://aqwwiki.wikidot.com/skyguard-grenadier-ac) · [0 AC](https://aqwwiki.wikidot.com/skyguard-grenadier-0-ac) · [Shop](https://aqwwiki.wikidot.com/skyguard-rep-shop) |
| `undeadslayer-us` | PARTIAL | Gắn Auto Attack hiện hành vào slot 1, giữ Soul Slash ở quarantine. Nhịp 2/4 giữ Spirit Power để dùng Dragon Lance từ 20 stack, slot 3 dành hồi máu. [AC](https://aqwwiki.wikidot.com/undeadslayer-ac) · [0 AC](https://aqwwiki.wikidot.com/undeadslayer-0-ac) · [Doomwood II](https://aqwwiki.wikidot.com/doomwood-ii-rep) |
| `warrior-beast-warrior-pumpkin-lord-warlord` | PARTIAL | Tách nhịp mở On Guard và nhịp mở choáng khi phù hợp. Dùng 5 trước 4 để cường hóa auto attack. Giữ variant có nguồn shop/điều kiện riêng. [Warrior](https://aqwwiki.wikidot.com/warrior-class) · [Beast](https://aqwwiki.wikidot.com/beast-warrior) · [Pumpkin](https://aqwwiki.wikidot.com/pumpkin-lord) · [Warlord](https://aqwwiki.wikidot.com/warlord) |
| `yami-no-ronin-ynr` | PARTIAL | Giữ Kettou slot 4 và Kyuketsu lịch sử. Chỉ công bố hai combo thật, ghi cụm 3–4 lượt auto attack là hướng dẫn đếm lượt. Bổ sung điều kiện Dark Ally và hai nguồn thay thế của Blademaster Sword Scroll. Trạng thái live của method để unknown. [Class](https://aqwwiki.wikidot.com/yami-no-ronin-class) · [Dage](https://aqwwiki.wikidot.com/dage-the-evil-s-quests#Yami) · [Scroll](https://aqwwiki.wikidot.com/blademaster-sword-scroll) |

Review canon ở `content-sources/class-recovery/batch-004.json`, ánh xạ slot ở `combo-slot-evidence.json`, và sáu bổ sung hiệu ứng theo hash ở `src/content/classes/reviewed-special-effects.json`. Hai generator `apply-class-codex.mjs` và `apply-class-acquisition.mjs` dùng lại cơ chế review có sẵn. Full build sinh catalog và 12 Class body. Kiểm tra so sánh cho thấy 121 profile ngoài phạm vi có catalog entry và body giống bản trước khi sửa.

### Ảnh, icon và hồ sơ cũ

Đã đối chiếu file local, source metadata, SHA-256 cho **12 portrait chính, 34 bản ghi ảnh biến thể và 94 ánh xạ icon** (60 active, 34 passive). Giữ cả ba bản ghi quarantine trước đây để đối chiếu. Card/profile chuẩn dùng ảnh hiện có. Đối chiếu độc lập với named disclosure trong snapshot Wiki cho thấy cả 94 bộ thông số MP, cooldown, rank và mục tiêu khớp registry. Tên file gốc của cả 46 bản ghi ảnh xuất hiện trong cache của trang nguồn. Bảng bằng chứng gắn ảnh theo đúng source page và hash. [Artix asset policy](https://www.artix.com/community/brand-and-assets-usage/)

## SOURCES_CHECKED

- Prompt 004, quy định chung, manifest, policy gốc, nghiên cứu Wiki/Docs V2, hai CSV 004 và tài liệu seed. Đã đối chiếu các khóa 004 với report baseline và priority files. Seed chỉ đưa đầu mối để tra cứu.
- Bản xuất `sources/CLASS_GUIDE.txt`: Paladin 6462–6516, Pyromancer 6629–6690, Rogue 6762–6817, Scion 6878–6953, SkyCharged 7153–7207, SkyGuard 7214–7270, UndeadSlayer 7734–7792, Warrior 8066–8116, Yami 8119–8174, Legion Paladin 10048–10100, NOT A MOD 10198–10261, PaladinSlayer 10267–10328. Dùng bản xuất để đối chiếu vì chưa xác nhận đồng bộ nội dung trên Docs online. [Class Guide](https://docs.google.com/document/d/1KgDAxEoTEHvzaNqiPRMZPqnekKVXG6JGwKPyk83Pk78/edit)
- Farming Guide 5489–5576 đối chiếu Yami, 6635–6687 đối chiếu Scion. Đã mở trực tiếp trang 12 Class, trang variant và các nguồn lá như Shurpu Blaze Token, Flame Sigil, bốn Flame Armor, Evolved Grenadier, Charged Grenade, Perfect Orochi Scales, Shadow Katana Blade, Oni Skull Charm, Darkened Essence và hai scroll. Các link công khai và nguồn dùng cho từng field ở CSV.
- Charged Grenade còn lấy qua Extra Credit (4) hoặc Dealing With The Past (10, có nhãn Legend trong Wiki). Với Scion, Champion Plate cần Rank 10 Yew Mountains, Flame of the Magnum Opus ×40 và Gold Voucher 100k ×3 trước khi merge Dawnseeker. [Stratos](https://aqwwiki.wikidot.com/captain-stratos-quests#SkyCharged) · [Plate](https://aqwwiki.wikidot.com/aleister-s-champion-plate) · [Flame](https://aqwwiki.wikidot.com/flame-of-the-magnum-opus)
- Các shop hoặc leaf phụ trả redirect hay lỗi truy cập ở lần thử đầu đã được đối chiếu với linked page đúng danh tính khi có thể. Phần dữ liệu vượt ra ngoài chứng cứ còn giữ pending. Snapshot gắn hash trong `content-sources/class-wiki/` dùng kiểm chứng slot, icon và đoạn hiệu ứng hiện hành.

## UNRESOLVED_FIELD_MATRIX

| Khóa hoặc nhóm | Bằng chứng | Hành động trong lần mở lại |
|---|---|---|
| 12 Class · Thông tin class | 24 mô tả và phân loại có nguồn. Chưa có bằng chứng live đầy đủ cho quyền sở hữu hoặc mọi biến thể. | Kiểm tra shop/badge/map trực tiếp, hoàn thành các leaf và điều kiện từng variant. |
| NOT A MOD, UndeadSlayer, Yami · Skill | Slot hiện hành và icon có nguồn. Audit vẫn tính Reasonable Attack, Soul Slash, Kyuketsu trong lịch sử. | Xác nhận ngữ cảnh/version lịch sử và thử MP, Spirit Power và cửa sổ né trong client. |
| PaladinSlayer, Scion · Combo | Guide 10272 và 6883 bỏ trống rotation, Wiki xác nhận Morph và Fuel the Flames. | Thử các cửa sổ debuff hoặc cường hóa trong PvE/team trước khi công bố vòng đầy đủ. |
| PaladinSlayer · Range của Shadow Grasp | Wiki đặt nội dung hiệu ứng trong trường Range, guide cung cấp số mục tiêu. | Đo range trong client. Giữ nguyên range chưa xác nhận. |
| Scion, SkyCharged, Yami · Cách lấy | Nguồn trực tiếp, NPC, điều kiện và các material chính đã đối chiếu. Các nhánh merge/rep/story nhiều cấp và quyền live còn mở. | Kiểm tra từng đường trong game và truy sâu các recipe trang bị sở hữu, Armor, scroll, membership và unlock. |
| Rogue / Renegade, Warrior / Warlord / Beast Warrior / Pumpkin Lord · Skill | Wiki ghi Legendary ở Rank 10 của Renegade (dòng 370–391) và Warlord (dòng 369–402), tăng 10% Strength, Intellect, Endurance và Luck. Beast Warrior và Pumpkin Lord trỏ bộ skill Warlord. [Renegade](https://aqwwiki.wikidot.com/renegade) · [Warlord](https://aqwwiki.wikidot.com/warlord) · [Beast Warrior](https://aqwwiki.wikidot.com/beast-warrior) · [Pumpkin Lord](https://aqwwiki.wikidot.com/pumpkin-lord) | Hồ sơ gộp hiện có bộ skill chính. Đối chiếu đầy đủ và hiện bộ kỹ năng tương ứng khi chọn variant. |
| Pink Romancer · Skill | Wiki có các tên Blinding Love, ROYGBIV Blast và Shielded by Love. [Pink Romancer](https://aqwwiki.wikidot.com/pink-romancer-class) | Đối chiếu từng giá trị hiệu ứng và icon với biến thể trước khi bổ sung. |
| Biến thể · ảnh và quyền mở | 46 bản ghi ảnh đang có đã kiểm tra file local và provenance. Một số reskin còn thiếu art riêng đã xác minh. | Tra đúng tab artwork của biến thể và bổ sung quyền/credit trước khi gắn. |

## VERIFY / AUDIT / CHECKPOINT

- TypeScript, build production và prerender 1.159 route, 32/32 test Class Codex, Class tabs, skill và acquisition PASS. QA riêng xác nhận alt skill giữ đúng slot, icon/portrait và hash, 12 profile thay đổi và 121 profile ngoài batch giống đầu vào.
- Chromium kiểm tra hai kích thước 390 px và 1.440 px, gồm Class route, avatar/icon, tab combo và acquisition, thao tác bàn phím, tìm theo tên/abbreviation và tràn ngang. PASS cho 24 lượt mở Class route, sáu lượt tìm kiếm và hai lượt lọc vai trò.
- Coverage-v1 do `~/AQW-Local-Tools/AQWVN/neos_data_audit.py` chạy. Baseline 59 complete / 49 in_progress. Audit sau **91 complete / 17 in_progress / 0 missing / 0 N/A**, tăng 32 complete gồm 24 mô tả và tám combo. Đủ tất cả 108 khóa, không có khóa mới. [Sổ đối chiếu](BATCH-004-evidence.csv)
- Audit thực tế đặt tại `~/Downloads/AQWVN-Codex-Batch-Recovery-20261121/outcomes/coverage-004/coverage-all.json`, dùng cho `batchctl compare 004` và checkpoint 004. Batch giữ PARTIAL.
- Mục kế tiếp theo manifest là BATCH-005 (Farming, 20 ID). Phiên này dừng tại BATCH-004.
