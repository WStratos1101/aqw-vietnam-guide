# BATCH 012 — PARTIAL

Ngày 29/11/2026, kiểm tra 20 ID Farm và 286 khóa gốc trong checkout `aqw-vietnam-guide` phiên bản 0.2.0. Đã so khớp từng khóa của target với baseline CSV của gói và rà manifest, quy tắc, hướng dẫn Farming và Class, seed nghiên cứu cùng snapshot đúng item. Ba tuyến Merge được bổ sung nguồn trực tiếp trong lượt này. CSV lưu giá trị trước và sau, nguồn, snapshot, ảnh, quyết định và blocker theo khóa. Cột `qa_run_status` ghi QA tổng của lượt này. [Bằng chứng theo trường](BATCH-012-evidence.csv) · [Trường còn mở](BATCH-012-unresolved.csv)

## Audit và phạm vi thay đổi

| Tập 286 khóa gốc | Missing | In progress | Complete | N/A | Unobserved |
| --- | ---: | ---: | ---: | ---: | ---: |
| Baseline gói | 40 | 127 | 113 | 6 | 0 |
| Trước lượt 29/11 | 20 | 132 | 134 | 0 | 0 |
| Sau lượt 29/11 | 19 | 132 | 135 | 0 | 0 |

Hai khóa gốc đổi trạng thái. Rarity của Shadow Dragon Shinobi (Merge) chuyển `missing → in_progress` và cấp 50 của ShadowScythe General (Merge) chuyển `in_progress → complete`. Ba khóa ngoài baseline vẫn thuộc tuyến đổi Hollowborn Oblivion Blade đã có trước lượt này. Registry quest giữ nguyên SHA-256 và 720 trong 723 bản ghi catalog giữ nguyên. [Audit trước](audits/batch-012-nov29-before/scan/coverage-all.json) · [Audit sau](audits/batch-012-nov29-after/coverage-all.json) · [Compare](../../artifacts/qa/batch-012/nov29/compare.log) · [Diff dữ liệu sinh](../../artifacts/qa/batch-012/nov29/generated-diff.json)

- **Legendary Elemental Warrior.** Tại Catalogue of Oddities ở `/join curio`, mua tám Legendary Orb yêu cầu Membership và Rank 10 theo từng faction. Wind Orb giá 6.000.000 Gold. Bảy Orb còn lại giá 4.000.000 Gold mỗi món. Tổng mua từ đầu là 34.000.000 Gold, còn công thức đổi class vẫn là một Orb mỗi loại. Shop cũng được Wiki liệt kê tại Class Hall C và 8-Bit Battleon Town. [Shop bán Orb](https://aqwwiki.wikidot.com/legendary-elemental-capes) · [Shop đổi](https://aqwwiki.wikidot.com/legendary-elemental-class) · [Class](https://aqwwiki.wikidot.com/legendary-elemental-warrior)
- **Shadow Dragon Shinobi (Class) (Merge).** Snapshot đúng biến thể có biểu tượng và tag Seasonal. Shop của Twilly ở `/join blackfridaywar` đổi 300 token trong Black Friday. The 8 Heads of Orochi mở sau Defeat Jaaku, trả 30 token cho 10 Perfect Orochi Scales. Quest Dragon Shinobi Tokens của Twilly trả 10 token cho hai mục quest, mỗi mục 20. Nếu khởi đầu từ 0 và dùng riêng từng nguồn thì cần 10 hoặc 30 lượt. Token từ hai nguồn cộng vào cùng một mốc. Chưa xác nhận giờ mở hay ngày đóng năm 2026 trong game. [Shop](https://aqwwiki.wikidot.com/shadow-dragon-shinobi-merge) · [Ai No Miko](https://aqwwiki.wikidot.com/ai-no-miko-s-quests) · [Twilly](https://aqwwiki.wikidot.com/twilly-s-quests) · [Token](https://aqwwiki.wikidot.com/dragon-shinobi-token)
- **ShadowScythe General (Class) (Merge).** Artix xác nhận cấp 50 mở mục ShadowScythe General của Gravelyn sau phần mở đầu và các quest hằng ngày. Hai quest của Gravelyn dùng một Broken Blade mỗi lượt, nhận lần lượt 2 và 4 Shadow Shield. Quest thứ hai yêu cầu Membership. Sigrid Sunshield ở `/join lightguardwar` có thể rơi Shield với tỷ lệ 3%. Cả quest lẫn drop cấp Shield cho cùng công thức đổi 100 Shield. [Artix](https://www.aq.com/gamedesignnotes/AQW-ClassBalance-PatchNotes-9515) · [Quest](https://aqwwiki.wikidot.com/gravelyn-s-quests) · [Shield](https://aqwwiki.wikidot.com/shadow-shield) · [Shop](https://aqwwiki.wikidot.com/shadowscythe-general-merge)
- Cập nhật `content-sources/farm/source-recovery/batch-012.json`, `scripts/lib/farm-batch012-recovery.mjs` và `src/content/farm/catalog-v2.generated.json`. Tab Hướng dẫn Farm dùng bộ hiển thị theo bước có sẵn cho Merge tĩnh có hướng dẫn nhận đã xác minh và nhiều bước. Áp dụng cho ba hướng dẫn mới và hướng dẫn Hollowborn Vindicator có sẵn trong Batch 012. Bảng nguyên liệu trực tiếp vẫn hiển thị một lần. Đã kiểm tra trên deep link với ba ID vừa sửa. Cập nhật test dữ liệu và tương tác ở `tests/farm-batch-012.test.mjs` và `tests/farm-v2-interactions.test.mjs`. [Log DOM](../../artifacts/qa/batch-012/nov29/dom.log) · [Hồi quy](../../artifacts/qa/batch-012/nov29/final-regression.log)

## Phần còn mở

- 151 khóa gốc còn mở và hai khóa ngoài baseline còn mở. Trong 19 khóa missing gốc, 16 đã có bằng chứng N/A ở bước nhận trực tiếp. Một khóa quest ngoài baseline của reverse Merge cũng có bằng chứng N/A. Scanner chưa đọc `ingredientApplicability`. Lượt này giữ quyết định N/A hiện có và không phát sinh quyết định N/A mới.
- Rarity của Hollowborn Vindicator, Legendary Elemental Warrior và ShadowScythe General (Merge) vẫn thiếu nguồn xác nhận nhãn. Sáu kiểm tra boost còn mở cho Hollowborn Vindicator, Legendary Elemental Warrior, Legion Soul Devourer, Scythe of Scourge, Shadow Dragon Shinobi (Merge) và ShadowScythe General (Merge). Các nguồn đã rà chưa đủ để xác nhận không có boost trang bị.
- Còn các khóa về level, availability hiện hành và nguyên liệu nhánh dưới trong CSV. Wiki cho đúng trang item Shadow Dragon Shinobi (Merge), ShadowScythe General (Merge), Legion Soul Devourer và Scythe of Scourge hết thời gian truy cập trực tiếp qua web tool. Các trang item có snapshot đã đối chiếu SHA-256 và nguồn shop hoặc quest liên quan vẫn truy cập được khi có. Các nguồn lịch sự kiện năm 2026 chưa xác nhận cửa sổ trực tiếp của shop class Shadow Dragon Shinobi.

## QA

- **Đạt** 7/7 test Batch 012, 20/20 ca DOM cho trang Farm và ảnh, `npm run typecheck`, `npm run lint`, `git diff --check` và một lần `npm run build` ở bản sao tạm. Sau khi nối hướng dẫn vào tab Farm, đã chạy lại TypeScript, lint, Vite và prerender thành công, với 1.161 route và trang 404. 20/20 ảnh khớp ID, URL trong snapshot, SHA-256 và kích thước giải mã. Nguồn credit và quyền sử dụng lấy từ hồ sơ artwork hiện có của repo. [Test Batch 012](../../artifacts/qa/batch-012/nov29/targeted-own.log) · [Build](../../artifacts/qa/batch-012/nov29/build.log) · [TypeScript cuối](../../artifacts/qa/batch-012/nov29/final-typecheck.log) · [Prerender cuối](../../artifacts/qa/batch-012/nov29/final-prerender.log) · [Ảnh](../../artifacts/qa/batch-012/nov29/images.json)
- **QA tổng FAIL.** Hồi quy rộng đạt 63/68. Cả năm lỗi tái hiện trên baseline trước sửa. Hai lỗi workflow liên quan kỳ vọng 696 thay vì 723 item và quest Armor of Zular thiếu đăng ký nguồn. Ba lỗi DOM liên quan bộ lọc Unknown Region, số tab ở item khác và số nhóm material lookup. Chromium mặc định thiếu bản binary đúng version. Bản đã cài bị sandbox từ chối Mach service khi khởi động, nên chưa xác minh trên trình duyệt thực. [Baseline workflow](../../artifacts/qa/batch-012/nov29/baseline-workflows.log) · [Baseline tương tác](../../artifacts/qa/batch-012/nov29/baseline-interaction.log) · [Hồi quy](../../artifacts/qa/batch-012/nov29/final-regression.log) · [Chromium](../../artifacts/qa/batch-012/nov29/browser-cached-launch.log)
- Audit dùng AQW Neos coverage-v1 và tracker `batchctl.py` của gói. Checkpoint PARTIAL / FAIL, không attestation toàn batch. Batch tiếp theo trong gói là 013. Lượt này dừng tại 012. [Checkpoint](checkpoints/BATCH-012.json) · [Log](../../artifacts/qa/batch-012/nov29/checkpoint.log)

## Trạng thái theo ID

| ID | Kết luận | Missing | In progress |
| --- | --- | ---: | ---: |
| `hollowborn-oblivion-blade` | PARTIAL | 0 | 9 |
| `hollowborn-vindicator` | PARTIAL | 2 | 5 |
| `infernal-abyss-blade` | PARTIAL | 1 | 5 |
| `infernal-archfiend` | PARTIAL | 1 | 5 |
| `infernal-blade-of-judgement` | PARTIAL | 1 | 5 |
| `infernal-claws-runes` | PARTIAL | 0 | 6 |
| `infernal-flame-horns` | PARTIAL | 0 | 6 |
| `legendary-elemental-warrior` | PARTIAL | 2 | 6 |
| `legion-bonfire-altar` | PARTIAL | 1 | 6 |
| `legion-forge-spawn` | PARTIAL | 1 | 6 |
| `legion-soul-devourer` | PARTIAL | 1 | 7 |
| `necrotic-blade-of-doom` | PARTIAL | 1 | 6 |
| `necrotic-sword-of-the-abyss` | PARTIAL | 1 | 5 |
| `original-drakath-armor` | PARTIAL | 1 | 1 |
| `ouroboros-warlock` | PARTIAL | 1 | 5 |
| `scythe-of-scourge` | PARTIAL | 1 | 7 |
| `shadow-blade-of-despair` | PARTIAL | 1 | 5 |
| `shadow-dragon-shinobi-class-merge` | PARTIAL | 1 | 7 |
| `shadowscythe-general-class-merge` | PARTIAL | 2 | 5 |
| `soul-jacker-of-nulgath` | PARTIAL | 0 | 25 |

## Ma trận trước và sau ngày 29/11

`—` là thành phần trống trong khóa audit. Chi tiết nguồn và giá trị lưu ở CSV. [Ledger](BATCH-012-evidence.csv)

<details>
<summary>286 khóa gốc và 3 khóa tuyến đổi Hollowborn</summary>

| Area | ID | Route ID | Quest ID | Trường | Baseline | Trước 29/11 | Sau 29/11 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| farming | hollowborn-oblivion-blade | — | — | Thông số | in_progress | in_progress | in_progress |
| farming | hollowborn-oblivion-blade | — | — | Thông số / Membership | in_progress | in_progress | in_progress |
| farming | hollowborn-oblivion-blade | — | — | Thông số / Rarity | in_progress | in_progress | in_progress |
| farming | hollowborn-oblivion-blade | — | — | Thông số / Availability | in_progress | in_progress | in_progress |
| farming | hollowborn-oblivion-blade | — | — | Thông số / Level | in_progress | in_progress | in_progress |
| farming | hollowborn-oblivion-blade | — | — | Thông số / Mô tả | complete | complete | complete |
| farming | hollowborn-oblivion-blade | — | — | Boost | missing | complete | complete |
| farming | hollowborn-oblivion-blade | guide-verified-quest-rewards | — | Nguyên liệu | missing | complete | complete |
| farming | hollowborn-oblivion-blade | guide-verified-quest-rewards | — | Hướng dẫn farm | in_progress | in_progress | in_progress |
| farming | hollowborn-oblivion-blade | guide-verified-quest-rewards | lae-s-quests:summoning-and-stuff | Nguyên liệu từng quest | in_progress | in_progress | in_progress |
| farming | hollowborn-oblivion-blade | guide-verified-quest-rewards | lae-s-quests:trading-and-stuff-dual | Nguyên liệu từng quest | in_progress | in_progress | in_progress |
| farming | hollowborn-oblivion-blade | guide-verified-quest-rewards | lae-s-quests:trading-and-stuff-single | Nguyên liệu từng quest | in_progress | in_progress | in_progress |
| farming | hollowborn-vindicator | — | — | Thông số | in_progress | in_progress | in_progress |
| farming | hollowborn-vindicator | — | — | Thông số / Membership | in_progress | in_progress | in_progress |
| farming | hollowborn-vindicator | — | — | Thông số / Rarity | missing | missing | missing |
| farming | hollowborn-vindicator | — | — | Thông số / Availability | in_progress | in_progress | in_progress |
| farming | hollowborn-vindicator | — | — | Thông số / Level | in_progress | complete | complete |
| farming | hollowborn-vindicator | — | — | Thông số / Mô tả | complete | complete | complete |
| farming | hollowborn-vindicator | — | — | Boost | not_applicable | in_progress | in_progress |
| farming | hollowborn-vindicator | wiki-location | — | Nguyên liệu | in_progress | in_progress | in_progress |
| farming | hollowborn-vindicator | wiki-location | — | Hướng dẫn farm | complete | complete | complete |
| farming | hollowborn-vindicator | wiki-location | — | Nguyên liệu từng quest | missing | missing | missing |
| farming | infernal-abyss-blade | — | — | Thông số | in_progress | in_progress | in_progress |
| farming | infernal-abyss-blade | — | — | Thông số / Membership | in_progress | in_progress | in_progress |
| farming | infernal-abyss-blade | — | — | Thông số / Rarity | in_progress | in_progress | in_progress |
| farming | infernal-abyss-blade | — | — | Thông số / Availability | in_progress | in_progress | in_progress |
| farming | infernal-abyss-blade | — | — | Thông số / Level | in_progress | in_progress | in_progress |
| farming | infernal-abyss-blade | — | — | Thông số / Mô tả | complete | complete | complete |
| farming | infernal-abyss-blade | — | — | Boost | missing | complete | complete |
| farming | infernal-abyss-blade | wiki-location | — | Nguyên liệu | missing | missing | missing |
| farming | infernal-abyss-blade | wiki-location | — | Hướng dẫn farm | complete | complete | complete |
| farming | infernal-abyss-blade | wiki-location | fiend-shard-s-quests:feed-the-fiend-shard | Nguyên liệu từng quest | complete | complete | complete |
| farming | infernal-abyss-blade | wiki-location | fiend-shard-s-quests:grow-the-fiend-shard | Nguyên liệu từng quest | complete | complete | complete |
| farming | infernal-abyss-blade | wiki-location | fiend-shard-s-quests:evolve-the-fiend-shard | Nguyên liệu từng quest | complete | complete | complete |
| farming | infernal-abyss-blade | wiki-location | fiend-shard-s-quests:the-fiend-shard-s-demand | Nguyên liệu từng quest | complete | complete | complete |
| farming | infernal-abyss-blade | wiki-location | void-highlord-s-quest:void-highlord-s-challenge | Nguyên liệu từng quest | complete | complete | complete |
| farming | infernal-abyss-blade | wiki-location | fiend-shard-s-quests:the-fiend-shard-s-finale | Nguyên liệu từng quest | complete | complete | complete |
| farming | infernal-archfiend | — | — | Thông số | in_progress | in_progress | in_progress |
| farming | infernal-archfiend | — | — | Thông số / Membership | in_progress | in_progress | in_progress |
| farming | infernal-archfiend | — | — | Thông số / Rarity | in_progress | in_progress | in_progress |
| farming | infernal-archfiend | — | — | Thông số / Availability | in_progress | in_progress | in_progress |
| farming | infernal-archfiend | — | — | Thông số / Level | in_progress | in_progress | in_progress |
| farming | infernal-archfiend | — | — | Thông số / Mô tả | complete | complete | complete |
| farming | infernal-archfiend | — | — | Boost | missing | complete | complete |
| farming | infernal-archfiend | wiki-location | — | Nguyên liệu | missing | missing | missing |
| farming | infernal-archfiend | wiki-location | — | Hướng dẫn farm | complete | complete | complete |
| farming | infernal-archfiend | wiki-location | fiend-shard-s-quests:feed-the-fiend-shard | Nguyên liệu từng quest | complete | complete | complete |
| farming | infernal-archfiend | wiki-location | fiend-shard-s-quests:grow-the-fiend-shard | Nguyên liệu từng quest | complete | complete | complete |
| farming | infernal-archfiend | wiki-location | fiend-shard-s-quests:evolve-the-fiend-shard | Nguyên liệu từng quest | complete | complete | complete |
| farming | infernal-archfiend | wiki-location | fiend-shard-s-quests:the-fiend-shard-s-demand | Nguyên liệu từng quest | complete | complete | complete |
| farming | infernal-archfiend | wiki-location | void-highlord-s-quest:void-highlord-s-challenge | Nguyên liệu từng quest | complete | complete | complete |
| farming | infernal-archfiend | wiki-location | fiend-shard-s-quests:the-fiend-shard-s-finale | Nguyên liệu từng quest | complete | complete | complete |
| farming | infernal-blade-of-judgement | — | — | Thông số | in_progress | in_progress | in_progress |
| farming | infernal-blade-of-judgement | — | — | Thông số / Membership | in_progress | in_progress | in_progress |
| farming | infernal-blade-of-judgement | — | — | Thông số / Rarity | in_progress | in_progress | in_progress |
| farming | infernal-blade-of-judgement | — | — | Thông số / Availability | in_progress | in_progress | in_progress |
| farming | infernal-blade-of-judgement | — | — | Thông số / Level | in_progress | in_progress | in_progress |
| farming | infernal-blade-of-judgement | — | — | Thông số / Mô tả | complete | complete | complete |
| farming | infernal-blade-of-judgement | — | — | Boost | missing | complete | complete |
| farming | infernal-blade-of-judgement | wiki-location | — | Nguyên liệu | missing | missing | missing |
| farming | infernal-blade-of-judgement | wiki-location | — | Hướng dẫn farm | complete | complete | complete |
| farming | infernal-blade-of-judgement | wiki-location | fiend-shard-s-quests:feed-the-fiend-shard | Nguyên liệu từng quest | complete | complete | complete |
| farming | infernal-blade-of-judgement | wiki-location | fiend-shard-s-quests:grow-the-fiend-shard | Nguyên liệu từng quest | complete | complete | complete |
| farming | infernal-blade-of-judgement | wiki-location | fiend-shard-s-quests:evolve-the-fiend-shard | Nguyên liệu từng quest | complete | complete | complete |
| farming | infernal-blade-of-judgement | wiki-location | fiend-shard-s-quests:the-fiend-shard-s-demand | Nguyên liệu từng quest | complete | complete | complete |
| farming | infernal-blade-of-judgement | wiki-location | void-highlord-s-quest:void-highlord-s-challenge | Nguyên liệu từng quest | complete | complete | complete |
| farming | infernal-blade-of-judgement | wiki-location | fiend-shard-s-quests:the-fiend-shard-s-finale | Nguyên liệu từng quest | complete | complete | complete |
| farming | infernal-claws-runes | — | — | Thông số | in_progress | in_progress | in_progress |
| farming | infernal-claws-runes | — | — | Thông số / Membership | in_progress | in_progress | in_progress |
| farming | infernal-claws-runes | — | — | Thông số / Rarity | in_progress | in_progress | in_progress |
| farming | infernal-claws-runes | — | — | Thông số / Availability | missing | in_progress | in_progress |
| farming | infernal-claws-runes | — | — | Thông số / Level | in_progress | in_progress | in_progress |
| farming | infernal-claws-runes | — | — | Thông số / Mô tả | complete | complete | complete |
| farming | infernal-claws-runes | — | — | Boost | missing | complete | complete |
| farming | infernal-claws-runes | ultra-route-infernal-claws-runes | — | Nguyên liệu | in_progress | in_progress | in_progress |
| farming | infernal-claws-runes | ultra-route-infernal-claws-runes | — | Hướng dẫn farm | complete | complete | complete |
| farming | infernal-claws-runes | ultra-route-infernal-claws-runes | ingredient-infernal-flame-claws | Nguyên liệu từng quest | complete | complete | complete |
| farming | infernal-claws-runes | ultra-route-infernal-claws-runes | ingredient-infernal-flame-runes | Nguyên liệu từng quest | complete | complete | complete |
| farming | infernal-claws-runes | ultra-route-infernal-claws-runes | acquire | Nguyên liệu từng quest | complete | complete | complete |
| farming | infernal-claws-runes | ultra-route-infernal-claws-runes | galanoth-s-quests:the-goddess-of-war | Nguyên liệu từng quest | complete | complete | complete |
| farming | infernal-claws-runes | ultra-route-infernal-claws-runes | galanoth-s-quests:colonel-vanguard | Nguyên liệu từng quest | complete | complete | complete |
| farming | infernal-claws-runes | ultra-route-infernal-claws-runes | galanoth-s-quests:in-a-major-way | Nguyên liệu từng quest | complete | complete | complete |
| farming | infernal-claws-runes | ultra-route-infernal-claws-runes | galanoth-s-quests:elemental-backup | Nguyên liệu từng quest | complete | complete | complete |
| farming | infernal-claws-runes | ultra-route-infernal-claws-runes | galanoth-s-quests:the-cavalry-s-here | Nguyên liệu từng quest | complete | complete | complete |
| farming | infernal-claws-runes | ultra-route-infernal-claws-runes | galanoth-s-quests:path-of-flame | Nguyên liệu từng quest | complete | complete | complete |
| farming | infernal-claws-runes | ultra-route-infernal-claws-runes | galanoth-s-quests:the-envoy-of-fire | Nguyên liệu từng quest | complete | complete | complete |
| farming | infernal-claws-runes | ultra-route-infernal-claws-runes | galanoth-s-quests:living-in-shadowflame | Nguyên liệu từng quest | complete | complete | complete |
| farming | infernal-claws-runes | ultra-route-infernal-claws-runes | galanoth-s-quests:elemental-of-surprise | Nguyên liệu từng quest | complete | complete | complete |
| farming | infernal-claws-runes | ultra-route-infernal-claws-runes | galanoth-s-quests:well-that-s-new | Nguyên liệu từng quest | complete | complete | complete |
| farming | infernal-claws-runes | ultra-route-infernal-claws-runes | galanoth-s-quests:thermal-energy | Nguyên liệu từng quest | complete | complete | complete |
| farming | infernal-claws-runes | ultra-route-infernal-claws-runes | galanoth-s-quests:avatar-of-fire | Nguyên liệu từng quest | complete | complete | complete |
| farming | infernal-claws-runes | ultra-route-infernal-claws-runes | galanoth-s-quests:ultra-avatar-tyndarius | Nguyên liệu từng quest | complete | complete | complete |
| farming | infernal-flame-horns | — | — | Thông số | in_progress | in_progress | in_progress |
| farming | infernal-flame-horns | — | — | Thông số / Membership | in_progress | in_progress | in_progress |
| farming | infernal-flame-horns | — | — | Thông số / Rarity | in_progress | in_progress | in_progress |
| farming | infernal-flame-horns | — | — | Thông số / Availability | missing | in_progress | in_progress |
| farming | infernal-flame-horns | — | — | Thông số / Level | in_progress | in_progress | in_progress |
| farming | infernal-flame-horns | — | — | Thông số / Mô tả | complete | complete | complete |
| farming | infernal-flame-horns | — | — | Boost | missing | complete | complete |
| farming | infernal-flame-horns | ultra-route-infernal-flame-horns | — | Nguyên liệu | in_progress | in_progress | in_progress |
| farming | infernal-flame-horns | ultra-route-infernal-flame-horns | — | Hướng dẫn farm | complete | complete | complete |
| farming | infernal-flame-horns | ultra-route-infernal-flame-horns | ingredient-infernal-flame-hood | Nguyên liệu từng quest | complete | complete | complete |
| farming | infernal-flame-horns | ultra-route-infernal-flame-horns | acquire | Nguyên liệu từng quest | complete | complete | complete |
| farming | infernal-flame-horns | ultra-route-infernal-flame-horns | galanoth-s-quests:the-goddess-of-war | Nguyên liệu từng quest | complete | complete | complete |
| farming | infernal-flame-horns | ultra-route-infernal-flame-horns | galanoth-s-quests:colonel-vanguard | Nguyên liệu từng quest | complete | complete | complete |
| farming | infernal-flame-horns | ultra-route-infernal-flame-horns | galanoth-s-quests:in-a-major-way | Nguyên liệu từng quest | complete | complete | complete |
| farming | infernal-flame-horns | ultra-route-infernal-flame-horns | galanoth-s-quests:elemental-backup | Nguyên liệu từng quest | complete | complete | complete |
| farming | infernal-flame-horns | ultra-route-infernal-flame-horns | galanoth-s-quests:the-cavalry-s-here | Nguyên liệu từng quest | complete | complete | complete |
| farming | infernal-flame-horns | ultra-route-infernal-flame-horns | galanoth-s-quests:path-of-flame | Nguyên liệu từng quest | complete | complete | complete |
| farming | infernal-flame-horns | ultra-route-infernal-flame-horns | galanoth-s-quests:the-envoy-of-fire | Nguyên liệu từng quest | complete | complete | complete |
| farming | infernal-flame-horns | ultra-route-infernal-flame-horns | galanoth-s-quests:living-in-shadowflame | Nguyên liệu từng quest | complete | complete | complete |
| farming | infernal-flame-horns | ultra-route-infernal-flame-horns | galanoth-s-quests:elemental-of-surprise | Nguyên liệu từng quest | complete | complete | complete |
| farming | infernal-flame-horns | ultra-route-infernal-flame-horns | galanoth-s-quests:well-that-s-new | Nguyên liệu từng quest | complete | complete | complete |
| farming | infernal-flame-horns | ultra-route-infernal-flame-horns | galanoth-s-quests:thermal-energy | Nguyên liệu từng quest | complete | complete | complete |
| farming | infernal-flame-horns | ultra-route-infernal-flame-horns | galanoth-s-quests:avatar-of-fire | Nguyên liệu từng quest | complete | complete | complete |
| farming | infernal-flame-horns | ultra-route-infernal-flame-horns | galanoth-s-quests:ultra-avatar-tyndarius | Nguyên liệu từng quest | complete | complete | complete |
| farming | legendary-elemental-warrior | — | — | Thông số | in_progress | in_progress | in_progress |
| farming | legendary-elemental-warrior | — | — | Thông số / Membership | in_progress | in_progress | in_progress |
| farming | legendary-elemental-warrior | — | — | Thông số / Rarity | missing | missing | missing |
| farming | legendary-elemental-warrior | — | — | Thông số / Availability | in_progress | in_progress | in_progress |
| farming | legendary-elemental-warrior | — | — | Thông số / Level | in_progress | in_progress | in_progress |
| farming | legendary-elemental-warrior | — | — | Thông số / Mô tả | complete | complete | complete |
| farming | legendary-elemental-warrior | — | — | Boost | not_applicable | in_progress | in_progress |
| farming | legendary-elemental-warrior | wiki-location | — | Nguyên liệu | in_progress | in_progress | in_progress |
| farming | legendary-elemental-warrior | wiki-location | — | Hướng dẫn farm | complete | complete | complete |
| farming | legendary-elemental-warrior | wiki-location | — | Nguyên liệu từng quest | missing | missing | missing |
| farming | legion-bonfire-altar | — | — | Thông số | in_progress | in_progress | in_progress |
| farming | legion-bonfire-altar | — | — | Thông số / Membership | in_progress | in_progress | in_progress |
| farming | legion-bonfire-altar | — | — | Thông số / Rarity | in_progress | in_progress | in_progress |
| farming | legion-bonfire-altar | — | — | Thông số / Availability | in_progress | in_progress | in_progress |
| farming | legion-bonfire-altar | — | — | Thông số / Level | in_progress | in_progress | in_progress |
| farming | legion-bonfire-altar | — | — | Thông số / Mô tả | complete | complete | complete |
| farming | legion-bonfire-altar | — | — | Boost | missing | complete | complete |
| farming | legion-bonfire-altar | wiki-location | — | Nguyên liệu | in_progress | in_progress | in_progress |
| farming | legion-bonfire-altar | wiki-location | — | Hướng dẫn farm | complete | complete | complete |
| farming | legion-bonfire-altar | wiki-location | — | Nguyên liệu từng quest | missing | missing | missing |
| farming | legion-forge-spawn | — | — | Thông số | in_progress | in_progress | in_progress |
| farming | legion-forge-spawn | — | — | Thông số / Membership | in_progress | in_progress | in_progress |
| farming | legion-forge-spawn | — | — | Thông số / Rarity | in_progress | in_progress | in_progress |
| farming | legion-forge-spawn | — | — | Thông số / Availability | in_progress | in_progress | in_progress |
| farming | legion-forge-spawn | — | — | Thông số / Level | in_progress | in_progress | in_progress |
| farming | legion-forge-spawn | — | — | Thông số / Mô tả | complete | complete | complete |
| farming | legion-forge-spawn | — | — | Boost | missing | complete | complete |
| farming | legion-forge-spawn | wiki-location | — | Nguyên liệu | in_progress | in_progress | in_progress |
| farming | legion-forge-spawn | wiki-location | — | Hướng dẫn farm | complete | complete | complete |
| farming | legion-forge-spawn | wiki-location | — | Nguyên liệu từng quest | missing | missing | missing |
| farming | legion-soul-devourer | — | — | Thông số | in_progress | in_progress | in_progress |
| farming | legion-soul-devourer | — | — | Thông số / Membership | in_progress | in_progress | in_progress |
| farming | legion-soul-devourer | — | — | Thông số / Rarity | in_progress | in_progress | in_progress |
| farming | legion-soul-devourer | — | — | Thông số / Availability | in_progress | in_progress | in_progress |
| farming | legion-soul-devourer | — | — | Thông số / Level | in_progress | in_progress | in_progress |
| farming | legion-soul-devourer | — | — | Thông số / Mô tả | complete | complete | complete |
| farming | legion-soul-devourer | — | — | Boost | not_applicable | in_progress | in_progress |
| farming | legion-soul-devourer | wiki-location | — | Nguyên liệu | in_progress | in_progress | in_progress |
| farming | legion-soul-devourer | wiki-location | — | Hướng dẫn farm | missing | complete | complete |
| farming | legion-soul-devourer | wiki-location | — | Nguyên liệu từng quest | missing | missing | missing |
| farming | necrotic-blade-of-doom | — | — | Thông số | in_progress | in_progress | in_progress |
| farming | necrotic-blade-of-doom | — | — | Thông số / Membership | in_progress | in_progress | in_progress |
| farming | necrotic-blade-of-doom | — | — | Thông số / Rarity | in_progress | in_progress | in_progress |
| farming | necrotic-blade-of-doom | — | — | Thông số / Availability | in_progress | in_progress | in_progress |
| farming | necrotic-blade-of-doom | — | — | Thông số / Level | in_progress | in_progress | in_progress |
| farming | necrotic-blade-of-doom | — | — | Thông số / Mô tả | complete | complete | complete |
| farming | necrotic-blade-of-doom | — | — | Boost | missing | complete | complete |
| farming | necrotic-blade-of-doom | wiki-location | — | Nguyên liệu | in_progress | in_progress | in_progress |
| farming | necrotic-blade-of-doom | wiki-location | — | Hướng dẫn farm | complete | complete | complete |
| farming | necrotic-blade-of-doom | wiki-location | — | Nguyên liệu từng quest | missing | missing | missing |
| farming | necrotic-sword-of-the-abyss | — | — | Thông số | in_progress | in_progress | in_progress |
| farming | necrotic-sword-of-the-abyss | — | — | Thông số / Membership | in_progress | in_progress | in_progress |
| farming | necrotic-sword-of-the-abyss | — | — | Thông số / Rarity | in_progress | in_progress | in_progress |
| farming | necrotic-sword-of-the-abyss | — | — | Thông số / Availability | in_progress | in_progress | in_progress |
| farming | necrotic-sword-of-the-abyss | — | — | Thông số / Level | in_progress | complete | complete |
| farming | necrotic-sword-of-the-abyss | — | — | Thông số / Mô tả | complete | complete | complete |
| farming | necrotic-sword-of-the-abyss | — | — | Boost | missing | complete | complete |
| farming | necrotic-sword-of-the-abyss | wiki-location | — | Nguyên liệu | in_progress | in_progress | in_progress |
| farming | necrotic-sword-of-the-abyss | wiki-location | — | Hướng dẫn farm | complete | complete | complete |
| farming | necrotic-sword-of-the-abyss | wiki-location | — | Nguyên liệu từng quest | missing | missing | missing |
| farming | original-drakath-armor | — | — | Thông số | complete | complete | complete |
| farming | original-drakath-armor | — | — | Thông số / Membership | complete | complete | complete |
| farming | original-drakath-armor | — | — | Thông số / Rarity | complete | complete | complete |
| farming | original-drakath-armor | — | — | Thông số / Availability | in_progress | in_progress | in_progress |
| farming | original-drakath-armor | — | — | Thông số / Level | complete | complete | complete |
| farming | original-drakath-armor | — | — | Thông số / Mô tả | complete | complete | complete |
| farming | original-drakath-armor | — | — | Boost | missing | complete | complete |
| farming | original-drakath-armor | shop | — | Nguyên liệu | missing | missing | missing |
| farming | original-drakath-armor | shop | — | Hướng dẫn farm | complete | complete | complete |
| farming | original-drakath-armor | shop | chaos-lord-s-quest:defeat-the-13th-lord-of-chaos | Nguyên liệu từng quest | complete | complete | complete |
| farming | original-drakath-armor | shop | final-showdown-s-quest:the-final-showdown | Nguyên liệu từng quest | complete | complete | complete |
| farming | original-drakath-armor | shop | death-s-dealer-s-quests:arrive-in-the-underworld | Nguyên liệu từng quest | complete | complete | complete |
| farming | original-drakath-armor | shop | death-s-dealer-s-quests:search-for-death-s-lair | Nguyên liệu từng quest | complete | complete | complete |
| farming | original-drakath-armor | shop | death-s-dealer-s-quests:find-your-way-to-death-s-lair | Nguyên liệu từng quest | complete | complete | complete |
| farming | original-drakath-armor | shop | death-s-dealer-s-quests:beat-death | Nguyên liệu từng quest | complete | complete | complete |
| farming | original-drakath-armor | shop | artix-s-quests:reforging-the-blinding-light | Nguyên liệu từng quest | complete | complete | complete |
| farming | original-drakath-armor | shop | artix-s-quests:secret-order-of-undead-slayers | Nguyên liệu từng quest | complete | complete | complete |
| farming | original-drakath-armor | shop | artix-s-quests:essential-essences | Nguyên liệu từng quest | complete | complete | complete |
| farming | original-drakath-armor | shop | artix-s-quests:bust-some-dust | Nguyên liệu từng quest | complete | complete | complete |
| farming | original-drakath-armor | shop | artix-s-quests:a-loyal-follower | Nguyên liệu từng quest | complete | complete | complete |
| farming | original-drakath-armor | shop | artix-s-quests:mine-crafting | Nguyên liệu từng quest | complete | complete | complete |
| farming | original-drakath-armor | shop | artix-s-quests:celestial-copper-enchantment | Nguyên liệu từng quest | complete | complete | complete |
| farming | original-drakath-armor | shop | artix-s-quests:sanctified-silver-enchantment | Nguyên liệu từng quest | complete | complete | complete |
| farming | original-drakath-armor | shop | artix-s-quests:blessed-barium-enchantment | Nguyên liệu từng quest | complete | complete | complete |
| farming | original-drakath-armor | shop | artix-s-quests:celestial-copper-of-destiny | Nguyên liệu từng quest | complete | complete | complete |
| farming | original-drakath-armor | shop | artix-s-quests:basic-weapon-kit-construction | Nguyên liệu từng quest | complete | complete | complete |
| farming | original-drakath-armor | shop | artix-s-quests:advanced-weapon-kit-construction | Nguyên liệu từng quest | complete | complete | complete |
| farming | original-drakath-armor | shop | artix-s-quests:ultimate-weapon-kit-construction | Nguyên liệu từng quest | complete | complete | complete |
| farming | original-drakath-armor | shop | artix-s-quests:finding-fragments-with-blinding-mace | Nguyên liệu từng quest | complete | complete | complete |
| farming | original-drakath-armor | shop | artix-s-quests:finding-fragments-with-blinding-bow | Nguyên liệu từng quest | complete | complete | complete |
| farming | original-drakath-armor | shop | artix-s-quests:finding-fragments-with-blinding-blade | Nguyên liệu từng quest | complete | complete | complete |
| farming | original-drakath-armor | shop | artix-s-quests:the-blinding-light-of-destiny | Nguyên liệu từng quest | complete | complete | complete |
| farming | original-drakath-armor | shop | confrontation-s-quests:build-drakath-s-armor | Nguyên liệu từng quest | complete | complete | complete |
| farming | ouroboros-warlock | — | — | Thông số | in_progress | in_progress | in_progress |
| farming | ouroboros-warlock | — | — | Thông số / Membership | in_progress | in_progress | in_progress |
| farming | ouroboros-warlock | — | — | Thông số / Rarity | in_progress | in_progress | in_progress |
| farming | ouroboros-warlock | — | — | Thông số / Availability | in_progress | in_progress | in_progress |
| farming | ouroboros-warlock | — | — | Thông số / Level | in_progress | complete | complete |
| farming | ouroboros-warlock | — | — | Thông số / Mô tả | complete | complete | complete |
| farming | ouroboros-warlock | — | — | Boost | missing | complete | complete |
| farming | ouroboros-warlock | wiki-location | — | Nguyên liệu | in_progress | in_progress | in_progress |
| farming | ouroboros-warlock | wiki-location | — | Hướng dẫn farm | complete | complete | complete |
| farming | ouroboros-warlock | wiki-location | — | Nguyên liệu từng quest | missing | missing | missing |
| farming | scythe-of-scourge | — | — | Thông số | in_progress | in_progress | in_progress |
| farming | scythe-of-scourge | — | — | Thông số / Membership | in_progress | in_progress | in_progress |
| farming | scythe-of-scourge | — | — | Thông số / Rarity | in_progress | in_progress | in_progress |
| farming | scythe-of-scourge | — | — | Thông số / Availability | in_progress | in_progress | in_progress |
| farming | scythe-of-scourge | — | — | Thông số / Level | in_progress | in_progress | in_progress |
| farming | scythe-of-scourge | — | — | Thông số / Mô tả | complete | complete | complete |
| farming | scythe-of-scourge | — | — | Boost | not_applicable | in_progress | in_progress |
| farming | scythe-of-scourge | wiki-location | — | Nguyên liệu | in_progress | in_progress | in_progress |
| farming | scythe-of-scourge | wiki-location | — | Hướng dẫn farm | missing | complete | complete |
| farming | scythe-of-scourge | wiki-location | — | Nguyên liệu từng quest | missing | missing | missing |
| farming | shadow-blade-of-despair | — | — | Thông số | in_progress | in_progress | in_progress |
| farming | shadow-blade-of-despair | — | — | Thông số / Membership | in_progress | in_progress | in_progress |
| farming | shadow-blade-of-despair | — | — | Thông số / Rarity | in_progress | in_progress | in_progress |
| farming | shadow-blade-of-despair | — | — | Thông số / Availability | in_progress | in_progress | in_progress |
| farming | shadow-blade-of-despair | — | — | Thông số / Level | in_progress | complete | complete |
| farming | shadow-blade-of-despair | — | — | Thông số / Mô tả | complete | complete | complete |
| farming | shadow-blade-of-despair | — | — | Boost | missing | complete | complete |
| farming | shadow-blade-of-despair | wiki-location | — | Nguyên liệu | in_progress | in_progress | in_progress |
| farming | shadow-blade-of-despair | wiki-location | — | Hướng dẫn farm | complete | complete | complete |
| farming | shadow-blade-of-despair | wiki-location | — | Nguyên liệu từng quest | missing | missing | missing |
| farming | shadow-dragon-shinobi-class-merge | — | — | Thông số | in_progress | in_progress | in_progress |
| farming | shadow-dragon-shinobi-class-merge | — | — | Thông số / Membership | in_progress | in_progress | in_progress |
| farming | shadow-dragon-shinobi-class-merge | — | — | Thông số / Rarity | missing | missing | in_progress |
| farming | shadow-dragon-shinobi-class-merge | — | — | Thông số / Availability | in_progress | in_progress | in_progress |
| farming | shadow-dragon-shinobi-class-merge | — | — | Thông số / Level | in_progress | in_progress | in_progress |
| farming | shadow-dragon-shinobi-class-merge | — | — | Thông số / Mô tả | complete | complete | complete |
| farming | shadow-dragon-shinobi-class-merge | — | — | Boost | not_applicable | in_progress | in_progress |
| farming | shadow-dragon-shinobi-class-merge | wiki-location | — | Nguyên liệu | in_progress | in_progress | in_progress |
| farming | shadow-dragon-shinobi-class-merge | wiki-location | — | Hướng dẫn farm | complete | complete | complete |
| farming | shadow-dragon-shinobi-class-merge | wiki-location | — | Nguyên liệu từng quest | missing | missing | missing |
| farming | shadowscythe-general-class-merge | — | — | Thông số | in_progress | in_progress | in_progress |
| farming | shadowscythe-general-class-merge | — | — | Thông số / Membership | in_progress | in_progress | in_progress |
| farming | shadowscythe-general-class-merge | — | — | Thông số / Rarity | missing | missing | missing |
| farming | shadowscythe-general-class-merge | — | — | Thông số / Availability | in_progress | in_progress | in_progress |
| farming | shadowscythe-general-class-merge | — | — | Thông số / Level | in_progress | in_progress | complete |
| farming | shadowscythe-general-class-merge | — | — | Thông số / Mô tả | complete | complete | complete |
| farming | shadowscythe-general-class-merge | — | — | Boost | not_applicable | in_progress | in_progress |
| farming | shadowscythe-general-class-merge | wiki-location | — | Nguyên liệu | in_progress | in_progress | in_progress |
| farming | shadowscythe-general-class-merge | wiki-location | — | Hướng dẫn farm | complete | complete | complete |
| farming | shadowscythe-general-class-merge | wiki-location | — | Nguyên liệu từng quest | missing | missing | missing |
| farming | soul-jacker-of-nulgath | — | — | Thông số | in_progress | in_progress | in_progress |
| farming | soul-jacker-of-nulgath | — | — | Thông số / Membership | in_progress | in_progress | in_progress |
| farming | soul-jacker-of-nulgath | — | — | Thông số / Rarity | in_progress | in_progress | in_progress |
| farming | soul-jacker-of-nulgath | — | — | Thông số / Availability | in_progress | in_progress | in_progress |
| farming | soul-jacker-of-nulgath | — | — | Thông số / Level | in_progress | in_progress | in_progress |
| farming | soul-jacker-of-nulgath | — | — | Thông số / Mô tả | complete | complete | complete |
| farming | soul-jacker-of-nulgath | — | — | Boost | missing | complete | complete |
| farming | soul-jacker-of-nulgath | wiki-location | — | Nguyên liệu | missing | in_progress | in_progress |
| farming | soul-jacker-of-nulgath | wiki-location | — | Hướng dẫn farm | in_progress | in_progress | in_progress |
| farming | soul-jacker-of-nulgath | wiki-location | reviewed-acquire | Nguyên liệu từng quest | in_progress | in_progress | in_progress |
| farming | soul-jacker-of-nulgath | wiki-location | memory-of-nulgath-s-quests:inquisite-the-inquisitors | Nguyên liệu từng quest | in_progress | in_progress | in_progress |
| farming | soul-jacker-of-nulgath | wiki-location | memory-of-nulgath-s-quests:captains-capped | Nguyên liệu từng quest | in_progress | in_progress | in_progress |
| farming | soul-jacker-of-nulgath | wiki-location | memory-of-nulgath-s-quests:grand-defeat | Nguyên liệu từng quest | in_progress | in_progress | in_progress |
| farming | soul-jacker-of-nulgath | wiki-location | memory-of-nulgath-s-quests:portal-unlocked | Nguyên liệu từng quest | in_progress | in_progress | in_progress |
| farming | soul-jacker-of-nulgath | wiki-location | memory-of-nulgath-s-quests:fiend-training | Nguyên liệu từng quest | in_progress | in_progress | in_progress |
| farming | soul-jacker-of-nulgath | wiki-location | memory-of-nulgath-s-quests:failed-fiend-shards | Nguyên liệu từng quest | in_progress | in_progress | in_progress |
| farming | soul-jacker-of-nulgath | wiki-location | memory-of-nulgath-s-quests:executed-tasks | Nguyên liệu từng quest | in_progress | in_progress | in_progress |
| farming | soul-jacker-of-nulgath | wiki-location | memory-of-nulgath-s-quests:champion-usurper | Nguyên liệu từng quest | in_progress | in_progress | in_progress |
| farming | soul-jacker-of-nulgath | wiki-location | memory-of-nulgath-s-quests:break-their-muti-kneecaps | Nguyên liệu từng quest | in_progress | in_progress | in_progress |
| farming | soul-jacker-of-nulgath | wiki-location | oversoul-spirit-s-quests:sneak-attack | Nguyên liệu từng quest | in_progress | in_progress | in_progress |
| farming | soul-jacker-of-nulgath | wiki-location | oversoul-spirit-s-quests:fiend-terrogation | Nguyên liệu từng quest | in_progress | in_progress | in_progress |
| farming | soul-jacker-of-nulgath | wiki-location | oversoul-spirit-s-quests:key-difference-between-human-and-fiend | Nguyên liệu từng quest | in_progress | in_progress | in_progress |
| farming | soul-jacker-of-nulgath | wiki-location | oversoul-spirit-s-quests:unlock-the-door | Nguyên liệu từng quest | in_progress | in_progress | in_progress |
| farming | soul-jacker-of-nulgath | wiki-location | oversoul-spirit-s-quests:dirtlicking-guards | Nguyên liệu từng quest | in_progress | in_progress | in_progress |
| farming | soul-jacker-of-nulgath | wiki-location | oversoul-spirit-s-quests:defeat-dirtlicker | Nguyên liệu từng quest | in_progress | in_progress | in_progress |
| farming | soul-jacker-of-nulgath | wiki-location | oversoul-spirit-s-quests:destroy-the-fiend-shard | Nguyên liệu từng quest | in_progress | in_progress | in_progress |
| farming | soul-jacker-of-nulgath | wiki-location | oversoul-spirit-s-quests:it-calls-to-you | Nguyên liệu từng quest | in_progress | in_progress | in_progress |
| farming | hollowborn-oblivion-blade | yulgar-dual-wield-drop-off | — | Nguyên liệu | NEW_KEY | in_progress | in_progress |
| farming | hollowborn-oblivion-blade | yulgar-dual-wield-drop-off | — | Hướng dẫn farm | NEW_KEY | complete | complete |
| farming | hollowborn-oblivion-blade | yulgar-dual-wield-drop-off | — | Nguyên liệu từng quest | NEW_KEY | missing | missing |

</details>

---

## Lịch sử đối chiếu ngày 28/11/2026

Lượt kiểm tra lại ngày 28/11/2026 trên checkout `/Users/wstratos/Desktop/aqw-vietnam-guide`, phiên bản 0.2.0. Phạm vi gồm 20 ID và 286 khóa gốc trong target CSV. Đã đối chiếu đúng mẫu khóa với `reports/coverage-all.csv`, manifest, quy tắc batch, chính sách, Farming Item Guide, Class Guide và seed P0 của gói. Seed cung cấp gợi ý. Bằng chứng của từng trường lấy từ nguồn tương ứng trong ledger. [Ledger](BATCH-012-evidence.csv) · [Trường còn mở](BATCH-012-unresolved.csv)

## Kết quả kiểm tra lại

| Tập khóa gốc | Missing | In progress | Complete | Not applicable | Unobserved |
| --- | ---: | ---: | ---: | ---: | ---: |
| Baseline gói | 40 | 127 | 113 | 6 | 0 |
| Trước lượt kiểm tra lại | 22 | 131 | 133 | 0 | 0 |
| Sau lượt kiểm tra lại | 20 | 132 | 134 | 0 | 0 |

Lượt này có **2** khóa `missing → in_progress` cho availability của Infernal Claws + Runes và Infernal Flame Horns, cùng **1** khóa `in_progress → complete` cho cấp 80 của Hollowborn Vindicator. Đường đổi lại Hollowborn Oblivion Blade phát sinh **3** khóa hợp lệ ngoài 286 khóa gốc. `Hướng dẫn farm` complete, `Nguyên liệu` in_progress, và `Nguyên liệu từng quest` do scanner báo missing dù nguồn xác nhận trực tiếp là merge. Có 152 khóa gốc còn mở và thêm 2 khóa của đường mới. [Audit trước](audits/batch-012-recheck-before/scan/coverage-all.json) · [Audit sau](audits/batch-012-recheck-after/coverage-all.json) · [Log compare](../../artifacts/qa/batch-012/recheck/compare.log)

- **Hollowborn Vindicator.** Cấp 80, Rank 10 Hollowborn, hoàn thành **Isa, Reversed - Realized**. Hai quest **Trial of the Vessel** và **Echoes of a Forgotten Fate** dùng chung giới hạn một lượt mỗi tuần, mỗi lượt nhận 1 Condensed Grace. Đổi 4 tại Gramiel’s Merge ở `/join ultragramielhub`. Người chơi có thể đổi lựa chọn giữa các tuần. Tối thiểu 3 lần reset nếu làm lượt đầu ngay khi đủ điều kiện. Catalog lưu công thức từng lựa chọn và hiển thị giới hạn trong hướng dẫn nhận. [Artix Design Notes](https://www.aq.com/gamedesignnotes/aqw-update-27june25-hbultrabossclass-10006) · [Quest](https://aqwwiki.wikidot.com/mysterious-figure-s-quests) · [Map](https://aqwwiki.wikidot.com/ultra-gramiel-hub)
- **Hollowborn Oblivion Blade.** Thêm đường đổi riêng tại Yulgar’s Dual Wield Drop Off ở `/join nostalgiaquest`. Công thức tiêu hao 1 Dual Hollowborn Oblivion Blade. Golden 8th Birthday Candle là điều kiện vào map. Tổng hiển thị giữ bản Dual đã có làm đầu vào, tránh mở rộng ngược về bản đơn. Ba lựa chọn quest của Lae giữ từng công thức. [Vật phẩm](https://aqwwiki.wikidot.com/hollowborn-oblivion-blade) · [Shop](https://aqwwiki.wikidot.com/yulgar-s-dual-wield-drop-off) · [Map](https://aqwwiki.wikidot.com/nostalgia-quest)
- **Infernal Claws + Runes và Infernal Flame Horns.** Trang đúng món liệt kê FireAvatar Merge ở hai map. Hướng dẫn dẫn đến `/join fireavatar` để đổi. Muốn vào `/join ultratyndarius` lấy Insignia cần đạt cấp 61 và hoàn thành **Avatar of Fire**. Artix mô tả trận Ultra là nội dung vĩnh viễn và Insignia dùng đổi bộ Infernal Flame. Catalog ghi availability theo hai nguồn này. Trạng thái audit vẫn in_progress và quyền vào shop trong game còn chờ kiểm tra. [Artix Design Notes](https://www.aq.com/gamedesignnotes/date/2021/08) · [Fire Avatar](https://aqwwiki.wikidot.com/fire-avatar) · [Ultra Avatar Tyndarius](https://aqwwiki.wikidot.com/ultra-avatar-tyndarius-location) · [Claws + Runes](https://aqwwiki.wikidot.com/infernal-claws-runes) · [Flame Horns](https://aqwwiki.wikidot.com/infernal-flame-horns)
- **ShadowScythe General (Class) (Merge).** Artix xác nhận cả bản merge và bản AC ra mắt dưới dạng phần thưởng lâu dài. Bản merge vẫn đổi bằng Shadow Shield ×100. [Artix Design Notes](https://www.aq.com/gamedesignnotes/date/2018/10) · [Vật phẩm](https://aqwwiki.wikidot.com/shadowscythe-general-class-merge)
- Đối chiếu ý chính của 20 mô tả dịch với Wiki và ghi bằng chứng ở các dòng mô tả tương ứng. Ghi nguồn cho Membership khi snapshot có đúng một tag `freeplayer` hoặc `legend`. 20 ảnh hiện có đều khớp ID nguồn, đường dẫn, SHA-256 và giải mã thành kích thước hợp lệ. Quyền sử dụng lấy theo hồ sơ artwork có sẵn của repo. [Ảnh và hash](../../artifacts/qa/batch-012/recheck/images.json)
- Cập nhật `content-sources/farm/source-recovery/batch-012.json`, `scripts/lib/farm-batch012-recovery.mjs` và catalog sinh. Bổ sung regression cho trường mới và công thức đổi có nguồn. So sánh JSON xác nhận 703 món ngoài batch và registry quest dùng chung giữ nguyên.

## Phần còn mở

- Trong 20 khóa missing gốc còn lại, 16 khóa đã có bằng chứng N/A đúng bước nhận cũng như 1 khóa mới của đường đổi Hollowborn. Scanner coverage-v1 chưa đọc `ingredientApplicability`. Bốn khóa rarity còn thiếu thuộc Hollowborn Vindicator, Legendary Elemental Warrior, Shadow Dragon Shinobi (Merge) và ShadowScythe General (Merge). Các trang Class đã rà thiếu nhãn rarity có thể đối chiếu.
- Sáu mục chưa có bằng chứng khẳng định boost hoặc không có boost gồm Hollowborn Vindicator, Legendary Elemental Warrior, Legion Soul Devourer, Scythe of Scourge, Shadow Dragon Shinobi (Merge) và ShadowScythe General (Merge). Các nguyên liệu nhánh dưới chưa xác minh hết nguồn, số lượt hoặc điều kiện. Còn thiếu xác minh tình trạng live và cửa sổ theo mùa của Shadow Dragon Shinobi.
- Một số URL Wiki hết thời gian truy cập trong web tool. Đã đối chiếu snapshot đúng item và kiểm tra SHA-256 ở các trường có dữ liệu. DNS terminal bị chặn. Chi tiết từng khóa ở ledger.

## QA lượt này

- **PASS** cho `git diff --check`, `npm run typecheck`, `npm run lint`, `npm run build` và 18/18 test Farm tập trung. Production build chạy trong bản sao tạm để giữ các chỉnh sửa sẵn có. Đã sinh lại catalog cuối, typecheck, Vite bundle và prerender 1.161 route cùng trang 404 sau khi bổ sung điều kiện Condensed Grace vào hướng dẫn hiển thị. [Build](../../artifacts/qa/batch-012/recheck/build.log) · [Test tập trung](../../artifacts/qa/batch-012/recheck/final-targeted.log) · [Prerender](../../artifacts/qa/batch-012/recheck/final-prerender.log)
- **PASS** cho 20/20 ca DOM mở trang Farm bằng ID và đối chiếu đường ảnh. Các ca tập trung kiểm tra nút chọn đường đổi, deep link, lựa chọn quest theo tuần và map Fire Avatar. Đây là kiểm tra React trong Happy DOM. Chromium không khởi động được vì sandbox từ chối Mach service; cổng HTTP local cũng bị chặn. [DOM](../../artifacts/qa/batch-012/recheck/dom-final.log) · [Chromium](../../artifacts/qa/batch-012/recheck/browser-installed.log)
- **FAIL** cho QA tổng. Hồi quy mở rộng đạt 67/69. Hai lỗi tái hiện ở lần chạy trên catalog trước lượt sửa gồm khẳng định tổng 696 trong khi catalog có 723 mục kể cả Enhancement, và `crulon-s-quests:armor-of-zular` thiếu đăng ký nguồn quest. [Baseline hồi quy](../../artifacts/qa/batch-012/recheck/baseline-regression.log) · [Hồi quy sau build](../../artifacts/qa/batch-012/recheck/postbuild-regression.log)
- Audit mới dùng scanner AQW Neos coverage-v1. `batchctl.py compare 012` chạy trên audit sau và `checkpoint 012 --update` lưu **PARTIAL / FAIL**. Lượt này kết thúc tại Batch 012. Batch tiếp theo trong gói là 013. [Checkpoint repo](checkpoints/BATCH-012.json) · [Log checkpoint](../../artifacts/qa/batch-012/recheck/checkpoint.log)

## Trạng thái hiện tại theo ID

Các số bên dưới đếm 286 khóa gốc. Ba khóa mới của đường đổi được ghi trong bảng kế tiếp.

| ID | Trạng thái | Missing | In progress |
| --- | --- | ---: | ---: |
| `hollowborn-oblivion-blade` | PARTIAL | 0 | 9 |
| `hollowborn-vindicator` | PARTIAL | 2 | 5 |
| `infernal-abyss-blade` | PARTIAL | 1 | 5 |
| `infernal-archfiend` | PARTIAL | 1 | 5 |
| `infernal-blade-of-judgement` | PARTIAL | 1 | 5 |
| `infernal-claws-runes` | PARTIAL | 0 | 6 |
| `infernal-flame-horns` | PARTIAL | 0 | 6 |
| `legendary-elemental-warrior` | PARTIAL | 2 | 6 |
| `legion-bonfire-altar` | PARTIAL | 1 | 6 |
| `legion-forge-spawn` | PARTIAL | 1 | 6 |
| `legion-soul-devourer` | PARTIAL | 1 | 7 |
| `necrotic-blade-of-doom` | PARTIAL | 1 | 6 |
| `necrotic-sword-of-the-abyss` | PARTIAL | 1 | 5 |
| `original-drakath-armor` | PARTIAL | 1 | 1 |
| `ouroboros-warlock` | PARTIAL | 1 | 5 |
| `scythe-of-scourge` | PARTIAL | 1 | 7 |
| `shadow-blade-of-despair` | PARTIAL | 1 | 5 |
| `shadow-dragon-shinobi-class-merge` | PARTIAL | 2 | 6 |
| `shadowscythe-general-class-merge` | PARTIAL | 2 | 6 |
| `soul-jacker-of-nulgath` | PARTIAL | 0 | 25 |

## Ma trận trước và sau

`—` là thành phần trống trong khóa audit. Nguồn URL, giá trị chi tiết, hash, quyết định và bước tiếp theo nằm tại ledger. [BATCH-012-evidence.csv](BATCH-012-evidence.csv)

<details>
<summary>289 khóa và trạng thái</summary>

| Area | ID | Route ID | Quest ID | Trường | Baseline | Trước lượt này | Sau lượt này |
| --- | --- | --- | --- | --- | --- | --- | --- |
| farming | hollowborn-oblivion-blade | — | — | Thông số | in_progress | in_progress | in_progress |
| farming | hollowborn-oblivion-blade | — | — | Thông số / Membership | in_progress | in_progress | in_progress |
| farming | hollowborn-oblivion-blade | — | — | Thông số / Rarity | in_progress | in_progress | in_progress |
| farming | hollowborn-oblivion-blade | — | — | Thông số / Availability | in_progress | in_progress | in_progress |
| farming | hollowborn-oblivion-blade | — | — | Thông số / Level | in_progress | in_progress | in_progress |
| farming | hollowborn-oblivion-blade | — | — | Thông số / Mô tả | complete | complete | complete |
| farming | hollowborn-oblivion-blade | — | — | Boost | missing | complete | complete |
| farming | hollowborn-oblivion-blade | guide-verified-quest-rewards | — | Nguyên liệu | missing | complete | complete |
| farming | hollowborn-oblivion-blade | guide-verified-quest-rewards | — | Hướng dẫn farm | in_progress | in_progress | in_progress |
| farming | hollowborn-oblivion-blade | guide-verified-quest-rewards | lae-s-quests:summoning-and-stuff | Nguyên liệu từng quest | in_progress | in_progress | in_progress |
| farming | hollowborn-oblivion-blade | guide-verified-quest-rewards | lae-s-quests:trading-and-stuff-dual | Nguyên liệu từng quest | in_progress | in_progress | in_progress |
| farming | hollowborn-oblivion-blade | guide-verified-quest-rewards | lae-s-quests:trading-and-stuff-single | Nguyên liệu từng quest | in_progress | in_progress | in_progress |
| farming | hollowborn-vindicator | — | — | Thông số | in_progress | in_progress | in_progress |
| farming | hollowborn-vindicator | — | — | Thông số / Membership | in_progress | in_progress | in_progress |
| farming | hollowborn-vindicator | — | — | Thông số / Rarity | missing | missing | missing |
| farming | hollowborn-vindicator | — | — | Thông số / Availability | in_progress | in_progress | in_progress |
| farming | hollowborn-vindicator | — | — | Thông số / Level | in_progress | in_progress | complete |
| farming | hollowborn-vindicator | — | — | Thông số / Mô tả | complete | complete | complete |
| farming | hollowborn-vindicator | — | — | Boost | not_applicable | in_progress | in_progress |
| farming | hollowborn-vindicator | wiki-location | — | Nguyên liệu | in_progress | in_progress | in_progress |
| farming | hollowborn-vindicator | wiki-location | — | Hướng dẫn farm | complete | complete | complete |
| farming | hollowborn-vindicator | wiki-location | — | Nguyên liệu từng quest | missing | missing | missing |
| farming | infernal-abyss-blade | — | — | Thông số | in_progress | in_progress | in_progress |
| farming | infernal-abyss-blade | — | — | Thông số / Membership | in_progress | in_progress | in_progress |
| farming | infernal-abyss-blade | — | — | Thông số / Rarity | in_progress | in_progress | in_progress |
| farming | infernal-abyss-blade | — | — | Thông số / Availability | in_progress | in_progress | in_progress |
| farming | infernal-abyss-blade | — | — | Thông số / Level | in_progress | in_progress | in_progress |
| farming | infernal-abyss-blade | — | — | Thông số / Mô tả | complete | complete | complete |
| farming | infernal-abyss-blade | — | — | Boost | missing | complete | complete |
| farming | infernal-abyss-blade | wiki-location | — | Nguyên liệu | missing | missing | missing |
| farming | infernal-abyss-blade | wiki-location | — | Hướng dẫn farm | complete | complete | complete |
| farming | infernal-abyss-blade | wiki-location | fiend-shard-s-quests:feed-the-fiend-shard | Nguyên liệu từng quest | complete | complete | complete |
| farming | infernal-abyss-blade | wiki-location | fiend-shard-s-quests:grow-the-fiend-shard | Nguyên liệu từng quest | complete | complete | complete |
| farming | infernal-abyss-blade | wiki-location | fiend-shard-s-quests:evolve-the-fiend-shard | Nguyên liệu từng quest | complete | complete | complete |
| farming | infernal-abyss-blade | wiki-location | fiend-shard-s-quests:the-fiend-shard-s-demand | Nguyên liệu từng quest | complete | complete | complete |
| farming | infernal-abyss-blade | wiki-location | void-highlord-s-quest:void-highlord-s-challenge | Nguyên liệu từng quest | complete | complete | complete |
| farming | infernal-abyss-blade | wiki-location | fiend-shard-s-quests:the-fiend-shard-s-finale | Nguyên liệu từng quest | complete | complete | complete |
| farming | infernal-archfiend | — | — | Thông số | in_progress | in_progress | in_progress |
| farming | infernal-archfiend | — | — | Thông số / Membership | in_progress | in_progress | in_progress |
| farming | infernal-archfiend | — | — | Thông số / Rarity | in_progress | in_progress | in_progress |
| farming | infernal-archfiend | — | — | Thông số / Availability | in_progress | in_progress | in_progress |
| farming | infernal-archfiend | — | — | Thông số / Level | in_progress | in_progress | in_progress |
| farming | infernal-archfiend | — | — | Thông số / Mô tả | complete | complete | complete |
| farming | infernal-archfiend | — | — | Boost | missing | complete | complete |
| farming | infernal-archfiend | wiki-location | — | Nguyên liệu | missing | missing | missing |
| farming | infernal-archfiend | wiki-location | — | Hướng dẫn farm | complete | complete | complete |
| farming | infernal-archfiend | wiki-location | fiend-shard-s-quests:feed-the-fiend-shard | Nguyên liệu từng quest | complete | complete | complete |
| farming | infernal-archfiend | wiki-location | fiend-shard-s-quests:grow-the-fiend-shard | Nguyên liệu từng quest | complete | complete | complete |
| farming | infernal-archfiend | wiki-location | fiend-shard-s-quests:evolve-the-fiend-shard | Nguyên liệu từng quest | complete | complete | complete |
| farming | infernal-archfiend | wiki-location | fiend-shard-s-quests:the-fiend-shard-s-demand | Nguyên liệu từng quest | complete | complete | complete |
| farming | infernal-archfiend | wiki-location | void-highlord-s-quest:void-highlord-s-challenge | Nguyên liệu từng quest | complete | complete | complete |
| farming | infernal-archfiend | wiki-location | fiend-shard-s-quests:the-fiend-shard-s-finale | Nguyên liệu từng quest | complete | complete | complete |
| farming | infernal-blade-of-judgement | — | — | Thông số | in_progress | in_progress | in_progress |
| farming | infernal-blade-of-judgement | — | — | Thông số / Membership | in_progress | in_progress | in_progress |
| farming | infernal-blade-of-judgement | — | — | Thông số / Rarity | in_progress | in_progress | in_progress |
| farming | infernal-blade-of-judgement | — | — | Thông số / Availability | in_progress | in_progress | in_progress |
| farming | infernal-blade-of-judgement | — | — | Thông số / Level | in_progress | in_progress | in_progress |
| farming | infernal-blade-of-judgement | — | — | Thông số / Mô tả | complete | complete | complete |
| farming | infernal-blade-of-judgement | — | — | Boost | missing | complete | complete |
| farming | infernal-blade-of-judgement | wiki-location | — | Nguyên liệu | missing | missing | missing |
| farming | infernal-blade-of-judgement | wiki-location | — | Hướng dẫn farm | complete | complete | complete |
| farming | infernal-blade-of-judgement | wiki-location | fiend-shard-s-quests:feed-the-fiend-shard | Nguyên liệu từng quest | complete | complete | complete |
| farming | infernal-blade-of-judgement | wiki-location | fiend-shard-s-quests:grow-the-fiend-shard | Nguyên liệu từng quest | complete | complete | complete |
| farming | infernal-blade-of-judgement | wiki-location | fiend-shard-s-quests:evolve-the-fiend-shard | Nguyên liệu từng quest | complete | complete | complete |
| farming | infernal-blade-of-judgement | wiki-location | fiend-shard-s-quests:the-fiend-shard-s-demand | Nguyên liệu từng quest | complete | complete | complete |
| farming | infernal-blade-of-judgement | wiki-location | void-highlord-s-quest:void-highlord-s-challenge | Nguyên liệu từng quest | complete | complete | complete |
| farming | infernal-blade-of-judgement | wiki-location | fiend-shard-s-quests:the-fiend-shard-s-finale | Nguyên liệu từng quest | complete | complete | complete |
| farming | infernal-claws-runes | — | — | Thông số | in_progress | in_progress | in_progress |
| farming | infernal-claws-runes | — | — | Thông số / Membership | in_progress | in_progress | in_progress |
| farming | infernal-claws-runes | — | — | Thông số / Rarity | in_progress | in_progress | in_progress |
| farming | infernal-claws-runes | — | — | Thông số / Availability | missing | missing | in_progress |
| farming | infernal-claws-runes | — | — | Thông số / Level | in_progress | in_progress | in_progress |
| farming | infernal-claws-runes | — | — | Thông số / Mô tả | complete | complete | complete |
| farming | infernal-claws-runes | — | — | Boost | missing | complete | complete |
| farming | infernal-claws-runes | ultra-route-infernal-claws-runes | — | Nguyên liệu | in_progress | in_progress | in_progress |
| farming | infernal-claws-runes | ultra-route-infernal-claws-runes | — | Hướng dẫn farm | complete | complete | complete |
| farming | infernal-claws-runes | ultra-route-infernal-claws-runes | ingredient-infernal-flame-claws | Nguyên liệu từng quest | complete | complete | complete |
| farming | infernal-claws-runes | ultra-route-infernal-claws-runes | ingredient-infernal-flame-runes | Nguyên liệu từng quest | complete | complete | complete |
| farming | infernal-claws-runes | ultra-route-infernal-claws-runes | acquire | Nguyên liệu từng quest | complete | complete | complete |
| farming | infernal-claws-runes | ultra-route-infernal-claws-runes | galanoth-s-quests:the-goddess-of-war | Nguyên liệu từng quest | complete | complete | complete |
| farming | infernal-claws-runes | ultra-route-infernal-claws-runes | galanoth-s-quests:colonel-vanguard | Nguyên liệu từng quest | complete | complete | complete |
| farming | infernal-claws-runes | ultra-route-infernal-claws-runes | galanoth-s-quests:in-a-major-way | Nguyên liệu từng quest | complete | complete | complete |
| farming | infernal-claws-runes | ultra-route-infernal-claws-runes | galanoth-s-quests:elemental-backup | Nguyên liệu từng quest | complete | complete | complete |
| farming | infernal-claws-runes | ultra-route-infernal-claws-runes | galanoth-s-quests:the-cavalry-s-here | Nguyên liệu từng quest | complete | complete | complete |
| farming | infernal-claws-runes | ultra-route-infernal-claws-runes | galanoth-s-quests:path-of-flame | Nguyên liệu từng quest | complete | complete | complete |
| farming | infernal-claws-runes | ultra-route-infernal-claws-runes | galanoth-s-quests:the-envoy-of-fire | Nguyên liệu từng quest | complete | complete | complete |
| farming | infernal-claws-runes | ultra-route-infernal-claws-runes | galanoth-s-quests:living-in-shadowflame | Nguyên liệu từng quest | complete | complete | complete |
| farming | infernal-claws-runes | ultra-route-infernal-claws-runes | galanoth-s-quests:elemental-of-surprise | Nguyên liệu từng quest | complete | complete | complete |
| farming | infernal-claws-runes | ultra-route-infernal-claws-runes | galanoth-s-quests:well-that-s-new | Nguyên liệu từng quest | complete | complete | complete |
| farming | infernal-claws-runes | ultra-route-infernal-claws-runes | galanoth-s-quests:thermal-energy | Nguyên liệu từng quest | complete | complete | complete |
| farming | infernal-claws-runes | ultra-route-infernal-claws-runes | galanoth-s-quests:avatar-of-fire | Nguyên liệu từng quest | complete | complete | complete |
| farming | infernal-claws-runes | ultra-route-infernal-claws-runes | galanoth-s-quests:ultra-avatar-tyndarius | Nguyên liệu từng quest | complete | complete | complete |
| farming | infernal-flame-horns | — | — | Thông số | in_progress | in_progress | in_progress |
| farming | infernal-flame-horns | — | — | Thông số / Membership | in_progress | in_progress | in_progress |
| farming | infernal-flame-horns | — | — | Thông số / Rarity | in_progress | in_progress | in_progress |
| farming | infernal-flame-horns | — | — | Thông số / Availability | missing | missing | in_progress |
| farming | infernal-flame-horns | — | — | Thông số / Level | in_progress | in_progress | in_progress |
| farming | infernal-flame-horns | — | — | Thông số / Mô tả | complete | complete | complete |
| farming | infernal-flame-horns | — | — | Boost | missing | complete | complete |
| farming | infernal-flame-horns | ultra-route-infernal-flame-horns | — | Nguyên liệu | in_progress | in_progress | in_progress |
| farming | infernal-flame-horns | ultra-route-infernal-flame-horns | — | Hướng dẫn farm | complete | complete | complete |
| farming | infernal-flame-horns | ultra-route-infernal-flame-horns | ingredient-infernal-flame-hood | Nguyên liệu từng quest | complete | complete | complete |
| farming | infernal-flame-horns | ultra-route-infernal-flame-horns | acquire | Nguyên liệu từng quest | complete | complete | complete |
| farming | infernal-flame-horns | ultra-route-infernal-flame-horns | galanoth-s-quests:the-goddess-of-war | Nguyên liệu từng quest | complete | complete | complete |
| farming | infernal-flame-horns | ultra-route-infernal-flame-horns | galanoth-s-quests:colonel-vanguard | Nguyên liệu từng quest | complete | complete | complete |
| farming | infernal-flame-horns | ultra-route-infernal-flame-horns | galanoth-s-quests:in-a-major-way | Nguyên liệu từng quest | complete | complete | complete |
| farming | infernal-flame-horns | ultra-route-infernal-flame-horns | galanoth-s-quests:elemental-backup | Nguyên liệu từng quest | complete | complete | complete |
| farming | infernal-flame-horns | ultra-route-infernal-flame-horns | galanoth-s-quests:the-cavalry-s-here | Nguyên liệu từng quest | complete | complete | complete |
| farming | infernal-flame-horns | ultra-route-infernal-flame-horns | galanoth-s-quests:path-of-flame | Nguyên liệu từng quest | complete | complete | complete |
| farming | infernal-flame-horns | ultra-route-infernal-flame-horns | galanoth-s-quests:the-envoy-of-fire | Nguyên liệu từng quest | complete | complete | complete |
| farming | infernal-flame-horns | ultra-route-infernal-flame-horns | galanoth-s-quests:living-in-shadowflame | Nguyên liệu từng quest | complete | complete | complete |
| farming | infernal-flame-horns | ultra-route-infernal-flame-horns | galanoth-s-quests:elemental-of-surprise | Nguyên liệu từng quest | complete | complete | complete |
| farming | infernal-flame-horns | ultra-route-infernal-flame-horns | galanoth-s-quests:well-that-s-new | Nguyên liệu từng quest | complete | complete | complete |
| farming | infernal-flame-horns | ultra-route-infernal-flame-horns | galanoth-s-quests:thermal-energy | Nguyên liệu từng quest | complete | complete | complete |
| farming | infernal-flame-horns | ultra-route-infernal-flame-horns | galanoth-s-quests:avatar-of-fire | Nguyên liệu từng quest | complete | complete | complete |
| farming | infernal-flame-horns | ultra-route-infernal-flame-horns | galanoth-s-quests:ultra-avatar-tyndarius | Nguyên liệu từng quest | complete | complete | complete |
| farming | legendary-elemental-warrior | — | — | Thông số | in_progress | in_progress | in_progress |
| farming | legendary-elemental-warrior | — | — | Thông số / Membership | in_progress | in_progress | in_progress |
| farming | legendary-elemental-warrior | — | — | Thông số / Rarity | missing | missing | missing |
| farming | legendary-elemental-warrior | — | — | Thông số / Availability | in_progress | in_progress | in_progress |
| farming | legendary-elemental-warrior | — | — | Thông số / Level | in_progress | in_progress | in_progress |
| farming | legendary-elemental-warrior | — | — | Thông số / Mô tả | complete | complete | complete |
| farming | legendary-elemental-warrior | — | — | Boost | not_applicable | in_progress | in_progress |
| farming | legendary-elemental-warrior | wiki-location | — | Nguyên liệu | in_progress | in_progress | in_progress |
| farming | legendary-elemental-warrior | wiki-location | — | Hướng dẫn farm | complete | complete | complete |
| farming | legendary-elemental-warrior | wiki-location | — | Nguyên liệu từng quest | missing | missing | missing |
| farming | legion-bonfire-altar | — | — | Thông số | in_progress | in_progress | in_progress |
| farming | legion-bonfire-altar | — | — | Thông số / Membership | in_progress | in_progress | in_progress |
| farming | legion-bonfire-altar | — | — | Thông số / Rarity | in_progress | in_progress | in_progress |
| farming | legion-bonfire-altar | — | — | Thông số / Availability | in_progress | in_progress | in_progress |
| farming | legion-bonfire-altar | — | — | Thông số / Level | in_progress | in_progress | in_progress |
| farming | legion-bonfire-altar | — | — | Thông số / Mô tả | complete | complete | complete |
| farming | legion-bonfire-altar | — | — | Boost | missing | complete | complete |
| farming | legion-bonfire-altar | wiki-location | — | Nguyên liệu | in_progress | in_progress | in_progress |
| farming | legion-bonfire-altar | wiki-location | — | Hướng dẫn farm | complete | complete | complete |
| farming | legion-bonfire-altar | wiki-location | — | Nguyên liệu từng quest | missing | missing | missing |
| farming | legion-forge-spawn | — | — | Thông số | in_progress | in_progress | in_progress |
| farming | legion-forge-spawn | — | — | Thông số / Membership | in_progress | in_progress | in_progress |
| farming | legion-forge-spawn | — | — | Thông số / Rarity | in_progress | in_progress | in_progress |
| farming | legion-forge-spawn | — | — | Thông số / Availability | in_progress | in_progress | in_progress |
| farming | legion-forge-spawn | — | — | Thông số / Level | in_progress | in_progress | in_progress |
| farming | legion-forge-spawn | — | — | Thông số / Mô tả | complete | complete | complete |
| farming | legion-forge-spawn | — | — | Boost | missing | complete | complete |
| farming | legion-forge-spawn | wiki-location | — | Nguyên liệu | in_progress | in_progress | in_progress |
| farming | legion-forge-spawn | wiki-location | — | Hướng dẫn farm | complete | complete | complete |
| farming | legion-forge-spawn | wiki-location | — | Nguyên liệu từng quest | missing | missing | missing |
| farming | legion-soul-devourer | — | — | Thông số | in_progress | in_progress | in_progress |
| farming | legion-soul-devourer | — | — | Thông số / Membership | in_progress | in_progress | in_progress |
| farming | legion-soul-devourer | — | — | Thông số / Rarity | in_progress | in_progress | in_progress |
| farming | legion-soul-devourer | — | — | Thông số / Availability | in_progress | in_progress | in_progress |
| farming | legion-soul-devourer | — | — | Thông số / Level | in_progress | in_progress | in_progress |
| farming | legion-soul-devourer | — | — | Thông số / Mô tả | complete | complete | complete |
| farming | legion-soul-devourer | — | — | Boost | not_applicable | in_progress | in_progress |
| farming | legion-soul-devourer | wiki-location | — | Nguyên liệu | in_progress | in_progress | in_progress |
| farming | legion-soul-devourer | wiki-location | — | Hướng dẫn farm | missing | complete | complete |
| farming | legion-soul-devourer | wiki-location | — | Nguyên liệu từng quest | missing | missing | missing |
| farming | necrotic-blade-of-doom | — | — | Thông số | in_progress | in_progress | in_progress |
| farming | necrotic-blade-of-doom | — | — | Thông số / Membership | in_progress | in_progress | in_progress |
| farming | necrotic-blade-of-doom | — | — | Thông số / Rarity | in_progress | in_progress | in_progress |
| farming | necrotic-blade-of-doom | — | — | Thông số / Availability | in_progress | in_progress | in_progress |
| farming | necrotic-blade-of-doom | — | — | Thông số / Level | in_progress | in_progress | in_progress |
| farming | necrotic-blade-of-doom | — | — | Thông số / Mô tả | complete | complete | complete |
| farming | necrotic-blade-of-doom | — | — | Boost | missing | complete | complete |
| farming | necrotic-blade-of-doom | wiki-location | — | Nguyên liệu | in_progress | in_progress | in_progress |
| farming | necrotic-blade-of-doom | wiki-location | — | Hướng dẫn farm | complete | complete | complete |
| farming | necrotic-blade-of-doom | wiki-location | — | Nguyên liệu từng quest | missing | missing | missing |
| farming | necrotic-sword-of-the-abyss | — | — | Thông số | in_progress | in_progress | in_progress |
| farming | necrotic-sword-of-the-abyss | — | — | Thông số / Membership | in_progress | in_progress | in_progress |
| farming | necrotic-sword-of-the-abyss | — | — | Thông số / Rarity | in_progress | in_progress | in_progress |
| farming | necrotic-sword-of-the-abyss | — | — | Thông số / Availability | in_progress | in_progress | in_progress |
| farming | necrotic-sword-of-the-abyss | — | — | Thông số / Level | in_progress | complete | complete |
| farming | necrotic-sword-of-the-abyss | — | — | Thông số / Mô tả | complete | complete | complete |
| farming | necrotic-sword-of-the-abyss | — | — | Boost | missing | complete | complete |
| farming | necrotic-sword-of-the-abyss | wiki-location | — | Nguyên liệu | in_progress | in_progress | in_progress |
| farming | necrotic-sword-of-the-abyss | wiki-location | — | Hướng dẫn farm | complete | complete | complete |
| farming | necrotic-sword-of-the-abyss | wiki-location | — | Nguyên liệu từng quest | missing | missing | missing |
| farming | original-drakath-armor | — | — | Thông số | complete | complete | complete |
| farming | original-drakath-armor | — | — | Thông số / Membership | complete | complete | complete |
| farming | original-drakath-armor | — | — | Thông số / Rarity | complete | complete | complete |
| farming | original-drakath-armor | — | — | Thông số / Availability | in_progress | in_progress | in_progress |
| farming | original-drakath-armor | — | — | Thông số / Level | complete | complete | complete |
| farming | original-drakath-armor | — | — | Thông số / Mô tả | complete | complete | complete |
| farming | original-drakath-armor | — | — | Boost | missing | complete | complete |
| farming | original-drakath-armor | shop | — | Nguyên liệu | missing | missing | missing |
| farming | original-drakath-armor | shop | — | Hướng dẫn farm | complete | complete | complete |
| farming | original-drakath-armor | shop | chaos-lord-s-quest:defeat-the-13th-lord-of-chaos | Nguyên liệu từng quest | complete | complete | complete |
| farming | original-drakath-armor | shop | final-showdown-s-quest:the-final-showdown | Nguyên liệu từng quest | complete | complete | complete |
| farming | original-drakath-armor | shop | death-s-dealer-s-quests:arrive-in-the-underworld | Nguyên liệu từng quest | complete | complete | complete |
| farming | original-drakath-armor | shop | death-s-dealer-s-quests:search-for-death-s-lair | Nguyên liệu từng quest | complete | complete | complete |
| farming | original-drakath-armor | shop | death-s-dealer-s-quests:find-your-way-to-death-s-lair | Nguyên liệu từng quest | complete | complete | complete |
| farming | original-drakath-armor | shop | death-s-dealer-s-quests:beat-death | Nguyên liệu từng quest | complete | complete | complete |
| farming | original-drakath-armor | shop | artix-s-quests:reforging-the-blinding-light | Nguyên liệu từng quest | complete | complete | complete |
| farming | original-drakath-armor | shop | artix-s-quests:secret-order-of-undead-slayers | Nguyên liệu từng quest | complete | complete | complete |
| farming | original-drakath-armor | shop | artix-s-quests:essential-essences | Nguyên liệu từng quest | complete | complete | complete |
| farming | original-drakath-armor | shop | artix-s-quests:bust-some-dust | Nguyên liệu từng quest | complete | complete | complete |
| farming | original-drakath-armor | shop | artix-s-quests:a-loyal-follower | Nguyên liệu từng quest | complete | complete | complete |
| farming | original-drakath-armor | shop | artix-s-quests:mine-crafting | Nguyên liệu từng quest | complete | complete | complete |
| farming | original-drakath-armor | shop | artix-s-quests:celestial-copper-enchantment | Nguyên liệu từng quest | complete | complete | complete |
| farming | original-drakath-armor | shop | artix-s-quests:sanctified-silver-enchantment | Nguyên liệu từng quest | complete | complete | complete |
| farming | original-drakath-armor | shop | artix-s-quests:blessed-barium-enchantment | Nguyên liệu từng quest | complete | complete | complete |
| farming | original-drakath-armor | shop | artix-s-quests:celestial-copper-of-destiny | Nguyên liệu từng quest | complete | complete | complete |
| farming | original-drakath-armor | shop | artix-s-quests:basic-weapon-kit-construction | Nguyên liệu từng quest | complete | complete | complete |
| farming | original-drakath-armor | shop | artix-s-quests:advanced-weapon-kit-construction | Nguyên liệu từng quest | complete | complete | complete |
| farming | original-drakath-armor | shop | artix-s-quests:ultimate-weapon-kit-construction | Nguyên liệu từng quest | complete | complete | complete |
| farming | original-drakath-armor | shop | artix-s-quests:finding-fragments-with-blinding-mace | Nguyên liệu từng quest | complete | complete | complete |
| farming | original-drakath-armor | shop | artix-s-quests:finding-fragments-with-blinding-bow | Nguyên liệu từng quest | complete | complete | complete |
| farming | original-drakath-armor | shop | artix-s-quests:finding-fragments-with-blinding-blade | Nguyên liệu từng quest | complete | complete | complete |
| farming | original-drakath-armor | shop | artix-s-quests:the-blinding-light-of-destiny | Nguyên liệu từng quest | complete | complete | complete |
| farming | original-drakath-armor | shop | confrontation-s-quests:build-drakath-s-armor | Nguyên liệu từng quest | complete | complete | complete |
| farming | ouroboros-warlock | — | — | Thông số | in_progress | in_progress | in_progress |
| farming | ouroboros-warlock | — | — | Thông số / Membership | in_progress | in_progress | in_progress |
| farming | ouroboros-warlock | — | — | Thông số / Rarity | in_progress | in_progress | in_progress |
| farming | ouroboros-warlock | — | — | Thông số / Availability | in_progress | in_progress | in_progress |
| farming | ouroboros-warlock | — | — | Thông số / Level | in_progress | complete | complete |
| farming | ouroboros-warlock | — | — | Thông số / Mô tả | complete | complete | complete |
| farming | ouroboros-warlock | — | — | Boost | missing | complete | complete |
| farming | ouroboros-warlock | wiki-location | — | Nguyên liệu | in_progress | in_progress | in_progress |
| farming | ouroboros-warlock | wiki-location | — | Hướng dẫn farm | complete | complete | complete |
| farming | ouroboros-warlock | wiki-location | — | Nguyên liệu từng quest | missing | missing | missing |
| farming | scythe-of-scourge | — | — | Thông số | in_progress | in_progress | in_progress |
| farming | scythe-of-scourge | — | — | Thông số / Membership | in_progress | in_progress | in_progress |
| farming | scythe-of-scourge | — | — | Thông số / Rarity | in_progress | in_progress | in_progress |
| farming | scythe-of-scourge | — | — | Thông số / Availability | in_progress | in_progress | in_progress |
| farming | scythe-of-scourge | — | — | Thông số / Level | in_progress | in_progress | in_progress |
| farming | scythe-of-scourge | — | — | Thông số / Mô tả | complete | complete | complete |
| farming | scythe-of-scourge | — | — | Boost | not_applicable | in_progress | in_progress |
| farming | scythe-of-scourge | wiki-location | — | Nguyên liệu | in_progress | in_progress | in_progress |
| farming | scythe-of-scourge | wiki-location | — | Hướng dẫn farm | missing | complete | complete |
| farming | scythe-of-scourge | wiki-location | — | Nguyên liệu từng quest | missing | missing | missing |
| farming | shadow-blade-of-despair | — | — | Thông số | in_progress | in_progress | in_progress |
| farming | shadow-blade-of-despair | — | — | Thông số / Membership | in_progress | in_progress | in_progress |
| farming | shadow-blade-of-despair | — | — | Thông số / Rarity | in_progress | in_progress | in_progress |
| farming | shadow-blade-of-despair | — | — | Thông số / Availability | in_progress | in_progress | in_progress |
| farming | shadow-blade-of-despair | — | — | Thông số / Level | in_progress | complete | complete |
| farming | shadow-blade-of-despair | — | — | Thông số / Mô tả | complete | complete | complete |
| farming | shadow-blade-of-despair | — | — | Boost | missing | complete | complete |
| farming | shadow-blade-of-despair | wiki-location | — | Nguyên liệu | in_progress | in_progress | in_progress |
| farming | shadow-blade-of-despair | wiki-location | — | Hướng dẫn farm | complete | complete | complete |
| farming | shadow-blade-of-despair | wiki-location | — | Nguyên liệu từng quest | missing | missing | missing |
| farming | shadow-dragon-shinobi-class-merge | — | — | Thông số | in_progress | in_progress | in_progress |
| farming | shadow-dragon-shinobi-class-merge | — | — | Thông số / Membership | in_progress | in_progress | in_progress |
| farming | shadow-dragon-shinobi-class-merge | — | — | Thông số / Rarity | missing | missing | missing |
| farming | shadow-dragon-shinobi-class-merge | — | — | Thông số / Availability | in_progress | in_progress | in_progress |
| farming | shadow-dragon-shinobi-class-merge | — | — | Thông số / Level | in_progress | in_progress | in_progress |
| farming | shadow-dragon-shinobi-class-merge | — | — | Thông số / Mô tả | complete | complete | complete |
| farming | shadow-dragon-shinobi-class-merge | — | — | Boost | not_applicable | in_progress | in_progress |
| farming | shadow-dragon-shinobi-class-merge | wiki-location | — | Nguyên liệu | in_progress | in_progress | in_progress |
| farming | shadow-dragon-shinobi-class-merge | wiki-location | — | Hướng dẫn farm | complete | complete | complete |
| farming | shadow-dragon-shinobi-class-merge | wiki-location | — | Nguyên liệu từng quest | missing | missing | missing |
| farming | shadowscythe-general-class-merge | — | — | Thông số | in_progress | in_progress | in_progress |
| farming | shadowscythe-general-class-merge | — | — | Thông số / Membership | in_progress | in_progress | in_progress |
| farming | shadowscythe-general-class-merge | — | — | Thông số / Rarity | missing | missing | missing |
| farming | shadowscythe-general-class-merge | — | — | Thông số / Availability | in_progress | in_progress | in_progress |
| farming | shadowscythe-general-class-merge | — | — | Thông số / Level | in_progress | in_progress | in_progress |
| farming | shadowscythe-general-class-merge | — | — | Thông số / Mô tả | complete | complete | complete |
| farming | shadowscythe-general-class-merge | — | — | Boost | not_applicable | in_progress | in_progress |
| farming | shadowscythe-general-class-merge | wiki-location | — | Nguyên liệu | in_progress | in_progress | in_progress |
| farming | shadowscythe-general-class-merge | wiki-location | — | Hướng dẫn farm | complete | complete | complete |
| farming | shadowscythe-general-class-merge | wiki-location | — | Nguyên liệu từng quest | missing | missing | missing |
| farming | soul-jacker-of-nulgath | — | — | Thông số | in_progress | in_progress | in_progress |
| farming | soul-jacker-of-nulgath | — | — | Thông số / Membership | in_progress | in_progress | in_progress |
| farming | soul-jacker-of-nulgath | — | — | Thông số / Rarity | in_progress | in_progress | in_progress |
| farming | soul-jacker-of-nulgath | — | — | Thông số / Availability | in_progress | in_progress | in_progress |
| farming | soul-jacker-of-nulgath | — | — | Thông số / Level | in_progress | in_progress | in_progress |
| farming | soul-jacker-of-nulgath | — | — | Thông số / Mô tả | complete | complete | complete |
| farming | soul-jacker-of-nulgath | — | — | Boost | missing | complete | complete |
| farming | soul-jacker-of-nulgath | wiki-location | — | Nguyên liệu | missing | in_progress | in_progress |
| farming | soul-jacker-of-nulgath | wiki-location | — | Hướng dẫn farm | in_progress | in_progress | in_progress |
| farming | soul-jacker-of-nulgath | wiki-location | reviewed-acquire | Nguyên liệu từng quest | in_progress | in_progress | in_progress |
| farming | soul-jacker-of-nulgath | wiki-location | memory-of-nulgath-s-quests:inquisite-the-inquisitors | Nguyên liệu từng quest | in_progress | in_progress | in_progress |
| farming | soul-jacker-of-nulgath | wiki-location | memory-of-nulgath-s-quests:captains-capped | Nguyên liệu từng quest | in_progress | in_progress | in_progress |
| farming | soul-jacker-of-nulgath | wiki-location | memory-of-nulgath-s-quests:grand-defeat | Nguyên liệu từng quest | in_progress | in_progress | in_progress |
| farming | soul-jacker-of-nulgath | wiki-location | memory-of-nulgath-s-quests:portal-unlocked | Nguyên liệu từng quest | in_progress | in_progress | in_progress |
| farming | soul-jacker-of-nulgath | wiki-location | memory-of-nulgath-s-quests:fiend-training | Nguyên liệu từng quest | in_progress | in_progress | in_progress |
| farming | soul-jacker-of-nulgath | wiki-location | memory-of-nulgath-s-quests:failed-fiend-shards | Nguyên liệu từng quest | in_progress | in_progress | in_progress |
| farming | soul-jacker-of-nulgath | wiki-location | memory-of-nulgath-s-quests:executed-tasks | Nguyên liệu từng quest | in_progress | in_progress | in_progress |
| farming | soul-jacker-of-nulgath | wiki-location | memory-of-nulgath-s-quests:champion-usurper | Nguyên liệu từng quest | in_progress | in_progress | in_progress |
| farming | soul-jacker-of-nulgath | wiki-location | memory-of-nulgath-s-quests:break-their-muti-kneecaps | Nguyên liệu từng quest | in_progress | in_progress | in_progress |
| farming | soul-jacker-of-nulgath | wiki-location | oversoul-spirit-s-quests:sneak-attack | Nguyên liệu từng quest | in_progress | in_progress | in_progress |
| farming | soul-jacker-of-nulgath | wiki-location | oversoul-spirit-s-quests:fiend-terrogation | Nguyên liệu từng quest | in_progress | in_progress | in_progress |
| farming | soul-jacker-of-nulgath | wiki-location | oversoul-spirit-s-quests:key-difference-between-human-and-fiend | Nguyên liệu từng quest | in_progress | in_progress | in_progress |
| farming | soul-jacker-of-nulgath | wiki-location | oversoul-spirit-s-quests:unlock-the-door | Nguyên liệu từng quest | in_progress | in_progress | in_progress |
| farming | soul-jacker-of-nulgath | wiki-location | oversoul-spirit-s-quests:dirtlicking-guards | Nguyên liệu từng quest | in_progress | in_progress | in_progress |
| farming | soul-jacker-of-nulgath | wiki-location | oversoul-spirit-s-quests:defeat-dirtlicker | Nguyên liệu từng quest | in_progress | in_progress | in_progress |
| farming | soul-jacker-of-nulgath | wiki-location | oversoul-spirit-s-quests:destroy-the-fiend-shard | Nguyên liệu từng quest | in_progress | in_progress | in_progress |
| farming | soul-jacker-of-nulgath | wiki-location | oversoul-spirit-s-quests:it-calls-to-you | Nguyên liệu từng quest | in_progress | in_progress | in_progress |
| farming | hollowborn-oblivion-blade | yulgar-dual-wield-drop-off | — | Hướng dẫn farm | NEW_KEY | NEW_KEY | complete |
| farming | hollowborn-oblivion-blade | yulgar-dual-wield-drop-off | — | Nguyên liệu | NEW_KEY | NEW_KEY | in_progress |
| farming | hollowborn-oblivion-blade | yulgar-dual-wield-drop-off | — | Nguyên liệu từng quest | NEW_KEY | NEW_KEY | missing |

</details>

---

## Báo cáo lịch sử trước lượt kiểm tra lại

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
