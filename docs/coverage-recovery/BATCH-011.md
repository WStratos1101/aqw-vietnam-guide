# Batch 011 — PARTIAL

Ngày 29/11/2026, phiên bản 0.2.0. Đã đối chiếu đủ 20 ID Farm và 224 khóa gốc với manifest, target và báo cáo trong gói. [Ledger trước/sau](BATCH-011-evidence.csv)

## Kết quả

- Đã bổ sung 15 boost, mô tả Hollowborn Alignment Aspects và hướng dẫn Golden Hanzo Void. Đã phục hồi nguyên liệu từng lượt cho 5 item và đối chiếu chi phí trực tiếp của Shadows of Disdain. Tổng nguyên liệu theo nhánh kiếm đồ và điều kiện nhận vẫn cần kiểm.
- Cold Hearted cho Ice-Ninth cố định và một món tự chọn trong ba biến thể. Frost Sigil và Fallen Scythe of Vengeance là điều kiện sở hữu. Ba biến thể dùng chung một workflow và workflow đang dùng cho Class được bảo toàn. [Abel’s Quests](https://aqwwiki.wikidot.com/abel-s-quests)
- Fiend of Light là thưởng ngẫu nhiên của Learn from the Past với chi phí 10 Crystallized Memory mỗi lượt. It Calls to You từng cho chọn FiendLord’s Claymore, đã rare từ 14/07/2020. Shadows of Disdain thưởng cố định Hollowborn Alignment Aspects, với Drakath the Eternal và Titan Drakath là điều kiện sở hữu. [Queen Lynaria](https://aqwwiki.wikidot.com/queen-lynaria-s-quests) · [Oversoul Spirit](https://aqwwiki.wikidot.com/oversoul-spirit-s-quests) · [Lae](https://aqwwiki.wikidot.com/lae-s-quests)
- 14 trường nguyên liệu quest được chứng minh N/A cho đúng bước Merge. Headless Pumpkin Blades tiêu hao một Headless Pumpkin Blade và 15 Overgourd Seed trong bước đổi Blades. Chi phí kiếm Blade nằm ở tuyến của Blade. [Headless Pumpkin Blades](https://aqwwiki.wikidot.com/headless-pumpkin-blades)
- 20/20 ảnh local khớp hash đăng ký, giải mã và tương ứng liên kết ảnh trên trang Wiki hoặc snapshot đúng tên. Đã giữ ghi công và nguồn ảnh. Artix cho phép dùng ảnh chụp trò chơi trong phạm vi quy định phi thương mại. [Ảnh và hash](../../artifacts/qa/batch-011/images.json) · [Quy định Artix](https://www.aq.com/lore/guides/assetusageguidelines)

## Audit và QA

| Phạm vi | Kết quả |
| --- | --- |
| 224 khóa baseline trong gói | 40 missing, 125 in_progress, 54 complete, 5 not_applicable |
| 224 khóa trên checkout trước sửa | 40 missing, 125 in_progress, 54 complete, 5 not_applicable |
| 224 khóa gốc sau sửa | 14 missing, 112 in_progress, 94 complete, 4 UNOBSERVED |
| Chuyển trạng thái so với checkout trước | in_progress → complete ×23, missing → UNOBSERVED ×4, missing → complete ×17, missing → in_progress ×5, not_applicable → in_progress ×5 |
| Chuyển trạng thái so với gói | in_progress → complete ×23, missing → UNOBSERVED ×4, missing → complete ×17, missing → in_progress ×5, not_applicable → in_progress ×5 |
| Khóa mới trong batch | 4 |

Scanner coverage-v1 chưa đọc ingredientApplicability nên 14 trường N/A vẫn hiện missing. Bốn khóa quest trống hiện UNOBSERVED vì có bốn khóa thật mới cho Fiend of Light và ba biến thể Frost SpiritReaver. Nhật ký không tính chúng là khóa gốc complete. [Audit trước](audits/batch-011-before/coverage-all.json) · [Audit sau](audits/batch-011-after/coverage-all.json) · [Compare](../../artifacts/qa/batch-011/compare.log)

- Batchctl validate xác nhận pack. Test riêng Batch 011 đạt 3/3. Lượt tập trung đạt 53/55 ca và lượt sau build đạt 33/37 ca. QA tổng FAIL vì sáu lỗi đã tái hiện với dữ liệu trước Batch 011. Hai lỗi thuộc public workflows (mốc 696/723 và provenance Crulon). Bốn lỗi thuộc kiểm thử V2 (kiểm kê Guide Coverage, lộ trình Hollowborn Oblivion Blade, map shop Crag & Bamboozle và đếm route của adapter). [Batch 011](../../artifacts/qa/batch-011/batch-tests.log) · [Test tập trung](../../artifacts/qa/batch-011/targeted.log) · [Baseline workflows](../../artifacts/qa/batch-011/baseline-workflows.log) · [Sau build](../../artifacts/qa/batch-011/postbuild.log) · [Baseline V2](../../artifacts/qa/batch-011/baseline-farm-v2-isolated.log)
- Production build cô lập và prerender 1.161 routes thành công. TypeScript và lint đạt. Đã kiểm 20 item thay đổi, 703 item ngoài batch và 805 quest cũ giữ nguyên. Registry thêm hai workflow. [Build](../../artifacts/qa/batch-011/build.log) · [TypeScript](../../artifacts/qa/batch-011/typecheck.log) · [Lint](../../artifacts/qa/batch-011/lint.log) · [Diff](../../artifacts/qa/batch-011/generated-scope.log)
- DOM đạt 20/20 ca deep link, ảnh và bảng nguyên liệu. Chromium bị sandbox chặn bootstrap Mach port. Playwright MCP cần phê duyệt mà phiên này không có. Browser QA vẫn chưa được xác nhận. [DOM](../../artifacts/qa/batch-011/dom.log) · [Log Chromium](../../artifacts/qa/batch-011/browser-launch.log)
- Checkpoint chính thức PARTIAL/FAIL. [Log checkpoint](../../artifacts/qa/batch-011/checkpoint.log)

## Nguồn và việc còn lại

Đã đọc hướng dẫn gốc, manifest, Farming Item Guide, Class Guide và seed P0. Phần Farming Item Guide dùng trực tiếp gồm Golden Hanzo Void dòng 3702, Legion Beast dòng 5609–5717, Cold Hearted dòng 6754–6763, Hollowborn Alignment Aspects dòng 7187 và Headless Pumpkin dòng 8837–8849. Class Guide có tham chiếu item, còn seed P0 thuộc nhóm khác. Wiki đọc được qua công cụ web. Terminal lỗi DNS và trang Frost SpiritReaver’s Locks lỗi vòng chuyển hướng qua công cụ web. Trang Locks đã đối chiếu với snapshot đúng tên và panel Cold Hearted.

Nguồn canonical ở content-sources/farm/source-recovery/batch-011.json. Generator Farm đăng ký overlay trong scripts/build-farm-v2.mjs. Hai file sinh được đồng bộ từ build cô lập sau khi xác nhận phạm vi.

Còn thiếu chứng cứ boost âm tính cho Fiend of Light, ba biến thể Frost SpiritReaver và Golden Hanzo Void, cùng cấp trang bị, membership ở món thiếu nhãn, availability hiện tại và các nhánh nguyên liệu phụ. Batch 012 là batch kế tiếp trong manifest. Lượt này kết thúc ở Batch 011.

## Trạng thái theo ID

| ID | Trạng thái | Điểm đã đối chiếu | Ảnh |
| --- | --- | --- | --- |
| face-of-treachery | PARTIAL | Merge, N/A trường quest, boost có nguồn. [Wiki](https://aqwwiki.wikidot.com/face-of-treachery) | Khớp |
| faces-of-violence | PARTIAL | Merge, N/A trường quest, boost có nguồn. [Wiki](https://aqwwiki.wikidot.com/faces-of-violence) | Khớp |
| fiend-of-light | PARTIAL | Learn from the Past, boost còn chờ nguồn. [Wiki](https://aqwwiki.wikidot.com/fiend-of-light) | Khớp |
| fiendlord-s-claymore | PARTIAL | It Calls to You, boost có nguồn. [Wiki](https://aqwwiki.wikidot.com/fiendlord-s-claymore) | Khớp |
| fire-champion-s-armor | PARTIAL | Merge, N/A trường quest, boost có nguồn. [Wiki](https://aqwwiki.wikidot.com/fire-champion-s-armor) | Khớp |
| frost-spiritreaver-s-cloak | PARTIAL | Cold Hearted, boost còn chờ nguồn. [Wiki](https://aqwwiki.wikidot.com/frost-spiritreaver-s-cloak) | Khớp |
| frost-spiritreaver-s-hair | PARTIAL | Cold Hearted, boost còn chờ nguồn. [Wiki](https://aqwwiki.wikidot.com/frost-spiritreaver-s-hair) | Khớp |
| frost-spiritreaver-s-locks | PARTIAL | Cold Hearted, boost còn chờ nguồn. [Wiki](https://aqwwiki.wikidot.com/frost-spiritreaver-s-locks) | Khớp |
| gluttony-s-maw | PARTIAL | Merge, N/A trường quest, boost có nguồn. [Wiki](https://aqwwiki.wikidot.com/gluttony-s-maw) | Khớp |
| golden-hanzo-void | PARTIAL | Merge, N/A trường quest, boost còn chờ nguồn. [Wiki](https://aqwwiki.wikidot.com/golden-hanzo-void) | Khớp |
| greatblade-of-the-entwined-eclipse | PARTIAL | Merge, N/A trường quest, boost có nguồn. [Wiki](https://aqwwiki.wikidot.com/greatblade-of-the-entwined-eclipse) | Khớp |
| greatblade-of-the-midnight-sun | PARTIAL | Merge, N/A trường quest, boost có nguồn. [Wiki](https://aqwwiki.wikidot.com/greatblade-of-the-midnight-sun) | Khớp |
| greatblade-of-the-solstice-moon | PARTIAL | Merge, N/A trường quest, boost có nguồn. [Wiki](https://aqwwiki.wikidot.com/greatblade-of-the-solstice-moon) | Khớp |
| head-of-the-legion-beast | PARTIAL | Merge, N/A trường quest, boost có nguồn. [Wiki](https://aqwwiki.wikidot.com/head-of-the-legion-beast) | Khớp |
| headless-pumpkin | PARTIAL | Merge, N/A trường quest, boost có nguồn. [Wiki](https://aqwwiki.wikidot.com/headless-pumpkin) | Khớp |
| headless-pumpkin-blade | PARTIAL | Merge, N/A trường quest, boost có nguồn. [Wiki](https://aqwwiki.wikidot.com/headless-pumpkin-blade) | Khớp |
| headless-pumpkin-blades | PARTIAL | Merge, N/A trường quest, boost có nguồn. [Wiki](https://aqwwiki.wikidot.com/headless-pumpkin-blades) | Khớp |
| helm-of-awe | PARTIAL | Merge, N/A trường quest, boost có nguồn. [Wiki](https://aqwwiki.wikidot.com/helm-of-awe) | Khớp |
| hollowborn-alignment-aspects | PARTIAL | Shadows of Disdain, boost có nguồn. [Wiki](https://aqwwiki.wikidot.com/hollowborn-alignment-aspects) | Khớp |
| hollowborn-dragonslayer-s-blade | PARTIAL | Merge, N/A trường quest, boost có nguồn. [Wiki](https://aqwwiki.wikidot.com/hollowborn-dragonslayer-s-blade) | Khớp |

## Từng khóa trước và sau

Area và ID nằm ở tiêu đề bảng. Dấu — biểu thị thành phần khóa trống. CSV chứa thêm giá trị cũ mới, hash và mức tin cậy.

### farming · face-of-treachery

| Route | Quest | Trường | Gói | Trước | Sau | Kết luận |
| --- | --- | --- | --- | --- | --- | --- |
| — | — | Thông số | in_progress | in_progress | in_progress | PENDING. Thông số chung còn các trường cấp, membership, availability hoặc điều kiện nguồn nhận cần chứng cứ. [Nguồn](https://aqwwiki.wikidot.com/face-of-treachery) |
| — | — | Thông số / Membership | in_progress | in_progress | in_progress | BLOCKED_SOURCE. Thiếu nhãn membership rõ ràng để xác nhận điều kiện của item. [Nguồn](https://aqwwiki.wikidot.com/face-of-treachery) |
| — | — | Thông số / Rarity | in_progress | in_progress | in_progress | VERIFIED. Wiki ghi nhãn rarity Awesome Rarity. Scanner có thể giữ in_progress theo trạng thái chung. [Nguồn](https://aqwwiki.wikidot.com/face-of-treachery) |
| — | — | Thông số / Availability | in_progress | in_progress | in_progress | BLOCKED_SOURCE. Đã đọc nguồn nhận. Chưa có căn cứ đầy đủ về truy cập hiện thời và điều kiện mở các nguồn nhận. [Nguồn](https://aqwwiki.wikidot.com/face-of-treachery) |
| — | — | Thông số / Level | in_progress | in_progress | in_progress | BLOCKED_SOURCE. Cấp trang bị riêng của đúng biến thể chưa có nguồn. [Nguồn](https://aqwwiki.wikidot.com/face-of-treachery) |
| — | — | Thông số / Mô tả | complete | complete | complete | VERIFIED. Mô tả tiếng Việt phù hợp mô tả hoặc lore của đúng item. [Nguồn](https://aqwwiki.wikidot.com/face-of-treachery) |
| — | — | Boost | missing | missing | complete | FIXED. Boost khi trang bị trên đúng trang Wiki và snapshot. damageToTagged +30% Dragon [Nguồn](https://aqwwiki.wikidot.com/face-of-treachery) |
| wiki-location | — | Nguyên liệu | in_progress | in_progress | in_progress | VERIFIED_DIRECT_PENDING_TOTAL. Chi phí trực tiếp có nguồn. Penance (Misc) ×10, Legion Token ×1500. Tổng các nhánh kiếm nguyên liệu và điều kiện vẫn mở. [Nguồn](https://aqwwiki.wikidot.com/face-of-treachery) |
| wiki-location | — | Hướng dẫn farm | complete | complete | complete | VERIFIED_DIRECT. Trang item xác nhận nơi đổi trực tiếp. Các nguồn phụ còn cần rà riêng. [Nguồn](https://aqwwiki.wikidot.com/face-of-treachery) |
| wiki-location | — | Nguyên liệu từng quest | missing | missing | missing | PROVEN_NA. Bước nhận là công thức Merge. Quest kiếm nguyên liệu thuộc tuyến phụ. [Nguồn](https://aqwwiki.wikidot.com/face-of-treachery) |

### farming · faces-of-violence

| Route | Quest | Trường | Gói | Trước | Sau | Kết luận |
| --- | --- | --- | --- | --- | --- | --- |
| — | — | Thông số | in_progress | in_progress | in_progress | PENDING. Thông số chung còn các trường cấp, membership, availability hoặc điều kiện nguồn nhận cần chứng cứ. [Nguồn](https://aqwwiki.wikidot.com/faces-of-violence) |
| — | — | Thông số / Membership | in_progress | in_progress | in_progress | BLOCKED_SOURCE. Thiếu nhãn membership rõ ràng để xác nhận điều kiện của item. [Nguồn](https://aqwwiki.wikidot.com/faces-of-violence) |
| — | — | Thông số / Rarity | in_progress | in_progress | in_progress | VERIFIED. Wiki ghi nhãn rarity Awesome Rarity. Scanner có thể giữ in_progress theo trạng thái chung. [Nguồn](https://aqwwiki.wikidot.com/faces-of-violence) |
| — | — | Thông số / Availability | in_progress | in_progress | in_progress | BLOCKED_SOURCE. Đã đọc nguồn nhận. Chưa có căn cứ đầy đủ về truy cập hiện thời và điều kiện mở các nguồn nhận. [Nguồn](https://aqwwiki.wikidot.com/faces-of-violence) |
| — | — | Thông số / Level | in_progress | in_progress | in_progress | BLOCKED_SOURCE. Cấp trang bị riêng của đúng biến thể chưa có nguồn. [Nguồn](https://aqwwiki.wikidot.com/faces-of-violence) |
| — | — | Thông số / Mô tả | complete | complete | complete | VERIFIED. Mô tả tiếng Việt phù hợp mô tả hoặc lore của đúng item. [Nguồn](https://aqwwiki.wikidot.com/faces-of-violence) |
| — | — | Boost | missing | missing | complete | FIXED. Boost khi trang bị trên đúng trang Wiki và snapshot. damageToTagged +30% Human [Nguồn](https://aqwwiki.wikidot.com/faces-of-violence) |
| wiki-location | — | Nguyên liệu | in_progress | in_progress | in_progress | VERIFIED_DIRECT_PENDING_TOTAL. Chi phí trực tiếp có nguồn. Penance (Misc) ×10, Legion Token ×1500. Tổng các nhánh kiếm nguyên liệu và điều kiện vẫn mở. [Nguồn](https://aqwwiki.wikidot.com/faces-of-violence) |
| wiki-location | — | Hướng dẫn farm | complete | complete | complete | VERIFIED_DIRECT. Trang item xác nhận nơi đổi trực tiếp. Các nguồn phụ còn cần rà riêng. [Nguồn](https://aqwwiki.wikidot.com/faces-of-violence) |
| wiki-location | — | Nguyên liệu từng quest | missing | missing | missing | PROVEN_NA. Bước nhận là công thức Merge. Quest kiếm nguyên liệu thuộc tuyến phụ. [Nguồn](https://aqwwiki.wikidot.com/faces-of-violence) |

### farming · fiend-of-light

| Route | Quest | Trường | Gói | Trước | Sau | Kết luận |
| --- | --- | --- | --- | --- | --- | --- |
| — | — | Thông số | in_progress | in_progress | in_progress | PENDING. Thông số chung còn các trường cấp, membership, availability hoặc điều kiện nguồn nhận cần chứng cứ. [Nguồn](https://aqwwiki.wikidot.com/fiend-of-light) |
| — | — | Thông số / Membership | in_progress | in_progress | in_progress | VERIFIED. Tag freeplayer/legend của item chứng thực non-member. Scanner có thể giữ in_progress theo trạng thái chung. [Nguồn](https://aqwwiki.wikidot.com/fiend-of-light) |
| — | — | Thông số / Rarity | in_progress | in_progress | in_progress | VERIFIED. Wiki ghi nhãn rarity Weird Rarity. Scanner có thể giữ in_progress theo trạng thái chung. [Nguồn](https://aqwwiki.wikidot.com/fiend-of-light) |
| — | — | Thông số / Availability | in_progress | in_progress | in_progress | BLOCKED_SOURCE. Đã đọc nguồn nhận. Chưa có căn cứ đầy đủ về truy cập hiện thời và điều kiện mở các nguồn nhận. [Nguồn](https://aqwwiki.wikidot.com/fiend-of-light) |
| — | — | Thông số / Level | in_progress | in_progress | in_progress | BLOCKED_SOURCE. Cấp trang bị riêng của đúng biến thể chưa có nguồn. [Nguồn](https://aqwwiki.wikidot.com/fiend-of-light) |
| — | — | Thông số / Mô tả | complete | complete | complete | VERIFIED. Mô tả tiếng Việt phù hợp mô tả hoặc lore của đúng item. [Nguồn](https://aqwwiki.wikidot.com/fiend-of-light) |
| — | — | Boost | not_applicable | not_applicable | in_progress | BLOCKED_SOURCE. Thiếu nguồn khẳng định món này không có boost khi trang bị. Đã mở lại trạng thái. [Nguồn](https://aqwwiki.wikidot.com/fiend-of-light) |
| wiki-location | — | Nguyên liệu | missing | missing | in_progress | FIXED_PENDING_TOTAL. Chi phí trực tiếp có nguồn. Crystallized Memory ×10. Tổng các nhánh kiếm nguyên liệu và điều kiện vẫn mở. [Nguồn](https://aqwwiki.wikidot.com/queen-lynaria-s-quests) |
| wiki-location | — | Hướng dẫn farm | in_progress | in_progress | complete | VERIFIED_DIRECT. Quest nhận trực tiếp Learn from the Past, đường mở và cách phát thưởng. Các nguồn phụ còn cần rà riêng. [Nguồn](https://aqwwiki.wikidot.com/queen-lynaria-s-quests) |
| wiki-location | — | Nguyên liệu từng quest | missing | missing | UNOBSERVED | REPLACED_KEY. Khóa quest trống được thay bằng queen-lynaria-s-quests:learn-from-the-past. [Nguồn](https://aqwwiki.wikidot.com/queen-lynaria-s-quests) |
| wiki-location | queen-lynaria-s-quests:learn-from-the-past | Nguyên liệu từng quest | NEW_KEY | UNOBSERVED | complete | NEW_VERIFIED. Chi phí lượt Learn from the Past. Crystallized Memory ×10. Phần thưởng theo kiểu randomRewards. [Nguồn](https://aqwwiki.wikidot.com/queen-lynaria-s-quests) |

### farming · fiendlord-s-claymore

| Route | Quest | Trường | Gói | Trước | Sau | Kết luận |
| --- | --- | --- | --- | --- | --- | --- |
| — | — | Thông số | in_progress | in_progress | in_progress | PENDING. Thông số chung còn các trường cấp, membership, availability hoặc điều kiện nguồn nhận cần chứng cứ. [Nguồn](https://aqwwiki.wikidot.com/fiendlord-s-claymore) |
| — | — | Thông số / Membership | in_progress | in_progress | in_progress | VERIFIED. Tag freeplayer/legend của item chứng thực non-member. Scanner có thể giữ in_progress theo trạng thái chung. [Nguồn](https://aqwwiki.wikidot.com/fiendlord-s-claymore) |
| — | — | Thông số / Rarity | in_progress | in_progress | in_progress | VERIFIED. Wiki ghi nhãn rarity Rare Rarity. Scanner có thể giữ in_progress theo trạng thái chung. [Nguồn](https://aqwwiki.wikidot.com/fiendlord-s-claymore) |
| — | — | Thông số / Availability | in_progress | in_progress | in_progress | VERIFIED_CATEGORY. Wiki xác nhận phân loại rare. Lịch mở sự kiện hiện tại vẫn cần kiểm với đồ seasonal. [Nguồn](https://aqwwiki.wikidot.com/fiendlord-s-claymore) |
| — | — | Thông số / Level | in_progress | in_progress | in_progress | BLOCKED_SOURCE. Cấp trang bị riêng của đúng biến thể chưa có nguồn. [Nguồn](https://aqwwiki.wikidot.com/fiendlord-s-claymore) |
| — | — | Thông số / Mô tả | complete | complete | complete | VERIFIED. Mô tả tiếng Việt phù hợp mô tả hoặc lore của đúng item. [Nguồn](https://aqwwiki.wikidot.com/fiendlord-s-claymore) |
| — | — | Boost | missing | missing | complete | FIXED. Boost khi trang bị trên đúng trang Wiki và snapshot. damageToTagged +20% Dragon/Human/Undead/Chaos/Elemental [Nguồn](https://aqwwiki.wikidot.com/fiendlord-s-claymore) |
| wiki-location | — | Nguyên liệu | missing | missing | in_progress | FIXED_PENDING_TOTAL. Chi phí trực tiếp có nguồn. Blood Gem of the Archfiend ×20, Unidentified 13 ×5, Totem of Nulgath ×3, Voucher of Nulgath (non-mem) ×1, Diamond of Nulgath ×150, Gem of Nulgath ×50, Unidentified 34 ×10. Tổng các nhánh kiếm nguyên liệu và điều kiện vẫn mở. [Nguồn](https://aqwwiki.wikidot.com/oversoul-spirit-s-quests) |
| wiki-location | — | Hướng dẫn farm | in_progress | in_progress | complete | VERIFIED_DIRECT. Quest nhận trực tiếp It Calls to You, đường mở và cách phát thưởng. Các nguồn phụ còn cần rà riêng. [Nguồn](https://aqwwiki.wikidot.com/oversoul-spirit-s-quests) |
| wiki-location | reviewed-acquire | Nguyên liệu từng quest | in_progress | in_progress | complete | PENDING. Quest phụ có dữ liệu trong registry. Cần đối chiếu từng drop, gate và điều kiện nhận theo panel riêng. [Nguồn](https://aqwwiki.wikidot.com/fiendlord-s-claymore) |
| wiki-location | memory-of-nulgath-s-quests:inquisite-the-inquisitors | Nguyên liệu từng quest | in_progress | in_progress | complete | PENDING. Quest phụ có dữ liệu trong registry. Cần đối chiếu từng drop, gate và điều kiện nhận theo panel riêng. [Nguồn](https://aqwwiki.wikidot.com/memory-of-nulgath-s-quests) |
| wiki-location | memory-of-nulgath-s-quests:captains-capped | Nguyên liệu từng quest | in_progress | in_progress | complete | PENDING. Quest phụ có dữ liệu trong registry. Cần đối chiếu từng drop, gate và điều kiện nhận theo panel riêng. [Nguồn](https://aqwwiki.wikidot.com/memory-of-nulgath-s-quests) |
| wiki-location | memory-of-nulgath-s-quests:grand-defeat | Nguyên liệu từng quest | in_progress | in_progress | complete | PENDING. Quest phụ có dữ liệu trong registry. Cần đối chiếu từng drop, gate và điều kiện nhận theo panel riêng. [Nguồn](https://aqwwiki.wikidot.com/memory-of-nulgath-s-quests) |
| wiki-location | memory-of-nulgath-s-quests:portal-unlocked | Nguyên liệu từng quest | in_progress | in_progress | complete | PENDING. Quest phụ có dữ liệu trong registry. Cần đối chiếu từng drop, gate và điều kiện nhận theo panel riêng. [Nguồn](https://aqwwiki.wikidot.com/memory-of-nulgath-s-quests) |
| wiki-location | memory-of-nulgath-s-quests:fiend-training | Nguyên liệu từng quest | in_progress | in_progress | complete | PENDING. Quest phụ có dữ liệu trong registry. Cần đối chiếu từng drop, gate và điều kiện nhận theo panel riêng. [Nguồn](https://aqwwiki.wikidot.com/memory-of-nulgath-s-quests) |
| wiki-location | memory-of-nulgath-s-quests:failed-fiend-shards | Nguyên liệu từng quest | in_progress | in_progress | complete | PENDING. Quest phụ có dữ liệu trong registry. Cần đối chiếu từng drop, gate và điều kiện nhận theo panel riêng. [Nguồn](https://aqwwiki.wikidot.com/memory-of-nulgath-s-quests) |
| wiki-location | memory-of-nulgath-s-quests:executed-tasks | Nguyên liệu từng quest | in_progress | in_progress | complete | PENDING. Quest phụ có dữ liệu trong registry. Cần đối chiếu từng drop, gate và điều kiện nhận theo panel riêng. [Nguồn](https://aqwwiki.wikidot.com/memory-of-nulgath-s-quests) |
| wiki-location | memory-of-nulgath-s-quests:champion-usurper | Nguyên liệu từng quest | in_progress | in_progress | complete | PENDING. Quest phụ có dữ liệu trong registry. Cần đối chiếu từng drop, gate và điều kiện nhận theo panel riêng. [Nguồn](https://aqwwiki.wikidot.com/memory-of-nulgath-s-quests) |
| wiki-location | memory-of-nulgath-s-quests:break-their-muti-kneecaps | Nguyên liệu từng quest | in_progress | in_progress | complete | PENDING. Quest phụ có dữ liệu trong registry. Cần đối chiếu từng drop, gate và điều kiện nhận theo panel riêng. [Nguồn](https://aqwwiki.wikidot.com/memory-of-nulgath-s-quests) |
| wiki-location | oversoul-spirit-s-quests:sneak-attack | Nguyên liệu từng quest | in_progress | in_progress | complete | PENDING. Quest phụ có dữ liệu trong registry. Cần đối chiếu từng drop, gate và điều kiện nhận theo panel riêng. [Nguồn](https://aqwwiki.wikidot.com/oversoul-spirit-s-quests) |
| wiki-location | oversoul-spirit-s-quests:fiend-terrogation | Nguyên liệu từng quest | in_progress | in_progress | complete | PENDING. Quest phụ có dữ liệu trong registry. Cần đối chiếu từng drop, gate và điều kiện nhận theo panel riêng. [Nguồn](https://aqwwiki.wikidot.com/oversoul-spirit-s-quests) |
| wiki-location | oversoul-spirit-s-quests:key-difference-between-human-and-fiend | Nguyên liệu từng quest | in_progress | in_progress | complete | PENDING. Quest phụ có dữ liệu trong registry. Cần đối chiếu từng drop, gate và điều kiện nhận theo panel riêng. [Nguồn](https://aqwwiki.wikidot.com/oversoul-spirit-s-quests) |
| wiki-location | oversoul-spirit-s-quests:unlock-the-door | Nguyên liệu từng quest | in_progress | in_progress | complete | PENDING. Quest phụ có dữ liệu trong registry. Cần đối chiếu từng drop, gate và điều kiện nhận theo panel riêng. [Nguồn](https://aqwwiki.wikidot.com/oversoul-spirit-s-quests) |
| wiki-location | oversoul-spirit-s-quests:dirtlicking-guards | Nguyên liệu từng quest | in_progress | in_progress | complete | PENDING. Quest phụ có dữ liệu trong registry. Cần đối chiếu từng drop, gate và điều kiện nhận theo panel riêng. [Nguồn](https://aqwwiki.wikidot.com/oversoul-spirit-s-quests) |
| wiki-location | oversoul-spirit-s-quests:defeat-dirtlicker | Nguyên liệu từng quest | in_progress | in_progress | complete | PENDING. Quest phụ có dữ liệu trong registry. Cần đối chiếu từng drop, gate và điều kiện nhận theo panel riêng. [Nguồn](https://aqwwiki.wikidot.com/oversoul-spirit-s-quests) |
| wiki-location | oversoul-spirit-s-quests:destroy-the-fiend-shard | Nguyên liệu từng quest | in_progress | in_progress | complete | PENDING. Quest phụ có dữ liệu trong registry. Cần đối chiếu từng drop, gate và điều kiện nhận theo panel riêng. [Nguồn](https://aqwwiki.wikidot.com/oversoul-spirit-s-quests) |
| wiki-location | oversoul-spirit-s-quests:it-calls-to-you | Nguyên liệu từng quest | in_progress | in_progress | complete | VERIFIED. Chi phí lượt It Calls to You. Blood Gem of the Archfiend ×20, Unidentified 13 ×5, Totem of Nulgath ×3, Voucher of Nulgath (non-mem) ×1, Diamond of Nulgath ×150, Gem of Nulgath ×50, Unidentified 34 ×10. Phần thưởng theo kiểu rewardChoices. [Nguồn](https://aqwwiki.wikidot.com/oversoul-spirit-s-quests) |

### farming · fire-champion-s-armor

| Route | Quest | Trường | Gói | Trước | Sau | Kết luận |
| --- | --- | --- | --- | --- | --- | --- |
| — | — | Thông số | in_progress | in_progress | in_progress | PENDING. Thông số chung còn các trường cấp, membership, availability hoặc điều kiện nguồn nhận cần chứng cứ. [Nguồn](https://aqwwiki.wikidot.com/fire-champion-s-armor) |
| — | — | Thông số / Membership | in_progress | in_progress | in_progress | VERIFIED. Tag freeplayer/legend của item chứng thực non-member. Scanner có thể giữ in_progress theo trạng thái chung. [Nguồn](https://aqwwiki.wikidot.com/fire-champion-s-armor) |
| — | — | Thông số / Rarity | in_progress | in_progress | in_progress | VERIFIED. Wiki ghi nhãn rarity Awesome Rarity. Scanner có thể giữ in_progress theo trạng thái chung. [Nguồn](https://aqwwiki.wikidot.com/fire-champion-s-armor) |
| — | — | Thông số / Availability | in_progress | in_progress | in_progress | BLOCKED_SOURCE. Đã đọc nguồn nhận. Chưa có căn cứ đầy đủ về truy cập hiện thời và điều kiện mở các nguồn nhận. [Nguồn](https://aqwwiki.wikidot.com/fire-champion-s-armor) |
| — | — | Thông số / Level | in_progress | in_progress | in_progress | BLOCKED_SOURCE. Cấp trang bị riêng của đúng biến thể chưa có nguồn. [Nguồn](https://aqwwiki.wikidot.com/fire-champion-s-armor) |
| — | — | Thông số / Mô tả | complete | complete | complete | VERIFIED. Mô tả tiếng Việt phù hợp mô tả hoặc lore của đúng item. [Nguồn](https://aqwwiki.wikidot.com/fire-champion-s-armor) |
| — | — | Boost | missing | missing | complete | FIXED. Boost khi trang bị trên đúng trang Wiki và snapshot. damageToTagged +50% Dragon [Nguồn](https://aqwwiki.wikidot.com/fire-champion-s-armor) |
| wiki-location | — | Nguyên liệu | in_progress | in_progress | in_progress | VERIFIED_DIRECT_PENDING_TOTAL. Chi phí trực tiếp có nguồn. Polished DragonSlayer ×1, Warfury Emblem ×60, Gold Voucher 500k ×50, Enchanted Scale ×125, Flame-Forged Metal ×10, Void Scale ×13. Tổng các nhánh kiếm nguyên liệu và điều kiện vẫn mở. [Nguồn](https://aqwwiki.wikidot.com/fire-champion-s-armor) |
| wiki-location | — | Hướng dẫn farm | complete | complete | complete | VERIFIED_DIRECT. Trang item xác nhận nơi đổi trực tiếp. Các nguồn phụ còn cần rà riêng. [Nguồn](https://aqwwiki.wikidot.com/fire-champion-s-armor) |
| wiki-location | — | Nguyên liệu từng quest | missing | missing | missing | PROVEN_NA. Bước nhận là công thức Merge. Quest kiếm nguyên liệu thuộc tuyến phụ. [Nguồn](https://aqwwiki.wikidot.com/fire-champion-s-armor) |

### farming · frost-spiritreaver-s-cloak

| Route | Quest | Trường | Gói | Trước | Sau | Kết luận |
| --- | --- | --- | --- | --- | --- | --- |
| — | — | Thông số | in_progress | in_progress | in_progress | PENDING. Thông số chung còn các trường cấp, membership, availability hoặc điều kiện nguồn nhận cần chứng cứ. [Nguồn](https://aqwwiki.wikidot.com/frost-spiritreaver-s-cloak) |
| — | — | Thông số / Membership | in_progress | in_progress | in_progress | VERIFIED. Tag freeplayer/legend của item chứng thực non-member. Scanner có thể giữ in_progress theo trạng thái chung. [Nguồn](https://aqwwiki.wikidot.com/frost-spiritreaver-s-cloak) |
| — | — | Thông số / Rarity | in_progress | in_progress | in_progress | VERIFIED. Wiki ghi nhãn rarity Awesome Rarity. Scanner có thể giữ in_progress theo trạng thái chung. [Nguồn](https://aqwwiki.wikidot.com/frost-spiritreaver-s-cloak) |
| — | — | Thông số / Availability | in_progress | in_progress | in_progress | BLOCKED_SOURCE. Đã đọc nguồn nhận. Chưa có căn cứ đầy đủ về truy cập hiện thời và điều kiện mở các nguồn nhận. [Nguồn](https://aqwwiki.wikidot.com/frost-spiritreaver-s-cloak) |
| — | — | Thông số / Level | in_progress | in_progress | in_progress | BLOCKED_SOURCE. Quest nhận yêu cầu cấp 60. Cấp trang bị riêng vẫn chưa có nguồn. [Nguồn](https://aqwwiki.wikidot.com/abel-s-quests) |
| — | — | Thông số / Mô tả | complete | complete | complete | VERIFIED. Mô tả tiếng Việt phù hợp mô tả hoặc lore của đúng item. [Nguồn](https://aqwwiki.wikidot.com/frost-spiritreaver-s-cloak) |
| — | — | Boost | not_applicable | not_applicable | in_progress | BLOCKED_SOURCE. Thiếu nguồn khẳng định món này không có boost khi trang bị. Đã mở lại trạng thái. [Nguồn](https://aqwwiki.wikidot.com/frost-spiritreaver-s-cloak) |
| wiki-location | — | Nguyên liệu | missing | missing | in_progress | FIXED_PENDING_TOTAL. Chi phí trực tiếp có nguồn. Ice Needle ×30, Northern Crown ×1, Ice Diamond ×3. Tổng các nhánh kiếm nguyên liệu và điều kiện vẫn mở. [Nguồn](https://aqwwiki.wikidot.com/abel-s-quests) |
| wiki-location | — | Hướng dẫn farm | in_progress | in_progress | complete | VERIFIED_DIRECT. Quest nhận trực tiếp Cold Hearted, đường mở và cách phát thưởng. Các nguồn phụ còn cần rà riêng. [Nguồn](https://aqwwiki.wikidot.com/abel-s-quests) |
| wiki-location | — | Nguyên liệu từng quest | missing | missing | UNOBSERVED | REPLACED_KEY. Khóa quest trống được thay bằng abel-s-quests:cold-hearted-frost-spiritreaver-rewards. [Nguồn](https://aqwwiki.wikidot.com/abel-s-quests) |
| wiki-location | abel-s-quests:cold-hearted-frost-spiritreaver-rewards | Nguyên liệu từng quest | NEW_KEY | UNOBSERVED | complete | NEW_VERIFIED. Chi phí lượt Cold Hearted. Ice Needle ×30, Northern Crown ×1, Ice Diamond ×3. Phần thưởng theo kiểu rewardChoices. [Nguồn](https://aqwwiki.wikidot.com/abel-s-quests) |

### farming · frost-spiritreaver-s-hair

| Route | Quest | Trường | Gói | Trước | Sau | Kết luận |
| --- | --- | --- | --- | --- | --- | --- |
| — | — | Thông số | in_progress | in_progress | in_progress | PENDING. Thông số chung còn các trường cấp, membership, availability hoặc điều kiện nguồn nhận cần chứng cứ. [Nguồn](https://aqwwiki.wikidot.com/frost-spiritreaver-s-hair) |
| — | — | Thông số / Membership | in_progress | in_progress | in_progress | VERIFIED. Tag freeplayer/legend của item chứng thực non-member. Scanner có thể giữ in_progress theo trạng thái chung. [Nguồn](https://aqwwiki.wikidot.com/frost-spiritreaver-s-hair) |
| — | — | Thông số / Rarity | in_progress | in_progress | in_progress | VERIFIED. Wiki ghi nhãn rarity Awesome Rarity. Scanner có thể giữ in_progress theo trạng thái chung. [Nguồn](https://aqwwiki.wikidot.com/frost-spiritreaver-s-hair) |
| — | — | Thông số / Availability | in_progress | in_progress | in_progress | BLOCKED_SOURCE. Đã đọc nguồn nhận. Chưa có căn cứ đầy đủ về truy cập hiện thời và điều kiện mở các nguồn nhận. [Nguồn](https://aqwwiki.wikidot.com/frost-spiritreaver-s-hair) |
| — | — | Thông số / Level | in_progress | in_progress | in_progress | BLOCKED_SOURCE. Quest nhận yêu cầu cấp 60. Cấp trang bị riêng vẫn chưa có nguồn. [Nguồn](https://aqwwiki.wikidot.com/abel-s-quests) |
| — | — | Thông số / Mô tả | complete | complete | complete | VERIFIED. Mô tả tiếng Việt phù hợp mô tả hoặc lore của đúng item. [Nguồn](https://aqwwiki.wikidot.com/frost-spiritreaver-s-hair) |
| — | — | Boost | not_applicable | not_applicable | in_progress | BLOCKED_SOURCE. Thiếu nguồn khẳng định món này không có boost khi trang bị. Đã mở lại trạng thái. [Nguồn](https://aqwwiki.wikidot.com/frost-spiritreaver-s-hair) |
| wiki-location | — | Nguyên liệu | missing | missing | in_progress | FIXED_PENDING_TOTAL. Chi phí trực tiếp có nguồn. Ice Needle ×30, Northern Crown ×1, Ice Diamond ×3. Tổng các nhánh kiếm nguyên liệu và điều kiện vẫn mở. [Nguồn](https://aqwwiki.wikidot.com/abel-s-quests) |
| wiki-location | — | Hướng dẫn farm | in_progress | in_progress | complete | VERIFIED_DIRECT. Quest nhận trực tiếp Cold Hearted, đường mở và cách phát thưởng. Các nguồn phụ còn cần rà riêng. [Nguồn](https://aqwwiki.wikidot.com/abel-s-quests) |
| wiki-location | — | Nguyên liệu từng quest | missing | missing | UNOBSERVED | REPLACED_KEY. Khóa quest trống được thay bằng abel-s-quests:cold-hearted-frost-spiritreaver-rewards. [Nguồn](https://aqwwiki.wikidot.com/abel-s-quests) |
| wiki-location | abel-s-quests:cold-hearted-frost-spiritreaver-rewards | Nguyên liệu từng quest | NEW_KEY | UNOBSERVED | complete | NEW_VERIFIED. Chi phí lượt Cold Hearted. Ice Needle ×30, Northern Crown ×1, Ice Diamond ×3. Phần thưởng theo kiểu rewardChoices. [Nguồn](https://aqwwiki.wikidot.com/abel-s-quests) |

### farming · frost-spiritreaver-s-locks

| Route | Quest | Trường | Gói | Trước | Sau | Kết luận |
| --- | --- | --- | --- | --- | --- | --- |
| — | — | Thông số | in_progress | in_progress | in_progress | PENDING. Thông số chung còn các trường cấp, membership, availability hoặc điều kiện nguồn nhận cần chứng cứ. [Nguồn](https://aqwwiki.wikidot.com/frost-spiritreaver-s-locks) |
| — | — | Thông số / Membership | in_progress | in_progress | in_progress | VERIFIED. Tag freeplayer/legend của item chứng thực non-member. Scanner có thể giữ in_progress theo trạng thái chung. [Nguồn](https://aqwwiki.wikidot.com/frost-spiritreaver-s-locks) |
| — | — | Thông số / Rarity | in_progress | in_progress | in_progress | VERIFIED. Wiki ghi nhãn rarity Awesome Rarity. Scanner có thể giữ in_progress theo trạng thái chung. [Nguồn](https://aqwwiki.wikidot.com/frost-spiritreaver-s-locks) |
| — | — | Thông số / Availability | in_progress | in_progress | in_progress | BLOCKED_SOURCE. Đã đọc nguồn nhận. Chưa có căn cứ đầy đủ về truy cập hiện thời và điều kiện mở các nguồn nhận. [Nguồn](https://aqwwiki.wikidot.com/frost-spiritreaver-s-locks) |
| — | — | Thông số / Level | in_progress | in_progress | in_progress | BLOCKED_SOURCE. Quest nhận yêu cầu cấp 60. Cấp trang bị riêng vẫn chưa có nguồn. [Nguồn](https://aqwwiki.wikidot.com/abel-s-quests) |
| — | — | Thông số / Mô tả | complete | complete | complete | VERIFIED. Mô tả tiếng Việt phù hợp mô tả hoặc lore của đúng item. [Nguồn](https://aqwwiki.wikidot.com/frost-spiritreaver-s-locks) |
| — | — | Boost | not_applicable | not_applicable | in_progress | BLOCKED_SOURCE. Thiếu nguồn khẳng định món này không có boost khi trang bị. Đã mở lại trạng thái. [Nguồn](https://aqwwiki.wikidot.com/frost-spiritreaver-s-locks) |
| wiki-location | — | Nguyên liệu | missing | missing | in_progress | FIXED_PENDING_TOTAL. Chi phí trực tiếp có nguồn. Ice Needle ×30, Northern Crown ×1, Ice Diamond ×3. Tổng các nhánh kiếm nguyên liệu và điều kiện vẫn mở. [Nguồn](https://aqwwiki.wikidot.com/abel-s-quests) |
| wiki-location | — | Hướng dẫn farm | in_progress | in_progress | complete | VERIFIED_DIRECT. Quest nhận trực tiếp Cold Hearted, đường mở và cách phát thưởng. Các nguồn phụ còn cần rà riêng. [Nguồn](https://aqwwiki.wikidot.com/abel-s-quests) |
| wiki-location | — | Nguyên liệu từng quest | missing | missing | UNOBSERVED | REPLACED_KEY. Khóa quest trống được thay bằng abel-s-quests:cold-hearted-frost-spiritreaver-rewards. [Nguồn](https://aqwwiki.wikidot.com/abel-s-quests) |
| wiki-location | abel-s-quests:cold-hearted-frost-spiritreaver-rewards | Nguyên liệu từng quest | NEW_KEY | UNOBSERVED | complete | NEW_VERIFIED. Chi phí lượt Cold Hearted. Ice Needle ×30, Northern Crown ×1, Ice Diamond ×3. Phần thưởng theo kiểu rewardChoices. [Nguồn](https://aqwwiki.wikidot.com/abel-s-quests) |

### farming · gluttony-s-maw

| Route | Quest | Trường | Gói | Trước | Sau | Kết luận |
| --- | --- | --- | --- | --- | --- | --- |
| — | — | Thông số | in_progress | in_progress | in_progress | PENDING. Thông số chung còn các trường cấp, membership, availability hoặc điều kiện nguồn nhận cần chứng cứ. [Nguồn](https://aqwwiki.wikidot.com/gluttony-s-maw) |
| — | — | Thông số / Membership | in_progress | in_progress | in_progress | BLOCKED_SOURCE. Thiếu nhãn membership rõ ràng để xác nhận điều kiện của item. [Nguồn](https://aqwwiki.wikidot.com/gluttony-s-maw) |
| — | — | Thông số / Rarity | in_progress | in_progress | in_progress | VERIFIED. Wiki ghi nhãn rarity Awesome Rarity. Scanner có thể giữ in_progress theo trạng thái chung. [Nguồn](https://aqwwiki.wikidot.com/gluttony-s-maw) |
| — | — | Thông số / Availability | in_progress | in_progress | in_progress | BLOCKED_SOURCE. Đã đọc nguồn nhận. Chưa có căn cứ đầy đủ về truy cập hiện thời và điều kiện mở các nguồn nhận. [Nguồn](https://aqwwiki.wikidot.com/gluttony-s-maw) |
| — | — | Thông số / Level | in_progress | in_progress | in_progress | BLOCKED_SOURCE. Cấp trang bị riêng của đúng biến thể chưa có nguồn. [Nguồn](https://aqwwiki.wikidot.com/gluttony-s-maw) |
| — | — | Thông số / Mô tả | complete | complete | complete | VERIFIED. Mô tả tiếng Việt phù hợp mô tả hoặc lore của đúng item. [Nguồn](https://aqwwiki.wikidot.com/gluttony-s-maw) |
| — | — | Boost | missing | missing | complete | FIXED. Boost khi trang bị trên đúng trang Wiki và snapshot. reputation +25%, classPoints +25% [Nguồn](https://aqwwiki.wikidot.com/gluttony-s-maw) |
| wiki-location | — | Nguyên liệu | in_progress | in_progress | in_progress | VERIFIED_DIRECT_PENDING_TOTAL. Chi phí trực tiếp có nguồn. Legion Token ×1500, Indulgence ×10. Tổng các nhánh kiếm nguyên liệu và điều kiện vẫn mở. [Nguồn](https://aqwwiki.wikidot.com/gluttony-s-maw) |
| wiki-location | — | Hướng dẫn farm | complete | complete | complete | VERIFIED_DIRECT. Trang item xác nhận nơi đổi trực tiếp. Các nguồn phụ còn cần rà riêng. [Nguồn](https://aqwwiki.wikidot.com/gluttony-s-maw) |
| wiki-location | — | Nguyên liệu từng quest | missing | missing | missing | PROVEN_NA. Bước nhận là công thức Merge. Quest kiếm nguyên liệu thuộc tuyến phụ. [Nguồn](https://aqwwiki.wikidot.com/gluttony-s-maw) |

### farming · golden-hanzo-void

| Route | Quest | Trường | Gói | Trước | Sau | Kết luận |
| --- | --- | --- | --- | --- | --- | --- |
| — | — | Thông số | in_progress | in_progress | in_progress | PENDING. Thông số chung còn các trường cấp, membership, availability hoặc điều kiện nguồn nhận cần chứng cứ. [Nguồn](https://aqwwiki.wikidot.com/golden-hanzo-void) |
| — | — | Thông số / Membership | in_progress | in_progress | in_progress | VERIFIED. Tag freeplayer/legend của item chứng thực non-member. Scanner có thể giữ in_progress theo trạng thái chung. [Nguồn](https://aqwwiki.wikidot.com/golden-hanzo-void) |
| — | — | Thông số / Rarity | in_progress | in_progress | in_progress | VERIFIED. Wiki ghi nhãn rarity Awesome Rarity. Scanner có thể giữ in_progress theo trạng thái chung. [Nguồn](https://aqwwiki.wikidot.com/golden-hanzo-void) |
| — | — | Thông số / Availability | in_progress | in_progress | in_progress | BLOCKED_SOURCE. Đã đọc nguồn nhận. Chưa có căn cứ đầy đủ về truy cập hiện thời và điều kiện mở các nguồn nhận. [Nguồn](https://aqwwiki.wikidot.com/golden-hanzo-void) |
| — | — | Thông số / Level | in_progress | in_progress | in_progress | BLOCKED_SOURCE. Cấp trang bị riêng của đúng biến thể chưa có nguồn. [Nguồn](https://aqwwiki.wikidot.com/golden-hanzo-void) |
| — | — | Thông số / Mô tả | complete | complete | complete | VERIFIED. Mô tả tiếng Việt phù hợp mô tả hoặc lore của đúng item. [Nguồn](https://aqwwiki.wikidot.com/golden-hanzo-void) |
| — | — | Boost | not_applicable | not_applicable | in_progress | BLOCKED_SOURCE. Thiếu nguồn khẳng định món này không có boost khi trang bị. Đã mở lại trạng thái. [Nguồn](https://aqwwiki.wikidot.com/golden-hanzo-void) |
| wiki-reviewed-merge | — | Nguyên liệu | in_progress | in_progress | in_progress | VERIFIED_DIRECT_PENDING_TOTAL. Chi phí trực tiếp có nguồn. Dark Crystal Shard ×45, Diamond of Nulgath ×75, Nulgath's Approval ×50, Tainted Gem ×45, Voucher of Nulgath (non-mem) ×1, Gold ×100000. Tổng các nhánh kiếm nguyên liệu và điều kiện vẫn mở. [Nguồn](https://aqwwiki.wikidot.com/nulgath-diamond-shop) |
| wiki-reviewed-merge | — | Hướng dẫn farm | missing | missing | complete | FIXED. Công thức gồm 100.000 Gold. Điểm đến /join evilwarnul được đối chiếu trên Wiki Evil War Nulgath. [Nguồn](https://aqwwiki.wikidot.com/nulgath-diamond-shop) |
| wiki-reviewed-merge | — | Nguyên liệu từng quest | missing | missing | missing | PROVEN_NA. Bước nhận là công thức Merge. Quest kiếm nguyên liệu thuộc tuyến phụ. [Nguồn](https://aqwwiki.wikidot.com/nulgath-diamond-shop) |

### farming · greatblade-of-the-entwined-eclipse

| Route | Quest | Trường | Gói | Trước | Sau | Kết luận |
| --- | --- | --- | --- | --- | --- | --- |
| — | — | Thông số | complete | complete | complete | PENDING. Thông số chung còn các trường cấp, membership, availability hoặc điều kiện nguồn nhận cần chứng cứ. [Nguồn](https://aqwwiki.wikidot.com/greatblade-of-the-entwined-eclipse) |
| — | — | Thông số / Membership | complete | complete | complete | VERIFIED. Tag freeplayer/legend của item chứng thực non-member. Scanner có thể giữ in_progress theo trạng thái chung. [Nguồn](https://aqwwiki.wikidot.com/greatblade-of-the-entwined-eclipse) |
| — | — | Thông số / Rarity | complete | complete | complete | VERIFIED. Wiki ghi nhãn rarity Champion Rarity. Scanner có thể giữ in_progress theo trạng thái chung. [Nguồn](https://aqwwiki.wikidot.com/greatblade-of-the-entwined-eclipse) |
| — | — | Thông số / Availability | in_progress | in_progress | in_progress | BLOCKED_SOURCE. Đã đọc nguồn nhận. Chưa có căn cứ đầy đủ về truy cập hiện thời và điều kiện mở các nguồn nhận. [Nguồn](https://aqwwiki.wikidot.com/greatblade-of-the-entwined-eclipse) |
| — | — | Thông số / Level | complete | complete | complete | VERIFIED. Base Level 95 được ghi rõ. [Nguồn](https://aqwwiki.wikidot.com/greatblade-of-the-entwined-eclipse) |
| — | — | Thông số / Mô tả | complete | complete | complete | VERIFIED. Mô tả tiếng Việt phù hợp mô tả hoặc lore của đúng item. [Nguồn](https://aqwwiki.wikidot.com/greatblade-of-the-entwined-eclipse) |
| — | — | Boost | missing | missing | complete | FIXED. Boost khi trang bị trên đúng trang Wiki và snapshot. damageToAll +51% [Nguồn](https://aqwwiki.wikidot.com/greatblade-of-the-entwined-eclipse) |
| merge-1 | — | Nguyên liệu | in_progress | in_progress | in_progress | VERIFIED_DIRECT_PENDING_TOTAL. Chi phí trực tiếp có nguồn. Blade of the Bound Eclipse ×1, Greatblade of the Solstice Moon ×1, Greatblade of the Midnight Sun ×1, Ecliptic Offering ×100. Tổng các nhánh kiếm nguyên liệu và điều kiện vẫn mở. [Nguồn](https://aqwwiki.wikidot.com/greatblade-of-the-entwined-eclipse) |
| merge-1 | — | Hướng dẫn farm | complete | complete | complete | VERIFIED_DIRECT. Trang item xác nhận nơi đổi trực tiếp. Các nguồn phụ còn cần rà riêng. [Nguồn](https://aqwwiki.wikidot.com/greatblade-of-the-entwined-eclipse) |
| merge-1 | — | Nguyên liệu từng quest | missing | missing | missing | PROVEN_NA. Bước nhận là công thức Merge. Quest kiếm nguyên liệu thuộc tuyến phụ. [Nguồn](https://aqwwiki.wikidot.com/greatblade-of-the-entwined-eclipse) |

### farming · greatblade-of-the-midnight-sun

| Route | Quest | Trường | Gói | Trước | Sau | Kết luận |
| --- | --- | --- | --- | --- | --- | --- |
| — | — | Thông số | complete | complete | complete | PENDING. Thông số chung còn các trường cấp, membership, availability hoặc điều kiện nguồn nhận cần chứng cứ. [Nguồn](https://aqwwiki.wikidot.com/greatblade-of-the-midnight-sun) |
| — | — | Thông số / Membership | complete | complete | complete | VERIFIED. Tag freeplayer/legend của item chứng thực non-member. Scanner có thể giữ in_progress theo trạng thái chung. [Nguồn](https://aqwwiki.wikidot.com/greatblade-of-the-midnight-sun) |
| — | — | Thông số / Rarity | complete | complete | complete | VERIFIED. Wiki ghi nhãn rarity Champion Rarity. Scanner có thể giữ in_progress theo trạng thái chung. [Nguồn](https://aqwwiki.wikidot.com/greatblade-of-the-midnight-sun) |
| — | — | Thông số / Availability | in_progress | in_progress | in_progress | BLOCKED_SOURCE. Đã đọc nguồn nhận. Chưa có căn cứ đầy đủ về truy cập hiện thời và điều kiện mở các nguồn nhận. [Nguồn](https://aqwwiki.wikidot.com/greatblade-of-the-midnight-sun) |
| — | — | Thông số / Level | complete | complete | complete | VERIFIED. Base Level 70 được ghi rõ. [Nguồn](https://aqwwiki.wikidot.com/greatblade-of-the-midnight-sun) |
| — | — | Thông số / Mô tả | complete | complete | complete | VERIFIED. Mô tả tiếng Việt phù hợp mô tả hoặc lore của đúng item. [Nguồn](https://aqwwiki.wikidot.com/greatblade-of-the-midnight-sun) |
| — | — | Boost | missing | missing | complete | FIXED. Boost khi trang bị trên đúng trang Wiki và snapshot. damageToAll +25% [Nguồn](https://aqwwiki.wikidot.com/greatblade-of-the-midnight-sun) |
| merge-1 | — | Nguyên liệu | in_progress | in_progress | in_progress | VERIFIED_DIRECT_PENDING_TOTAL. Chi phí trực tiếp có nguồn. Blade of the Burning Sun ×1, Sliver of Sunlight ×100. Tổng các nhánh kiếm nguyên liệu và điều kiện vẫn mở. [Nguồn](https://aqwwiki.wikidot.com/greatblade-of-the-midnight-sun) |
| merge-1 | — | Hướng dẫn farm | complete | complete | complete | VERIFIED_DIRECT. Trang item xác nhận nơi đổi trực tiếp. Các nguồn phụ còn cần rà riêng. [Nguồn](https://aqwwiki.wikidot.com/greatblade-of-the-midnight-sun) |
| merge-1 | — | Nguyên liệu từng quest | missing | missing | missing | PROVEN_NA. Bước nhận là công thức Merge. Quest kiếm nguyên liệu thuộc tuyến phụ. [Nguồn](https://aqwwiki.wikidot.com/greatblade-of-the-midnight-sun) |

### farming · greatblade-of-the-solstice-moon

| Route | Quest | Trường | Gói | Trước | Sau | Kết luận |
| --- | --- | --- | --- | --- | --- | --- |
| — | — | Thông số | complete | complete | complete | PENDING. Thông số chung còn các trường cấp, membership, availability hoặc điều kiện nguồn nhận cần chứng cứ. [Nguồn](https://aqwwiki.wikidot.com/greatblade-of-the-solstice-moon) |
| — | — | Thông số / Membership | complete | complete | complete | VERIFIED. Tag freeplayer/legend của item chứng thực non-member. Scanner có thể giữ in_progress theo trạng thái chung. [Nguồn](https://aqwwiki.wikidot.com/greatblade-of-the-solstice-moon) |
| — | — | Thông số / Rarity | complete | complete | complete | VERIFIED. Wiki ghi nhãn rarity Champion Rarity. Scanner có thể giữ in_progress theo trạng thái chung. [Nguồn](https://aqwwiki.wikidot.com/greatblade-of-the-solstice-moon) |
| — | — | Thông số / Availability | in_progress | in_progress | in_progress | BLOCKED_SOURCE. Đã đọc nguồn nhận. Chưa có căn cứ đầy đủ về truy cập hiện thời và điều kiện mở các nguồn nhận. [Nguồn](https://aqwwiki.wikidot.com/greatblade-of-the-solstice-moon) |
| — | — | Thông số / Level | complete | complete | complete | VERIFIED. Base Level 70 được ghi rõ. [Nguồn](https://aqwwiki.wikidot.com/greatblade-of-the-solstice-moon) |
| — | — | Thông số / Mô tả | complete | complete | complete | VERIFIED. Mô tả tiếng Việt phù hợp mô tả hoặc lore của đúng item. [Nguồn](https://aqwwiki.wikidot.com/greatblade-of-the-solstice-moon) |
| — | — | Boost | missing | missing | complete | FIXED. Boost khi trang bị trên đúng trang Wiki và snapshot. damageToAll +25% [Nguồn](https://aqwwiki.wikidot.com/greatblade-of-the-solstice-moon) |
| merge-1 | — | Nguyên liệu | in_progress | in_progress | in_progress | VERIFIED_DIRECT_PENDING_TOTAL. Chi phí trực tiếp có nguồn. Blade of the Glowing Moon ×1, Sliver of Moonlight ×100. Tổng các nhánh kiếm nguyên liệu và điều kiện vẫn mở. [Nguồn](https://aqwwiki.wikidot.com/greatblade-of-the-solstice-moon) |
| merge-1 | — | Hướng dẫn farm | complete | complete | complete | VERIFIED_DIRECT. Trang item xác nhận nơi đổi trực tiếp. Các nguồn phụ còn cần rà riêng. [Nguồn](https://aqwwiki.wikidot.com/greatblade-of-the-solstice-moon) |
| merge-1 | — | Nguyên liệu từng quest | missing | missing | missing | PROVEN_NA. Bước nhận là công thức Merge. Quest kiếm nguyên liệu thuộc tuyến phụ. [Nguồn](https://aqwwiki.wikidot.com/greatblade-of-the-solstice-moon) |

### farming · head-of-the-legion-beast

| Route | Quest | Trường | Gói | Trước | Sau | Kết luận |
| --- | --- | --- | --- | --- | --- | --- |
| — | — | Thông số | in_progress | in_progress | in_progress | PENDING. Thông số chung còn các trường cấp, membership, availability hoặc điều kiện nguồn nhận cần chứng cứ. [Nguồn](https://aqwwiki.wikidot.com/head-of-the-legion-beast) |
| — | — | Thông số / Membership | in_progress | in_progress | in_progress | BLOCKED_SOURCE. Thiếu nhãn membership rõ ràng để xác nhận điều kiện của item. [Nguồn](https://aqwwiki.wikidot.com/head-of-the-legion-beast) |
| — | — | Thông số / Rarity | complete | complete | complete | VERIFIED. Wiki ghi nhãn rarity Champion Rarity. Scanner có thể giữ in_progress theo trạng thái chung. [Nguồn](https://aqwwiki.wikidot.com/head-of-the-legion-beast) |
| — | — | Thông số / Availability | in_progress | in_progress | in_progress | BLOCKED_SOURCE. Đã đọc nguồn nhận. Chưa có căn cứ đầy đủ về truy cập hiện thời và điều kiện mở các nguồn nhận. [Nguồn](https://aqwwiki.wikidot.com/head-of-the-legion-beast) |
| — | — | Thông số / Level | in_progress | in_progress | in_progress | BLOCKED_SOURCE. Cấp trang bị riêng của đúng biến thể chưa có nguồn. [Nguồn](https://aqwwiki.wikidot.com/head-of-the-legion-beast) |
| — | — | Thông số / Mô tả | complete | complete | complete | VERIFIED. Mô tả tiếng Việt phù hợp mô tả hoặc lore của đúng item. [Nguồn](https://aqwwiki.wikidot.com/head-of-the-legion-beast) |
| — | — | Boost | missing | missing | complete | FIXED. Boost khi trang bị trên đúng trang Wiki và snapshot. damageToTagged +40% Human/Undead, damageToTagged +30% Dragon, gold +30%, experience +30%, reputation +30%, classPoints +30% [Nguồn](https://aqwwiki.wikidot.com/head-of-the-legion-beast) |
| merge-1 | — | Nguyên liệu | in_progress | in_progress | in_progress | VERIFIED_DIRECT_PENDING_TOTAL. Chi phí trực tiếp có nguồn. Penance (Misc) ×30, Indulgence ×30, Legion Token ×15000, Beast Soul ×15, Helms of the Seven Circles ×1. Tổng các nhánh kiếm nguyên liệu và điều kiện vẫn mở. [Nguồn](https://aqwwiki.wikidot.com/head-of-the-legion-beast) |
| merge-1 | — | Hướng dẫn farm | complete | complete | complete | VERIFIED_DIRECT. Trang item xác nhận nơi đổi trực tiếp. Các nguồn phụ còn cần rà riêng. [Nguồn](https://aqwwiki.wikidot.com/head-of-the-legion-beast) |
| merge-1 | — | Nguyên liệu từng quest | missing | missing | missing | PROVEN_NA. Bước nhận là công thức Merge. Quest kiếm nguyên liệu thuộc tuyến phụ. [Nguồn](https://aqwwiki.wikidot.com/head-of-the-legion-beast) |

### farming · headless-pumpkin

| Route | Quest | Trường | Gói | Trước | Sau | Kết luận |
| --- | --- | --- | --- | --- | --- | --- |
| — | — | Thông số | in_progress | in_progress | in_progress | PENDING. Thông số chung còn các trường cấp, membership, availability hoặc điều kiện nguồn nhận cần chứng cứ. [Nguồn](https://aqwwiki.wikidot.com/headless-pumpkin) |
| — | — | Thông số / Membership | in_progress | in_progress | in_progress | VERIFIED. Tag freeplayer/legend của item chứng thực non-member. Scanner có thể giữ in_progress theo trạng thái chung. [Nguồn](https://aqwwiki.wikidot.com/headless-pumpkin) |
| — | — | Thông số / Rarity | in_progress | in_progress | in_progress | VERIFIED. Wiki ghi nhãn rarity Seasonal Rarity. Scanner có thể giữ in_progress theo trạng thái chung. [Nguồn](https://aqwwiki.wikidot.com/headless-pumpkin) |
| — | — | Thông số / Availability | in_progress | in_progress | in_progress | VERIFIED_CATEGORY. Wiki xác nhận phân loại seasonal. Lịch mở sự kiện hiện tại vẫn cần kiểm với đồ seasonal. [Nguồn](https://aqwwiki.wikidot.com/headless-pumpkin) |
| — | — | Thông số / Level | in_progress | in_progress | in_progress | BLOCKED_SOURCE. Cấp trang bị riêng của đúng biến thể chưa có nguồn. [Nguồn](https://aqwwiki.wikidot.com/headless-pumpkin) |
| — | — | Thông số / Mô tả | complete | complete | complete | VERIFIED. Mô tả tiếng Việt phù hợp mô tả hoặc lore của đúng item. [Nguồn](https://aqwwiki.wikidot.com/headless-pumpkin) |
| — | — | Boost | missing | missing | complete | FIXED. Boost khi trang bị trên đúng trang Wiki và snapshot. damageToTagged +40% Elemental [Nguồn](https://aqwwiki.wikidot.com/headless-pumpkin) |
| wiki-location | — | Nguyên liệu | in_progress | in_progress | in_progress | VERIFIED_DIRECT_PENDING_TOTAL. Chi phí trực tiếp có nguồn. Gold Voucher 500k ×2, Goredon's Zard Sauce ×90, Harvest Golem Parfait ×45, Ultra Turdrakogiblet ×25, Wretched Rider Meat ×45, Overgourd Seed ×65. Tổng các nhánh kiếm nguyên liệu và điều kiện vẫn mở. [Nguồn](https://aqwwiki.wikidot.com/headless-pumpkin) |
| wiki-location | — | Hướng dẫn farm | complete | complete | complete | VERIFIED_DIRECT. Trang item xác nhận nơi đổi trực tiếp. Các nguồn phụ còn cần rà riêng. [Nguồn](https://aqwwiki.wikidot.com/headless-pumpkin) |
| wiki-location | — | Nguyên liệu từng quest | missing | missing | missing | PROVEN_NA. Bước nhận là công thức Merge. Quest kiếm nguyên liệu thuộc tuyến phụ. [Nguồn](https://aqwwiki.wikidot.com/headless-pumpkin) |

### farming · headless-pumpkin-blade

| Route | Quest | Trường | Gói | Trước | Sau | Kết luận |
| --- | --- | --- | --- | --- | --- | --- |
| — | — | Thông số | in_progress | in_progress | in_progress | PENDING. Thông số chung còn các trường cấp, membership, availability hoặc điều kiện nguồn nhận cần chứng cứ. [Nguồn](https://aqwwiki.wikidot.com/headless-pumpkin-blade) |
| — | — | Thông số / Membership | in_progress | in_progress | in_progress | VERIFIED. Tag freeplayer/legend của item chứng thực non-member. Scanner có thể giữ in_progress theo trạng thái chung. [Nguồn](https://aqwwiki.wikidot.com/headless-pumpkin-blade) |
| — | — | Thông số / Rarity | in_progress | in_progress | in_progress | VERIFIED. Wiki ghi nhãn rarity Seasonal Rarity. Scanner có thể giữ in_progress theo trạng thái chung. [Nguồn](https://aqwwiki.wikidot.com/headless-pumpkin-blade) |
| — | — | Thông số / Availability | in_progress | in_progress | in_progress | VERIFIED_CATEGORY. Wiki xác nhận phân loại seasonal. Lịch mở sự kiện hiện tại vẫn cần kiểm với đồ seasonal. [Nguồn](https://aqwwiki.wikidot.com/headless-pumpkin-blade) |
| — | — | Thông số / Level | in_progress | in_progress | in_progress | BLOCKED_SOURCE. Cấp trang bị riêng của đúng biến thể chưa có nguồn. [Nguồn](https://aqwwiki.wikidot.com/headless-pumpkin-blade) |
| — | — | Thông số / Mô tả | complete | complete | complete | VERIFIED. Mô tả tiếng Việt phù hợp mô tả hoặc lore của đúng item. [Nguồn](https://aqwwiki.wikidot.com/headless-pumpkin-blade) |
| — | — | Boost | missing | missing | complete | FIXED. Boost khi trang bị trên đúng trang Wiki và snapshot. damageToTagged +50% Elemental [Nguồn](https://aqwwiki.wikidot.com/headless-pumpkin-blade) |
| wiki-location | — | Nguyên liệu | in_progress | in_progress | in_progress | VERIFIED_DIRECT_PENDING_TOTAL. Chi phí trực tiếp có nguồn. Gold Voucher 500k ×2, Goredon's Zard Sauce ×90, Harvest Golem Parfait ×45, Ultra Turdrakogiblet ×25, Wretched Rider Meat ×45, Overgourd Seed ×65. Tổng các nhánh kiếm nguyên liệu và điều kiện vẫn mở. [Nguồn](https://aqwwiki.wikidot.com/headless-pumpkin-blade) |
| wiki-location | — | Hướng dẫn farm | complete | complete | complete | VERIFIED_DIRECT. Trang item xác nhận nơi đổi trực tiếp. Các nguồn phụ còn cần rà riêng. [Nguồn](https://aqwwiki.wikidot.com/headless-pumpkin-blade) |
| wiki-location | — | Nguyên liệu từng quest | missing | missing | missing | PROVEN_NA. Bước nhận là công thức Merge. Quest kiếm nguyên liệu thuộc tuyến phụ. [Nguồn](https://aqwwiki.wikidot.com/headless-pumpkin-blade) |

### farming · headless-pumpkin-blades

| Route | Quest | Trường | Gói | Trước | Sau | Kết luận |
| --- | --- | --- | --- | --- | --- | --- |
| — | — | Thông số | in_progress | in_progress | in_progress | PENDING. Thông số chung còn các trường cấp, membership, availability hoặc điều kiện nguồn nhận cần chứng cứ. [Nguồn](https://aqwwiki.wikidot.com/headless-pumpkin-blades) |
| — | — | Thông số / Membership | in_progress | in_progress | in_progress | VERIFIED. Tag freeplayer/legend của item chứng thực non-member. Scanner có thể giữ in_progress theo trạng thái chung. [Nguồn](https://aqwwiki.wikidot.com/headless-pumpkin-blades) |
| — | — | Thông số / Rarity | in_progress | in_progress | in_progress | VERIFIED. Wiki ghi nhãn rarity Seasonal Rarity. Scanner có thể giữ in_progress theo trạng thái chung. [Nguồn](https://aqwwiki.wikidot.com/headless-pumpkin-blades) |
| — | — | Thông số / Availability | in_progress | in_progress | in_progress | VERIFIED_CATEGORY. Wiki xác nhận phân loại seasonal. Lịch mở sự kiện hiện tại vẫn cần kiểm với đồ seasonal. [Nguồn](https://aqwwiki.wikidot.com/headless-pumpkin-blades) |
| — | — | Thông số / Level | in_progress | in_progress | in_progress | BLOCKED_SOURCE. Cấp trang bị riêng của đúng biến thể chưa có nguồn. [Nguồn](https://aqwwiki.wikidot.com/headless-pumpkin-blades) |
| — | — | Thông số / Mô tả | complete | complete | complete | VERIFIED. Mô tả tiếng Việt phù hợp mô tả hoặc lore của đúng item. [Nguồn](https://aqwwiki.wikidot.com/headless-pumpkin-blades) |
| — | — | Boost | missing | missing | complete | FIXED. Boost khi trang bị trên đúng trang Wiki và snapshot. damageToTagged +50% Elemental [Nguồn](https://aqwwiki.wikidot.com/headless-pumpkin-blades) |
| wiki-location | — | Nguyên liệu | in_progress | in_progress | in_progress | VERIFIED_DIRECT_PENDING_TOTAL. Chi phí trực tiếp có nguồn. Gold Voucher 500k ×1, Goredon's Zard Sauce ×20, Harvest Golem Parfait ×10, Ultra Turdrakogiblet ×5, Wretched Rider Meat ×10, Overgourd Seed ×15, Headless Pumpkin Blade ×1. Tổng các nhánh kiếm nguyên liệu và điều kiện vẫn mở. [Nguồn](https://aqwwiki.wikidot.com/headless-pumpkin-blades) |
| wiki-location | — | Hướng dẫn farm | complete | complete | complete | VERIFIED_DIRECT. Trang item xác nhận nơi đổi trực tiếp. Các nguồn phụ còn cần rà riêng. [Nguồn](https://aqwwiki.wikidot.com/headless-pumpkin-blades) |
| wiki-location | — | Nguyên liệu từng quest | missing | missing | missing | PROVEN_NA. Bước nhận là công thức Merge. Quest kiếm nguyên liệu thuộc tuyến phụ. [Nguồn](https://aqwwiki.wikidot.com/headless-pumpkin-blades) |

### farming · helm-of-awe

| Route | Quest | Trường | Gói | Trước | Sau | Kết luận |
| --- | --- | --- | --- | --- | --- | --- |
| — | — | Thông số | in_progress | in_progress | in_progress | PENDING. Thông số chung còn các trường cấp, membership, availability hoặc điều kiện nguồn nhận cần chứng cứ. [Nguồn](https://aqwwiki.wikidot.com/helm-of-awe) |
| — | — | Thông số / Membership | in_progress | in_progress | in_progress | VERIFIED. Tag freeplayer/legend của item chứng thực non-member. Scanner có thể giữ in_progress theo trạng thái chung. [Nguồn](https://aqwwiki.wikidot.com/helm-of-awe) |
| — | — | Thông số / Rarity | in_progress | in_progress | in_progress | VERIFIED. Wiki ghi nhãn rarity Awesome Rarity. Scanner có thể giữ in_progress theo trạng thái chung. [Nguồn](https://aqwwiki.wikidot.com/helm-of-awe) |
| — | — | Thông số / Availability | in_progress | in_progress | in_progress | BLOCKED_SOURCE. Đã đọc nguồn nhận. Chưa có căn cứ đầy đủ về truy cập hiện thời và điều kiện mở các nguồn nhận. [Nguồn](https://aqwwiki.wikidot.com/helm-of-awe) |
| — | — | Thông số / Level | in_progress | in_progress | in_progress | BLOCKED_SOURCE. Cấp trang bị riêng của đúng biến thể chưa có nguồn. [Nguồn](https://aqwwiki.wikidot.com/helm-of-awe) |
| — | — | Thông số / Mô tả | complete | complete | complete | VERIFIED. Mô tả tiếng Việt phù hợp mô tả hoặc lore của đúng item. [Nguồn](https://aqwwiki.wikidot.com/helm-of-awe) |
| — | — | Boost | missing | missing | complete | FIXED. Boost khi trang bị trên đúng trang Wiki và snapshot. gold +25%, experience +25%, reputation +25%, classPoints +25% [Nguồn](https://aqwwiki.wikidot.com/helm-of-awe) |
| merge-1 | — | Nguyên liệu | in_progress | in_progress | in_progress | VERIFIED_DIRECT_PENDING_TOTAL. Chi phí trực tiếp có nguồn. Helm Relic ×1. Tổng các nhánh kiếm nguyên liệu và điều kiện vẫn mở. [Nguồn](https://aqwwiki.wikidot.com/helm-of-awe) |
| merge-1 | — | Hướng dẫn farm | complete | complete | complete | VERIFIED_DIRECT. Trang item xác nhận nơi đổi trực tiếp. Các nguồn phụ còn cần rà riêng. [Nguồn](https://aqwwiki.wikidot.com/helm-of-awe) |
| merge-1 | — | Nguyên liệu từng quest | missing | missing | missing | PROVEN_NA. Bước nhận là công thức Merge. Quest kiếm nguyên liệu thuộc tuyến phụ. [Nguồn](https://aqwwiki.wikidot.com/helm-of-awe) |

### farming · hollowborn-alignment-aspects

| Route | Quest | Trường | Gói | Trước | Sau | Kết luận |
| --- | --- | --- | --- | --- | --- | --- |
| — | — | Thông số | in_progress | in_progress | in_progress | PENDING. Thông số chung còn các trường cấp, membership, availability hoặc điều kiện nguồn nhận cần chứng cứ. [Nguồn](https://aqwwiki.wikidot.com/hollowborn-alignment-aspects) |
| — | — | Thông số / Membership | in_progress | in_progress | in_progress | VERIFIED. Tag freeplayer/legend của item chứng thực non-member. Scanner có thể giữ in_progress theo trạng thái chung. [Nguồn](https://aqwwiki.wikidot.com/hollowborn-alignment-aspects) |
| — | — | Thông số / Rarity | in_progress | in_progress | in_progress | VERIFIED. Wiki ghi nhãn rarity Champion Rarity. Scanner có thể giữ in_progress theo trạng thái chung. [Nguồn](https://aqwwiki.wikidot.com/hollowborn-alignment-aspects) |
| — | — | Thông số / Availability | in_progress | in_progress | in_progress | BLOCKED_SOURCE. Đã đọc nguồn nhận. Chưa có căn cứ đầy đủ về truy cập hiện thời và điều kiện mở các nguồn nhận. [Nguồn](https://aqwwiki.wikidot.com/hollowborn-alignment-aspects) |
| — | — | Thông số / Level | in_progress | in_progress | in_progress | BLOCKED_SOURCE. Quest nhận yêu cầu cấp 95. Cấp trang bị riêng vẫn chưa có nguồn. [Nguồn](https://aqwwiki.wikidot.com/lae-s-quests) |
| — | — | Thông số / Mô tả | missing | missing | complete | FIXED. Mô tả tiếng Việt phù hợp mô tả hoặc lore của đúng item. [Nguồn](https://aqwwiki.wikidot.com/hollowborn-alignment-aspects) |
| — | — | Boost | missing | missing | complete | FIXED. Boost khi trang bị trên đúng trang Wiki và snapshot. gold +25% [Nguồn](https://aqwwiki.wikidot.com/hollowborn-alignment-aspects) |
| wiki-location | — | Nguyên liệu | in_progress | in_progress | in_progress | VERIFIED_DIRECT_PENDING_TOTAL. Chi phí trực tiếp có nguồn. Chaos War Medal ×1000, Drakath Pet ×1, Chaorrupted Usurper ×1, Fragments of the Lords A ×1, Fragments of the Lords B ×1, Trace of Chaos ×13. Tổng các nhánh kiếm nguyên liệu và điều kiện vẫn mở. [Nguồn](https://aqwwiki.wikidot.com/lae-s-quests) |
| wiki-location | — | Hướng dẫn farm | complete | complete | complete | VERIFIED_DIRECT. Quest nhận trực tiếp Shadows of Disdain, đường mở và cách phát thưởng. Các nguồn phụ còn cần rà riêng. [Nguồn](https://aqwwiki.wikidot.com/lae-s-quests) |
| wiki-location | reviewed-acquire | Nguyên liệu từng quest | complete | complete | complete | PENDING. Quest phụ có dữ liệu trong registry. Cần đối chiếu từng drop, gate và điều kiện nhận theo panel riêng. [Nguồn](https://aqwwiki.wikidot.com/hollowborn-alignment-aspects) |
| wiki-location | lae-s-quests:now-we-re-talking | Nguyên liệu từng quest | complete | complete | complete | PENDING. Quest phụ có dữ liệu trong registry. Cần đối chiếu từng drop, gate và điều kiện nhận theo panel riêng. [Nguồn](https://aqwwiki.wikidot.com/lae-s-quests) |
| wiki-location | lae-s-quests:stirring-discord | Nguyên liệu từng quest | complete | complete | complete | PENDING. Quest phụ có dữ liệu trong registry. Cần đối chiếu từng drop, gate và điều kiện nhận theo panel riêng. [Nguồn](https://aqwwiki.wikidot.com/lae-s-quests) |
| wiki-location | lae-s-quests:in-the-beasts-shadow | Nguyên liệu từng quest | complete | complete | complete | PENDING. Quest phụ có dữ liệu trong registry. Cần đối chiếu từng drop, gate và điều kiện nhận theo panel riêng. [Nguồn](https://aqwwiki.wikidot.com/lae-s-quests) |
| wiki-location | lae-s-quests:unique-quarry | Nguyên liệu từng quest | complete | complete | complete | PENDING. Quest phụ có dữ liệu trong registry. Cần đối chiếu từng drop, gate và điều kiện nhận theo panel riêng. [Nguồn](https://aqwwiki.wikidot.com/lae-s-quests) |
| wiki-location | lae-s-quests:wavering-illusions | Nguyên liệu từng quest | complete | complete | complete | PENDING. Quest phụ có dữ liệu trong registry. Cần đối chiếu từng drop, gate và điều kiện nhận theo panel riêng. [Nguồn](https://aqwwiki.wikidot.com/lae-s-quests) |
| wiki-location | hero-s-quests:eternal-drakath-set | Nguyên liệu từng quest | complete | complete | complete | PENDING. Quest phụ có dữ liệu trong registry. Cần đối chiếu từng drop, gate và điều kiện nhận theo panel riêng. [Nguồn](https://aqwwiki.wikidot.com/hero-s-quests) |
| wiki-location | lae-s-quests:shadows-of-disdain | Nguyên liệu từng quest | complete | complete | complete | VERIFIED. Chi phí lượt Shadows of Disdain. Chaos War Medal ×1000, Drakath Pet ×1, Chaorrupted Usurper ×1, Fragments of the Lords A ×1, Fragments of the Lords B ×1, Trace of Chaos ×13. Phần thưởng theo kiểu fixedRewards. [Nguồn](https://aqwwiki.wikidot.com/lae-s-quests) |

### farming · hollowborn-dragonslayer-s-blade

| Route | Quest | Trường | Gói | Trước | Sau | Kết luận |
| --- | --- | --- | --- | --- | --- | --- |
| — | — | Thông số | in_progress | in_progress | in_progress | PENDING. Thông số chung còn các trường cấp, membership, availability hoặc điều kiện nguồn nhận cần chứng cứ. [Nguồn](https://aqwwiki.wikidot.com/hollowborn-dragonslayer-s-blade) |
| — | — | Thông số / Membership | in_progress | in_progress | in_progress | VERIFIED. Tag freeplayer/legend của item chứng thực non-member. Scanner có thể giữ in_progress theo trạng thái chung. [Nguồn](https://aqwwiki.wikidot.com/hollowborn-dragonslayer-s-blade) |
| — | — | Thông số / Rarity | in_progress | in_progress | in_progress | VERIFIED. Wiki ghi nhãn rarity Awesome Rarity. Scanner có thể giữ in_progress theo trạng thái chung. [Nguồn](https://aqwwiki.wikidot.com/hollowborn-dragonslayer-s-blade) |
| — | — | Thông số / Availability | in_progress | in_progress | in_progress | BLOCKED_SOURCE. Đã đọc nguồn nhận. Chưa có căn cứ đầy đủ về truy cập hiện thời và điều kiện mở các nguồn nhận. [Nguồn](https://aqwwiki.wikidot.com/hollowborn-dragonslayer-s-blade) |
| — | — | Thông số / Level | in_progress | in_progress | in_progress | BLOCKED_SOURCE. Cấp trang bị riêng của đúng biến thể chưa có nguồn. [Nguồn](https://aqwwiki.wikidot.com/hollowborn-dragonslayer-s-blade) |
| — | — | Thông số / Mô tả | complete | complete | complete | VERIFIED. Mô tả tiếng Việt phù hợp mô tả hoặc lore của đúng item. [Nguồn](https://aqwwiki.wikidot.com/hollowborn-dragonslayer-s-blade) |
| — | — | Boost | missing | missing | complete | FIXED. Boost khi trang bị trên đúng trang Wiki và snapshot. damageToTagged +60% Dragon [Nguồn](https://aqwwiki.wikidot.com/hollowborn-dragonslayer-s-blade) |
| wiki-location | — | Nguyên liệu | in_progress | in_progress | in_progress | VERIFIED_DIRECT_PENDING_TOTAL. Chi phí trực tiếp có nguồn. Hollow Soul (Misc) ×200, Bone Dust ×1000. Tổng các nhánh kiếm nguyên liệu và điều kiện vẫn mở. [Nguồn](https://aqwwiki.wikidot.com/hollowborn-dragonslayer-s-blade) |
| wiki-location | — | Hướng dẫn farm | complete | complete | complete | VERIFIED_DIRECT. Trang item xác nhận nơi đổi trực tiếp. Các nguồn phụ còn cần rà riêng. [Nguồn](https://aqwwiki.wikidot.com/hollowborn-dragonslayer-s-blade) |
| wiki-location | — | Nguyên liệu từng quest | missing | missing | missing | PROVEN_NA. Bước nhận là công thức Merge. Quest kiếm nguyên liệu thuộc tuyến phụ. [Nguồn](https://aqwwiki.wikidot.com/hollowborn-dragonslayer-s-blade) |
