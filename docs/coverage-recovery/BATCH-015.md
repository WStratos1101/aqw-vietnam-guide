# BATCH 015 — Phục hồi dữ liệu Farm

**PARTIAL · QA FAIL** · 20 ID · cấp audit 1 · 29/11/2026.

Đã đối chiếu cả 20 ID và giữ đủ 202 khóa gốc trong báo cáo. Năm Boost chuyển từ missing sang complete. Có 15 khóa gốc về nguyên liệu từng quest có chứng cứ N/A ở bước nhận bằng merge. Scanner vẫn báo missing cho 15 khóa này. Mở lại 14 nhãn Boost N/A thiếu nguồn. Xác nhận 20/20 ảnh local qua đúng URL ảnh của từng bản lưu Wiki, SHA-256, giải mã và đối chiếu trên contact sheet.

## Phạm vi và audit

- Đọc prompt 015, SHARED_RULES.md, MANIFEST.json, MASTER_POLICY_ORIGINAL.md, thư mục research-seeds và đúng target CSV. Tra hai guide gốc theo tên và bước thuộc Batch 015. 202 khóa và trạng thái khớp subset tương ứng trong coverage-all.csv của gói. Research seeds P0 không có các ID của Batch 015. Đối chiếu tài liệu gốc với snapshot repo cùng các trang Wiki item, shop, quest và map đã nêu.
- Xác nhận Git root ở repo Desktop, HEAD `0fae104640acddfc7773593bef55a8766a056f15`. Kiểm tra status và diff trước khi sửa. Diff do Batch 015 đổi đúng 20 bản ghi catalog trên 723 ID, registry quest byte-identical với bản trước lượt này. [Git trước](../../artifacts/qa/batch-015/git-status-before.log)
- Scanner AQW Neos `~/AQW-Local-Tools/AQWVN/neos_data_audit.py` chạy trước và sau, cùng schema 1. Lượt quét trước khớp trạng thái trên 202 khóa với bản audit trước đã có trong repo. [Audit trước](audits/batch-015-before/coverage-all.json) · [Audit sau](audits/batch-015-after/coverage-all.json) · [Compare 015](../../artifacts/qa/batch-015/compare.log)

| Tập 202 khóa gốc | missing | in_progress | complete | not_applicable | UNOBSERVED |
|---|---:|---:|---:|---:|---:|
| Baseline gói | 20 | 118 | 45 | 19 | 0 |
| Sau | 15 | 127 | 54 | 5 | 1 |

Có 10 khóa gốc mới chuyển complete, gồm 5 boost, 1 Base Level và 4 kế hoạch nguyên liệu. 142 khóa gốc còn missing hoặc in_progress. Một khóa Lich Class của Awakened Vordred là UNOBSERVED sau khi bỏ điều kiện gắn nhầm. Scanner phát sinh 13 khóa mới. Bốn nhánh Book of Lore thêm 12 khóa, mỗi nhánh có 1 complete và 2 N/A. Một khóa missing mới thuộc bước nhận Merge của Awakened Vordred. Tổng trên toàn bộ 214 khóa scanner hiện quan sát được của 20 ID là 16 missing, 127 in_progress, 58 complete và 13 N/A.

## Thay đổi canonical và giới hạn nguồn

- Generator đọc [bản ghi Batch 015](../../content-sources/farm/source-recovery/batch-015.json) và kiểm hash các snapshot. [Logic](../../scripts/lib/farm-batch015-recovery.mjs) được gọi từ [Farm V2 generator](../../scripts/build-farm-v2.mjs), sau đó sinh [catalog](../../src/content/farm/catalog-v2.generated.json).
- Các bậc Light Merge được tính theo đúng URL định danh. Giữ nguyên phần thưởng kit mỗi lượt và tách các lựa chọn orb/aura chưa xác định khỏi phép tính đã chọn. Bốn món Blinding có nhánh shop 0 AC với điều kiện giữ vật phẩm mở shop, độc lập với nhánh merge. [Light Merge](https://aqwwiki.wikidot.com/light-merge) · [Quest Artix](https://aqwwiki.wikidot.com/artix-s-quests) · [Book of Lore shop](https://aqwwiki.wikidot.com/blinding-light-of-destiny-shop) · [Vật phẩm mở shop](https://aqwwiki.wikidot.com/get-your-blinding-light-of-destiny)
- Trang Broadsword of Bane ghi 15 Dark Spirit Orb. Bảng Doom Merge và guide gốc dòng 1390 ghi 20. Chọn 20 cho kế hoạch đang hiển thị, giữ SOURCE_CONFLICT đến khi đối chiếu trong game. [Vật phẩm](https://aqwwiki.wikidot.com/broadsword-of-bane) · [Shop](https://aqwwiki.wikidot.com/doom-merge-1) · [Forge](https://aqwwiki.wikidot.com/calamitous-chromium-of-doom) · [Guide gốc](../../content-sources/farm/external-guide-evidence/FARMING_ITEM_GUIDE_SOURCE.txt#L1390)
- Guide gốc dòng 8234 ghi cấp 70, panel Barnaby ghi cấp 80. Lưu cấp 80 ở quest. Mỗi lượt chọn một món và cần tám đầu vào. Nhánh Nightbane dùng /join voidnightbane theo trang map và guide. [Barnaby](https://aqwwiki.wikidot.com/barnaby-s-quest) · [Void Nightbane](https://aqwwiki.wikidot.com/void-nightbane) · [Guide gốc](../../content-sources/farm/external-guide-evidence/FARMING_ITEM_GUIDE_SOURCE.txt#L8234)
- Terminal curl không phân giải được DNS Wiki. Trình đọc web truy cập được phần lớn nguồn. Blood Ranger Cape gặp redirect loop ở trang item, còn snapshot được xác thực theo hash và công thức khớp shop. Trang shop Quibble trả UnexpectedStatusCode, dùng trang Pet và guide cho giá Rare lịch sử. Còn xác minh IoDA hiện hành. [Cape](https://aqwwiki.wikidot.com/blood-ranger-cape) · [Nulgath Diamond Shop](https://aqwwiki.wikidot.com/nulgath-diamond-shop) · [Quibble](https://aqwwiki.wikidot.com/quibble-coinbiter-s-thirty-third-shop) · [Pet](https://aqwwiki.wikidot.com/bright-paragon-pet)

## Kết quả từng ID

| ID | Kết quả | Đã đối chiếu | Còn mở |
|---|---|---|---|
| `awakened-vordred` | PARTIAL | Base Level 60, +40% damage Human khi trang bị. Colossal Wares cần It Takes Two to Tango từ Grimskull hoặc Noxus. Bỏ điều kiện Lich Class gắn nhầm. Pristine Skull ×66 là phần thưởng quest, không phải drop trực tiếp từ Colossal Vordred. [Wiki](https://aqwwiki.wikidot.com/awakened-vordred) | Còn kiểm chứng điều kiện mở Vordred’s Armor, nhánh voucher và quyền vào map tại thời điểm chơi. |
| `awethur-s-accoutrements` | PARTIAL | +15% Class Points, EXP, Gold và Reputation khi trang bị. Gear of Awe bán 0 AC, yêu cầu Find the Runes! và Rank 6 Blade of Awe. [Wiki](https://aqwwiki.wikidot.com/awethur-s-accoutrements) | Còn Base Level, quyền mở shop trực tiếp trong game và chi tiết chuỗi mở rank. |
| `behemoth-blade-of-shadow` | PARTIAL | PvP Trophy Shop cần Membership. Chi phí trực tiếp 500 Combat Trophy và hai món trung gian. Mỗi món trung gian tốn 50 Combat Trophy, tổng 600 từ kho trống. Quest Dumoose là nguồn Rare lịch sử. [Wiki](https://aqwwiki.wikidot.com/behemoth-blade-of-shadow) | Còn Base Level, availability live, nguồn xác nhận boost âm tính và thưởng PvP theo trận. |
| `blinding-blade-of-destiny` | PARTIAL | Đối chiếu Light Merge tại Artix, cộng các bậc merge theo đúng định danh và lưu panel kit ở hướng dẫn nguyên liệu. Có thêm nhánh Book of Lore 0 AC, cần giữ giấy mở shop trong túi. [Wiki](https://aqwwiki.wikidot.com/blinding-blade-of-destiny) | Còn tổng từ lá của nhánh kit, kim loại và orb/aura, Base Level, availability live và nguồn boost âm tính. |
| `blinding-bow-of-destiny` | PARTIAL | Đối chiếu Light Merge tại Artix, cộng các bậc merge theo đúng định danh và lưu panel kit ở hướng dẫn nguyên liệu. Có thêm nhánh Book of Lore 0 AC, cần giữ giấy mở shop trong túi. [Wiki](https://aqwwiki.wikidot.com/blinding-bow-of-destiny) | Còn tổng từ lá của nhánh kit, kim loại và orb/aura, Base Level, availability live và nguồn boost âm tính. |
| `blinding-mace-of-destiny` | PARTIAL | Đối chiếu Light Merge tại Artix, cộng các bậc merge theo đúng định danh và lưu panel kit ở hướng dẫn nguyên liệu. Có thêm nhánh Book of Lore 0 AC, cần giữ giấy mở shop trong túi. [Wiki](https://aqwwiki.wikidot.com/blinding-mace-of-destiny) | Còn tổng từ lá của nhánh kit, kim loại và orb/aura, Base Level, availability live và nguồn boost âm tính. |
| `blinding-scythe-of-destiny` | PARTIAL | Đối chiếu Light Merge tại Artix, cộng các bậc merge theo đúng định danh và lưu panel kit ở hướng dẫn nguyên liệu. Có thêm nhánh Book of Lore 0 AC, cần giữ giấy mở shop trong túi. [Wiki](https://aqwwiki.wikidot.com/blinding-scythe-of-destiny) | Còn tổng từ lá của nhánh kit, kim loại và orb/aura, Base Level, availability live và nguồn boost âm tính. |
| `blood-ranger-cape` | PARTIAL | Nulgath Diamond Shop ở Klunk, /join underworld, với năm đầu vào đã đối chiếu. Trang chính bị redirect loop, dùng bản lưu cùng danh tính và đối chiếu bảng shop. [Wiki](https://aqwwiki.wikidot.com/blood-ranger-cape) | Còn các lựa chọn farm gem, điều kiện và yield từng quest, Base Level, availability live và boost âm tính. |
| `blood-ranger-morph` | PARTIAL | Nulgath Diamond Shop ở Klunk, /join underworld, với năm đầu vào đã đối chiếu. [Wiki](https://aqwwiki.wikidot.com/blood-ranger-morph) | Còn các lựa chọn farm gem, điều kiện và yield từng quest, Base Level, availability live và boost âm tính. |
| `blood-ranger-quiver` | PARTIAL | Nulgath Diamond Shop ở Klunk, /join underworld, với năm đầu vào đã đối chiếu. [Wiki](https://aqwwiki.wikidot.com/blood-ranger-quiver) | Còn các lựa chọn farm gem, điều kiện và yield từng quest, Base Level, availability live và boost âm tính. |
| `bow-of-destiny` | PARTIAL | Đối chiếu Light Merge tại Artix, cộng các bậc merge theo đúng định danh và lưu panel kit ở hướng dẫn nguyên liệu. [Wiki](https://aqwwiki.wikidot.com/bow-of-destiny) | Còn tổng từ lá của nhánh kit, kim loại và orb/aura, Base Level, availability live và nguồn boost âm tính. |
| `bright-blade-of-destiny` | PARTIAL | Đối chiếu Light Merge tại Artix, cộng các bậc merge theo đúng định danh và lưu panel kit ở hướng dẫn nguyên liệu. [Wiki](https://aqwwiki.wikidot.com/bright-blade-of-destiny) | Còn tổng từ lá của nhánh kit, kim loại và orb/aura, Base Level, availability live và nguồn boost âm tính. |
| `bright-bow-of-destiny` | PARTIAL | Đối chiếu Light Merge tại Artix, cộng các bậc merge theo đúng định danh và lưu panel kit ở hướng dẫn nguyên liệu. [Wiki](https://aqwwiki.wikidot.com/bright-bow-of-destiny) | Còn tổng từ lá của nhánh kit, kim loại và orb/aura, Base Level, availability live và nguồn boost âm tính. |
| `bright-mace-of-destiny` | PARTIAL | Đối chiếu Light Merge tại Artix, cộng các bậc merge theo đúng định danh và lưu panel kit ở hướng dẫn nguyên liệu. [Wiki](https://aqwwiki.wikidot.com/bright-mace-of-destiny) | Còn tổng từ lá của nhánh kit, kim loại và orb/aura, Base Level, availability live và nguồn boost âm tính. |
| `bright-paragon-pet` | PARTIAL | +15% Reputation khi trang bị. Giá lịch sử của pet Rare là 2.000 AC. Ba quest do pet mở chỉ dành cho chủ sở hữu. [Wiki](https://aqwwiki.wikidot.com/bright-paragon-pet) | Trang shop Quibble trả UnexpectedStatusCode. Guide ghi IoDA, còn cần nguồn xác nhận quyền đổi hiện hành. Base Level còn thiếu. |
| `bright-scythe-of-destiny` | PARTIAL | Đối chiếu Light Merge tại Artix, cộng các bậc merge theo đúng định danh và lưu panel kit ở hướng dẫn nguyên liệu. [Wiki](https://aqwwiki.wikidot.com/bright-scythe-of-destiny) | Còn tổng từ lá của nhánh kit, kim loại và orb/aura, Base Level, availability live và nguồn boost âm tính. |
| `broadsword-of-bane` | PARTIAL | Doom Merge ở Vayle, cần Membership. Tạm theo bảng shop và guide gốc là 20 Dark Spirit Orb. Trang vật phẩm ghi 15. Forge cho một Calamitous Chromium of Doom dùng 5 Corrupt Spirit Orb, cộng với 1 ở bước nhận thành 6. [Wiki](https://aqwwiki.wikidot.com/broadsword-of-bane) | Cần kiểm tra shop trong game để chốt 15 hay 20, và đối chiếu nguồn kit, aura, base level, availability và boost. |
| `candy-corn-crusher` | PARTIAL | Harvest Merge ở Samba trong Harvest Day. Bốn voucher giá 25.000 Gold mỗi voucher. Tính 100.000 Gold và bốn loại drop, mỗi voucher chỉ được quy đổi một lần. Guide gốc dòng 8852 xác nhận bộ này không có boost. [Wiki](https://aqwwiki.wikidot.com/candy-corn-crusher) | Còn Base Level và lịch mở Harvest Day trong game. |
| `celestial-commander-s-back-blade` | PARTIAL | +30% khi trang bị cho Dragon, Human, Undead, Chaos và Elemental. Barnaby yêu cầu Level 80, tám đầu vào và chỉ chọn một phần thưởng mỗi lượt. Đã ghép đúng nguồn drop và map của tám vật liệu. [Wiki](https://aqwwiki.wikidot.com/celestial-commander-s-back-blade) | Guide gốc ghi Level 70, dùng Level 80 của quest Wiki. Còn Base Level riêng của item, quyền mở theo mùa và điều kiện vào từng map đánh boss. |
| `celestial-commander-s-hat` | PARTIAL | +30% khi trang bị cho Dragon, Human, Undead, Chaos và Elemental. Barnaby yêu cầu Level 80, tám đầu vào và chỉ chọn một phần thưởng mỗi lượt. Đã ghép đúng nguồn drop và map của tám vật liệu. [Wiki](https://aqwwiki.wikidot.com/celestial-commander-s-hat) | Guide gốc ghi Level 70, dùng Level 80 của quest Wiki. Còn Base Level riêng của item, quyền mở theo mùa và điều kiện vào từng map đánh boss. |

## QA thực chạy

- Generator Farm chạy thành công. `node --test tests/farm-batch-015.test.mjs` đạt 6/6. Smoke qua Happy DOM trên Directory export đạt 3/3 cho chọn nhánh và deep link Blinding Bow, bảng Celestial Hat mặc định đóng và Boost của Bright Paragon Pet. [Generator](../../artifacts/qa/batch-015/farm-generator-final.log) · [Tests](../../artifacts/qa/batch-015/targeted.log) · [DOM](../../artifacts/qa/batch-015/targeted-dom.log)
- `npm run typecheck` và `npm run lint` PASS. Chạy `npm run build` một lần trong bản sao tạm để các generator Class, Boss và Calendar không ghi vào worktree. Sau khi chỉnh tên map Nightbane theo nguồn, chạy Vite build và prerender với catalog Farm cuối. Build thành công và prerender 1.161 route. Có cảnh báo kích thước bundle Vite. `git diff --check` PASS. [TypeScript](../../artifacts/qa/batch-015/typecheck.log) · [Lint](../../artifacts/qa/batch-015/lint.log) · [Build cuối](../../artifacts/qa/batch-015/production-final.log)
- Suite Farm liên quan 81/86. Năm lỗi tái hiện với catalog và registry chụp trước Batch 015. Hai lỗi ở public workflows về số 723 so với 696 và nguồn Armor of Zular. Ba lỗi tương tác liên quan đến Legendary Stonewrit, bộ chọn tuyến và bảng nguyên liệu Blade of Awe. QA tổng FAIL. [Suite sau](../../artifacts/qa/batch-015/related.log) · [Suite với dữ liệu trước](../../artifacts/qa/batch-015/related-before.log)
- Browser QA chưa thực hiện được. Chromium bị từ chối đăng ký Mach port, WebKit thoát khi khởi chạy, server localhost báo EPERM và Playwright MCP cần phê duyệt trong chế độ không cho phê duyệt. [Browser log](../../artifacts/qa/batch-015/browser.log)
- Kiểm tra artwork bằng nguồn ảnh trong bản lưu Wiki đúng biến thể và hash registry. Đã giải mã 20/20 thành PNG bằng sips và mở xem contact sheet. Credit Artix Entertainment và AQW Wiki theo registry. [Asset ledger](../../artifacts/qa/batch-015/assets.json) · [Contact sheet](../../artifacts/qa/batch-015/artwork-contact.png) · [Quy định của Artix](https://www.aq.com/lore/guides/assetusageguidelines)

## Ma trận 202 khóa gốc

Mỗi mục dùng area `farming` và đúng ID ở tiêu đề. Ô ∅ là thành phần trống trong khóa. Cột Trước dùng trạng thái baseline của gói và cột Sau dùng scanner chưa sửa. Giá trị trước/sau, kết luận nguồn, đường dẫn và hash có trong CSV. [Sổ bằng chứng đúng 202 khóa](BATCH-015-evidence.csv)

### farming / `awakened-vordred`

Ảnh local `public/images/aqw/equipment-sets/awakened-vordred.png` · 412 × 637 · SHA-256 `3dbac63427e318d85b3dd805782e4c6b6294b07120012a65a52cb653b1019c0f`. [Wiki vật phẩm](https://aqwwiki.wikidot.com/awakened-vordred) · [Ảnh gốc](https://i.imgur.com/yZ83JzE.png)

| Route ID | Quest ID | Field | Trước | Sau | Kết luận nguồn |
|---|---|---|---|---|---|
| ∅ | ∅ | Thông số | in_progress | in_progress | Đã đối chiếu tên, rarity, membership và mô tả. Còn các trường chưa xác minh trong hồ sơ. |
| ∅ | ∅ | Thông số / Membership | in_progress | in_progress | non-member. legendarea-free. Quyền mặc giáp và quyền vào khu vực có điều kiện riêng. |
| ∅ | ∅ | Thông số / Rarity | in_progress | in_progress | Nhãn rarity trực tiếp trên trang vật phẩm là Seasonal Rarity. |
| ∅ | ∅ | Thông số / Availability | in_progress | in_progress | Đối chiếu loại tuyến và điều kiện mùa/Rare khi nguồn có ghi rõ. Trạng thái live còn cần kiểm tra. |
| ∅ | ∅ | Thông số / Level | in_progress | complete | Wiki ghi Base Level 60. |
| ∅ | ∅ | Thông số / Mô tả | complete | complete | Mô tả tiếng Việt khớp mô tả item. Hiệu ứng có chứng cứ được lưu ở Boost. |
| ∅ | ∅ | Boost | missing | complete | Boost dương đã đối chiếu mô tả hoặc Notes đúng biến thể. |
| `wiki-location` | ∅ | Nguyên liệu | in_progress | in_progress | Base Level 60, +40% damage Human khi trang bị. Colossal Wares cần It Takes Two to Tango từ Grimskull hoặc Noxus. Bỏ điều kiện Lich Class gắn nhầm. Pristine Skull ×66 là phần thưởng quest, không phải drop trực tiếp từ Colossal Vordred. Còn kiểm chứng điều kiện mở Vordred’s Armor, nhánh voucher và quyền vào map tại thời điểm chơi. |
| `wiki-location` | ∅ | Hướng dẫn farm | complete | complete | Base Level 60, +40% damage Human khi trang bị. Colossal Wares cần It Takes Two to Tango từ Grimskull hoặc Noxus. Bỏ điều kiện Lich Class gắn nhầm. Pristine Skull ×66 là phần thưởng quest, không phải drop trực tiếp từ Colossal Vordred. Còn kiểm chứng điều kiện mở Vordred’s Armor, nhánh voucher và quyền vào map tại thời điểm chơi. |
| `wiki-location` | `grimskull-noxus-quests:lich-class` | Nguyên liệu từng quest | complete | UNOBSERVED | Lich Class thuộc offer khác trong shop. Điều kiện mở shop là một trong hai It Takes Two to Tango. Khóa cũ biến mất và không được tính đã hoàn thành. |

### farming / `awethur-s-accoutrements`

Ảnh local `public/images/aqw/farm-reviewed/awethur-s-accoutrements.png` · 679 × 349 · SHA-256 `9eae9604913b523fcb2597bd38fe477627602c1ac44cc543ac3b63f7083276fd`. [Wiki vật phẩm](https://aqwwiki.wikidot.com/awethur-s-accoutrements) · [Ảnh gốc](http://i.imgur.com/gzF7xwM.png)

| Route ID | Quest ID | Field | Trước | Sau | Kết luận nguồn |
|---|---|---|---|---|---|
| ∅ | ∅ | Thông số | in_progress | in_progress | Đã đối chiếu tên, rarity, membership và mô tả. Còn các trường chưa xác minh trong hồ sơ. |
| ∅ | ∅ | Thông số / Membership | in_progress | in_progress | non-member. Tag thành viên trên trang đúng biến thể. |
| ∅ | ∅ | Thông số / Rarity | in_progress | in_progress | Nhãn rarity trực tiếp trên trang vật phẩm là Epic Rarity. |
| ∅ | ∅ | Thông số / Availability | in_progress | in_progress | Đối chiếu loại tuyến và điều kiện mùa/Rare khi nguồn có ghi rõ. Trạng thái live còn cần kiểm tra. |
| ∅ | ∅ | Thông số / Level | in_progress | in_progress | Chưa có Base Level từ trang vật phẩm. Yêu cầu cấp của quest được lưu ở tuyến nhận. |
| ∅ | ∅ | Thông số / Mô tả | complete | complete | Mô tả tiếng Việt khớp mô tả item. Hiệu ứng có chứng cứ được lưu ở Boost. |
| ∅ | ∅ | Boost | missing | complete | Boost dương đã đối chiếu mô tả hoặc Notes đúng biến thể. |
| `wiki-location` | ∅ | Nguyên liệu | not_applicable | not_applicable | Bước nhận là giao dịch theo giá đã xác minh. Không có recipe vật phẩm riêng. |
| `wiki-location` | ∅ | Hướng dẫn farm | complete | complete | +15% Class Points, EXP, Gold và Reputation khi trang bị. Gear of Awe bán 0 AC, yêu cầu Find the Runes! và Rank 6 Blade of Awe. Còn Base Level, quyền mở shop trực tiếp trong game và chi tiết chuỗi mở rank. |
| `wiki-location` | ∅ | Nguyên liệu từng quest | not_applicable | not_applicable | N/A cho bước nhận trực tiếp theo nguồn shop. Quest mở khóa hoặc quest lấy nguyên liệu ở thượng nguồn vẫn có thể áp dụng. |

### farming / `behemoth-blade-of-shadow`

Ảnh local `public/images/aqw/farm-reviewed/behemoth-blade-of-shadow.png` · 852 × 424 · SHA-256 `10bbb3e1054d7323259ad946e8972de0c3803135ec4997c7cf1aec3d1ba17a96`. [Wiki vật phẩm](https://aqwwiki.wikidot.com/behemoth-blade-of-shadow) · [Ảnh gốc](http://i.imgur.com/2lShOWi.png)

| Route ID | Quest ID | Field | Trước | Sau | Kết luận nguồn |
|---|---|---|---|---|---|
| ∅ | ∅ | Thông số | in_progress | in_progress | Đã đối chiếu tên, rarity, membership và mô tả. Còn các trường chưa xác minh trong hồ sơ. |
| ∅ | ∅ | Thông số / Membership | in_progress | in_progress | member. Tag thành viên trên trang đúng biến thể. |
| ∅ | ∅ | Thông số / Rarity | in_progress | in_progress | Nhãn rarity trực tiếp trên trang vật phẩm là Weird Rarity. |
| ∅ | ∅ | Thông số / Availability | in_progress | in_progress | Đối chiếu loại tuyến và điều kiện mùa/Rare khi nguồn có ghi rõ. Trạng thái live còn cần kiểm tra. |
| ∅ | ∅ | Thông số / Level | in_progress | in_progress | Chưa có Base Level từ trang vật phẩm. Yêu cầu cấp của quest được lưu ở tuyến nhận. |
| ∅ | ∅ | Thông số / Mô tả | complete | complete | Mô tả tiếng Việt khớp mô tả item. Hiệu ứng có chứng cứ được lưu ở Boost. |
| ∅ | ∅ | Boost | not_applicable | in_progress | Trang Wiki không nêu boost. Chưa có phép thử trong game hoặc nguồn độc lập xác nhận không có boost. |
| `wiki-location` | ∅ | Nguyên liệu | in_progress | complete | PvP Trophy Shop cần Membership. Chi phí trực tiếp 500 Combat Trophy và hai món trung gian. Mỗi món trung gian tốn 50 Combat Trophy, tổng 600 từ kho trống. Quest Dumoose là nguồn Rare lịch sử. |
| `wiki-location` | ∅ | Hướng dẫn farm | complete | complete | PvP Trophy Shop cần Membership. Chi phí trực tiếp 500 Combat Trophy và hai món trung gian. Mỗi món trung gian tốn 50 Combat Trophy, tổng 600 từ kho trống. Quest Dumoose là nguồn Rare lịch sử. Còn Base Level, availability live, nguồn xác nhận boost âm tính và thưởng PvP theo trận. |
| `wiki-location` | ∅ | Nguyên liệu từng quest | missing | missing | N/A cho bước nhận trực tiếp theo nguồn shop. Quest mở khóa hoặc quest lấy nguyên liệu ở thượng nguồn vẫn có thể áp dụng. Scanner schema 1 không đọc ingredientApplicability cho Merge. |

### farming / `blinding-blade-of-destiny`

Ảnh local `public/images/aqw/farm-reviewed/blinding-blade-of-destiny.png` · 802 × 346 · SHA-256 `af185ae0d1cd3f6735d101ba4f09a34592622fad23ec456531c28d9b6da3a91a`. [Wiki vật phẩm](https://aqwwiki.wikidot.com/blinding-blade-of-destiny) · [Ảnh gốc](https://i.imgur.com/ZHNQpgP.png)

| Route ID | Quest ID | Field | Trước | Sau | Kết luận nguồn |
|---|---|---|---|---|---|
| ∅ | ∅ | Thông số | in_progress | in_progress | Đã đối chiếu tên, rarity, membership và mô tả. Còn các trường chưa xác minh trong hồ sơ. |
| ∅ | ∅ | Thông số / Membership | in_progress | in_progress | non-member. Tag thành viên trên trang đúng biến thể. |
| ∅ | ∅ | Thông số / Rarity | in_progress | in_progress | Nhãn rarity trực tiếp trên trang vật phẩm là Awesome Rarity. |
| ∅ | ∅ | Thông số / Availability | in_progress | in_progress | Đối chiếu loại tuyến và điều kiện mùa/Rare khi nguồn có ghi rõ. Trạng thái live còn cần kiểm tra. |
| ∅ | ∅ | Thông số / Level | in_progress | in_progress | Chưa có Base Level từ trang vật phẩm. Yêu cầu cấp của quest được lưu ở tuyến nhận. |
| ∅ | ∅ | Thông số / Mô tả | complete | complete | Mô tả tiếng Việt khớp mô tả item. Hiệu ứng có chứng cứ được lưu ở Boost. |
| ∅ | ∅ | Boost | not_applicable | in_progress | Trang Wiki không nêu boost. Chưa có phép thử trong game hoặc nguồn độc lập xác nhận không có boost. |
| `wiki-location` | ∅ | Nguyên liệu | in_progress | in_progress | Đối chiếu Light Merge tại Artix, cộng các bậc merge theo đúng định danh và lưu panel kit ở hướng dẫn nguyên liệu. Có thêm nhánh Book of Lore 0 AC, cần giữ giấy mở shop trong túi. Còn tổng từ lá của nhánh kit, kim loại và orb/aura, Base Level, availability live và nguồn boost âm tính. |
| `wiki-location` | ∅ | Hướng dẫn farm | complete | complete | Đối chiếu Light Merge tại Artix, cộng các bậc merge theo đúng định danh và lưu panel kit ở hướng dẫn nguyên liệu. Có thêm nhánh Book of Lore 0 AC, cần giữ giấy mở shop trong túi. Còn tổng từ lá của nhánh kit, kim loại và orb/aura, Base Level, availability live và nguồn boost âm tính. |
| `wiki-location` | ∅ | Nguyên liệu từng quest | missing | missing | N/A cho bước nhận trực tiếp theo nguồn shop. Quest mở khóa hoặc quest lấy nguyên liệu ở thượng nguồn vẫn có thể áp dụng. Scanner schema 1 không đọc ingredientApplicability cho Merge. |

### farming / `blinding-bow-of-destiny`

Ảnh local `public/images/aqw/farm-reviewed/blinding-bow-of-destiny.png` · 706 × 460 · SHA-256 `b2bc3540fc9c69f0a25dfce50db54218fd4c0fe70ea931be394398a87b39d3e3`. [Wiki vật phẩm](https://aqwwiki.wikidot.com/blinding-bow-of-destiny) · [Ảnh gốc](https://i.imgur.com/BgtRDcO.png)

| Route ID | Quest ID | Field | Trước | Sau | Kết luận nguồn |
|---|---|---|---|---|---|
| ∅ | ∅ | Thông số | in_progress | in_progress | Đã đối chiếu tên, rarity, membership và mô tả. Còn các trường chưa xác minh trong hồ sơ. |
| ∅ | ∅ | Thông số / Membership | in_progress | in_progress | non-member. Tag thành viên trên trang đúng biến thể. |
| ∅ | ∅ | Thông số / Rarity | in_progress | in_progress | Nhãn rarity trực tiếp trên trang vật phẩm là Awesome Rarity. |
| ∅ | ∅ | Thông số / Availability | in_progress | in_progress | Đối chiếu loại tuyến và điều kiện mùa/Rare khi nguồn có ghi rõ. Trạng thái live còn cần kiểm tra. |
| ∅ | ∅ | Thông số / Level | in_progress | in_progress | Chưa có Base Level từ trang vật phẩm. Yêu cầu cấp của quest được lưu ở tuyến nhận. |
| ∅ | ∅ | Thông số / Mô tả | complete | complete | Mô tả tiếng Việt khớp mô tả item. Hiệu ứng có chứng cứ được lưu ở Boost. |
| ∅ | ∅ | Boost | not_applicable | in_progress | Trang Wiki không nêu boost. Chưa có phép thử trong game hoặc nguồn độc lập xác nhận không có boost. |
| `wiki-location` | ∅ | Nguyên liệu | in_progress | in_progress | Đối chiếu Light Merge tại Artix, cộng các bậc merge theo đúng định danh và lưu panel kit ở hướng dẫn nguyên liệu. Có thêm nhánh Book of Lore 0 AC, cần giữ giấy mở shop trong túi. Còn tổng từ lá của nhánh kit, kim loại và orb/aura, Base Level, availability live và nguồn boost âm tính. |
| `wiki-location` | ∅ | Hướng dẫn farm | complete | complete | Đối chiếu Light Merge tại Artix, cộng các bậc merge theo đúng định danh và lưu panel kit ở hướng dẫn nguyên liệu. Có thêm nhánh Book of Lore 0 AC, cần giữ giấy mở shop trong túi. Còn tổng từ lá của nhánh kit, kim loại và orb/aura, Base Level, availability live và nguồn boost âm tính. |
| `wiki-location` | ∅ | Nguyên liệu từng quest | missing | missing | N/A cho bước nhận trực tiếp theo nguồn shop. Quest mở khóa hoặc quest lấy nguyên liệu ở thượng nguồn vẫn có thể áp dụng. Scanner schema 1 không đọc ingredientApplicability cho Merge. |

### farming / `blinding-mace-of-destiny`

Ảnh local `public/images/aqw/farm-reviewed/blinding-mace-of-destiny.png` · 774 × 378 · SHA-256 `059719ff1129277bb0ef71c21d566649b27f1db237dda68990ac24536b9a3a4b`. [Wiki vật phẩm](https://aqwwiki.wikidot.com/blinding-mace-of-destiny) · [Ảnh gốc](https://i.imgur.com/ha19Ym7.png)

| Route ID | Quest ID | Field | Trước | Sau | Kết luận nguồn |
|---|---|---|---|---|---|
| ∅ | ∅ | Thông số | in_progress | in_progress | Đã đối chiếu tên, rarity, membership và mô tả. Còn các trường chưa xác minh trong hồ sơ. |
| ∅ | ∅ | Thông số / Membership | in_progress | in_progress | non-member. Tag thành viên trên trang đúng biến thể. |
| ∅ | ∅ | Thông số / Rarity | in_progress | in_progress | Nhãn rarity trực tiếp trên trang vật phẩm là Awesome Rarity. |
| ∅ | ∅ | Thông số / Availability | in_progress | in_progress | Đối chiếu loại tuyến và điều kiện mùa/Rare khi nguồn có ghi rõ. Trạng thái live còn cần kiểm tra. |
| ∅ | ∅ | Thông số / Level | in_progress | in_progress | Chưa có Base Level từ trang vật phẩm. Yêu cầu cấp của quest được lưu ở tuyến nhận. |
| ∅ | ∅ | Thông số / Mô tả | complete | complete | Mô tả tiếng Việt khớp mô tả item. Hiệu ứng có chứng cứ được lưu ở Boost. |
| ∅ | ∅ | Boost | not_applicable | in_progress | Trang Wiki không nêu boost. Chưa có phép thử trong game hoặc nguồn độc lập xác nhận không có boost. |
| `wiki-location` | ∅ | Nguyên liệu | in_progress | in_progress | Đối chiếu Light Merge tại Artix, cộng các bậc merge theo đúng định danh và lưu panel kit ở hướng dẫn nguyên liệu. Có thêm nhánh Book of Lore 0 AC, cần giữ giấy mở shop trong túi. Còn tổng từ lá của nhánh kit, kim loại và orb/aura, Base Level, availability live và nguồn boost âm tính. |
| `wiki-location` | ∅ | Hướng dẫn farm | complete | complete | Đối chiếu Light Merge tại Artix, cộng các bậc merge theo đúng định danh và lưu panel kit ở hướng dẫn nguyên liệu. Có thêm nhánh Book of Lore 0 AC, cần giữ giấy mở shop trong túi. Còn tổng từ lá của nhánh kit, kim loại và orb/aura, Base Level, availability live và nguồn boost âm tính. |
| `wiki-location` | ∅ | Nguyên liệu từng quest | missing | missing | N/A cho bước nhận trực tiếp theo nguồn shop. Quest mở khóa hoặc quest lấy nguyên liệu ở thượng nguồn vẫn có thể áp dụng. Scanner schema 1 không đọc ingredientApplicability cho Merge. |

### farming / `blinding-scythe-of-destiny`

Ảnh local `public/images/aqw/farm-reviewed/blinding-scythe-of-destiny.png` · 693 × 436 · SHA-256 `f2d320d26ff90cf82bbf6143b5cdb2a9a2f8e100984d9fd2aa4f9b6bde35c1d8`. [Wiki vật phẩm](https://aqwwiki.wikidot.com/blinding-scythe-of-destiny) · [Ảnh gốc](https://i.imgur.com/FMLRySo.png)

| Route ID | Quest ID | Field | Trước | Sau | Kết luận nguồn |
|---|---|---|---|---|---|
| ∅ | ∅ | Thông số | in_progress | in_progress | Đã đối chiếu tên, rarity, membership và mô tả. Còn các trường chưa xác minh trong hồ sơ. |
| ∅ | ∅ | Thông số / Membership | in_progress | in_progress | non-member. Tag thành viên trên trang đúng biến thể. |
| ∅ | ∅ | Thông số / Rarity | in_progress | in_progress | Nhãn rarity trực tiếp trên trang vật phẩm là Awesome Rarity. |
| ∅ | ∅ | Thông số / Availability | in_progress | in_progress | Đối chiếu loại tuyến và điều kiện mùa/Rare khi nguồn có ghi rõ. Trạng thái live còn cần kiểm tra. |
| ∅ | ∅ | Thông số / Level | in_progress | in_progress | Chưa có Base Level từ trang vật phẩm. Yêu cầu cấp của quest được lưu ở tuyến nhận. |
| ∅ | ∅ | Thông số / Mô tả | complete | complete | Mô tả tiếng Việt khớp mô tả item. Hiệu ứng có chứng cứ được lưu ở Boost. |
| ∅ | ∅ | Boost | not_applicable | in_progress | Trang Wiki không nêu boost. Chưa có phép thử trong game hoặc nguồn độc lập xác nhận không có boost. |
| `wiki-location` | ∅ | Nguyên liệu | in_progress | in_progress | Đối chiếu Light Merge tại Artix, cộng các bậc merge theo đúng định danh và lưu panel kit ở hướng dẫn nguyên liệu. Có thêm nhánh Book of Lore 0 AC, cần giữ giấy mở shop trong túi. Còn tổng từ lá của nhánh kit, kim loại và orb/aura, Base Level, availability live và nguồn boost âm tính. |
| `wiki-location` | ∅ | Hướng dẫn farm | complete | complete | Đối chiếu Light Merge tại Artix, cộng các bậc merge theo đúng định danh và lưu panel kit ở hướng dẫn nguyên liệu. Có thêm nhánh Book of Lore 0 AC, cần giữ giấy mở shop trong túi. Còn tổng từ lá của nhánh kit, kim loại và orb/aura, Base Level, availability live và nguồn boost âm tính. |
| `wiki-location` | ∅ | Nguyên liệu từng quest | missing | missing | N/A cho bước nhận trực tiếp theo nguồn shop. Quest mở khóa hoặc quest lấy nguyên liệu ở thượng nguồn vẫn có thể áp dụng. Scanner schema 1 không đọc ingredientApplicability cho Merge. |

### farming / `blood-ranger-cape`

Ảnh local `public/images/aqw/farm-reviewed/blood-ranger-cape.png` · 311 × 566 · SHA-256 `18ce8c94b834a1bc14588d70f56bacd0569d7b5bdcb674db6b1bdd77f860727c`. [Wiki vật phẩm](https://aqwwiki.wikidot.com/blood-ranger-cape) · [Ảnh gốc](https://i.imgur.com/TRwNmMA.png)

| Route ID | Quest ID | Field | Trước | Sau | Kết luận nguồn |
|---|---|---|---|---|---|
| ∅ | ∅ | Thông số | in_progress | in_progress | Đã đối chiếu tên, rarity, membership và mô tả. Còn các trường chưa xác minh trong hồ sơ. Exact item URL redirect loop, đối chiếu bản lưu và shop. |
| ∅ | ∅ | Thông số / Membership | in_progress | in_progress | non-member. Tag thành viên trên trang đúng biến thể. Exact item URL redirect loop, đối chiếu bản lưu và shop. |
| ∅ | ∅ | Thông số / Rarity | in_progress | in_progress | Nhãn rarity trực tiếp trên trang vật phẩm là Awesome Rarity. Exact item URL redirect loop, đối chiếu bản lưu và shop. |
| ∅ | ∅ | Thông số / Availability | in_progress | in_progress | Đối chiếu loại tuyến và điều kiện mùa/Rare khi nguồn có ghi rõ. Trạng thái live còn cần kiểm tra. Exact item URL redirect loop, đối chiếu bản lưu và shop. |
| ∅ | ∅ | Thông số / Level | in_progress | in_progress | Chưa có Base Level từ trang vật phẩm. Yêu cầu cấp của quest được lưu ở tuyến nhận. Exact item URL redirect loop, đối chiếu bản lưu và shop. |
| ∅ | ∅ | Thông số / Mô tả | complete | complete | Mô tả tiếng Việt khớp mô tả item. Hiệu ứng có chứng cứ được lưu ở Boost. Exact item URL redirect loop, đối chiếu bản lưu và shop. |
| ∅ | ∅ | Boost | not_applicable | in_progress | Trang Wiki không nêu boost. Chưa có phép thử trong game hoặc nguồn độc lập xác nhận không có boost. Exact item URL redirect loop, đối chiếu bản lưu và shop. |
| `wiki-location` | ∅ | Nguyên liệu | in_progress | in_progress | Nulgath Diamond Shop ở Klunk, /join underworld, với năm đầu vào đã đối chiếu. Trang chính bị redirect loop, dùng bản lưu cùng danh tính và đối chiếu bảng shop. Còn các lựa chọn farm gem, điều kiện và yield từng quest, Base Level, availability live và boost âm tính. Exact item URL redirect loop, đối chiếu bản lưu và shop. |
| `wiki-location` | ∅ | Hướng dẫn farm | complete | complete | Nulgath Diamond Shop ở Klunk, /join underworld, với năm đầu vào đã đối chiếu. Trang chính bị redirect loop, dùng bản lưu cùng danh tính và đối chiếu bảng shop. Còn các lựa chọn farm gem, điều kiện và yield từng quest, Base Level, availability live và boost âm tính. Exact item URL redirect loop, đối chiếu bản lưu và shop. |
| `wiki-location` | ∅ | Nguyên liệu từng quest | missing | missing | N/A cho bước nhận trực tiếp theo nguồn shop. Quest mở khóa hoặc quest lấy nguyên liệu ở thượng nguồn vẫn có thể áp dụng. Scanner schema 1 không đọc ingredientApplicability cho Merge. Exact item URL redirect loop, đối chiếu bản lưu và shop. |

### farming / `blood-ranger-morph`

Ảnh local `public/images/aqw/farm-reviewed/blood-ranger-morph.png` · 243 × 574 · SHA-256 `6aaaed9a4348d5b0143d8219dbe28158e3a57ef15447660e0ca29bbaf1114a19`. [Wiki vật phẩm](https://aqwwiki.wikidot.com/blood-ranger-morph) · [Ảnh gốc](https://i.imgur.com/kUi62TG.png)

| Route ID | Quest ID | Field | Trước | Sau | Kết luận nguồn |
|---|---|---|---|---|---|
| ∅ | ∅ | Thông số | in_progress | in_progress | Đã đối chiếu tên, rarity, membership và mô tả. Còn các trường chưa xác minh trong hồ sơ. |
| ∅ | ∅ | Thông số / Membership | in_progress | in_progress | non-member. Tag thành viên trên trang đúng biến thể. |
| ∅ | ∅ | Thông số / Rarity | in_progress | in_progress | Nhãn rarity trực tiếp trên trang vật phẩm là Awesome Rarity. |
| ∅ | ∅ | Thông số / Availability | in_progress | in_progress | Đối chiếu loại tuyến và điều kiện mùa/Rare khi nguồn có ghi rõ. Trạng thái live còn cần kiểm tra. |
| ∅ | ∅ | Thông số / Level | in_progress | in_progress | Chưa có Base Level từ trang vật phẩm. Yêu cầu cấp của quest được lưu ở tuyến nhận. |
| ∅ | ∅ | Thông số / Mô tả | complete | complete | Mô tả tiếng Việt khớp mô tả item. Hiệu ứng có chứng cứ được lưu ở Boost. |
| ∅ | ∅ | Boost | not_applicable | in_progress | Trang Wiki không nêu boost. Chưa có phép thử trong game hoặc nguồn độc lập xác nhận không có boost. |
| `wiki-location` | ∅ | Nguyên liệu | in_progress | in_progress | Nulgath Diamond Shop ở Klunk, /join underworld, với năm đầu vào đã đối chiếu. Còn các lựa chọn farm gem, điều kiện và yield từng quest, Base Level, availability live và boost âm tính. |
| `wiki-location` | ∅ | Hướng dẫn farm | complete | complete | Nulgath Diamond Shop ở Klunk, /join underworld, với năm đầu vào đã đối chiếu. Còn các lựa chọn farm gem, điều kiện và yield từng quest, Base Level, availability live và boost âm tính. |
| `wiki-location` | ∅ | Nguyên liệu từng quest | missing | missing | N/A cho bước nhận trực tiếp theo nguồn shop. Quest mở khóa hoặc quest lấy nguyên liệu ở thượng nguồn vẫn có thể áp dụng. Scanner schema 1 không đọc ingredientApplicability cho Merge. |

### farming / `blood-ranger-quiver`

Ảnh local `public/images/aqw/equipment-sets/blood-ranger-quiver.png` · 183 × 304 · SHA-256 `e0d463af2262d057e30db52fabd83eabebb1309a2f2aa8714188b0c69a0bb669`. [Wiki vật phẩm](https://aqwwiki.wikidot.com/blood-ranger-quiver) · [Ảnh gốc](https://i.imgur.com/iVYhlZX.png)

| Route ID | Quest ID | Field | Trước | Sau | Kết luận nguồn |
|---|---|---|---|---|---|
| ∅ | ∅ | Thông số | in_progress | in_progress | Đã đối chiếu tên, rarity, membership và mô tả. Còn các trường chưa xác minh trong hồ sơ. |
| ∅ | ∅ | Thông số / Membership | in_progress | in_progress | non-member. Tag thành viên trên trang đúng biến thể. |
| ∅ | ∅ | Thông số / Rarity | in_progress | in_progress | Nhãn rarity trực tiếp trên trang vật phẩm là Awesome Rarity. |
| ∅ | ∅ | Thông số / Availability | in_progress | in_progress | Đối chiếu loại tuyến và điều kiện mùa/Rare khi nguồn có ghi rõ. Trạng thái live còn cần kiểm tra. |
| ∅ | ∅ | Thông số / Level | in_progress | in_progress | Chưa có Base Level từ trang vật phẩm. Yêu cầu cấp của quest được lưu ở tuyến nhận. |
| ∅ | ∅ | Thông số / Mô tả | complete | complete | Mô tả tiếng Việt khớp mô tả item. Hiệu ứng có chứng cứ được lưu ở Boost. |
| ∅ | ∅ | Boost | not_applicable | in_progress | Trang Wiki không nêu boost. Chưa có phép thử trong game hoặc nguồn độc lập xác nhận không có boost. |
| `wiki-location` | ∅ | Nguyên liệu | in_progress | in_progress | Nulgath Diamond Shop ở Klunk, /join underworld, với năm đầu vào đã đối chiếu. Còn các lựa chọn farm gem, điều kiện và yield từng quest, Base Level, availability live và boost âm tính. |
| `wiki-location` | ∅ | Hướng dẫn farm | complete | complete | Nulgath Diamond Shop ở Klunk, /join underworld, với năm đầu vào đã đối chiếu. Còn các lựa chọn farm gem, điều kiện và yield từng quest, Base Level, availability live và boost âm tính. |
| `wiki-location` | ∅ | Nguyên liệu từng quest | missing | missing | N/A cho bước nhận trực tiếp theo nguồn shop. Quest mở khóa hoặc quest lấy nguyên liệu ở thượng nguồn vẫn có thể áp dụng. Scanner schema 1 không đọc ingredientApplicability cho Merge. |

### farming / `bow-of-destiny`

Ảnh local `public/images/aqw/farm-reviewed/bow-of-destiny.png` · 706 × 404 · SHA-256 `03a43eddbb3a05c4d389b11ae4109f8828e1c77bf893870f45b8ca02cd218e1d`. [Wiki vật phẩm](https://aqwwiki.wikidot.com/bow-of-destiny) · [Ảnh gốc](https://i.imgur.com/fB7pt0G.png)

| Route ID | Quest ID | Field | Trước | Sau | Kết luận nguồn |
|---|---|---|---|---|---|
| ∅ | ∅ | Thông số | in_progress | in_progress | Đã đối chiếu tên, rarity, membership và mô tả. Còn các trường chưa xác minh trong hồ sơ. |
| ∅ | ∅ | Thông số / Membership | in_progress | in_progress | non-member. Tag thành viên trên trang đúng biến thể. |
| ∅ | ∅ | Thông số / Rarity | in_progress | in_progress | Nhãn rarity trực tiếp trên trang vật phẩm là Weird Rarity. |
| ∅ | ∅ | Thông số / Availability | in_progress | in_progress | Đối chiếu loại tuyến và điều kiện mùa/Rare khi nguồn có ghi rõ. Trạng thái live còn cần kiểm tra. |
| ∅ | ∅ | Thông số / Level | in_progress | in_progress | Chưa có Base Level từ trang vật phẩm. Yêu cầu cấp của quest được lưu ở tuyến nhận. |
| ∅ | ∅ | Thông số / Mô tả | complete | complete | Mô tả tiếng Việt khớp mô tả item. Hiệu ứng có chứng cứ được lưu ở Boost. |
| ∅ | ∅ | Boost | not_applicable | in_progress | Trang Wiki không nêu boost. Chưa có phép thử trong game hoặc nguồn độc lập xác nhận không có boost. |
| `wiki-location` | ∅ | Nguyên liệu | in_progress | in_progress | Đối chiếu Light Merge tại Artix, cộng các bậc merge theo đúng định danh và lưu panel kit ở hướng dẫn nguyên liệu. Còn tổng từ lá của nhánh kit, kim loại và orb/aura, Base Level, availability live và nguồn boost âm tính. |
| `wiki-location` | ∅ | Hướng dẫn farm | complete | complete | Đối chiếu Light Merge tại Artix, cộng các bậc merge theo đúng định danh và lưu panel kit ở hướng dẫn nguyên liệu. Còn tổng từ lá của nhánh kit, kim loại và orb/aura, Base Level, availability live và nguồn boost âm tính. |
| `wiki-location` | ∅ | Nguyên liệu từng quest | missing | missing | N/A cho bước nhận trực tiếp theo nguồn shop. Quest mở khóa hoặc quest lấy nguyên liệu ở thượng nguồn vẫn có thể áp dụng. Scanner schema 1 không đọc ingredientApplicability cho Merge. |

### farming / `bright-blade-of-destiny`

Ảnh local `public/images/aqw/farm-reviewed/bright-blade-of-destiny.png` · 750 × 276 · SHA-256 `061a44ee025d2242df1907d6e3dc4a7a19a41204bfff238ebe71ed1cb8e3b769`. [Wiki vật phẩm](https://aqwwiki.wikidot.com/bright-blade-of-destiny) · [Ảnh gốc](https://i.imgur.com/A6IRVRY.png)

| Route ID | Quest ID | Field | Trước | Sau | Kết luận nguồn |
|---|---|---|---|---|---|
| ∅ | ∅ | Thông số | in_progress | in_progress | Đã đối chiếu tên, rarity, membership và mô tả. Còn các trường chưa xác minh trong hồ sơ. |
| ∅ | ∅ | Thông số / Membership | in_progress | in_progress | non-member. Tag thành viên trên trang đúng biến thể. |
| ∅ | ∅ | Thông số / Rarity | in_progress | in_progress | Nhãn rarity trực tiếp trên trang vật phẩm là Weird Rarity. |
| ∅ | ∅ | Thông số / Availability | in_progress | in_progress | Đối chiếu loại tuyến và điều kiện mùa/Rare khi nguồn có ghi rõ. Trạng thái live còn cần kiểm tra. |
| ∅ | ∅ | Thông số / Level | in_progress | in_progress | Chưa có Base Level từ trang vật phẩm. Yêu cầu cấp của quest được lưu ở tuyến nhận. |
| ∅ | ∅ | Thông số / Mô tả | complete | complete | Mô tả tiếng Việt khớp mô tả item. Hiệu ứng có chứng cứ được lưu ở Boost. |
| ∅ | ∅ | Boost | not_applicable | in_progress | Trang Wiki không nêu boost. Chưa có phép thử trong game hoặc nguồn độc lập xác nhận không có boost. |
| `wiki-location` | ∅ | Nguyên liệu | in_progress | in_progress | Đối chiếu Light Merge tại Artix, cộng các bậc merge theo đúng định danh và lưu panel kit ở hướng dẫn nguyên liệu. Còn tổng từ lá của nhánh kit, kim loại và orb/aura, Base Level, availability live và nguồn boost âm tính. |
| `wiki-location` | ∅ | Hướng dẫn farm | complete | complete | Đối chiếu Light Merge tại Artix, cộng các bậc merge theo đúng định danh và lưu panel kit ở hướng dẫn nguyên liệu. Còn tổng từ lá của nhánh kit, kim loại và orb/aura, Base Level, availability live và nguồn boost âm tính. |
| `wiki-location` | ∅ | Nguyên liệu từng quest | missing | missing | N/A cho bước nhận trực tiếp theo nguồn shop. Quest mở khóa hoặc quest lấy nguyên liệu ở thượng nguồn vẫn có thể áp dụng. Scanner schema 1 không đọc ingredientApplicability cho Merge. |

### farming / `bright-bow-of-destiny`

Ảnh local `public/images/aqw/farm-reviewed/bright-bow-of-destiny.png` · 706 × 420 · SHA-256 `177de7fa4990557becf05d46476acf8b5f49a208bedad387f937bb73d81aef17`. [Wiki vật phẩm](https://aqwwiki.wikidot.com/bright-bow-of-destiny) · [Ảnh gốc](https://i.imgur.com/b5zMFcg.png)

| Route ID | Quest ID | Field | Trước | Sau | Kết luận nguồn |
|---|---|---|---|---|---|
| ∅ | ∅ | Thông số | in_progress | in_progress | Đã đối chiếu tên, rarity, membership và mô tả. Còn các trường chưa xác minh trong hồ sơ. |
| ∅ | ∅ | Thông số / Membership | in_progress | in_progress | non-member. Tag thành viên trên trang đúng biến thể. |
| ∅ | ∅ | Thông số / Rarity | in_progress | in_progress | Nhãn rarity trực tiếp trên trang vật phẩm là Weird Rarity. |
| ∅ | ∅ | Thông số / Availability | in_progress | in_progress | Đối chiếu loại tuyến và điều kiện mùa/Rare khi nguồn có ghi rõ. Trạng thái live còn cần kiểm tra. |
| ∅ | ∅ | Thông số / Level | in_progress | in_progress | Chưa có Base Level từ trang vật phẩm. Yêu cầu cấp của quest được lưu ở tuyến nhận. |
| ∅ | ∅ | Thông số / Mô tả | complete | complete | Mô tả tiếng Việt khớp mô tả item. Hiệu ứng có chứng cứ được lưu ở Boost. |
| ∅ | ∅ | Boost | not_applicable | in_progress | Trang Wiki không nêu boost. Chưa có phép thử trong game hoặc nguồn độc lập xác nhận không có boost. |
| `wiki-location` | ∅ | Nguyên liệu | in_progress | in_progress | Đối chiếu Light Merge tại Artix, cộng các bậc merge theo đúng định danh và lưu panel kit ở hướng dẫn nguyên liệu. Còn tổng từ lá của nhánh kit, kim loại và orb/aura, Base Level, availability live và nguồn boost âm tính. |
| `wiki-location` | ∅ | Hướng dẫn farm | complete | complete | Đối chiếu Light Merge tại Artix, cộng các bậc merge theo đúng định danh và lưu panel kit ở hướng dẫn nguyên liệu. Còn tổng từ lá của nhánh kit, kim loại và orb/aura, Base Level, availability live và nguồn boost âm tính. |
| `wiki-location` | ∅ | Nguyên liệu từng quest | missing | missing | N/A cho bước nhận trực tiếp theo nguồn shop. Quest mở khóa hoặc quest lấy nguyên liệu ở thượng nguồn vẫn có thể áp dụng. Scanner schema 1 không đọc ingredientApplicability cho Merge. |

### farming / `bright-mace-of-destiny`

Ảnh local `public/images/aqw/farm-reviewed/bright-mace-of-destiny.png` · 774 × 378 · SHA-256 `106789ee409d6da8f3117d14012b1bd34b913c9ef5a178062687a6d67bb6289c`. [Wiki vật phẩm](https://aqwwiki.wikidot.com/bright-mace-of-destiny) · [Ảnh gốc](https://i.imgur.com/rmBRj8S.png)

| Route ID | Quest ID | Field | Trước | Sau | Kết luận nguồn |
|---|---|---|---|---|---|
| ∅ | ∅ | Thông số | in_progress | in_progress | Đã đối chiếu tên, rarity, membership và mô tả. Còn các trường chưa xác minh trong hồ sơ. |
| ∅ | ∅ | Thông số / Membership | in_progress | in_progress | non-member. Tag thành viên trên trang đúng biến thể. |
| ∅ | ∅ | Thông số / Rarity | in_progress | in_progress | Nhãn rarity trực tiếp trên trang vật phẩm là Weird Rarity. |
| ∅ | ∅ | Thông số / Availability | in_progress | in_progress | Đối chiếu loại tuyến và điều kiện mùa/Rare khi nguồn có ghi rõ. Trạng thái live còn cần kiểm tra. |
| ∅ | ∅ | Thông số / Level | in_progress | in_progress | Chưa có Base Level từ trang vật phẩm. Yêu cầu cấp của quest được lưu ở tuyến nhận. |
| ∅ | ∅ | Thông số / Mô tả | complete | complete | Mô tả tiếng Việt khớp mô tả item. Hiệu ứng có chứng cứ được lưu ở Boost. |
| ∅ | ∅ | Boost | not_applicable | in_progress | Trang Wiki không nêu boost. Chưa có phép thử trong game hoặc nguồn độc lập xác nhận không có boost. |
| `wiki-location` | ∅ | Nguyên liệu | in_progress | in_progress | Đối chiếu Light Merge tại Artix, cộng các bậc merge theo đúng định danh và lưu panel kit ở hướng dẫn nguyên liệu. Còn tổng từ lá của nhánh kit, kim loại và orb/aura, Base Level, availability live và nguồn boost âm tính. |
| `wiki-location` | ∅ | Hướng dẫn farm | complete | complete | Đối chiếu Light Merge tại Artix, cộng các bậc merge theo đúng định danh và lưu panel kit ở hướng dẫn nguyên liệu. Còn tổng từ lá của nhánh kit, kim loại và orb/aura, Base Level, availability live và nguồn boost âm tính. |
| `wiki-location` | ∅ | Nguyên liệu từng quest | missing | missing | N/A cho bước nhận trực tiếp theo nguồn shop. Quest mở khóa hoặc quest lấy nguyên liệu ở thượng nguồn vẫn có thể áp dụng. Scanner schema 1 không đọc ingredientApplicability cho Merge. |

### farming / `bright-paragon-pet`

Ảnh local `public/images/aqw/farm-reviewed/bright-paragon-pet.png` · 302 × 394 · SHA-256 `eb5136742946373befad8dac5119ce9ef0fe92aa51ab550dc4d78f92111aeb80`. [Wiki vật phẩm](https://aqwwiki.wikidot.com/bright-paragon-pet) · [Ảnh gốc](https://aqwwiki.wdfiles.com/local--files/bright-paragon-pet/BrightParagonPet.png)

| Route ID | Quest ID | Field | Trước | Sau | Kết luận nguồn |
|---|---|---|---|---|---|
| ∅ | ∅ | Thông số | in_progress | in_progress | Đã đối chiếu tên, rarity, membership và mô tả. Còn các trường chưa xác minh trong hồ sơ. |
| ∅ | ∅ | Thông số / Membership | in_progress | in_progress | non-member. Tag thành viên trên trang đúng biến thể. |
| ∅ | ∅ | Thông số / Rarity | in_progress | in_progress | Nhãn rarity trực tiếp trên trang vật phẩm là Rare Rarity. |
| ∅ | ∅ | Thông số / Availability | in_progress | in_progress | Đối chiếu loại tuyến và điều kiện mùa/Rare khi nguồn có ghi rõ. Trạng thái live còn cần kiểm tra. |
| ∅ | ∅ | Thông số / Level | in_progress | in_progress | Chưa có Base Level từ trang vật phẩm. Yêu cầu cấp của quest được lưu ở tuyến nhận. |
| ∅ | ∅ | Thông số / Mô tả | complete | complete | Mô tả tiếng Việt khớp mô tả item. Hiệu ứng có chứng cứ được lưu ở Boost. |
| ∅ | ∅ | Boost | missing | complete | Boost dương đã đối chiếu mô tả hoặc Notes đúng biến thể. |
| `wiki-location` | ∅ | Nguyên liệu | not_applicable | not_applicable | Bước nhận là giao dịch theo giá đã xác minh. Không có recipe vật phẩm riêng. |
| `wiki-location` | ∅ | Hướng dẫn farm | complete | complete | +15% Reputation khi trang bị. Giá lịch sử của pet Rare là 2.000 AC. Ba quest do pet mở chỉ dành cho chủ sở hữu. Trang shop Quibble trả UnexpectedStatusCode. Guide ghi IoDA, còn cần nguồn xác nhận quyền đổi hiện hành. Base Level còn thiếu. |
| `wiki-location` | ∅ | Nguyên liệu từng quest | not_applicable | not_applicable | N/A cho bước nhận trực tiếp theo nguồn shop. Quest mở khóa hoặc quest lấy nguyên liệu ở thượng nguồn vẫn có thể áp dụng. |

### farming / `bright-scythe-of-destiny`

Ảnh local `public/images/aqw/farm-reviewed/bright-scythe-of-destiny.png` · 680 × 439 · SHA-256 `5273cd817673fe1f73c0759b44db7e100238a2ead91f727d87a5f24578bd09f4`. [Wiki vật phẩm](https://aqwwiki.wikidot.com/bright-scythe-of-destiny) · [Ảnh gốc](https://i.imgur.com/sfIqG8Y.png)

| Route ID | Quest ID | Field | Trước | Sau | Kết luận nguồn |
|---|---|---|---|---|---|
| ∅ | ∅ | Thông số | in_progress | in_progress | Đã đối chiếu tên, rarity, membership và mô tả. Còn các trường chưa xác minh trong hồ sơ. |
| ∅ | ∅ | Thông số / Membership | in_progress | in_progress | non-member. Tag thành viên trên trang đúng biến thể. |
| ∅ | ∅ | Thông số / Rarity | in_progress | in_progress | Nhãn rarity trực tiếp trên trang vật phẩm là Weird Rarity. |
| ∅ | ∅ | Thông số / Availability | in_progress | in_progress | Đối chiếu loại tuyến và điều kiện mùa/Rare khi nguồn có ghi rõ. Trạng thái live còn cần kiểm tra. |
| ∅ | ∅ | Thông số / Level | in_progress | in_progress | Chưa có Base Level từ trang vật phẩm. Yêu cầu cấp của quest được lưu ở tuyến nhận. |
| ∅ | ∅ | Thông số / Mô tả | complete | complete | Mô tả tiếng Việt khớp mô tả item. Hiệu ứng có chứng cứ được lưu ở Boost. |
| ∅ | ∅ | Boost | not_applicable | in_progress | Trang Wiki không nêu boost. Chưa có phép thử trong game hoặc nguồn độc lập xác nhận không có boost. |
| `wiki-location` | ∅ | Nguyên liệu | in_progress | in_progress | Đối chiếu Light Merge tại Artix, cộng các bậc merge theo đúng định danh và lưu panel kit ở hướng dẫn nguyên liệu. Còn tổng từ lá của nhánh kit, kim loại và orb/aura, Base Level, availability live và nguồn boost âm tính. |
| `wiki-location` | ∅ | Hướng dẫn farm | complete | complete | Đối chiếu Light Merge tại Artix, cộng các bậc merge theo đúng định danh và lưu panel kit ở hướng dẫn nguyên liệu. Còn tổng từ lá của nhánh kit, kim loại và orb/aura, Base Level, availability live và nguồn boost âm tính. |
| `wiki-location` | ∅ | Nguyên liệu từng quest | missing | missing | N/A cho bước nhận trực tiếp theo nguồn shop. Quest mở khóa hoặc quest lấy nguyên liệu ở thượng nguồn vẫn có thể áp dụng. Scanner schema 1 không đọc ingredientApplicability cho Merge. |

### farming / `broadsword-of-bane`

Ảnh local `public/images/aqw/farm-reviewed/broadsword-of-bane.png` · 692 × 284 · SHA-256 `480a9b6813b2176b3854207650c75c9ab1b5ce9146856262365062d683bf63de`. [Wiki vật phẩm](https://aqwwiki.wikidot.com/broadsword-of-bane) · [Ảnh gốc](https://i.imgur.com/2cSlXfY.png)

| Route ID | Quest ID | Field | Trước | Sau | Kết luận nguồn |
|---|---|---|---|---|---|
| ∅ | ∅ | Thông số | in_progress | in_progress | Đã đối chiếu tên, rarity, membership và mô tả. Còn các trường chưa xác minh trong hồ sơ. |
| ∅ | ∅ | Thông số / Membership | in_progress | in_progress | member. Tag thành viên trên trang đúng biến thể. |
| ∅ | ∅ | Thông số / Rarity | in_progress | in_progress | Nhãn rarity trực tiếp trên trang vật phẩm là Weird Rarity. |
| ∅ | ∅ | Thông số / Availability | in_progress | in_progress | Đối chiếu loại tuyến và điều kiện mùa/Rare khi nguồn có ghi rõ. Trạng thái live còn cần kiểm tra. |
| ∅ | ∅ | Thông số / Level | in_progress | in_progress | Chưa có Base Level từ trang vật phẩm. Yêu cầu cấp của quest được lưu ở tuyến nhận. |
| ∅ | ∅ | Thông số / Mô tả | complete | complete | Mô tả tiếng Việt khớp mô tả item. Hiệu ứng có chứng cứ được lưu ở Boost. |
| ∅ | ∅ | Boost | not_applicable | in_progress | Trang Wiki không nêu boost. Chưa có phép thử trong game hoặc nguồn độc lập xác nhận không có boost. |
| `wiki-location` | ∅ | Nguyên liệu | in_progress | in_progress | Doom Merge ở Vayle, cần Membership. Tạm theo bảng shop và guide gốc là 20 Dark Spirit Orb. Trang vật phẩm ghi 15. Forge cho một Calamitous Chromium of Doom dùng 5 Corrupt Spirit Orb, cộng với 1 ở bước nhận thành 6. Cần kiểm tra shop trong game để chốt 15 hay 20, và đối chiếu nguồn kit, aura, base level, availability và boost. |
| `wiki-location` | ∅ | Hướng dẫn farm | complete | complete | Doom Merge ở Vayle, cần Membership. Tạm theo bảng shop và guide gốc là 20 Dark Spirit Orb. Trang vật phẩm ghi 15. Forge cho một Calamitous Chromium of Doom dùng 5 Corrupt Spirit Orb, cộng với 1 ở bước nhận thành 6. Cần kiểm tra shop trong game để chốt 15 hay 20, và đối chiếu nguồn kit, aura, base level, availability và boost. |
| `wiki-location` | ∅ | Nguyên liệu từng quest | missing | missing | N/A cho bước nhận trực tiếp theo nguồn shop. Quest mở khóa hoặc quest lấy nguyên liệu ở thượng nguồn vẫn có thể áp dụng. Scanner schema 1 không đọc ingredientApplicability cho Merge. |

### farming / `candy-corn-crusher`

Ảnh local `public/images/aqw/farm-reviewed/candy-corn-crusher.png` · 363 × 600 · SHA-256 `f1cc8e704d76e9a5e45fed55ac2f39d4fac50b63f27b39ff4fa81dd5555358e3`. [Wiki vật phẩm](https://aqwwiki.wikidot.com/candy-corn-crusher) · [Ảnh gốc](https://i.imgur.com/ZAyuCOD.png)

| Route ID | Quest ID | Field | Trước | Sau | Kết luận nguồn |
|---|---|---|---|---|---|
| ∅ | ∅ | Thông số | in_progress | in_progress | Đã đối chiếu tên, rarity, membership và mô tả. Còn các trường chưa xác minh trong hồ sơ. |
| ∅ | ∅ | Thông số / Membership | in_progress | in_progress | non-member. Tag thành viên trên trang đúng biến thể. |
| ∅ | ∅ | Thông số / Rarity | in_progress | in_progress | Nhãn rarity trực tiếp trên trang vật phẩm là Seasonal Rarity. |
| ∅ | ∅ | Thông số / Availability | in_progress | in_progress | Đối chiếu loại tuyến và điều kiện mùa/Rare khi nguồn có ghi rõ. Trạng thái live còn cần kiểm tra. |
| ∅ | ∅ | Thông số / Level | in_progress | in_progress | Chưa có Base Level từ trang vật phẩm. Yêu cầu cấp của quest được lưu ở tuyến nhận. |
| ∅ | ∅ | Thông số / Mô tả | complete | complete | Mô tả tiếng Việt khớp mô tả item. Hiệu ứng có chứng cứ được lưu ở Boost. |
| ∅ | ∅ | Boost | not_applicable | not_applicable | Guide gốc nêu không có boost cho bộ Candy Corn Crusher. content-sources/farm/external-guide-evidence/FARMING_ITEM_GUIDE_SOURCE.txt#L8852. |
| `wiki-location` | ∅ | Nguyên liệu | in_progress | complete | Harvest Merge ở Samba trong Harvest Day. Bốn voucher giá 25.000 Gold mỗi voucher. Tính 100.000 Gold và bốn loại drop, mỗi voucher chỉ được quy đổi một lần. Guide gốc dòng 8852 xác nhận bộ này không có boost. |
| `wiki-location` | ∅ | Hướng dẫn farm | complete | complete | Harvest Merge ở Samba trong Harvest Day. Bốn voucher giá 25.000 Gold mỗi voucher. Tính 100.000 Gold và bốn loại drop, mỗi voucher chỉ được quy đổi một lần. Guide gốc dòng 8852 xác nhận bộ này không có boost. Còn Base Level và lịch mở Harvest Day trong game. |
| `wiki-location` | ∅ | Nguyên liệu từng quest | missing | missing | N/A cho bước nhận trực tiếp theo nguồn shop. Quest mở khóa hoặc quest lấy nguyên liệu ở thượng nguồn vẫn có thể áp dụng. Scanner schema 1 không đọc ingredientApplicability cho Merge. |

### farming / `celestial-commander-s-back-blade`

Ảnh local `public/images/aqw/equipment-sets/celestial-commander-s-back-blade.png` · 273 × 473 · SHA-256 `c6e44a91ead01b69a8fe5943558b08d878830f705ebc77c514e350e4e6e0752f`. [Wiki vật phẩm](https://aqwwiki.wikidot.com/celestial-commander-s-back-blade) · [Ảnh gốc](https://i.imgur.com/ao0bv2r.png)

| Route ID | Quest ID | Field | Trước | Sau | Kết luận nguồn |
|---|---|---|---|---|---|
| ∅ | ∅ | Thông số | in_progress | in_progress | Đã đối chiếu tên, rarity, membership và mô tả. Còn các trường chưa xác minh trong hồ sơ. |
| ∅ | ∅ | Thông số / Membership | in_progress | in_progress | non-member. Tag thành viên trên trang đúng biến thể. |
| ∅ | ∅ | Thông số / Rarity | in_progress | in_progress | Nhãn rarity trực tiếp trên trang vật phẩm là Seasonal Rarity. |
| ∅ | ∅ | Thông số / Availability | in_progress | in_progress | Đối chiếu loại tuyến và điều kiện mùa/Rare khi nguồn có ghi rõ. Trạng thái live còn cần kiểm tra. |
| ∅ | ∅ | Thông số / Level | in_progress | in_progress | Chưa có Base Level từ trang vật phẩm. Yêu cầu cấp của quest được lưu ở tuyến nhận. |
| ∅ | ∅ | Thông số / Mô tả | complete | complete | Mô tả tiếng Việt khớp mô tả item. Hiệu ứng có chứng cứ được lưu ở Boost. |
| ∅ | ∅ | Boost | missing | complete | Boost dương đã đối chiếu mô tả hoặc Notes đúng biến thể. |
| `wiki-location` | ∅ | Nguyên liệu | in_progress | complete | +30% khi trang bị cho Dragon, Human, Undead, Chaos và Elemental. Barnaby yêu cầu Level 80, tám đầu vào và chỉ chọn một phần thưởng mỗi lượt. Đã ghép đúng nguồn drop và map của tám vật liệu. |
| `wiki-location` | ∅ | Hướng dẫn farm | complete | complete | +30% khi trang bị cho Dragon, Human, Undead, Chaos và Elemental. Barnaby yêu cầu Level 80, tám đầu vào và chỉ chọn một phần thưởng mỗi lượt. Đã ghép đúng nguồn drop và map của tám vật liệu. Guide gốc ghi Level 70, dùng Level 80 của quest Wiki. Còn Base Level riêng của item, quyền mở theo mùa và điều kiện vào từng map đánh boss. |
| `wiki-location` | `reviewed-acquire` | Nguyên liệu từng quest | complete | complete | Tám đầu vào đúng panel Barnaby đã đối chiếu. Mỗi lượt chọn một phần thưởng. |
| `wiki-location` | `barnaby-s-quest:sailor-of-the-celestial-skies` | Nguyên liệu từng quest | complete | complete | Tám đầu vào đúng panel Barnaby đã đối chiếu. Mỗi lượt chọn một phần thưởng. |

### farming / `celestial-commander-s-hat`

Ảnh local `public/images/aqw/equipment-sets/celestial-commander-s-hat.png` · 327 × 344 · SHA-256 `367623893fb6a8c594bfb85d96164205d75e0366bc4c592883c3e093a82a88c7`. [Wiki vật phẩm](https://aqwwiki.wikidot.com/celestial-commander-s-hat) · [Ảnh gốc](https://i.imgur.com/ECc480y.png)

| Route ID | Quest ID | Field | Trước | Sau | Kết luận nguồn |
|---|---|---|---|---|---|
| ∅ | ∅ | Thông số | in_progress | in_progress | Đã đối chiếu tên, rarity, membership và mô tả. Còn các trường chưa xác minh trong hồ sơ. |
| ∅ | ∅ | Thông số / Membership | in_progress | in_progress | non-member. Tag thành viên trên trang đúng biến thể. |
| ∅ | ∅ | Thông số / Rarity | in_progress | in_progress | Nhãn rarity trực tiếp trên trang vật phẩm là Seasonal Rarity. |
| ∅ | ∅ | Thông số / Availability | in_progress | in_progress | Đối chiếu loại tuyến và điều kiện mùa/Rare khi nguồn có ghi rõ. Trạng thái live còn cần kiểm tra. |
| ∅ | ∅ | Thông số / Level | in_progress | in_progress | Chưa có Base Level từ trang vật phẩm. Yêu cầu cấp của quest được lưu ở tuyến nhận. |
| ∅ | ∅ | Thông số / Mô tả | complete | complete | Mô tả tiếng Việt khớp mô tả item. Hiệu ứng có chứng cứ được lưu ở Boost. |
| ∅ | ∅ | Boost | missing | complete | Boost dương đã đối chiếu mô tả hoặc Notes đúng biến thể. |
| `wiki-location` | ∅ | Nguyên liệu | in_progress | complete | +30% khi trang bị cho Dragon, Human, Undead, Chaos và Elemental. Barnaby yêu cầu Level 80, tám đầu vào và chỉ chọn một phần thưởng mỗi lượt. Đã ghép đúng nguồn drop và map của tám vật liệu. |
| `wiki-location` | ∅ | Hướng dẫn farm | complete | complete | +30% khi trang bị cho Dragon, Human, Undead, Chaos và Elemental. Barnaby yêu cầu Level 80, tám đầu vào và chỉ chọn một phần thưởng mỗi lượt. Đã ghép đúng nguồn drop và map của tám vật liệu. Guide gốc ghi Level 70, dùng Level 80 của quest Wiki. Còn Base Level riêng của item, quyền mở theo mùa và điều kiện vào từng map đánh boss. |
| `wiki-location` | `reviewed-acquire` | Nguyên liệu từng quest | complete | complete | Tám đầu vào đúng panel Barnaby đã đối chiếu. Mỗi lượt chọn một phần thưởng. |
| `wiki-location` | `barnaby-s-quest:sailor-of-the-celestial-skies` | Nguyên liệu từng quest | complete | complete | Tám đầu vào đúng panel Barnaby đã đối chiếu. Mỗi lượt chọn một phần thưởng. |

## 13 khóa mới trong audit

| Area | ID | Route ID | Quest ID | Field | Sau | Kết luận nguồn |
|---|---|---|---|---|---|---|
| farming | `awakened-vordred` | `wiki-location` | ∅ | Nguyên liệu từng quest | missing | N/A cho bước nhận trực tiếp theo nguồn shop. Quest mở khóa hoặc quest lấy nguyên liệu ở thượng nguồn vẫn có thể áp dụng. Scanner schema 1 không đọc ingredientApplicability cho Merge. |
| farming | `blinding-blade-of-destiny` | `book-of-lore` | ∅ | Nguyên liệu | not_applicable | Bước nhận là giao dịch theo giá đã xác minh. Không có recipe vật phẩm riêng. |
| farming | `blinding-blade-of-destiny` | `book-of-lore` | ∅ | Hướng dẫn farm | complete | Đối chiếu Light Merge tại Artix, cộng các bậc merge theo đúng định danh và lưu panel kit ở hướng dẫn nguyên liệu. Có thêm nhánh Book of Lore 0 AC, cần giữ giấy mở shop trong túi. Còn tổng từ lá của nhánh kit, kim loại và orb/aura, Base Level, availability live và nguồn boost âm tính. |
| farming | `blinding-blade-of-destiny` | `book-of-lore` | ∅ | Nguyên liệu từng quest | not_applicable | N/A cho bước nhận trực tiếp theo nguồn shop. Quest mở khóa hoặc quest lấy nguyên liệu ở thượng nguồn vẫn có thể áp dụng. |
| farming | `blinding-bow-of-destiny` | `book-of-lore` | ∅ | Nguyên liệu | not_applicable | Bước nhận là giao dịch theo giá đã xác minh. Không có recipe vật phẩm riêng. |
| farming | `blinding-bow-of-destiny` | `book-of-lore` | ∅ | Hướng dẫn farm | complete | Đối chiếu Light Merge tại Artix, cộng các bậc merge theo đúng định danh và lưu panel kit ở hướng dẫn nguyên liệu. Có thêm nhánh Book of Lore 0 AC, cần giữ giấy mở shop trong túi. Còn tổng từ lá của nhánh kit, kim loại và orb/aura, Base Level, availability live và nguồn boost âm tính. |
| farming | `blinding-bow-of-destiny` | `book-of-lore` | ∅ | Nguyên liệu từng quest | not_applicable | N/A cho bước nhận trực tiếp theo nguồn shop. Quest mở khóa hoặc quest lấy nguyên liệu ở thượng nguồn vẫn có thể áp dụng. |
| farming | `blinding-mace-of-destiny` | `book-of-lore` | ∅ | Nguyên liệu | not_applicable | Bước nhận là giao dịch theo giá đã xác minh. Không có recipe vật phẩm riêng. |
| farming | `blinding-mace-of-destiny` | `book-of-lore` | ∅ | Hướng dẫn farm | complete | Đối chiếu Light Merge tại Artix, cộng các bậc merge theo đúng định danh và lưu panel kit ở hướng dẫn nguyên liệu. Có thêm nhánh Book of Lore 0 AC, cần giữ giấy mở shop trong túi. Còn tổng từ lá của nhánh kit, kim loại và orb/aura, Base Level, availability live và nguồn boost âm tính. |
| farming | `blinding-mace-of-destiny` | `book-of-lore` | ∅ | Nguyên liệu từng quest | not_applicable | N/A cho bước nhận trực tiếp theo nguồn shop. Quest mở khóa hoặc quest lấy nguyên liệu ở thượng nguồn vẫn có thể áp dụng. |
| farming | `blinding-scythe-of-destiny` | `book-of-lore` | ∅ | Nguyên liệu | not_applicable | Bước nhận là giao dịch theo giá đã xác minh. Không có recipe vật phẩm riêng. |
| farming | `blinding-scythe-of-destiny` | `book-of-lore` | ∅ | Hướng dẫn farm | complete | Đối chiếu Light Merge tại Artix, cộng các bậc merge theo đúng định danh và lưu panel kit ở hướng dẫn nguyên liệu. Có thêm nhánh Book of Lore 0 AC, cần giữ giấy mở shop trong túi. Còn tổng từ lá của nhánh kit, kim loại và orb/aura, Base Level, availability live và nguồn boost âm tính. |
| farming | `blinding-scythe-of-destiny` | `book-of-lore` | ∅ | Nguyên liệu từng quest | not_applicable | N/A cho bước nhận trực tiếp theo nguồn shop. Quest mở khóa hoặc quest lấy nguyên liệu ở thượng nguồn vẫn có thể áp dụng. |

## Tracker

Ghi checkpoint chính thức PARTIAL / QA FAIL với audit sau và SHA-256 của báo cáo này bằng `batchctl.py checkpoint 015`. Tracker lưu ở `AQWVN-Codex-Batch-Recovery-20261121/checkpoints/BATCH-015.json`. Mục kế tiếp trong manifest là BATCH 016. Phiên này kết thúc ở Batch 015.
