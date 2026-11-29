# BATCH 019 — Khắc phục missing Farm có chứng cứ

**Trạng thái PARTIAL. QA tổng FAIL.** Đối chiếu ngày 29/11/2026.

## Phạm vi và kết quả audit

- 20 ID Farm, 327 khóa gốc. Cả 327 khóa có mặt trước và sau. Audit gốc và audit ngay trước sửa đều có 20 missing, 132 in_progress, 161 complete và 14 not_applicable. Audit sau có 2 missing, 158 in_progress và 167 complete. `batchctl.py compare 019` ghi 36 khóa đổi trạng thái và 14 khóa phát sinh trong cùng 20 ID. [Audit trước](audits/batch-019-current-before/scan/coverage.json) · [Audit sau](audits/batch-019-after/coverage-all.json) · [Sổ bằng chứng 341 khóa](BATCH-019-evidence.csv)
- Trong 20 khóa missing ban đầu, cả hai Boost có nguồn chuyển complete. Mười hai khóa nguyên liệu có giá mỗi lượt, bốn khóa availability có nguồn Wiki về shop, và 16 khóa này chuyển in_progress. Hai khóa còn được scanner ghi missing có chứng cứ N/A tại bước giao dịch Merge của Gemstone và Golden Blade. Cả hai giữ riêng các quest cung cấp nguyên liệu hoặc tuyến Quest thay thế.
- Sáu Boost có nguồn dương tính. 14 nhãn `none` được mở lại do thiếu nguồn khẳng định không có boost. Đã rà tag Membership và nhãn Rarity của cả 20 snapshot. Các trạng thái `complete` cho mô tả hay nguyên liệu là kết quả kiểm tra cấu trúc. Sổ bằng chứng nêu riêng các trường còn cần nguồn hoặc chưa kiểm tra nội dung.
- Gói Batch 019 cung cấp prompt, quy tắc chung, manifest, chính sách, báo cáo gốc, 327 dòng target cùng guide và seed. Farming Item Guide dòng 212 có Golden Inquisitor và dòng 970–1008 có Gold Exalted Paladin. Class Guide và seed P0 không cung cấp chứng cứ mới cho 20 item. Generator đã có overlay Batch 019 và snapshot kèm SHA-256 ở HEAD `f1297aa`. Đầu ra lúc bắt đầu vẫn chưa chạy qua overlay này.

## Tuyến nhận và vật liệu

- **Fortitude + Hubris.** Quest Dual Wielding đổi Fortitude, Hubris và các drop của hai Aspect. Boost +25% đối với Undead và Human lấy từ ghi chú trang item. [Trang item](https://aqwwiki.wikidot.com/fortitude-hubris) · [Inanitas’ Quests](https://aqwwiki.wikidot.com/inanitas-quests)
- **Gemstone of Nulgath.** Dwobo đổi 100 Dwobo Coin và 50.000 Gold, pet yêu cầu membership. NPC nói cần hoàn thành quest của Valencia trước khi farm coin. Trang Dwobo’s Quests chuyển hướng lặp và chưa có snapshot xác minh từng lượt, nên tổng farm từ đầu còn mở. [Trang item](https://aqwwiki.wikidot.com/gemstone-of-nulgath) · [Dwobo’s Shop](https://aqwwiki.wikidot.com/dwobo-s-shop) · [Dwobo](https://aqwwiki.wikidot.com/dwobo) · [Dwobo’s Quests](https://aqwwiki.wikidot.com/dwobo-s-quests)
- **Mười hai món Golden/Gilded Inquisitor.** Inquisitor Inquiry ở Shadowfall cho phe Evil, nộp 7 Inquisitor Contract từ hai monster tại Citadel. Một lần mỗi ngày cho một trong 12 món. Số lượt cho một món riêng để mở. [Gravelyn’s Quests](https://aqwwiki.wikidot.com/gravelyn-s-quests)
- **Bốn món Goddess of War.** Tính chi phí theo công thức Ultra Speaker Merge và sản lượng 5 Malgor Insignia mỗi lượt tuần. Armor 55 Insignia/11 lượt, Blades 35/7, Cloak 10/2, Prestige Cloak 45/9. Your Hero là điều kiện mở map cùng Level 90. Tổng từ đầu theo graph tránh cộng lại Dragon’s Tear sau khi đã mở rộng recipe. Các nhánh Loyal Spirit Orb của Armor, Blades và Prestige Cloak còn mở. [Ultra Speaker Merge](https://aqwwiki.wikidot.com/ultra-speaker-merge) · [Ultra Speaker](https://aqwwiki.wikidot.com/ultra-speaker) · [Vohu’s Quests](https://aqwwiki.wikidot.com/vohu-s-quests)
- **Gold Exalted Paladin.** Rank 5 TreasureHunter, 16 Ancient Alloy và một Silver Exalted Paladin. Đối chiếu Ancient Alloys và boost +20% sát thương lên Undead, +15% Gold. [Trang item](https://aqwwiki.wikidot.com/gold-exalted-paladin) · [Shop](https://aqwwiki.wikidot.com/paladin-treasurehunter) · [Jill’Ette’s Quests](https://aqwwiki.wikidot.com/jill-ette-s-quests)
- **Golden Blade of Fate (Sword).** Hai tuyến. Chuỗi Mysterious Stranger có 11 quest, kết thúc bằng Stranger Found ×1 ở Yulgar’s Inn. Giao dịch đổi ngược dùng một Dual Golden Blade of Fate đang có, với Golden 8th Birthday Candle để vào map. Đã sửa kiểu node của recipe để generator kiểm tra được và dùng đúng hai quest một lần đã ghi trong Wiki. [Quest](https://aqwwiki.wikidot.com/mysterious-stranger-s-quests) · [Trang item](https://aqwwiki.wikidot.com/golden-blade-of-fate-sword) · [Shop](https://aqwwiki.wikidot.com/yulgar-s-dual-wield-drop-off) · [Map](https://aqwwiki.wikidot.com/nostalgia-quest)

## Ảnh và QA

- 20/20 ảnh local đã kiểm tra SHA-256, URL ảnh xuất hiện trong snapshot Wiki đúng item, credit/approval hiện hành và giải mã lại thành PNG bằng `sips`. Dùng registry phê duyệt hiện có. [Kết quả ảnh](../../artifacts/qa/batch-019/assets.json) · [Asset Usage Guidelines](https://www.aq.com/lore/guides/assetusageguidelines)
- Generator Farm V2 ban đầu dừng vì node vật liệu đổi ngược thiếu `kind`. Sau khi chuẩn hóa node, generator chạy thành công. Đối chiếu JSON chỉ thấy 20 item đúng batch, một quest registry cập nhật và 11 quest registry thêm. Đã đưa đúng hai file generated đó vào repo. [Log generator](../../artifacts/qa/batch-019/generator-retry.log)
- Targeted trên repo đạt 34/34, gồm 4 test Batch 019. Bản sao trước đó thiếu một fixture LR không theo dõi bằng git. Chạy trên repo có fixture xác nhận test đó đạt. Lint và `git diff --check` đạt. [Targeted](../../artifacts/qa/batch-019/targeted-checkout.log) · [Lint](../../artifacts/qa/batch-019/lint.log)
- TypeScript đạt ở thời điểm bắt đầu. Lần giữa có 13 lỗi thuộc Thaluneth khi cập nhật ngoài phạm vi batch đang xuất hiện trong checkout. TypeScript chạy lại trên repo đạt. Chromium và WebKit đã thử dùng binary local nhưng không khởi chạy được trong môi trường này. QA trình duyệt chưa chạy đến trang. [TypeScript ban đầu](../../artifacts/qa/batch-019/typecheck.log) · [TypeScript lần giữa](../../artifacts/qa/batch-019/typecheck-final.log) · [TypeScript chạy lại](../../artifacts/qa/batch-019/typecheck-recheck.log) · [Browser](../../artifacts/qa/batch-019/browser-current.log)

- Production build cô lập thoát mã 0, sinh 1.161 tuyến và HTML 404. Cả 20 tuyến detail có HTML prerender. Hai file Farm đã đưa vào repo trùng từng byte với đầu ra build. Chỉ cập nhật overlay, hai file generated Farm, test và bằng chứng Batch 019 trong checkout. [Log build](../../artifacts/qa/batch-019/build.log) · [Prerender](../../artifacts/qa/batch-019/prerender-smoke.log)

## Việc còn lại

- Cần nguồn cho 14 Boost âm tính, Base Level, availability trong client, bản dịch mô tả và các nhánh nguyên liệu chưa xác minh nêu theo khóa. Cần nguồn trực tiếp cho quest Dwobo và QA trình duyệt vào trang.
- Manifest ghi Batch 020 là mục kế tiếp. Phiên này kết thúc ở 019.

## Trạng thái theo ID

| ID | Kết luận | Số khóa gốc | Audit sau | Ảnh |
|---|---|---:|---|---|
| `fortitude-hubris` | PARTIAL | 23 | 0 missing, 6 in_progress, 17 complete, 0 not_applicable, 0 UNOBSERVED | Ảnh đã đối chiếu |
| `gemstone-of-nulgath` | PARTIAL | 10 | 1 missing, 7 in_progress, 2 complete, 0 not_applicable, 0 UNOBSERVED | Ảnh đã đối chiếu |
| `gilded-inquisitor-s-female-morph` | PARTIAL | 10 | 0 missing, 9 in_progress, 1 complete, 0 not_applicable, 0 UNOBSERVED | Ảnh đã đối chiếu |
| `gilded-inquisitor-s-male-morph` | PARTIAL | 10 | 0 missing, 9 in_progress, 1 complete, 0 not_applicable, 0 UNOBSERVED | Ảnh đã đối chiếu |
| `goddess-of-war` | PARTIAL | 40 | 0 missing, 6 in_progress, 34 complete, 0 not_applicable, 0 UNOBSERVED | Ảnh đã đối chiếu |
| `goddess-of-war-blades` | PARTIAL | 37 | 0 missing, 6 in_progress, 31 complete, 0 not_applicable, 0 UNOBSERVED | Ảnh đã đối chiếu |
| `goddess-of-war-cloak` | PARTIAL | 32 | 0 missing, 6 in_progress, 26 complete, 0 not_applicable, 0 UNOBSERVED | Ảnh đã đối chiếu |
| `goddess-of-war-prestige-cloak` | PARTIAL | 39 | 0 missing, 6 in_progress, 33 complete, 0 not_applicable, 0 UNOBSERVED | Ảnh đã đối chiếu |
| `gold-exalted-paladin` | PARTIAL | 16 | 0 missing, 6 in_progress, 10 complete, 0 not_applicable, 0 UNOBSERVED | Ảnh đã đối chiếu |
| `golden-blade-of-fate-sword` | PARTIAL | 10 | 1 missing, 7 in_progress, 2 complete, 0 not_applicable, 0 UNOBSERVED | Ảnh đã đối chiếu |
| `golden-inquisitor-of-shadowfall` | PARTIAL | 10 | 0 missing, 9 in_progress, 1 complete, 0 not_applicable, 0 UNOBSERVED | Ảnh đã đối chiếu |
| `golden-inquisitor-s-back-blade` | PARTIAL | 10 | 0 missing, 9 in_progress, 1 complete, 0 not_applicable, 0 UNOBSERVED | Ảnh đã đối chiếu |
| `golden-inquisitor-s-back-blade-wrap` | PARTIAL | 10 | 0 missing, 9 in_progress, 1 complete, 0 not_applicable, 0 UNOBSERVED | Ảnh đã đối chiếu |
| `golden-inquisitor-s-blade` | PARTIAL | 10 | 0 missing, 9 in_progress, 1 complete, 0 not_applicable, 0 UNOBSERVED | Ảnh đã đối chiếu |
| `golden-inquisitor-s-crested-helm` | PARTIAL | 10 | 0 missing, 9 in_progress, 1 complete, 0 not_applicable, 0 UNOBSERVED | Ảnh đã đối chiếu |
| `golden-inquisitor-s-hair` | PARTIAL | 10 | 0 missing, 9 in_progress, 1 complete, 0 not_applicable, 0 UNOBSERVED | Ảnh đã đối chiếu |
| `golden-inquisitor-s-helm` | PARTIAL | 10 | 0 missing, 9 in_progress, 1 complete, 0 not_applicable, 0 UNOBSERVED | Ảnh đã đối chiếu |
| `golden-inquisitor-s-locks` | PARTIAL | 10 | 0 missing, 9 in_progress, 1 complete, 0 not_applicable, 0 UNOBSERVED | Ảnh đã đối chiếu |
| `golden-inquisitor-s-spear` | PARTIAL | 10 | 0 missing, 9 in_progress, 1 complete, 0 not_applicable, 0 UNOBSERVED | Ảnh đã đối chiếu |
| `golden-inquisitor-s-wrap` | PARTIAL | 10 | 0 missing, 9 in_progress, 1 complete, 0 not_applicable, 0 UNOBSERVED | Ảnh đã đối chiếu |

## Các khóa trước và sau

### fortitude-hubris

| Route | Quest | Trường | Gói → Trước → Sau | Kết luận |
|---|---|---|---|---|
| — | — | Thông số | in_progress → in_progress → in_progress | CHỜ ĐỐI CHIẾU |
| — | — | Thông số / Membership | in_progress → in_progress → in_progress | CÓ NGUỒN |
| — | — | Thông số / Rarity | in_progress → in_progress → in_progress | CÓ NGUỒN |
| — | — | Thông số / Availability | in_progress → in_progress → in_progress | THIẾU NGUỒN |
| — | — | Thông số / Level | in_progress → in_progress → in_progress | THIẾU NGUỒN |
| — | — | Thông số / Mô tả | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| — | — | Boost | missing → missing → complete | CÓ NGUỒN |
| wiki-location | — | Nguyên liệu | in_progress → in_progress → in_progress | CÓ DỮ LIỆU TUYẾN |
| wiki-location | — | Hướng dẫn farm | complete → complete → complete | CÓ NGUỒN TUYẾN NHẬN |
| wiki-location | reviewed-acquire | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| wiki-location | inanitas-quests:qualifying-quest | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| wiki-location | inanitas-quests:rest-for-the-not-very-wicked | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| wiki-location | inanitas-quests:pisces-pieces | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| wiki-location | inanitas-quests:be-ebil | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| wiki-location | inanitas-quests:eternal-never-ending-darkness-and-death-lance | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| wiki-location | inanitas-quests:it-takes-a-special-brand-of-glory | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| wiki-location | inanitas-quests:1st-trial | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| wiki-location | inanitas-quests:2nd-trial | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| wiki-location | inanitas-quests:3rd-trial | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| wiki-location | inanitas-quests:4th-trial | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| wiki-location | inanitas-quests:hubris | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| wiki-location | inanitas-quests:fortitude | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| wiki-location | inanitas-quests:dual-wielding | Nguyên liệu từng quest | complete → complete → complete | CÓ NGUỒN NGUYÊN LIỆU QUEST |

### gemstone-of-nulgath

| Route | Quest | Trường | Gói → Trước → Sau | Kết luận |
|---|---|---|---|---|
| — | — | Thông số | in_progress → in_progress → in_progress | CHỜ ĐỐI CHIẾU |
| — | — | Thông số / Membership | in_progress → in_progress → in_progress | CÓ NGUỒN |
| — | — | Thông số / Rarity | in_progress → in_progress → in_progress | CÓ NGUỒN |
| — | — | Thông số / Availability | in_progress → in_progress → in_progress | THIẾU NGUỒN |
| — | — | Thông số / Level | in_progress → in_progress → in_progress | THIẾU NGUỒN |
| — | — | Thông số / Mô tả | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| — | — | Boost | not_applicable → not_applicable → in_progress | THIẾU NGUỒN |
| wiki-location | — | Nguyên liệu | in_progress → in_progress → in_progress | CÓ NGUỒN GIÁ ĐỔI |
| wiki-location | — | Hướng dẫn farm | complete → complete → complete | CÓ NGUỒN TUYẾN NHẬN |
| wiki-location | — | Nguyên liệu từng quest | missing → missing → missing | N/A CÓ NGUỒN |

### gilded-inquisitor-s-female-morph

| Route | Quest | Trường | Gói → Trước → Sau | Kết luận |
|---|---|---|---|---|
| — | — | Thông số | in_progress → in_progress → in_progress | CHỜ ĐỐI CHIẾU |
| — | — | Thông số / Membership | in_progress → in_progress → in_progress | CÓ NGUỒN |
| — | — | Thông số / Rarity | in_progress → in_progress → in_progress | CÓ NGUỒN |
| — | — | Thông số / Availability | in_progress → in_progress → in_progress | THIẾU NGUỒN |
| — | — | Thông số / Level | in_progress → in_progress → in_progress | THIẾU NGUỒN |
| — | — | Thông số / Mô tả | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| — | — | Boost | not_applicable → not_applicable → in_progress | THIẾU NGUỒN |
| wiki-location | — | Nguyên liệu | missing → missing → in_progress | CÓ NGUỒN MỖI LƯỢT |
| wiki-location | — | Hướng dẫn farm | in_progress → in_progress → in_progress | CÓ NGUỒN TUYẾN NHẬN |
| wiki-location | gravelyn-s-quests:inquisitor-inquiry | Nguyên liệu từng quest | in_progress → in_progress → in_progress | CÓ NGUỒN NGUYÊN LIỆU QUEST |

### gilded-inquisitor-s-male-morph

| Route | Quest | Trường | Gói → Trước → Sau | Kết luận |
|---|---|---|---|---|
| — | — | Thông số | in_progress → in_progress → in_progress | CHỜ ĐỐI CHIẾU |
| — | — | Thông số / Membership | in_progress → in_progress → in_progress | CÓ NGUỒN |
| — | — | Thông số / Rarity | in_progress → in_progress → in_progress | CÓ NGUỒN |
| — | — | Thông số / Availability | in_progress → in_progress → in_progress | THIẾU NGUỒN |
| — | — | Thông số / Level | in_progress → in_progress → in_progress | THIẾU NGUỒN |
| — | — | Thông số / Mô tả | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| — | — | Boost | not_applicable → not_applicable → in_progress | THIẾU NGUỒN |
| wiki-location | — | Nguyên liệu | missing → missing → in_progress | CÓ NGUỒN MỖI LƯỢT |
| wiki-location | — | Hướng dẫn farm | in_progress → in_progress → in_progress | CÓ NGUỒN TUYẾN NHẬN |
| wiki-location | gravelyn-s-quests:inquisitor-inquiry | Nguyên liệu từng quest | in_progress → in_progress → in_progress | CÓ NGUỒN NGUYÊN LIỆU QUEST |

### goddess-of-war

| Route | Quest | Trường | Gói → Trước → Sau | Kết luận |
|---|---|---|---|---|
| — | — | Thông số | in_progress → in_progress → in_progress | CHỜ ĐỐI CHIẾU |
| — | — | Thông số / Membership | in_progress → in_progress → in_progress | CÓ NGUỒN |
| — | — | Thông số / Rarity | in_progress → in_progress → in_progress | CÓ NGUỒN |
| — | — | Thông số / Availability | missing → missing → in_progress | CÓ NGUỒN WIKI |
| — | — | Thông số / Level | in_progress → in_progress → in_progress | THIẾU NGUỒN |
| — | — | Thông số / Mô tả | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| — | — | Boost | in_progress → in_progress → complete | CÓ NGUỒN |
| ultra-route-goddess-of-war | — | Nguyên liệu | in_progress → in_progress → in_progress | CÓ DỮ LIỆU TUYẾN |
| ultra-route-goddess-of-war | — | Hướng dẫn farm | complete → complete → complete | CÓ NGUỒN TUYẾN NHẬN |
| ultra-route-goddess-of-war | ingredient-war-blade-of-courage | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war | ingredient-war-blade-of-power | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war | ingredient-war-blade-of-speed | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war | ingredient-war-blade-of-strength | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war | ingredient-war-blade-of-wisdom | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war | ingredient-goddess-of-war-blades | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war | ingredient-goddess-of-war-cloak | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war | ingredient-goddess-of-war-prestige-cloak | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war | weekly | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war | acquire | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war | tara-s-quests:lies-in-peace | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war | tara-s-quests:there-was-an-attempt | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war | tara-s-quests:scared-straight | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war | tara-s-quests:making-waves | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war | tara-s-quests:in-circles | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war | tara-s-quests:nameless-remnants | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war | tara-s-quests:dreams-unborn | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war | tara-s-quests:innocent-crafts | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war | tara-s-quests:cold-bedrock | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war | tara-s-quests:rippling-heartbeat | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war | tara-s-quests:stunted-growth | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war | tara-s-quests:tossing-and-turning | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war | tara-s-quests:dark-intruder | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war | tara-s-quests:doggy-paddle | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war | tara-s-quests:amethyst-memories | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war | tara-s-quests:crawling-darkness | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war | tara-s-quests:raised-veins | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war | tara-s-quests:in-the-eye | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war | tara-s-quests:cognitive-dissonance | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war | tara-s-quests:your-hero | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war | vohu-s-quests:malgor-the-first-speaker | Nguyên liệu từng quest | complete → complete → complete | CÓ NGUỒN NGUYÊN LIỆU QUEST |

### goddess-of-war-blades

| Route | Quest | Trường | Gói → Trước → Sau | Kết luận |
|---|---|---|---|---|
| — | — | Thông số | in_progress → in_progress → in_progress | CHỜ ĐỐI CHIẾU |
| — | — | Thông số / Membership | in_progress → in_progress → in_progress | CÓ NGUỒN |
| — | — | Thông số / Rarity | in_progress → in_progress → in_progress | CÓ NGUỒN |
| — | — | Thông số / Availability | missing → missing → in_progress | CÓ NGUỒN WIKI |
| — | — | Thông số / Level | in_progress → in_progress → in_progress | THIẾU NGUỒN |
| — | — | Thông số / Mô tả | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| — | — | Boost | in_progress → in_progress → complete | CÓ NGUỒN |
| ultra-route-goddess-of-war-blades | — | Nguyên liệu | in_progress → in_progress → in_progress | CÓ DỮ LIỆU TUYẾN |
| ultra-route-goddess-of-war-blades | — | Hướng dẫn farm | complete → complete → complete | CÓ NGUỒN TUYẾN NHẬN |
| ultra-route-goddess-of-war-blades | ingredient-war-blade-of-courage | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war-blades | ingredient-war-blade-of-power | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war-blades | ingredient-war-blade-of-speed | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war-blades | ingredient-war-blade-of-strength | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war-blades | ingredient-war-blade-of-wisdom | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war-blades | weekly | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war-blades | acquire | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war-blades | tara-s-quests:lies-in-peace | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war-blades | tara-s-quests:there-was-an-attempt | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war-blades | tara-s-quests:scared-straight | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war-blades | tara-s-quests:making-waves | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war-blades | tara-s-quests:in-circles | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war-blades | tara-s-quests:nameless-remnants | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war-blades | tara-s-quests:dreams-unborn | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war-blades | tara-s-quests:innocent-crafts | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war-blades | tara-s-quests:cold-bedrock | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war-blades | tara-s-quests:rippling-heartbeat | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war-blades | tara-s-quests:stunted-growth | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war-blades | tara-s-quests:tossing-and-turning | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war-blades | tara-s-quests:dark-intruder | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war-blades | tara-s-quests:doggy-paddle | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war-blades | tara-s-quests:amethyst-memories | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war-blades | tara-s-quests:crawling-darkness | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war-blades | tara-s-quests:raised-veins | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war-blades | tara-s-quests:in-the-eye | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war-blades | tara-s-quests:cognitive-dissonance | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war-blades | tara-s-quests:your-hero | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war-blades | vohu-s-quests:malgor-the-first-speaker | Nguyên liệu từng quest | complete → complete → complete | CÓ NGUỒN NGUYÊN LIỆU QUEST |

### goddess-of-war-cloak

| Route | Quest | Trường | Gói → Trước → Sau | Kết luận |
|---|---|---|---|---|
| — | — | Thông số | in_progress → in_progress → in_progress | CHỜ ĐỐI CHIẾU |
| — | — | Thông số / Membership | in_progress → in_progress → in_progress | CÓ NGUỒN |
| — | — | Thông số / Rarity | in_progress → in_progress → in_progress | CÓ NGUỒN |
| — | — | Thông số / Availability | missing → missing → in_progress | CÓ NGUỒN WIKI |
| — | — | Thông số / Level | in_progress → in_progress → in_progress | THIẾU NGUỒN |
| — | — | Thông số / Mô tả | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| — | — | Boost | in_progress → in_progress → complete | CÓ NGUỒN |
| ultra-route-goddess-of-war-cloak | — | Nguyên liệu | in_progress → in_progress → in_progress | CÓ DỮ LIỆU TUYẾN |
| ultra-route-goddess-of-war-cloak | — | Hướng dẫn farm | complete → complete → complete | CÓ NGUỒN TUYẾN NHẬN |
| ultra-route-goddess-of-war-cloak | weekly | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war-cloak | acquire | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war-cloak | tara-s-quests:lies-in-peace | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war-cloak | tara-s-quests:there-was-an-attempt | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war-cloak | tara-s-quests:scared-straight | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war-cloak | tara-s-quests:making-waves | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war-cloak | tara-s-quests:in-circles | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war-cloak | tara-s-quests:nameless-remnants | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war-cloak | tara-s-quests:dreams-unborn | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war-cloak | tara-s-quests:innocent-crafts | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war-cloak | tara-s-quests:cold-bedrock | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war-cloak | tara-s-quests:rippling-heartbeat | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war-cloak | tara-s-quests:stunted-growth | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war-cloak | tara-s-quests:tossing-and-turning | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war-cloak | tara-s-quests:dark-intruder | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war-cloak | tara-s-quests:doggy-paddle | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war-cloak | tara-s-quests:amethyst-memories | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war-cloak | tara-s-quests:crawling-darkness | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war-cloak | tara-s-quests:raised-veins | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war-cloak | tara-s-quests:in-the-eye | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war-cloak | tara-s-quests:cognitive-dissonance | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war-cloak | tara-s-quests:your-hero | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war-cloak | vohu-s-quests:malgor-the-first-speaker | Nguyên liệu từng quest | complete → complete → complete | CÓ NGUỒN NGUYÊN LIỆU QUEST |

### goddess-of-war-prestige-cloak

| Route | Quest | Trường | Gói → Trước → Sau | Kết luận |
|---|---|---|---|---|
| — | — | Thông số | in_progress → in_progress → in_progress | CHỜ ĐỐI CHIẾU |
| — | — | Thông số / Membership | in_progress → in_progress → in_progress | CÓ NGUỒN |
| — | — | Thông số / Rarity | in_progress → in_progress → in_progress | CÓ NGUỒN |
| — | — | Thông số / Availability | missing → missing → in_progress | CÓ NGUỒN WIKI |
| — | — | Thông số / Level | in_progress → in_progress → in_progress | THIẾU NGUỒN |
| — | — | Thông số / Mô tả | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| — | — | Boost | in_progress → in_progress → complete | CÓ NGUỒN |
| ultra-route-goddess-of-war-prestige-cloak | — | Nguyên liệu | in_progress → in_progress → in_progress | CÓ DỮ LIỆU TUYẾN |
| ultra-route-goddess-of-war-prestige-cloak | — | Hướng dẫn farm | complete → complete → complete | CÓ NGUỒN TUYẾN NHẬN |
| ultra-route-goddess-of-war-prestige-cloak | ingredient-war-blade-of-courage | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war-prestige-cloak | ingredient-war-blade-of-power | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war-prestige-cloak | ingredient-war-blade-of-speed | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war-prestige-cloak | ingredient-war-blade-of-strength | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war-prestige-cloak | ingredient-war-blade-of-wisdom | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war-prestige-cloak | ingredient-goddess-of-war-blades | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war-prestige-cloak | ingredient-goddess-of-war-cloak | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war-prestige-cloak | weekly | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war-prestige-cloak | acquire | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war-prestige-cloak | tara-s-quests:lies-in-peace | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war-prestige-cloak | tara-s-quests:there-was-an-attempt | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war-prestige-cloak | tara-s-quests:scared-straight | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war-prestige-cloak | tara-s-quests:making-waves | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war-prestige-cloak | tara-s-quests:in-circles | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war-prestige-cloak | tara-s-quests:nameless-remnants | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war-prestige-cloak | tara-s-quests:dreams-unborn | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war-prestige-cloak | tara-s-quests:innocent-crafts | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war-prestige-cloak | tara-s-quests:cold-bedrock | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war-prestige-cloak | tara-s-quests:rippling-heartbeat | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war-prestige-cloak | tara-s-quests:stunted-growth | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war-prestige-cloak | tara-s-quests:tossing-and-turning | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war-prestige-cloak | tara-s-quests:dark-intruder | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war-prestige-cloak | tara-s-quests:doggy-paddle | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war-prestige-cloak | tara-s-quests:amethyst-memories | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war-prestige-cloak | tara-s-quests:crawling-darkness | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war-prestige-cloak | tara-s-quests:raised-veins | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war-prestige-cloak | tara-s-quests:in-the-eye | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war-prestige-cloak | tara-s-quests:cognitive-dissonance | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war-prestige-cloak | tara-s-quests:your-hero | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| ultra-route-goddess-of-war-prestige-cloak | vohu-s-quests:malgor-the-first-speaker | Nguyên liệu từng quest | complete → complete → complete | CÓ NGUỒN NGUYÊN LIỆU QUEST |

### gold-exalted-paladin

| Route | Quest | Trường | Gói → Trước → Sau | Kết luận |
|---|---|---|---|---|
| — | — | Thông số | in_progress → in_progress → in_progress | CHỜ ĐỐI CHIẾU |
| — | — | Thông số / Membership | in_progress → in_progress → in_progress | CÓ NGUỒN |
| — | — | Thông số / Rarity | in_progress → in_progress → in_progress | CÓ NGUỒN |
| — | — | Thông số / Availability | in_progress → in_progress → in_progress | THIẾU NGUỒN |
| — | — | Thông số / Level | in_progress → in_progress → in_progress | THIẾU NGUỒN |
| — | — | Thông số / Mô tả | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| — | — | Boost | missing → missing → complete | CÓ NGUỒN |
| wiki-location | — | Nguyên liệu | in_progress → in_progress → in_progress | CÓ DỮ LIỆU TUYẾN |
| wiki-location | — | Hướng dẫn farm | complete → complete → complete | CÓ NGUỒN TUYẾN NHẬN |
| wiki-location | jill-ette-s-quests:surely-it-starts-and-ends-here | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| wiki-location | jill-ette-s-quests:the-first-scroll | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| wiki-location | jill-ette-s-quests:the-second-scroll | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| wiki-location | jill-ette-s-quests:the-third-scroll | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| wiki-location | jill-ette-s-quests:the-fourth-scroll | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| wiki-location | jill-ette-s-quests:the-fifth-scroll | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| wiki-location | jill-ette-s-quests:the-final-scroll | Nguyên liệu từng quest | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| wiki-location | jill-ette-s-quests:ancient-alloys | Nguyên liệu từng quest | NEW → UNOBSERVED → complete | CÓ NGUỒN NGUYÊN LIỆU QUEST |

### golden-blade-of-fate-sword

| Route | Quest | Trường | Gói → Trước → Sau | Kết luận |
|---|---|---|---|---|
| — | — | Thông số | in_progress → in_progress → in_progress | CHỜ ĐỐI CHIẾU |
| — | — | Thông số / Membership | in_progress → in_progress → in_progress | CÓ NGUỒN |
| — | — | Thông số / Rarity | in_progress → in_progress → in_progress | CÓ NGUỒN |
| — | — | Thông số / Availability | in_progress → in_progress → in_progress | THIẾU NGUỒN |
| — | — | Thông số / Level | in_progress → in_progress → in_progress | THIẾU NGUỒN |
| — | — | Thông số / Mô tả | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| — | — | Boost | not_applicable → not_applicable → in_progress | THIẾU NGUỒN |
| wiki-location | — | Nguyên liệu | in_progress → in_progress → in_progress | CÓ DỮ LIỆU TUYẾN |
| wiki-location | — | Hướng dẫn farm | complete → complete → complete | CÓ NGUỒN TUYẾN NHẬN |
| wiki-location | — | Nguyên liệu từng quest | missing → missing → missing | N/A CÓ NGUỒN |
| mysterious-stranger-quest | — | Nguyên liệu | NEW → UNOBSERVED → complete | CÓ DỮ LIỆU TUYẾN |
| mysterious-stranger-quest | — | Hướng dẫn farm | NEW → UNOBSERVED → complete | CÓ NGUỒN TUYẾN NHẬN |
| mysterious-stranger-quest | mysterious-stranger-s-quests:the-lost-teacher | Nguyên liệu từng quest | NEW → UNOBSERVED → complete | CÓ NGUỒN NGUYÊN LIỆU QUEST |
| mysterious-stranger-quest | mysterious-stranger-s-quests:big-gold-coins | Nguyên liệu từng quest | NEW → UNOBSERVED → complete | CÓ NGUỒN NGUYÊN LIỆU QUEST |
| mysterious-stranger-quest | mysterious-stranger-s-quests:light-as-a-feather | Nguyên liệu từng quest | NEW → UNOBSERVED → complete | CÓ NGUỒN NGUYÊN LIỆU QUEST |
| mysterious-stranger-quest | mysterious-stranger-s-quests:shard-shard-shard | Nguyên liệu từng quest | NEW → UNOBSERVED → complete | CÓ NGUỒN NGUYÊN LIỆU QUEST |
| mysterious-stranger-quest | mysterious-stranger-s-quests:white-scales-light-scales | Nguyên liệu từng quest | NEW → UNOBSERVED → complete | CÓ NGUỒN NGUYÊN LIỆU QUEST |
| mysterious-stranger-quest | mysterious-stranger-s-quests:the-stench-of-defeat | Nguyên liệu từng quest | NEW → UNOBSERVED → complete | CÓ NGUỒN NGUYÊN LIỆU QUEST |
| mysterious-stranger-quest | mysterious-stranger-s-quests:if-you-can-t-stand-the-heat | Nguyên liệu từng quest | NEW → UNOBSERVED → complete | CÓ NGUỒN NGUYÊN LIỆU QUEST |
| mysterious-stranger-quest | mysterious-stranger-s-quests:the-depths-of-despair | Nguyên liệu từng quest | NEW → UNOBSERVED → complete | CÓ NGUỒN NGUYÊN LIỆU QUEST |
| mysterious-stranger-quest | mysterious-stranger-s-quests:all-things-green-and-small | Nguyên liệu từng quest | NEW → UNOBSERVED → complete | CÓ NGUỒN NGUYÊN LIỆU QUEST |
| mysterious-stranger-quest | mysterious-stranger-s-quests:doom-or-redemption | Nguyên liệu từng quest | NEW → UNOBSERVED → complete | CÓ NGUỒN NGUYÊN LIỆU QUEST |
| mysterious-stranger-quest | mysterious-stranger-s-quests:the-mysterious-reward | Nguyên liệu từng quest | NEW → UNOBSERVED → complete | CÓ NGUỒN NGUYÊN LIỆU QUEST |

### golden-inquisitor-of-shadowfall

| Route | Quest | Trường | Gói → Trước → Sau | Kết luận |
|---|---|---|---|---|
| — | — | Thông số | in_progress → in_progress → in_progress | CHỜ ĐỐI CHIẾU |
| — | — | Thông số / Membership | in_progress → in_progress → in_progress | CÓ NGUỒN |
| — | — | Thông số / Rarity | in_progress → in_progress → in_progress | CÓ NGUỒN |
| — | — | Thông số / Availability | in_progress → in_progress → in_progress | THIẾU NGUỒN |
| — | — | Thông số / Level | in_progress → in_progress → in_progress | THIẾU NGUỒN |
| — | — | Thông số / Mô tả | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| — | — | Boost | not_applicable → not_applicable → in_progress | THIẾU NGUỒN |
| wiki-location | — | Nguyên liệu | missing → missing → in_progress | CÓ NGUỒN MỖI LƯỢT |
| wiki-location | — | Hướng dẫn farm | in_progress → in_progress → in_progress | CÓ NGUỒN TUYẾN NHẬN |
| wiki-location | gravelyn-s-quests:inquisitor-inquiry | Nguyên liệu từng quest | in_progress → in_progress → in_progress | CÓ NGUỒN NGUYÊN LIỆU QUEST |

### golden-inquisitor-s-back-blade

| Route | Quest | Trường | Gói → Trước → Sau | Kết luận |
|---|---|---|---|---|
| — | — | Thông số | in_progress → in_progress → in_progress | CHỜ ĐỐI CHIẾU |
| — | — | Thông số / Membership | in_progress → in_progress → in_progress | CÓ NGUỒN |
| — | — | Thông số / Rarity | in_progress → in_progress → in_progress | CÓ NGUỒN |
| — | — | Thông số / Availability | in_progress → in_progress → in_progress | THIẾU NGUỒN |
| — | — | Thông số / Level | in_progress → in_progress → in_progress | THIẾU NGUỒN |
| — | — | Thông số / Mô tả | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| — | — | Boost | not_applicable → not_applicable → in_progress | THIẾU NGUỒN |
| wiki-location | — | Nguyên liệu | missing → missing → in_progress | CÓ NGUỒN MỖI LƯỢT |
| wiki-location | — | Hướng dẫn farm | in_progress → in_progress → in_progress | CÓ NGUỒN TUYẾN NHẬN |
| wiki-location | gravelyn-s-quests:inquisitor-inquiry | Nguyên liệu từng quest | in_progress → in_progress → in_progress | CÓ NGUỒN NGUYÊN LIỆU QUEST |

### golden-inquisitor-s-back-blade-wrap

| Route | Quest | Trường | Gói → Trước → Sau | Kết luận |
|---|---|---|---|---|
| — | — | Thông số | in_progress → in_progress → in_progress | CHỜ ĐỐI CHIẾU |
| — | — | Thông số / Membership | in_progress → in_progress → in_progress | CÓ NGUỒN |
| — | — | Thông số / Rarity | in_progress → in_progress → in_progress | CÓ NGUỒN |
| — | — | Thông số / Availability | in_progress → in_progress → in_progress | THIẾU NGUỒN |
| — | — | Thông số / Level | in_progress → in_progress → in_progress | THIẾU NGUỒN |
| — | — | Thông số / Mô tả | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| — | — | Boost | not_applicable → not_applicable → in_progress | THIẾU NGUỒN |
| wiki-location | — | Nguyên liệu | missing → missing → in_progress | CÓ NGUỒN MỖI LƯỢT |
| wiki-location | — | Hướng dẫn farm | in_progress → in_progress → in_progress | CÓ NGUỒN TUYẾN NHẬN |
| wiki-location | gravelyn-s-quests:inquisitor-inquiry | Nguyên liệu từng quest | in_progress → in_progress → in_progress | CÓ NGUỒN NGUYÊN LIỆU QUEST |

### golden-inquisitor-s-blade

| Route | Quest | Trường | Gói → Trước → Sau | Kết luận |
|---|---|---|---|---|
| — | — | Thông số | in_progress → in_progress → in_progress | CHỜ ĐỐI CHIẾU |
| — | — | Thông số / Membership | in_progress → in_progress → in_progress | CÓ NGUỒN |
| — | — | Thông số / Rarity | in_progress → in_progress → in_progress | CÓ NGUỒN |
| — | — | Thông số / Availability | in_progress → in_progress → in_progress | THIẾU NGUỒN |
| — | — | Thông số / Level | in_progress → in_progress → in_progress | THIẾU NGUỒN |
| — | — | Thông số / Mô tả | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| — | — | Boost | not_applicable → not_applicable → in_progress | THIẾU NGUỒN |
| wiki-location | — | Nguyên liệu | missing → missing → in_progress | CÓ NGUỒN MỖI LƯỢT |
| wiki-location | — | Hướng dẫn farm | in_progress → in_progress → in_progress | CÓ NGUỒN TUYẾN NHẬN |
| wiki-location | gravelyn-s-quests:inquisitor-inquiry | Nguyên liệu từng quest | in_progress → in_progress → in_progress | CÓ NGUỒN NGUYÊN LIỆU QUEST |

### golden-inquisitor-s-crested-helm

| Route | Quest | Trường | Gói → Trước → Sau | Kết luận |
|---|---|---|---|---|
| — | — | Thông số | in_progress → in_progress → in_progress | CHỜ ĐỐI CHIẾU |
| — | — | Thông số / Membership | in_progress → in_progress → in_progress | CÓ NGUỒN |
| — | — | Thông số / Rarity | in_progress → in_progress → in_progress | CÓ NGUỒN |
| — | — | Thông số / Availability | in_progress → in_progress → in_progress | THIẾU NGUỒN |
| — | — | Thông số / Level | in_progress → in_progress → in_progress | THIẾU NGUỒN |
| — | — | Thông số / Mô tả | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| — | — | Boost | not_applicable → not_applicable → in_progress | THIẾU NGUỒN |
| wiki-location | — | Nguyên liệu | missing → missing → in_progress | CÓ NGUỒN MỖI LƯỢT |
| wiki-location | — | Hướng dẫn farm | in_progress → in_progress → in_progress | CÓ NGUỒN TUYẾN NHẬN |
| wiki-location | gravelyn-s-quests:inquisitor-inquiry | Nguyên liệu từng quest | in_progress → in_progress → in_progress | CÓ NGUỒN NGUYÊN LIỆU QUEST |

### golden-inquisitor-s-hair

| Route | Quest | Trường | Gói → Trước → Sau | Kết luận |
|---|---|---|---|---|
| — | — | Thông số | in_progress → in_progress → in_progress | CHỜ ĐỐI CHIẾU |
| — | — | Thông số / Membership | in_progress → in_progress → in_progress | CÓ NGUỒN |
| — | — | Thông số / Rarity | in_progress → in_progress → in_progress | CÓ NGUỒN |
| — | — | Thông số / Availability | in_progress → in_progress → in_progress | THIẾU NGUỒN |
| — | — | Thông số / Level | in_progress → in_progress → in_progress | THIẾU NGUỒN |
| — | — | Thông số / Mô tả | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| — | — | Boost | not_applicable → not_applicable → in_progress | THIẾU NGUỒN |
| wiki-location | — | Nguyên liệu | missing → missing → in_progress | CÓ NGUỒN MỖI LƯỢT |
| wiki-location | — | Hướng dẫn farm | in_progress → in_progress → in_progress | CÓ NGUỒN TUYẾN NHẬN |
| wiki-location | gravelyn-s-quests:inquisitor-inquiry | Nguyên liệu từng quest | in_progress → in_progress → in_progress | CÓ NGUỒN NGUYÊN LIỆU QUEST |

### golden-inquisitor-s-helm

| Route | Quest | Trường | Gói → Trước → Sau | Kết luận |
|---|---|---|---|---|
| — | — | Thông số | in_progress → in_progress → in_progress | CHỜ ĐỐI CHIẾU |
| — | — | Thông số / Membership | in_progress → in_progress → in_progress | CÓ NGUỒN |
| — | — | Thông số / Rarity | in_progress → in_progress → in_progress | CÓ NGUỒN |
| — | — | Thông số / Availability | in_progress → in_progress → in_progress | THIẾU NGUỒN |
| — | — | Thông số / Level | in_progress → in_progress → in_progress | THIẾU NGUỒN |
| — | — | Thông số / Mô tả | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| — | — | Boost | not_applicable → not_applicable → in_progress | THIẾU NGUỒN |
| wiki-location | — | Nguyên liệu | missing → missing → in_progress | CÓ NGUỒN MỖI LƯỢT |
| wiki-location | — | Hướng dẫn farm | in_progress → in_progress → in_progress | CÓ NGUỒN TUYẾN NHẬN |
| wiki-location | gravelyn-s-quests:inquisitor-inquiry | Nguyên liệu từng quest | in_progress → in_progress → in_progress | CÓ NGUỒN NGUYÊN LIỆU QUEST |

### golden-inquisitor-s-locks

| Route | Quest | Trường | Gói → Trước → Sau | Kết luận |
|---|---|---|---|---|
| — | — | Thông số | in_progress → in_progress → in_progress | CHỜ ĐỐI CHIẾU |
| — | — | Thông số / Membership | in_progress → in_progress → in_progress | CÓ NGUỒN |
| — | — | Thông số / Rarity | in_progress → in_progress → in_progress | CÓ NGUỒN |
| — | — | Thông số / Availability | in_progress → in_progress → in_progress | THIẾU NGUỒN |
| — | — | Thông số / Level | in_progress → in_progress → in_progress | THIẾU NGUỒN |
| — | — | Thông số / Mô tả | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| — | — | Boost | not_applicable → not_applicable → in_progress | THIẾU NGUỒN |
| wiki-location | — | Nguyên liệu | missing → missing → in_progress | CÓ NGUỒN MỖI LƯỢT |
| wiki-location | — | Hướng dẫn farm | in_progress → in_progress → in_progress | CÓ NGUỒN TUYẾN NHẬN |
| wiki-location | gravelyn-s-quests:inquisitor-inquiry | Nguyên liệu từng quest | in_progress → in_progress → in_progress | CÓ NGUỒN NGUYÊN LIỆU QUEST |

### golden-inquisitor-s-spear

| Route | Quest | Trường | Gói → Trước → Sau | Kết luận |
|---|---|---|---|---|
| — | — | Thông số | in_progress → in_progress → in_progress | CHỜ ĐỐI CHIẾU |
| — | — | Thông số / Membership | in_progress → in_progress → in_progress | CÓ NGUỒN |
| — | — | Thông số / Rarity | in_progress → in_progress → in_progress | CÓ NGUỒN |
| — | — | Thông số / Availability | in_progress → in_progress → in_progress | THIẾU NGUỒN |
| — | — | Thông số / Level | in_progress → in_progress → in_progress | THIẾU NGUỒN |
| — | — | Thông số / Mô tả | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| — | — | Boost | not_applicable → not_applicable → in_progress | THIẾU NGUỒN |
| wiki-location | — | Nguyên liệu | missing → missing → in_progress | CÓ NGUỒN MỖI LƯỢT |
| wiki-location | — | Hướng dẫn farm | in_progress → in_progress → in_progress | CÓ NGUỒN TUYẾN NHẬN |
| wiki-location | gravelyn-s-quests:inquisitor-inquiry | Nguyên liệu từng quest | in_progress → in_progress → in_progress | CÓ NGUỒN NGUYÊN LIỆU QUEST |

### golden-inquisitor-s-wrap

| Route | Quest | Trường | Gói → Trước → Sau | Kết luận |
|---|---|---|---|---|
| — | — | Thông số | in_progress → in_progress → in_progress | CHỜ ĐỐI CHIẾU |
| — | — | Thông số / Membership | in_progress → in_progress → in_progress | CÓ NGUỒN |
| — | — | Thông số / Rarity | in_progress → in_progress → in_progress | CÓ NGUỒN |
| — | — | Thông số / Availability | in_progress → in_progress → in_progress | THIẾU NGUỒN |
| — | — | Thông số / Level | in_progress → in_progress → in_progress | THIẾU NGUỒN |
| — | — | Thông số / Mô tả | complete → complete → complete | CHỜ ĐỐI CHIẾU |
| — | — | Boost | not_applicable → not_applicable → in_progress | THIẾU NGUỒN |
| wiki-location | — | Nguyên liệu | missing → missing → in_progress | CÓ NGUỒN MỖI LƯỢT |
| wiki-location | — | Hướng dẫn farm | in_progress → in_progress → in_progress | CÓ NGUỒN TUYẾN NHẬN |
| wiki-location | gravelyn-s-quests:inquisitor-inquiry | Nguyên liệu từng quest | in_progress → in_progress → in_progress | CÓ NGUỒN NGUYÊN LIỆU QUEST |

