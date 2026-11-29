# BATCH 016 — Phục hồi dữ liệu Farm

**PARTIAL · QA FAIL** · 29/11/2026 · 20 vật phẩm, 250 khóa baseline.

Đã xác minh 11 Boost còn thiếu, 3 Base Level và 20 ảnh local. Có 25 khóa gốc chuyển sang `complete`. Tám khóa còn báo `missing` dù có chứng cứ N/A cho bước nhận trực tiếp. Chín nhãn Boost N/A cũ được mở lại để chờ chứng cứ âm tính.

## Phạm vi và bằng chứng

- Xác minh Git root và HEAD `0fae104640acddfc7773593bef55a8766a056f15` trước khi chỉnh. Đọc prompt 016, SHARED_RULES.md, đúng mục manifest, MASTER_POLICY_ORIGINAL.md, research seeds và đúng target CSV. Cả 250 dòng khớp coverage-all.csv trong gói và khớp trạng thái khi quét repo ngay trước sửa. Seed P0 không có ID Batch 016. Rà hai guide gốc theo dòng liên quan, đối chiếu snapshot đã lưu trong repo và trang Wiki. Curl trực tiếp lỗi DNS. Công cụ web mở được các trang chính về vật phẩm, quest, shop và map. [Git trước](../../artifacts/qa/batch-016/git-status-before.log)
- So 46 bảng quest thật với đúng panel và số lượng trong snapshot, gồm 44 ID quest đã xuất hiện trên các route mục tiêu và hai panel đã đối chiếu thêm là Juggernaut Items of Nulgath và Celestial Dianoia. Các farm task tóm tắt dùng cùng bảng của quest nhận vật phẩm. [Sổ panel quest](../../artifacts/qa/batch-016/quests-reviewed.json)
- Ảnh 20/20 có nguồn gốc trùng URL ảnh trong snapshot đúng item, SHA-256 trùng catalog, giải mã bằng `sips` và xem trên bảng ảnh. Giữ ảnh và attribution của repo. Artwork thuộc Artix Entertainment. Chính sách Artix cho phép dùng tài sản cho website cộng đồng phi thương mại trong các điều kiện của hãng. [Bằng chứng ảnh](../../artifacts/qa/batch-016/assets.json) · [Bảng ảnh đã xem](../../artifacts/qa/batch-016/artwork-contact.png) · [Quy định của Artix](https://www.aq.com/lore/guides/assetusageguidelines)
- Thêm nguồn canonical Batch 016 và nối vào Farm V2 generator. So dữ liệu trước/sau xác nhận catalog đổi đúng 20 ID, registry chỉ đổi quest Legion Exercise Number 4. Không thêm hoặc bỏ ID catalog. Build tạm tái tạo hai file byte-identical. [Nguồn canonical](../../content-sources/farm/source-recovery/batch-016.json) · [Logic generator](../../scripts/lib/farm-batch016-recovery.mjs) · [Catalog](../../src/content/farm/catalog-v2.generated.json) · [Registry quest](../../src/content/farm/quest-workflows.generated.json) · [Diff generated](../../artifacts/qa/batch-016/generated-diff.json)

## Kết quả theo tuyến

- **Celestial Commander và Celestial Pirate Commander.** Chín vật phẩm tăng 30% sát thương lên Chaos, Dragon, Elemental, Human và Undead. Sailor of the Celestial Skies yêu cầu cấp 80 theo Wiki. Guide cũ ghi 70. Tính tám nguyên liệu cho một lượt nhận một món. Mười hai lượt chỉ dùng khi lấy đủ 12 lựa chọn. Tám route nguyên liệu từ `in_progress` sang `complete`. [Quest Barnaby](https://aqwwiki.wikidot.com/barnaby-s-quest) · [Lolosia](https://aqwwiki.wikidot.com/lolosia)
- **Celestial of Mysteries.** Base Level 90. Tăng 40% damage Elemental/Human, 40% Class Points và Reputation. Luctus in Perpetuum cho cả giáp và pet. Giữ Infernal Down ×50 ở bảng nộp trực tiếp, thay bằng 150 Eudae Metanoia, 50 Avatar of Time’s Hand và 50 Nightstar ở tổng mở rộng. Gold Voucher 500k ×35 tương đương 17,5 triệu Gold. Ba món Archangel dùng làm điều kiện sở hữu. Còn Filial Impiety và các nhánh lấy bộ Archangel. [Vật phẩm](https://aqwwiki.wikidot.com/celestial-of-mysteries) · [Quest Aranx](https://aqwwiki.wikidot.com/aranx-s-quests) · [Infernal Paradise Merge](https://aqwwiki.wikidot.com/infernal-paradise-merge)
- **Chaos Avenger.** Bảy món đều có giá 0 AC tại shop của Hero ở `/join championdrakath`. Giữ một quest cấp 80 mở shop cho cả bộ. Bảng quest giữ đủ sáu nguyên liệu cho lần mở shop. Bảy khóa nguyên liệu riêng ở bước mua có căn cứ N/A. Scanner v1 áp dụng kiểm tra nguyên liệu cho mọi route có quest tham chiếu nên vẫn báo missing. Chưa có chứng cứ âm tính về boost của các bản thường. [Bảng giá và điều kiện shop](https://aqwwiki.wikidot.com/chaos-avenger-class) · [Quest Hero](https://aqwwiki.wikidot.com/hero-s-quests) · [Champion Drakath](https://aqwwiki.wikidot.com/champion-drakath-location)
- **Classic Hollowborn Paladin Armor.** Giáp Base Level 65 và tăng 25% sát thương Human. Quest nhận giáp yêu cầu cấp 100, hai vật phẩm đang sở hữu, Shadow Seal ×1 và Human Soul ×50. Còn chi phí để hoàn thành các nhánh mở quest. [Vật phẩm](https://aqwwiki.wikidot.com/classic-hollowborn-paladin-armor) · [Quest Lae](https://aqwwiki.wikidot.com/lae-s-quests)
- **Corrupted Dragon Slayer.** Base Level 30. Khôi phục ba nguyên liệu thật theo lượt và điều kiện sở hữu Undead Champion (Armor). Giữ kiếm là phần thưởng ngẫu nhiên. Guide gốc ghi 4% DC. Wiki chưa xác nhận mức đó nên để tổng số lượt và chi phí ở `in_progress`. Chưa đủ chứng cứ cho membership và boost âm tính của kiếm. [Vật phẩm](https://aqwwiki.wikidot.com/corrupted-dragon-slayer) · [Quest Dage](https://aqwwiki.wikidot.com/dage-the-evil-s-champion-quests) · [Underworld](https://aqwwiki.wikidot.com/underworld)
- **Crystal Phoenix Blade of Nulgath.** Giữ route `wiki-location` cho việc đổi bản Dual đã có và bổ sung route Quest Juggernaut với bảy nguyên liệu. Hệ thống chọn riêng từng tuyến. Rèn bản Dual dùng chính bản đơn, nên route đổi ngược không được mở rộng thành chu trình. Chứng minh N/A cho bảng nguyên liệu từng quest của route đổi và giữ nguyên kết quả scanner. Còn nhánh nguyên liệu và điều kiện mở quest. [Vật phẩm](https://aqwwiki.wikidot.com/crystal-phoenix-blade-of-nulgath) · [Quest Nulgath](https://aqwwiki.wikidot.com/nulgath-s-quests) · [Shop đổi ngược](https://aqwwiki.wikidot.com/yulgar-s-dual-wield-drop-off) · [Bản Dual](https://aqwwiki.wikidot.com/dual-crystal-phoenix-blade-of-nulgath) · [Quyền vào Nostalgia Quest](https://aqwwiki.wikidot.com/nostalgia-quest)

## Audit và QA

| Tập khóa | missing | in_progress | complete | not_applicable | UNOBSERVED |
|---|---:|---:|---:|---:|---:|
| 250 khóa baseline và scanner trước | 20 | 113 | 108 | 9 | 0 |
| 250 khóa baseline sau | 8 | 109 | 133 | 0 | 0 |
| Toàn bộ 253 khóa của 20 ID sau | 8 | 110 | 135 | 0 | 0 |

- Dùng scanner AQW Neos cùng schema 1 trước/sau và chạy `batchctl.py compare 016` trên audit sau. Có 35 đổi trạng thái, 117 khóa gốc còn mở và 3 khóa mới thuộc tuyến Juggernaut (2 complete, 1 in_progress). Không chỉnh scanner hay quy tắc QA. [Audit trước](audits/batch-016-before/coverage-all.json) · [Audit sau](audits/batch-016-after/coverage-all.json) · [Compare](../../artifacts/qa/batch-016/compare.log)
- Farm V2 generator, `node --test tests/farm-batch-016.test.mjs` (5/5), `npm run typecheck`, `npm run lint` và `git diff --check` thành công. Generator với heap mặc định hết bộ nhớ. Chạy lại generator và build với `NODE_OPTIONS=--max-old-space-size=8192`. [Generator](../../artifacts/qa/batch-016/generator-validated.log) · [Targeted](../../artifacts/qa/batch-016/targeted.log) · [TypeScript](../../artifacts/qa/batch-016/typecheck.log) · [Lint](../../artifacts/qa/batch-016/lint.log)
- Smoke UI bằng Happy DOM đạt 3/3, gồm deep link và bảng vật liệu mặc định đóng, đổi tuyến Crystal Phoenix và shop Chaos Avenger. Browser QA thực tế còn chặn. Chromium đã có binary nhưng sandbox từ chối Mach port. WebKit thoát khi khởi chạy. [DOM](../../artifacts/qa/batch-016/targeted-dom.log) · [Browser](../../artifacts/qa/batch-016/browser-launch.log)
- `npm run build` chạy một lần trong bản sao tạm để bảo toàn worktree khi các generator Class, Boss và Calendar ghi file. Vite thành công và prerender 1.161 route, có cảnh báo kích thước chunk. [Build](../../artifacts/qa/batch-016/build.log)
- Suite Farm liên quan sau sửa đạt 67/72. Năm ca lỗi cũng tái hiện trước sửa (62/67), gồm hai ca public workflows và ba ca tương tác Farm. QA tổng FAIL. [Suite trước](../../artifacts/qa/batch-016/related-before.log) · [Suite sau](../../artifacts/qa/batch-016/related-after.log)

Batch kế tiếp theo manifest là 017. Phiên này dừng ở 016.

## Ma trận 250 khóa baseline

Ký hiệu ∅ là thành phần trống trong khóa. Cột trước dùng baseline của gói và đã khớp scanner trước sửa. Cột sau dùng kết quả scanner nguyên trạng. Giá trị cũ/mới, trích yếu nguồn, ngày rà, URL ảnh và SHA-256 có trong sổ CSV. [Sổ CSV](BATCH-016-evidence.csv)


### farming / `celestial-commander-s-hat-morph` · PARTIAL

Celestial Commander's Hat + Morph · 332 × 411 · `public/images/aqw/equipment-sets/celestial-commander-s-hat-morph.png` · SHA-256 `74372e7ab4353a70faed1e67e7829c33cae71aed90ed455525ce9d63c25aeaa6`. [Wiki vật phẩm](https://aqwwiki.wikidot.com/celestial-commander-s-hat-morph) · [Ảnh gốc](https://i.imgur.com/IgqLzh9.png)

| Route ID | Quest ID | Field | Trước | Sau | Kết luận nguồn |
|---|---|---|---|---|---|
| ∅ | ∅ | Thông số | in_progress | in_progress | Đã đối chiếu tên, rarity và mô tả trên trang đúng vật phẩm. Metadata tổng thể còn thiếu bằng chứng cho các trường đang mở. |
| ∅ | ∅ | Thông số / Membership | in_progress | in_progress | Wiki đánh dấu freeplayer cho vật phẩm. Điều kiện mở map, shop hoặc quest được kiểm riêng. |
| ∅ | ∅ | Thông số / Rarity | in_progress | in_progress | Trang đúng vật phẩm ghi Seasonal Rarity. |
| ∅ | ∅ | Thông số / Availability | in_progress | in_progress | Wiki và guide xác nhận thuộc mùa Talk Like a Pirate Day. Quyền vào sự kiện trong game tại thời điểm kiểm tra chưa được xác nhận. |
| ∅ | ∅ | Thông số / Level | in_progress | in_progress | Trang vật phẩm chưa cung cấp Base Level. Cấp của quest hoặc map được ghi ở tuyến nhận. |
| ∅ | ∅ | Thông số / Mô tả | complete | complete | Đã so bản dịch trong catalog với mô tả Wiki của đúng biến thể. |
| ∅ | ∅ | Boost | missing | complete | Notes của Wiki nêu hiệu ứng khi trang bị. damageToTagged 30% Dragon, Human, Undead, Chaos, Elemental |
| `wiki-location` | ∅ | Nguyên liệu | in_progress | complete | Barnaby tại /join pirates, quest cấp 80 trong mùa Talk Like a Pirate Day. Một lượt chọn một món. Tám nguyên liệu và nguồn drop khớp guide gốc cùng snapshot Wiki. Guide gốc ghi cấp 70 và 12 lượt cho cả bộ. |
| `wiki-location` | ∅ | Hướng dẫn farm | complete | complete | Barnaby tại /join pirates, quest cấp 80 trong mùa Talk Like a Pirate Day. Một lượt chọn một món. Tám nguyên liệu và nguồn drop khớp guide gốc cùng snapshot Wiki. Guide gốc ghi cấp 70 và 12 lượt cho cả bộ. |
| `wiki-location` | `reviewed-acquire` | Nguyên liệu từng quest | complete | complete | Bảng theo lượt khớp panel nhận trực tiếp của quest. Barnaby tại /join pirates, quest cấp 80 trong mùa Talk Like a Pirate Day. Một lượt chọn một món. Tám nguyên liệu và nguồn drop khớp guide gốc cùng snapshot Wiki. Guide gốc ghi cấp 70 và 12 lượt cho cả bộ. |
| `wiki-location` | `barnaby-s-quest:sailor-of-the-celestial-skies` | Nguyên liệu từng quest | complete | complete | Snapshot của panel Sailor of the Celestial Skies khớp số lượng từng nguyên liệu. |

### farming / `celestial-commander-s-locks` · PARTIAL

Celestial Commander's Locks · 323 × 299 · `public/images/aqw/equipment-sets/celestial-commander-s-locks.png` · SHA-256 `112f1aa64a5c719c425ddaea30b4947c1fddf61d82b3327106067b18dfd254b7`. [Wiki vật phẩm](https://aqwwiki.wikidot.com/celestial-commander-s-locks) · [Ảnh gốc](https://i.imgur.com/TLOWgMk.png)

| Route ID | Quest ID | Field | Trước | Sau | Kết luận nguồn |
|---|---|---|---|---|---|
| ∅ | ∅ | Thông số | in_progress | in_progress | Đã đối chiếu tên, rarity và mô tả trên trang đúng vật phẩm. Metadata tổng thể còn thiếu bằng chứng cho các trường đang mở. |
| ∅ | ∅ | Thông số / Membership | in_progress | in_progress | Wiki đánh dấu freeplayer cho vật phẩm. Điều kiện mở map, shop hoặc quest được kiểm riêng. |
| ∅ | ∅ | Thông số / Rarity | in_progress | in_progress | Trang đúng vật phẩm ghi Seasonal Rarity. |
| ∅ | ∅ | Thông số / Availability | in_progress | in_progress | Wiki và guide xác nhận thuộc mùa Talk Like a Pirate Day. Quyền vào sự kiện trong game tại thời điểm kiểm tra chưa được xác nhận. |
| ∅ | ∅ | Thông số / Level | in_progress | in_progress | Trang vật phẩm chưa cung cấp Base Level. Cấp của quest hoặc map được ghi ở tuyến nhận. |
| ∅ | ∅ | Thông số / Mô tả | complete | complete | Đã so bản dịch trong catalog với mô tả Wiki của đúng biến thể. |
| ∅ | ∅ | Boost | missing | complete | Notes của Wiki nêu hiệu ứng khi trang bị. damageToTagged 30% Dragon, Human, Undead, Chaos, Elemental |
| `wiki-location` | ∅ | Nguyên liệu | in_progress | complete | Barnaby tại /join pirates, quest cấp 80 trong mùa Talk Like a Pirate Day. Một lượt chọn một món. Tám nguyên liệu và nguồn drop khớp guide gốc cùng snapshot Wiki. Guide gốc ghi cấp 70 và 12 lượt cho cả bộ. |
| `wiki-location` | ∅ | Hướng dẫn farm | complete | complete | Barnaby tại /join pirates, quest cấp 80 trong mùa Talk Like a Pirate Day. Một lượt chọn một món. Tám nguyên liệu và nguồn drop khớp guide gốc cùng snapshot Wiki. Guide gốc ghi cấp 70 và 12 lượt cho cả bộ. |
| `wiki-location` | `reviewed-acquire` | Nguyên liệu từng quest | complete | complete | Bảng theo lượt khớp panel nhận trực tiếp của quest. Barnaby tại /join pirates, quest cấp 80 trong mùa Talk Like a Pirate Day. Một lượt chọn một món. Tám nguyên liệu và nguồn drop khớp guide gốc cùng snapshot Wiki. Guide gốc ghi cấp 70 và 12 lượt cho cả bộ. |
| `wiki-location` | `barnaby-s-quest:sailor-of-the-celestial-skies` | Nguyên liệu từng quest | complete | complete | Snapshot của panel Sailor of the Celestial Skies khớp số lượng từng nguyên liệu. |

### farming / `celestial-commander-s-locks-hat` · PARTIAL

Celestial Commander's Locks + Hat · 326 × 341 · `public/images/aqw/equipment-sets/celestial-commander-s-locks-hat.png` · SHA-256 `0f4305e755db9ea26c8e9bec467433b6f33810e3df28f44152c7e67b1ad43683`. [Wiki vật phẩm](https://aqwwiki.wikidot.com/celestial-commander-s-locks-hat) · [Ảnh gốc](https://i.imgur.com/hVgRt2s.png)

| Route ID | Quest ID | Field | Trước | Sau | Kết luận nguồn |
|---|---|---|---|---|---|
| ∅ | ∅ | Thông số | in_progress | in_progress | Đã đối chiếu tên, rarity và mô tả trên trang đúng vật phẩm. Metadata tổng thể còn thiếu bằng chứng cho các trường đang mở. |
| ∅ | ∅ | Thông số / Membership | in_progress | in_progress | Wiki đánh dấu freeplayer cho vật phẩm. Điều kiện mở map, shop hoặc quest được kiểm riêng. |
| ∅ | ∅ | Thông số / Rarity | in_progress | in_progress | Trang đúng vật phẩm ghi Seasonal Rarity. |
| ∅ | ∅ | Thông số / Availability | in_progress | in_progress | Wiki và guide xác nhận thuộc mùa Talk Like a Pirate Day. Quyền vào sự kiện trong game tại thời điểm kiểm tra chưa được xác nhận. |
| ∅ | ∅ | Thông số / Level | in_progress | in_progress | Trang vật phẩm chưa cung cấp Base Level. Cấp của quest hoặc map được ghi ở tuyến nhận. |
| ∅ | ∅ | Thông số / Mô tả | complete | complete | Đã so bản dịch trong catalog với mô tả Wiki của đúng biến thể. |
| ∅ | ∅ | Boost | missing | complete | Notes của Wiki nêu hiệu ứng khi trang bị. damageToTagged 30% Dragon, Human, Undead, Chaos, Elemental |
| `wiki-location` | ∅ | Nguyên liệu | in_progress | complete | Barnaby tại /join pirates, quest cấp 80 trong mùa Talk Like a Pirate Day. Một lượt chọn một món. Tám nguyên liệu và nguồn drop khớp guide gốc cùng snapshot Wiki. Guide gốc ghi cấp 70 và 12 lượt cho cả bộ. |
| `wiki-location` | ∅ | Hướng dẫn farm | complete | complete | Barnaby tại /join pirates, quest cấp 80 trong mùa Talk Like a Pirate Day. Một lượt chọn một món. Tám nguyên liệu và nguồn drop khớp guide gốc cùng snapshot Wiki. Guide gốc ghi cấp 70 và 12 lượt cho cả bộ. |
| `wiki-location` | `reviewed-acquire` | Nguyên liệu từng quest | complete | complete | Bảng theo lượt khớp panel nhận trực tiếp của quest. Barnaby tại /join pirates, quest cấp 80 trong mùa Talk Like a Pirate Day. Một lượt chọn một món. Tám nguyên liệu và nguồn drop khớp guide gốc cùng snapshot Wiki. Guide gốc ghi cấp 70 và 12 lượt cho cả bộ. |
| `wiki-location` | `barnaby-s-quest:sailor-of-the-celestial-skies` | Nguyên liệu từng quest | complete | complete | Snapshot của panel Sailor of the Celestial Skies khớp số lượng từng nguyên liệu. |

### farming / `celestial-commander-s-morph-locks` · PARTIAL

Celestial Commander's Morph + Locks · 335 × 387 · `public/images/aqw/equipment-sets/celestial-commander-s-morph-locks.png` · SHA-256 `f1d3b9fda7d7f95611ca44480a81ef9d9ff49847fe35f5cc6ada3335668fb715`. [Wiki vật phẩm](https://aqwwiki.wikidot.com/celestial-commander-s-morph-locks) · [Ảnh gốc](https://i.imgur.com/6J59BfD.png)

| Route ID | Quest ID | Field | Trước | Sau | Kết luận nguồn |
|---|---|---|---|---|---|
| ∅ | ∅ | Thông số | in_progress | in_progress | Đã đối chiếu tên, rarity và mô tả trên trang đúng vật phẩm. Metadata tổng thể còn thiếu bằng chứng cho các trường đang mở. |
| ∅ | ∅ | Thông số / Membership | in_progress | in_progress | Wiki đánh dấu freeplayer cho vật phẩm. Điều kiện mở map, shop hoặc quest được kiểm riêng. |
| ∅ | ∅ | Thông số / Rarity | in_progress | in_progress | Trang đúng vật phẩm ghi Seasonal Rarity. |
| ∅ | ∅ | Thông số / Availability | in_progress | in_progress | Wiki và guide xác nhận thuộc mùa Talk Like a Pirate Day. Quyền vào sự kiện trong game tại thời điểm kiểm tra chưa được xác nhận. |
| ∅ | ∅ | Thông số / Level | in_progress | in_progress | Trang vật phẩm chưa cung cấp Base Level. Cấp của quest hoặc map được ghi ở tuyến nhận. |
| ∅ | ∅ | Thông số / Mô tả | complete | complete | Đã so bản dịch trong catalog với mô tả Wiki của đúng biến thể. |
| ∅ | ∅ | Boost | missing | complete | Notes của Wiki nêu hiệu ứng khi trang bị. damageToTagged 30% Dragon, Human, Undead, Chaos, Elemental |
| `wiki-location` | ∅ | Nguyên liệu | in_progress | complete | Barnaby tại /join pirates, quest cấp 80 trong mùa Talk Like a Pirate Day. Một lượt chọn một món. Tám nguyên liệu và nguồn drop khớp guide gốc cùng snapshot Wiki. Guide gốc ghi cấp 70 và 12 lượt cho cả bộ. |
| `wiki-location` | ∅ | Hướng dẫn farm | complete | complete | Barnaby tại /join pirates, quest cấp 80 trong mùa Talk Like a Pirate Day. Một lượt chọn một món. Tám nguyên liệu và nguồn drop khớp guide gốc cùng snapshot Wiki. Guide gốc ghi cấp 70 và 12 lượt cho cả bộ. |
| `wiki-location` | `reviewed-acquire` | Nguyên liệu từng quest | complete | complete | Bảng theo lượt khớp panel nhận trực tiếp của quest. Barnaby tại /join pirates, quest cấp 80 trong mùa Talk Like a Pirate Day. Một lượt chọn một món. Tám nguyên liệu và nguồn drop khớp guide gốc cùng snapshot Wiki. Guide gốc ghi cấp 70 và 12 lượt cho cả bộ. |
| `wiki-location` | `barnaby-s-quest:sailor-of-the-celestial-skies` | Nguyên liệu từng quest | complete | complete | Snapshot của panel Sailor of the Celestial Skies khớp số lượng từng nguyên liệu. |

### farming / `celestial-commander-s-plank` · PARTIAL

Celestial Commander's Plank · 432 × 220 · `public/images/aqw/equipment-sets/celestial-commander-s-plank.png` · SHA-256 `09247edd1b64c8d41c73bcca484f282bb1eb3d0786eaee9ae75f49b9fcce12e9`. [Wiki vật phẩm](https://aqwwiki.wikidot.com/celestial-commander-s-plank) · [Ảnh gốc](https://i.imgur.com/VKp2f1z.png)

| Route ID | Quest ID | Field | Trước | Sau | Kết luận nguồn |
|---|---|---|---|---|---|
| ∅ | ∅ | Thông số | in_progress | in_progress | Đã đối chiếu tên, rarity và mô tả trên trang đúng vật phẩm. Metadata tổng thể còn thiếu bằng chứng cho các trường đang mở. |
| ∅ | ∅ | Thông số / Membership | in_progress | in_progress | Wiki đánh dấu freeplayer cho vật phẩm. Điều kiện mở map, shop hoặc quest được kiểm riêng. |
| ∅ | ∅ | Thông số / Rarity | in_progress | in_progress | Trang đúng vật phẩm ghi Seasonal Rarity. |
| ∅ | ∅ | Thông số / Availability | in_progress | in_progress | Wiki và guide xác nhận thuộc mùa Talk Like a Pirate Day. Quyền vào sự kiện trong game tại thời điểm kiểm tra chưa được xác nhận. |
| ∅ | ∅ | Thông số / Level | in_progress | in_progress | Trang vật phẩm chưa cung cấp Base Level. Cấp của quest hoặc map được ghi ở tuyến nhận. |
| ∅ | ∅ | Thông số / Mô tả | complete | complete | Đã so bản dịch trong catalog với mô tả Wiki của đúng biến thể. |
| ∅ | ∅ | Boost | missing | complete | Notes của Wiki nêu hiệu ứng khi trang bị. damageToTagged 30% Dragon, Human, Undead, Chaos, Elemental |
| `wiki-location` | ∅ | Nguyên liệu | in_progress | complete | Barnaby tại /join pirates, quest cấp 80 trong mùa Talk Like a Pirate Day. Một lượt chọn một món. Tám nguyên liệu và nguồn drop khớp guide gốc cùng snapshot Wiki. Guide gốc ghi cấp 70 và 12 lượt cho cả bộ. |
| `wiki-location` | ∅ | Hướng dẫn farm | complete | complete | Barnaby tại /join pirates, quest cấp 80 trong mùa Talk Like a Pirate Day. Một lượt chọn một món. Tám nguyên liệu và nguồn drop khớp guide gốc cùng snapshot Wiki. Guide gốc ghi cấp 70 và 12 lượt cho cả bộ. |
| `wiki-location` | `reviewed-acquire` | Nguyên liệu từng quest | complete | complete | Bảng theo lượt khớp panel nhận trực tiếp của quest. Barnaby tại /join pirates, quest cấp 80 trong mùa Talk Like a Pirate Day. Một lượt chọn một món. Tám nguyên liệu và nguồn drop khớp guide gốc cùng snapshot Wiki. Guide gốc ghi cấp 70 và 12 lượt cho cả bộ. |
| `wiki-location` | `barnaby-s-quest:sailor-of-the-celestial-skies` | Nguyên liệu từng quest | complete | complete | Snapshot của panel Sailor of the Celestial Skies khớp số lượng từng nguyên liệu. |

### farming / `celestial-commander-s-sword` · PARTIAL

Celestial Commander's Sword · 589 × 255 · `public/images/aqw/equipment-sets/celestial-commander-s-sword.png` · SHA-256 `a040de17432eba95de71a1f9f5a08a20fb7a1adb55e57062d251c816d0a5d5fd`. [Wiki vật phẩm](https://aqwwiki.wikidot.com/celestial-commander-s-sword) · [Ảnh gốc](https://i.imgur.com/tViZz5A.png)

| Route ID | Quest ID | Field | Trước | Sau | Kết luận nguồn |
|---|---|---|---|---|---|
| ∅ | ∅ | Thông số | in_progress | in_progress | Đã đối chiếu tên, rarity và mô tả trên trang đúng vật phẩm. Metadata tổng thể còn thiếu bằng chứng cho các trường đang mở. |
| ∅ | ∅ | Thông số / Membership | in_progress | in_progress | Wiki đánh dấu freeplayer cho vật phẩm. Điều kiện mở map, shop hoặc quest được kiểm riêng. |
| ∅ | ∅ | Thông số / Rarity | in_progress | in_progress | Trang đúng vật phẩm ghi Seasonal Rarity. |
| ∅ | ∅ | Thông số / Availability | in_progress | in_progress | Wiki và guide xác nhận thuộc mùa Talk Like a Pirate Day. Quyền vào sự kiện trong game tại thời điểm kiểm tra chưa được xác nhận. |
| ∅ | ∅ | Thông số / Level | in_progress | in_progress | Trang vật phẩm chưa cung cấp Base Level. Cấp của quest hoặc map được ghi ở tuyến nhận. |
| ∅ | ∅ | Thông số / Mô tả | complete | complete | Đã so bản dịch trong catalog với mô tả Wiki của đúng biến thể. |
| ∅ | ∅ | Boost | missing | complete | Notes của Wiki nêu hiệu ứng khi trang bị. damageToTagged 30% Dragon, Human, Undead, Chaos, Elemental |
| `wiki-location` | ∅ | Nguyên liệu | in_progress | complete | Barnaby tại /join pirates, quest cấp 80 trong mùa Talk Like a Pirate Day. Một lượt chọn một món. Tám nguyên liệu và nguồn drop khớp guide gốc cùng snapshot Wiki. Guide gốc ghi cấp 70 và 12 lượt cho cả bộ. |
| `wiki-location` | ∅ | Hướng dẫn farm | complete | complete | Barnaby tại /join pirates, quest cấp 80 trong mùa Talk Like a Pirate Day. Một lượt chọn một món. Tám nguyên liệu và nguồn drop khớp guide gốc cùng snapshot Wiki. Guide gốc ghi cấp 70 và 12 lượt cho cả bộ. |
| `wiki-location` | `reviewed-acquire` | Nguyên liệu từng quest | complete | complete | Bảng theo lượt khớp panel nhận trực tiếp của quest. Barnaby tại /join pirates, quest cấp 80 trong mùa Talk Like a Pirate Day. Một lượt chọn một món. Tám nguyên liệu và nguồn drop khớp guide gốc cùng snapshot Wiki. Guide gốc ghi cấp 70 và 12 lượt cho cả bộ. |
| `wiki-location` | `barnaby-s-quest:sailor-of-the-celestial-skies` | Nguyên liệu từng quest | complete | complete | Snapshot của panel Sailor of the Celestial Skies khớp số lượng từng nguyên liệu. |

### farming / `celestial-commander-s-wings` · PARTIAL

Celestial Commander's Wings · 448 × 586 · `public/images/aqw/equipment-sets/celestial-commander-s-wings.png` · SHA-256 `c8912065a37cd45ad3310f60b9dff2a7a5f8920ea79b34a0e02abf862ce0aadd`. [Wiki vật phẩm](https://aqwwiki.wikidot.com/celestial-commander-s-wings) · [Ảnh gốc](https://i.imgur.com/56eeZLt.png)

| Route ID | Quest ID | Field | Trước | Sau | Kết luận nguồn |
|---|---|---|---|---|---|
| ∅ | ∅ | Thông số | in_progress | in_progress | Đã đối chiếu tên, rarity và mô tả trên trang đúng vật phẩm. Metadata tổng thể còn thiếu bằng chứng cho các trường đang mở. |
| ∅ | ∅ | Thông số / Membership | in_progress | in_progress | Wiki đánh dấu freeplayer cho vật phẩm. Điều kiện mở map, shop hoặc quest được kiểm riêng. |
| ∅ | ∅ | Thông số / Rarity | in_progress | in_progress | Trang đúng vật phẩm ghi Seasonal Rarity. |
| ∅ | ∅ | Thông số / Availability | in_progress | in_progress | Wiki và guide xác nhận thuộc mùa Talk Like a Pirate Day. Quyền vào sự kiện trong game tại thời điểm kiểm tra chưa được xác nhận. |
| ∅ | ∅ | Thông số / Level | in_progress | in_progress | Trang vật phẩm chưa cung cấp Base Level. Cấp của quest hoặc map được ghi ở tuyến nhận. |
| ∅ | ∅ | Thông số / Mô tả | complete | complete | Đã so bản dịch trong catalog với mô tả Wiki của đúng biến thể. |
| ∅ | ∅ | Boost | missing | complete | Notes của Wiki nêu hiệu ứng khi trang bị. damageToTagged 30% Dragon, Human, Undead, Chaos, Elemental |
| `wiki-location` | ∅ | Nguyên liệu | in_progress | complete | Barnaby tại /join pirates, quest cấp 80 trong mùa Talk Like a Pirate Day. Một lượt chọn một món. Tám nguyên liệu và nguồn drop khớp guide gốc cùng snapshot Wiki. Guide gốc ghi cấp 70 và 12 lượt cho cả bộ. |
| `wiki-location` | ∅ | Hướng dẫn farm | complete | complete | Barnaby tại /join pirates, quest cấp 80 trong mùa Talk Like a Pirate Day. Một lượt chọn một món. Tám nguyên liệu và nguồn drop khớp guide gốc cùng snapshot Wiki. Guide gốc ghi cấp 70 và 12 lượt cho cả bộ. |
| `wiki-location` | `reviewed-acquire` | Nguyên liệu từng quest | complete | complete | Bảng theo lượt khớp panel nhận trực tiếp của quest. Barnaby tại /join pirates, quest cấp 80 trong mùa Talk Like a Pirate Day. Một lượt chọn một món. Tám nguyên liệu và nguồn drop khớp guide gốc cùng snapshot Wiki. Guide gốc ghi cấp 70 và 12 lượt cho cả bộ. |
| `wiki-location` | `barnaby-s-quest:sailor-of-the-celestial-skies` | Nguyên liệu từng quest | complete | complete | Snapshot của panel Sailor of the Celestial Skies khớp số lượng từng nguyên liệu. |

### farming / `celestial-commander-s-wings-blade` · PARTIAL

Celestial Commander's Wings+ Blade · 439 × 582 · `public/images/aqw/equipment-sets/celestial-commander-s-wings-blade.png` · SHA-256 `2f0536a60b917d14014142d56db163ce5b014e53118245ef601159e5240cd6ba`. [Wiki vật phẩm](https://aqwwiki.wikidot.com/celestial-commander-s-wings-blade) · [Ảnh gốc](https://i.imgur.com/kARYJXF.png)

| Route ID | Quest ID | Field | Trước | Sau | Kết luận nguồn |
|---|---|---|---|---|---|
| ∅ | ∅ | Thông số | in_progress | in_progress | Đã đối chiếu tên, rarity và mô tả trên trang đúng vật phẩm. Metadata tổng thể còn thiếu bằng chứng cho các trường đang mở. |
| ∅ | ∅ | Thông số / Membership | in_progress | in_progress | Wiki đánh dấu freeplayer cho vật phẩm. Điều kiện mở map, shop hoặc quest được kiểm riêng. |
| ∅ | ∅ | Thông số / Rarity | in_progress | in_progress | Trang đúng vật phẩm ghi Seasonal Rarity. |
| ∅ | ∅ | Thông số / Availability | in_progress | in_progress | Wiki và guide xác nhận thuộc mùa Talk Like a Pirate Day. Quyền vào sự kiện trong game tại thời điểm kiểm tra chưa được xác nhận. |
| ∅ | ∅ | Thông số / Level | in_progress | in_progress | Trang vật phẩm chưa cung cấp Base Level. Cấp của quest hoặc map được ghi ở tuyến nhận. |
| ∅ | ∅ | Thông số / Mô tả | complete | complete | Đã so bản dịch trong catalog với mô tả Wiki của đúng biến thể. |
| ∅ | ∅ | Boost | missing | complete | Notes của Wiki nêu hiệu ứng khi trang bị. damageToTagged 30% Dragon, Human, Undead, Chaos, Elemental |
| `wiki-location` | ∅ | Nguyên liệu | in_progress | complete | Barnaby tại /join pirates, quest cấp 80 trong mùa Talk Like a Pirate Day. Một lượt chọn một món. Tám nguyên liệu và nguồn drop khớp guide gốc cùng snapshot Wiki. Guide gốc ghi cấp 70 và 12 lượt cho cả bộ. |
| `wiki-location` | ∅ | Hướng dẫn farm | complete | complete | Barnaby tại /join pirates, quest cấp 80 trong mùa Talk Like a Pirate Day. Một lượt chọn một món. Tám nguyên liệu và nguồn drop khớp guide gốc cùng snapshot Wiki. Guide gốc ghi cấp 70 và 12 lượt cho cả bộ. |
| `wiki-location` | `reviewed-acquire` | Nguyên liệu từng quest | complete | complete | Bảng theo lượt khớp panel nhận trực tiếp của quest. Barnaby tại /join pirates, quest cấp 80 trong mùa Talk Like a Pirate Day. Một lượt chọn một món. Tám nguyên liệu và nguồn drop khớp guide gốc cùng snapshot Wiki. Guide gốc ghi cấp 70 và 12 lượt cho cả bộ. |
| `wiki-location` | `barnaby-s-quest:sailor-of-the-celestial-skies` | Nguyên liệu từng quest | complete | complete | Snapshot của panel Sailor of the Celestial Skies khớp số lượng từng nguyên liệu. |

### farming / `celestial-of-mysteries` · PARTIAL

Celestial of Mysteries · 308 × 553 · `public/images/aqw/equipment-sets/celestial-of-mysteries.png` · SHA-256 `ef6317a4815473622e7e3cc0d8a88073d370330275176cd673c5d33581a244f8`. [Wiki vật phẩm](https://aqwwiki.wikidot.com/celestial-of-mysteries) · [Ảnh gốc](https://i.imgur.com/VmywoKd.png)

| Route ID | Quest ID | Field | Trước | Sau | Kết luận nguồn |
|---|---|---|---|---|---|
| ∅ | ∅ | Thông số | in_progress | in_progress | Đã đối chiếu tên, rarity và mô tả trên trang đúng vật phẩm. Metadata tổng thể còn thiếu bằng chứng cho các trường đang mở. |
| ∅ | ∅ | Thông số / Membership | in_progress | in_progress | Wiki đánh dấu freeplayer cho vật phẩm. Điều kiện mở map, shop hoặc quest được kiểm riêng. |
| ∅ | ∅ | Thông số / Rarity | in_progress | in_progress | Trang đúng vật phẩm ghi Awesome Rarity. |
| ∅ | ∅ | Thông số / Availability | in_progress | in_progress | Nguồn xác nhận phương thức và điều kiện nhận. Chưa xác nhận tình trạng truy cập trong game tại thời điểm kiểm tra. |
| ∅ | ∅ | Thông số / Level | in_progress | complete | Wiki ghi Base Level 90. |
| ∅ | ∅ | Thông số / Mô tả | complete | complete | Đã so bản dịch trong catalog với mô tả Wiki của đúng biến thể. |
| ∅ | ∅ | Boost | missing | complete | Notes của Wiki nêu hiệu ứng khi trang bị. damageToTagged 40% Elemental, Human; classPoints 40%; reputation 40% |
| `wiki-location` | ∅ | Nguyên liệu | in_progress | in_progress | Luctus in Perpetuum trao cả giáp lẫn pet. Trang bị bộ Archangel là điều kiện sở hữu. Celestial Dianoia cho 1 Infernal Down/lượt, cần 50 lượt. Quy đổi chỉ tính mỗi nguyên liệu một lần. Còn nhánh sở hữu bộ Archangel và Filial Impiety. |
| `wiki-location` | ∅ | Hướng dẫn farm | complete | complete | Luctus in Perpetuum trao cả giáp lẫn pet. Trang bị bộ Archangel là điều kiện sở hữu. Celestial Dianoia cho 1 Infernal Down/lượt, cần 50 lượt. Quy đổi chỉ tính mỗi nguyên liệu một lần. Còn nhánh sở hữu bộ Archangel và Filial Impiety. |
| `wiki-location` | `reviewed-acquire` | Nguyên liệu từng quest | complete | complete | Bảng theo lượt khớp panel nhận trực tiếp của quest. Luctus in Perpetuum trao cả giáp lẫn pet. Trang bị bộ Archangel là điều kiện sở hữu. Celestial Dianoia cho 1 Infernal Down/lượt, cần 50 lượt. Quy đổi chỉ tính mỗi nguyên liệu một lần. Còn nhánh sở hữu bộ Archangel và Filial Impiety. |
| `wiki-location` | `aranx-s-quests:revoked-devotion` | Nguyên liệu từng quest | complete | complete | Snapshot của panel Revoked Devotion khớp số lượng từng nguyên liệu. |
| `wiki-location` | `aranx-s-quests:reverence-is-fear` | Nguyên liệu từng quest | complete | complete | Snapshot của panel Reverence is Fear khớp số lượng từng nguyên liệu. |
| `wiki-location` | `aranx-s-quests:incidental-fall` | Nguyên liệu từng quest | complete | complete | Snapshot của panel Incidental Fall khớp số lượng từng nguyên liệu. |
| `wiki-location` | `aranx-s-quests:knight-erratic` | Nguyên liệu từng quest | complete | complete | Snapshot của panel Knight-Erratic khớp số lượng từng nguyên liệu. |
| `wiki-location` | `aranx-s-quests:terrified-terrors` | Nguyên liệu từng quest | complete | complete | Snapshot của panel Terrified Terrors khớp số lượng từng nguyên liệu. |
| `wiki-location` | `aranx-s-quests:eudaimonia` | Nguyên liệu từng quest | complete | complete | Snapshot của panel Eudaimonia khớp số lượng từng nguyên liệu. |
| `wiki-location` | `aranx-s-quests:giver-and-redeemer` | Nguyên liệu từng quest | complete | complete | Snapshot của panel Giver and Redeemer khớp số lượng từng nguyên liệu. |
| `wiki-location` | `aranx-s-quests:losing-the-cause` | Nguyên liệu từng quest | complete | complete | Snapshot của panel Losing the Cause khớp số lượng từng nguyên liệu. |
| `wiki-location` | `aranx-s-quests:building-doubts` | Nguyên liệu từng quest | complete | complete | Snapshot của panel Building Doubts khớp số lượng từng nguyên liệu. |
| `wiki-location` | `aranx-s-quests:azalith-the-disavowed` | Nguyên liệu từng quest | complete | complete | Snapshot của panel Azalith the Disavowed khớp số lượng từng nguyên liệu. |
| `wiki-location` | `aranx-s-quests:luctus-in-perpetuum` | Nguyên liệu từng quest | complete | complete | Snapshot của panel Luctus in Perpetuum khớp số lượng từng nguyên liệu. Ba món Archangel thuộc điều kiện sở hữu. |

### farming / `celestial-pirate-commander` · PARTIAL

Celestial Pirate Commander · 333 × 569 · `public/images/aqw/farm-reviewed/celestial-pirate-commander.png` · SHA-256 `0fe698192335e7e2ef981e35147065bd5311b58d2f4f2eb52fcdda5bef2ee7b0`. [Wiki vật phẩm](https://aqwwiki.wikidot.com/celestial-pirate-commander) · [Ảnh gốc](https://i.imgur.com/4SWcY67.png)

| Route ID | Quest ID | Field | Trước | Sau | Kết luận nguồn |
|---|---|---|---|---|---|
| ∅ | ∅ | Thông số | in_progress | in_progress | Đã đối chiếu tên, rarity và mô tả trên trang đúng vật phẩm. Metadata tổng thể còn thiếu bằng chứng cho các trường đang mở. |
| ∅ | ∅ | Thông số / Membership | in_progress | in_progress | Wiki đánh dấu freeplayer cho vật phẩm. Điều kiện mở map, shop hoặc quest được kiểm riêng. |
| ∅ | ∅ | Thông số / Rarity | in_progress | in_progress | Trang đúng vật phẩm ghi Seasonal Rarity. |
| ∅ | ∅ | Thông số / Availability | in_progress | in_progress | Wiki và guide xác nhận thuộc mùa Talk Like a Pirate Day. Quyền vào sự kiện trong game tại thời điểm kiểm tra chưa được xác nhận. |
| ∅ | ∅ | Thông số / Level | in_progress | in_progress | Trang vật phẩm chưa cung cấp Base Level. Cấp của quest hoặc map được ghi ở tuyến nhận. |
| ∅ | ∅ | Thông số / Mô tả | complete | complete | Đã so bản dịch trong catalog với mô tả Wiki của đúng biến thể. |
| ∅ | ∅ | Boost | missing | complete | Notes của Wiki nêu hiệu ứng khi trang bị. damageToTagged 30% Dragon, Human, Undead, Chaos, Elemental |
| `wiki-location` | ∅ | Nguyên liệu | complete | complete | Barnaby tại /join pirates, quest cấp 80 trong mùa Talk Like a Pirate Day. Một lượt chọn một món. Tám nguyên liệu và nguồn drop khớp guide gốc cùng snapshot Wiki. Guide gốc ghi cấp 70 và 12 lượt cho cả bộ. |
| `wiki-location` | ∅ | Hướng dẫn farm | complete | complete | Barnaby tại /join pirates, quest cấp 80 trong mùa Talk Like a Pirate Day. Một lượt chọn một món. Tám nguyên liệu và nguồn drop khớp guide gốc cùng snapshot Wiki. Guide gốc ghi cấp 70 và 12 lượt cho cả bộ. |
| `wiki-location` | `sailor-of-the-celestial-skies` | Nguyên liệu từng quest | complete | complete | Bảng theo lượt khớp panel nhận trực tiếp của quest. Barnaby tại /join pirates, quest cấp 80 trong mùa Talk Like a Pirate Day. Một lượt chọn một món. Tám nguyên liệu và nguồn drop khớp guide gốc cùng snapshot Wiki. Guide gốc ghi cấp 70 và 12 lượt cho cả bộ. |
| `wiki-location` | `barnaby-s-quest:sailor-of-the-celestial-skies` | Nguyên liệu từng quest | complete | complete | Snapshot của panel Sailor of the Celestial Skies khớp số lượng từng nguyên liệu. |

### farming / `chaos-avenger-armor` · PARTIAL

Chaos Avenger Armor · 330 × 580 · `public/images/aqw/equipment-sets/chaos-avenger-armor.png` · SHA-256 `fee490079e1e4eaa83828f810f4c0bce37bf046252c89f3da0b16a11b441c5e1`. [Wiki vật phẩm](https://aqwwiki.wikidot.com/chaos-avenger-armor) · [Ảnh gốc](https://i.imgur.com/vnp2Qf7.png)

| Route ID | Quest ID | Field | Trước | Sau | Kết luận nguồn |
|---|---|---|---|---|---|
| ∅ | ∅ | Thông số | in_progress | in_progress | Đã đối chiếu tên, rarity và mô tả trên trang đúng vật phẩm. Metadata tổng thể còn thiếu bằng chứng cho các trường đang mở. |
| ∅ | ∅ | Thông số / Membership | in_progress | in_progress | Wiki đánh dấu freeplayer cho vật phẩm. Điều kiện mở map, shop hoặc quest được kiểm riêng. |
| ∅ | ∅ | Thông số / Rarity | in_progress | in_progress | Trang đúng vật phẩm ghi Champion Rarity. |
| ∅ | ∅ | Thông số / Availability | in_progress | in_progress | Nguồn xác nhận phương thức và điều kiện nhận. Chưa xác nhận tình trạng truy cập trong game tại thời điểm kiểm tra. |
| ∅ | ∅ | Thông số / Level | in_progress | in_progress | Trang vật phẩm chưa cung cấp Base Level. Cấp của quest hoặc map được ghi ở tuyến nhận. |
| ∅ | ∅ | Thông số / Mô tả | complete | complete | Đã so bản dịch trong catalog với mô tả Wiki của đúng biến thể. |
| ∅ | ∅ | Boost | not_applicable | in_progress | Nguồn hiện có chưa chứng minh boost âm tính cho món này. Mở lại nhãn N/A cũ. |
| `wiki-location` | ∅ | Nguyên liệu | missing | missing | Bảng giá shop xác nhận mua trực tiếp với 0 AC. Quest có vật liệu mở shop một lần cho cả bộ. Không áp dụng nguyên liệu riêng ở bước mua từng món. |
| `wiki-location` | ∅ | Hướng dẫn farm | complete | complete | Shop Chaos Avenger Class tại /join championdrakath bán món này giá 0 AC. Hoàn thành quest cấp 80 một lần để mở shop cho cả bộ. Sáu nguyên liệu nằm trong quest mở shop. |
| `wiki-location` | `hero-s-quests:chaos-avenger-class` | Nguyên liệu từng quest | complete | complete | Snapshot của panel Chaos Avenger Class khớp số lượng từng nguyên liệu. Quest mở shop dùng chung, bảng này ghi chi phí của một lần mở shop. |

### farming / `chaos-avenger-s-armet` · PARTIAL

Chaos Avenger's Armet · 280 × 338 · `public/images/aqw/equipment-sets/chaos-avenger-s-armet.png` · SHA-256 `673e93b7b8cf63906d8ec6f5b870149c1340d021d863f6672d3ee04e7506899e`. [Wiki vật phẩm](https://aqwwiki.wikidot.com/chaos-avenger-s-armet) · [Ảnh gốc](https://i.imgur.com/CHXyWmR.png)

| Route ID | Quest ID | Field | Trước | Sau | Kết luận nguồn |
|---|---|---|---|---|---|
| ∅ | ∅ | Thông số | in_progress | in_progress | Đã đối chiếu tên, rarity và mô tả trên trang đúng vật phẩm. Metadata tổng thể còn thiếu bằng chứng cho các trường đang mở. |
| ∅ | ∅ | Thông số / Membership | in_progress | in_progress | Wiki đánh dấu freeplayer cho vật phẩm. Điều kiện mở map, shop hoặc quest được kiểm riêng. |
| ∅ | ∅ | Thông số / Rarity | in_progress | in_progress | Trang đúng vật phẩm ghi Champion Rarity. |
| ∅ | ∅ | Thông số / Availability | in_progress | in_progress | Nguồn xác nhận phương thức và điều kiện nhận. Chưa xác nhận tình trạng truy cập trong game tại thời điểm kiểm tra. |
| ∅ | ∅ | Thông số / Level | in_progress | in_progress | Trang vật phẩm chưa cung cấp Base Level. Cấp của quest hoặc map được ghi ở tuyến nhận. |
| ∅ | ∅ | Thông số / Mô tả | complete | complete | Đã so bản dịch trong catalog với mô tả Wiki của đúng biến thể. |
| ∅ | ∅ | Boost | not_applicable | in_progress | Nguồn hiện có chưa chứng minh boost âm tính cho món này. Mở lại nhãn N/A cũ. |
| `wiki-location` | ∅ | Nguyên liệu | missing | missing | Bảng giá shop xác nhận mua trực tiếp với 0 AC. Quest có vật liệu mở shop một lần cho cả bộ. Không áp dụng nguyên liệu riêng ở bước mua từng món. |
| `wiki-location` | ∅ | Hướng dẫn farm | complete | complete | Shop Chaos Avenger Class tại /join championdrakath bán món này giá 0 AC. Hoàn thành quest cấp 80 một lần để mở shop cho cả bộ. Sáu nguyên liệu nằm trong quest mở shop. |
| `wiki-location` | `hero-s-quests:chaos-avenger-class` | Nguyên liệu từng quest | complete | complete | Snapshot của panel Chaos Avenger Class khớp số lượng từng nguyên liệu. Quest mở shop dùng chung, bảng này ghi chi phí của một lần mở shop. |

### farming / `chaos-avenger-s-cloak` · PARTIAL

Chaos Avenger's Cloak · 403 × 538 · `public/images/aqw/equipment-sets/chaos-avenger-s-cloak.png` · SHA-256 `ccf6f5f7665597bcd517fcc5708b21e5e5f19b85e1cd330b8a55b61a0c9727e9`. [Wiki vật phẩm](https://aqwwiki.wikidot.com/chaos-avenger-s-cloak) · [Ảnh gốc](https://i.imgur.com/rNJxIyU.png)

| Route ID | Quest ID | Field | Trước | Sau | Kết luận nguồn |
|---|---|---|---|---|---|
| ∅ | ∅ | Thông số | in_progress | in_progress | Đã đối chiếu tên, rarity và mô tả trên trang đúng vật phẩm. Metadata tổng thể còn thiếu bằng chứng cho các trường đang mở. |
| ∅ | ∅ | Thông số / Membership | in_progress | in_progress | Wiki đánh dấu freeplayer cho vật phẩm. Điều kiện mở map, shop hoặc quest được kiểm riêng. |
| ∅ | ∅ | Thông số / Rarity | in_progress | in_progress | Trang đúng vật phẩm ghi Champion Rarity. |
| ∅ | ∅ | Thông số / Availability | in_progress | in_progress | Nguồn xác nhận phương thức và điều kiện nhận. Chưa xác nhận tình trạng truy cập trong game tại thời điểm kiểm tra. |
| ∅ | ∅ | Thông số / Level | in_progress | in_progress | Trang vật phẩm chưa cung cấp Base Level. Cấp của quest hoặc map được ghi ở tuyến nhận. |
| ∅ | ∅ | Thông số / Mô tả | complete | complete | Đã so bản dịch trong catalog với mô tả Wiki của đúng biến thể. |
| ∅ | ∅ | Boost | not_applicable | in_progress | Nguồn hiện có chưa chứng minh boost âm tính cho món này. Mở lại nhãn N/A cũ. |
| `wiki-location` | ∅ | Nguyên liệu | missing | missing | Bảng giá shop xác nhận mua trực tiếp với 0 AC. Quest có vật liệu mở shop một lần cho cả bộ. Không áp dụng nguyên liệu riêng ở bước mua từng món. |
| `wiki-location` | ∅ | Hướng dẫn farm | complete | complete | Shop Chaos Avenger Class tại /join championdrakath bán món này giá 0 AC. Hoàn thành quest cấp 80 một lần để mở shop cho cả bộ. Sáu nguyên liệu nằm trong quest mở shop. |
| `wiki-location` | `hero-s-quests:chaos-avenger-class` | Nguyên liệu từng quest | complete | complete | Snapshot của panel Chaos Avenger Class khớp số lượng từng nguyên liệu. Quest mở shop dùng chung, bảng này ghi chi phí của một lần mở shop. |

### farming / `chaos-avenger-s-greatsword` · PARTIAL

Chaos Avenger's Greatsword · 757 × 263 · `public/images/aqw/equipment-sets/chaos-avenger-s-greatsword.png` · SHA-256 `40c539ea109ffb3cccaf5d0bfbcbf9271890ef624eedcc062b3c7c5e0d74aad4`. [Wiki vật phẩm](https://aqwwiki.wikidot.com/chaos-avenger-s-greatsword) · [Ảnh gốc](https://imgur.com/x6AeBlz.png)

| Route ID | Quest ID | Field | Trước | Sau | Kết luận nguồn |
|---|---|---|---|---|---|
| ∅ | ∅ | Thông số | in_progress | in_progress | Đã đối chiếu tên, rarity và mô tả trên trang đúng vật phẩm. Metadata tổng thể còn thiếu bằng chứng cho các trường đang mở. |
| ∅ | ∅ | Thông số / Membership | in_progress | in_progress | Wiki đánh dấu freeplayer cho vật phẩm. Điều kiện mở map, shop hoặc quest được kiểm riêng. |
| ∅ | ∅ | Thông số / Rarity | in_progress | in_progress | Trang đúng vật phẩm ghi Champion Rarity. |
| ∅ | ∅ | Thông số / Availability | in_progress | in_progress | Nguồn xác nhận phương thức và điều kiện nhận. Chưa xác nhận tình trạng truy cập trong game tại thời điểm kiểm tra. |
| ∅ | ∅ | Thông số / Level | in_progress | in_progress | Trang vật phẩm chưa cung cấp Base Level. Cấp của quest hoặc map được ghi ở tuyến nhận. |
| ∅ | ∅ | Thông số / Mô tả | complete | complete | Đã so bản dịch trong catalog với mô tả Wiki của đúng biến thể. |
| ∅ | ∅ | Boost | not_applicable | in_progress | Nguồn hiện có chưa chứng minh boost âm tính cho món này. Mở lại nhãn N/A cũ. |
| `wiki-location` | ∅ | Nguyên liệu | missing | missing | Bảng giá shop xác nhận mua trực tiếp với 0 AC. Quest có vật liệu mở shop một lần cho cả bộ. Không áp dụng nguyên liệu riêng ở bước mua từng món. |
| `wiki-location` | ∅ | Hướng dẫn farm | complete | complete | Shop Chaos Avenger Class tại /join championdrakath bán món này giá 0 AC. Hoàn thành quest cấp 80 một lần để mở shop cho cả bộ. Sáu nguyên liệu nằm trong quest mở shop. |
| `wiki-location` | `hero-s-quests:chaos-avenger-class` | Nguyên liệu từng quest | complete | complete | Snapshot của panel Chaos Avenger Class khớp số lượng từng nguyên liệu. Quest mở shop dùng chung, bảng này ghi chi phí của một lần mở shop. |

### farming / `chaos-avenger-s-helm` · PARTIAL

Chaos Avenger's Helm · 402 × 405 · `public/images/aqw/equipment-sets/chaos-avenger-s-helm.png` · SHA-256 `56c066362ee990f3b99bdbfe79aa80bd57d9d8063570fb67e98966a605221164`. [Wiki vật phẩm](https://aqwwiki.wikidot.com/chaos-avenger-s-helm) · [Ảnh gốc](https://i.imgur.com/zx1ZhNc.png)

| Route ID | Quest ID | Field | Trước | Sau | Kết luận nguồn |
|---|---|---|---|---|---|
| ∅ | ∅ | Thông số | in_progress | in_progress | Đã đối chiếu tên, rarity và mô tả trên trang đúng vật phẩm. Metadata tổng thể còn thiếu bằng chứng cho các trường đang mở. |
| ∅ | ∅ | Thông số / Membership | in_progress | in_progress | Wiki đánh dấu freeplayer cho vật phẩm. Điều kiện mở map, shop hoặc quest được kiểm riêng. |
| ∅ | ∅ | Thông số / Rarity | in_progress | in_progress | Trang đúng vật phẩm ghi Champion Rarity. |
| ∅ | ∅ | Thông số / Availability | in_progress | in_progress | Nguồn xác nhận phương thức và điều kiện nhận. Chưa xác nhận tình trạng truy cập trong game tại thời điểm kiểm tra. |
| ∅ | ∅ | Thông số / Level | in_progress | in_progress | Trang vật phẩm chưa cung cấp Base Level. Cấp của quest hoặc map được ghi ở tuyến nhận. |
| ∅ | ∅ | Thông số / Mô tả | complete | complete | Đã so bản dịch trong catalog với mô tả Wiki của đúng biến thể. |
| ∅ | ∅ | Boost | not_applicable | in_progress | Nguồn hiện có chưa chứng minh boost âm tính cho món này. Mở lại nhãn N/A cũ. |
| `wiki-location` | ∅ | Nguyên liệu | missing | missing | Bảng giá shop xác nhận mua trực tiếp với 0 AC. Quest có vật liệu mở shop một lần cho cả bộ. Không áp dụng nguyên liệu riêng ở bước mua từng món. |
| `wiki-location` | ∅ | Hướng dẫn farm | complete | complete | Shop Chaos Avenger Class tại /join championdrakath bán món này giá 0 AC. Hoàn thành quest cấp 80 một lần để mở shop cho cả bộ. Sáu nguyên liệu nằm trong quest mở shop. |
| `wiki-location` | `hero-s-quests:chaos-avenger-class` | Nguyên liệu từng quest | complete | complete | Snapshot của panel Chaos Avenger Class khớp số lượng từng nguyên liệu. Quest mở shop dùng chung, bảng này ghi chi phí của một lần mở shop. |

### farming / `chaos-avenger-s-hook-blade` · PARTIAL

Chaos Avenger's Hook Blade · 764 × 351 · `public/images/aqw/equipment-sets/chaos-avenger-s-hook-blade.png` · SHA-256 `f1e5d1993c6958da74f9e93f6e093a2d1e1232efc3dd111b4e7bc6888f831311`. [Wiki vật phẩm](https://aqwwiki.wikidot.com/chaos-avenger-s-hook-blade) · [Ảnh gốc](https://i.imgur.com/siNIfNg.png)

| Route ID | Quest ID | Field | Trước | Sau | Kết luận nguồn |
|---|---|---|---|---|---|
| ∅ | ∅ | Thông số | in_progress | in_progress | Đã đối chiếu tên, rarity và mô tả trên trang đúng vật phẩm. Metadata tổng thể còn thiếu bằng chứng cho các trường đang mở. |
| ∅ | ∅ | Thông số / Membership | in_progress | in_progress | Wiki đánh dấu freeplayer cho vật phẩm. Điều kiện mở map, shop hoặc quest được kiểm riêng. |
| ∅ | ∅ | Thông số / Rarity | in_progress | in_progress | Trang đúng vật phẩm ghi Champion Rarity. |
| ∅ | ∅ | Thông số / Availability | in_progress | in_progress | Nguồn xác nhận phương thức và điều kiện nhận. Chưa xác nhận tình trạng truy cập trong game tại thời điểm kiểm tra. |
| ∅ | ∅ | Thông số / Level | in_progress | in_progress | Trang vật phẩm chưa cung cấp Base Level. Cấp của quest hoặc map được ghi ở tuyến nhận. |
| ∅ | ∅ | Thông số / Mô tả | complete | complete | Đã so bản dịch trong catalog với mô tả Wiki của đúng biến thể. |
| ∅ | ∅ | Boost | not_applicable | in_progress | Nguồn hiện có chưa chứng minh boost âm tính cho món này. Mở lại nhãn N/A cũ. |
| `wiki-location` | ∅ | Nguyên liệu | missing | missing | Bảng giá shop xác nhận mua trực tiếp với 0 AC. Quest có vật liệu mở shop một lần cho cả bộ. Không áp dụng nguyên liệu riêng ở bước mua từng món. |
| `wiki-location` | ∅ | Hướng dẫn farm | complete | complete | Shop Chaos Avenger Class tại /join championdrakath bán món này giá 0 AC. Hoàn thành quest cấp 80 một lần để mở shop cho cả bộ. Sáu nguyên liệu nằm trong quest mở shop. |
| `wiki-location` | `hero-s-quests:chaos-avenger-class` | Nguyên liệu từng quest | complete | complete | Snapshot của panel Chaos Avenger Class khớp số lượng từng nguyên liệu. Quest mở shop dùng chung, bảng này ghi chi phí của một lần mở shop. |

### farming / `chaos-avenger-s-tentacled-armet` · PARTIAL

Chaos Avenger's Tentacled Armet · 463 × 364 · `public/images/aqw/equipment-sets/chaos-avenger-s-tentacled-armet.png` · SHA-256 `ae36816b2a3c5d254ca98a196b90e97c2294b0b740680b26ca5880cdd888d5cb`. [Wiki vật phẩm](https://aqwwiki.wikidot.com/chaos-avenger-s-tentacled-armet) · [Ảnh gốc](https://i.imgur.com/8LjUACD.png)

| Route ID | Quest ID | Field | Trước | Sau | Kết luận nguồn |
|---|---|---|---|---|---|
| ∅ | ∅ | Thông số | in_progress | in_progress | Đã đối chiếu tên, rarity và mô tả trên trang đúng vật phẩm. Metadata tổng thể còn thiếu bằng chứng cho các trường đang mở. |
| ∅ | ∅ | Thông số / Membership | in_progress | in_progress | Wiki đánh dấu freeplayer cho vật phẩm. Điều kiện mở map, shop hoặc quest được kiểm riêng. |
| ∅ | ∅ | Thông số / Rarity | in_progress | in_progress | Trang đúng vật phẩm ghi Champion Rarity. |
| ∅ | ∅ | Thông số / Availability | in_progress | in_progress | Nguồn xác nhận phương thức và điều kiện nhận. Chưa xác nhận tình trạng truy cập trong game tại thời điểm kiểm tra. |
| ∅ | ∅ | Thông số / Level | in_progress | in_progress | Trang vật phẩm chưa cung cấp Base Level. Cấp của quest hoặc map được ghi ở tuyến nhận. |
| ∅ | ∅ | Thông số / Mô tả | complete | complete | Đã so bản dịch trong catalog với mô tả Wiki của đúng biến thể. |
| ∅ | ∅ | Boost | not_applicable | in_progress | Nguồn hiện có chưa chứng minh boost âm tính cho món này. Mở lại nhãn N/A cũ. |
| `wiki-location` | ∅ | Nguyên liệu | missing | missing | Bảng giá shop xác nhận mua trực tiếp với 0 AC. Quest có vật liệu mở shop một lần cho cả bộ. Không áp dụng nguyên liệu riêng ở bước mua từng món. |
| `wiki-location` | ∅ | Hướng dẫn farm | complete | complete | Shop Chaos Avenger Class tại /join championdrakath bán món này giá 0 AC. Hoàn thành quest cấp 80 một lần để mở shop cho cả bộ. Sáu nguyên liệu nằm trong quest mở shop. |
| `wiki-location` | `hero-s-quests:chaos-avenger-class` | Nguyên liệu từng quest | complete | complete | Snapshot của panel Chaos Avenger Class khớp số lượng từng nguyên liệu. Quest mở shop dùng chung, bảng này ghi chi phí của một lần mở shop. |

### farming / `classic-hollowborn-paladin-armor` · PARTIAL

Classic Hollowborn Paladin Armor · 370 × 608 · `public/images/aqw/farm-reviewed/classic-hollowborn-paladin-armor.png` · SHA-256 `2a9179427f287e3875394da36e4b92805e4817569775091644e0b4568bd53cec`. [Wiki vật phẩm](https://aqwwiki.wikidot.com/classic-hollowborn-paladin-armor) · [Ảnh gốc](https://i.imgur.com/MKuIGvz.png)

| Route ID | Quest ID | Field | Trước | Sau | Kết luận nguồn |
|---|---|---|---|---|---|
| ∅ | ∅ | Thông số | in_progress | in_progress | Đã đối chiếu tên, rarity và mô tả trên trang đúng vật phẩm. Metadata tổng thể còn thiếu bằng chứng cho các trường đang mở. |
| ∅ | ∅ | Thông số / Membership | in_progress | in_progress | Wiki đánh dấu freeplayer cho vật phẩm. Điều kiện mở map, shop hoặc quest được kiểm riêng. |
| ∅ | ∅ | Thông số / Rarity | in_progress | in_progress | Trang đúng vật phẩm ghi Epic Rarity. |
| ∅ | ∅ | Thông số / Availability | in_progress | in_progress | Nguồn xác nhận phương thức và điều kiện nhận. Chưa xác nhận tình trạng truy cập trong game tại thời điểm kiểm tra. |
| ∅ | ∅ | Thông số / Level | in_progress | complete | Wiki ghi Base Level 65. |
| ∅ | ∅ | Thông số / Mô tả | complete | complete | Đã so bản dịch trong catalog với mô tả Wiki của đúng biến thể. |
| ∅ | ∅ | Boost | missing | complete | Notes của Wiki nêu hiệu ứng khi trang bị. damageToTagged 25% Human |
| `wiki-location` | ∅ | Nguyên liệu | in_progress | in_progress | The Post Summoning ở cấp 100, giữ Lae’s Hardcore Contract và Hollowborn Shadow of Fate, nộp Shadow Seal ×1 và Human Soul ×50 rồi chọn giáp. Còn tổng vật liệu và các nhánh thay thế để mở quest. |
| `wiki-location` | ∅ | Hướng dẫn farm | complete | complete | The Post Summoning ở cấp 100, giữ Lae’s Hardcore Contract và Hollowborn Shadow of Fate, nộp Shadow Seal ×1 và Human Soul ×50 rồi chọn giáp. Còn tổng vật liệu và các nhánh thay thế để mở quest. |
| `wiki-location` | `reviewed-acquire` | Nguyên liệu từng quest | complete | complete | Bảng theo lượt khớp panel nhận trực tiếp của quest. The Post Summoning ở cấp 100, giữ Lae’s Hardcore Contract và Hollowborn Shadow of Fate, nộp Shadow Seal ×1 và Human Soul ×50 rồi chọn giáp. Còn tổng vật liệu và các nhánh thay thế để mở quest. |
| `wiki-location` | `lae-s-quests:now-we-re-talking` | Nguyên liệu từng quest | complete | complete | Snapshot của panel Now We're Talking! khớp số lượng từng nguyên liệu. |
| `wiki-location` | `chaos-lord-s-quest:defeat-the-13th-lord-of-chaos` | Nguyên liệu từng quest | complete | complete | Snapshot của panel Defeat the 13th Lord of Chaos khớp số lượng từng nguyên liệu. |
| `wiki-location` | `final-showdown-s-quest:the-final-showdown` | Nguyên liệu từng quest | complete | complete | Snapshot của panel The Final Showdown! khớp số lượng từng nguyên liệu. |
| `wiki-location` | `death-s-dealer-s-quests:arrive-in-the-underworld` | Nguyên liệu từng quest | complete | complete | Snapshot của panel Arrive in the Underworld khớp số lượng từng nguyên liệu. |
| `wiki-location` | `death-s-dealer-s-quests:search-for-death-s-lair` | Nguyên liệu từng quest | complete | complete | Snapshot của panel Search for Death's Lair khớp số lượng từng nguyên liệu. |
| `wiki-location` | `death-s-dealer-s-quests:find-your-way-to-death-s-lair` | Nguyên liệu từng quest | complete | complete | Snapshot của panel Find Your Way to Death's Lair khớp số lượng từng nguyên liệu. |
| `wiki-location` | `death-s-dealer-s-quests:beat-death` | Nguyên liệu từng quest | complete | complete | Snapshot của panel Beat Death! khớp số lượng từng nguyên liệu. |
| `wiki-location` | `artix-s-quests:reforging-the-blinding-light` | Nguyên liệu từng quest | complete | complete | Snapshot của panel Reforging the Blinding Light khớp số lượng từng nguyên liệu. |
| `wiki-location` | `artix-s-quests:secret-order-of-undead-slayers` | Nguyên liệu từng quest | complete | complete | Snapshot của panel Secret Order of Undead Slayers khớp số lượng từng nguyên liệu. |
| `wiki-location` | `artix-s-quests:essential-essences` | Nguyên liệu từng quest | complete | complete | Snapshot của panel Essential Essences khớp số lượng từng nguyên liệu. |
| `wiki-location` | `artix-s-quests:bust-some-dust` | Nguyên liệu từng quest | complete | complete | Snapshot của panel Bust some Dust khớp số lượng từng nguyên liệu. |
| `wiki-location` | `artix-s-quests:a-loyal-follower` | Nguyên liệu từng quest | complete | complete | Snapshot của panel A Loyal Follower khớp số lượng từng nguyên liệu. |
| `wiki-location` | `artix-s-quests:mine-crafting` | Nguyên liệu từng quest | complete | complete | Snapshot của panel Mine Crafting khớp số lượng từng nguyên liệu. |
| `wiki-location` | `artix-s-quests:celestial-copper-enchantment` | Nguyên liệu từng quest | complete | complete | Snapshot của panel Celestial Copper Enchantment khớp số lượng từng nguyên liệu. |
| `wiki-location` | `artix-s-quests:sanctified-silver-enchantment` | Nguyên liệu từng quest | complete | complete | Snapshot của panel Sanctified Silver Enchantment khớp số lượng từng nguyên liệu. |
| `wiki-location` | `artix-s-quests:blessed-barium-enchantment` | Nguyên liệu từng quest | complete | complete | Snapshot của panel Blessed Barium Enchantment khớp số lượng từng nguyên liệu. |
| `wiki-location` | `artix-s-quests:celestial-copper-of-destiny` | Nguyên liệu từng quest | complete | complete | Snapshot của panel Celestial Copper of Destiny khớp số lượng từng nguyên liệu. |
| `wiki-location` | `artix-s-quests:basic-weapon-kit-construction` | Nguyên liệu từng quest | complete | complete | Snapshot của panel Basic Weapon Kit Construction khớp số lượng từng nguyên liệu. |
| `wiki-location` | `artix-s-quests:advanced-weapon-kit-construction` | Nguyên liệu từng quest | complete | complete | Snapshot của panel Advanced Weapon Kit Construction khớp số lượng từng nguyên liệu. |
| `wiki-location` | `artix-s-quests:ultimate-weapon-kit-construction` | Nguyên liệu từng quest | complete | complete | Snapshot của panel Ultimate Weapon Kit Construction khớp số lượng từng nguyên liệu. |
| `wiki-location` | `artix-s-quests:finding-fragments-with-blinding-mace` | Nguyên liệu từng quest | complete | complete | Snapshot của panel Finding Fragments with Blinding Mace khớp số lượng từng nguyên liệu. |
| `wiki-location` | `artix-s-quests:finding-fragments-with-blinding-bow` | Nguyên liệu từng quest | complete | complete | Snapshot của panel Finding Fragments with Blinding Bow khớp số lượng từng nguyên liệu. |
| `wiki-location` | `artix-s-quests:finding-fragments-with-blinding-blade` | Nguyên liệu từng quest | complete | complete | Snapshot của panel Finding Fragments with Blinding Blade khớp số lượng từng nguyên liệu. |
| `wiki-location` | `artix-s-quests:the-blinding-light-of-destiny` | Nguyên liệu từng quest | complete | complete | Snapshot của panel The Blinding Light of Destiny khớp số lượng từng nguyên liệu. |
| `wiki-location` | `confrontation-s-quests:build-drakath-s-armor` | Nguyên liệu từng quest | complete | complete | Snapshot của panel Build Drakath's Armor khớp số lượng từng nguyên liệu. |
| `wiki-location` | `chaorrupted-time-travel-fairy-s-quest:ascended-drakath-gear` | Nguyên liệu từng quest | complete | complete | Snapshot của panel Ascended Drakath Gear khớp số lượng từng nguyên liệu. |
| `wiki-location` | `lae-s-quests:let-s-get-you-a-suit` | Nguyên liệu từng quest | complete | complete | Snapshot của panel Let's Get You a Suit khớp số lượng từng nguyên liệu. |
| `wiki-location` | `lae-s-quests:i-got-your-back-and-your-top` | Nguyên liệu từng quest | complete | complete | Snapshot của panel I Got your Back (and your Top) khớp số lượng từng nguyên liệu. |
| `wiki-location` | `lae-s-quests:the-dark-sacrifice` | Nguyên liệu từng quest | complete | complete | Snapshot của panel The Dark Sacrifice khớp số lượng từng nguyên liệu. |
| `wiki-location` | `lae-s-quests:the-post-summoning` | Nguyên liệu từng quest | complete | complete | Snapshot của panel The Post Summoning khớp số lượng từng nguyên liệu. |

### farming / `corrupted-dragon-slayer` · PARTIAL

Corrupted Dragon Slayer · 719 × 262 · `public/images/aqw/farm-reviewed/corrupted-dragon-slayer.png` · SHA-256 `6e70b443e3318ff0ef7885bd60b977a3f2216a2f91029dc99c285cb18d92eb7b`. [Wiki vật phẩm](https://aqwwiki.wikidot.com/corrupted-dragon-slayer) · [Ảnh gốc](http://i.imgur.com/LcNH9ZI.png)

| Route ID | Quest ID | Field | Trước | Sau | Kết luận nguồn |
|---|---|---|---|---|---|
| ∅ | ∅ | Thông số | in_progress | in_progress | Đã đối chiếu tên, rarity và mô tả trên trang đúng vật phẩm. Metadata tổng thể còn thiếu bằng chứng cho các trường đang mở. |
| ∅ | ∅ | Thông số / Membership | in_progress | in_progress | Trang Corrupted Dragon Slayer và guide chưa xác định membership riêng của kiếm. Quest yêu cầu Undead Champion (Armor) trong túi đồ. |
| ∅ | ∅ | Thông số / Rarity | in_progress | in_progress | Trang đúng vật phẩm ghi Artifact Rarity. |
| ∅ | ∅ | Thông số / Availability | in_progress | in_progress | Nguồn xác nhận phương thức và điều kiện nhận. Chưa xác nhận tình trạng truy cập trong game tại thời điểm kiểm tra. |
| ∅ | ∅ | Thông số / Level | in_progress | complete | Wiki ghi Base Level 30. |
| ∅ | ∅ | Thông số / Mô tả | complete | complete | Đã so bản dịch trong catalog với mô tả Wiki của đúng biến thể. |
| ∅ | ∅ | Boost | not_applicable | in_progress | Nguồn hiện có chưa chứng minh boost âm tính cho món này. Mở lại nhãn N/A cũ. |
| `wiki-location` | ∅ | Nguyên liệu | missing | in_progress | Legion Exercise Number 4 cần giữ Undead Champion (Armor), nộp Soul Scythe ×1, Frostbit Skull ×15 và Potent Viper’s Blood ×1. Kiếm có thể rơi ngẫu nhiên khi trả quest. Guide ghi 4% DC nhưng Wiki chỉ xác nhận ngẫu nhiên. Chưa xác nhận tỷ lệ hay số lượt. |
| `wiki-location` | ∅ | Hướng dẫn farm | in_progress | complete | Legion Exercise Number 4 cần giữ Undead Champion (Armor), nộp Soul Scythe ×1, Frostbit Skull ×15 và Potent Viper’s Blood ×1. Kiếm có thể rơi ngẫu nhiên khi trả quest. Guide ghi 4% DC nhưng Wiki chỉ xác nhận ngẫu nhiên. Chưa xác nhận tỷ lệ hay số lượt. |
| `wiki-location` | `dage-the-evil-s-champion-quests:legion-exercise-number-4` | Nguyên liệu từng quest | in_progress | complete | Snapshot của panel Legion Exercise Number 4 khớp số lượng từng nguyên liệu. Kiếm có thể nhận ngẫu nhiên. |

### farming / `crystal-phoenix-blade-of-nulgath` · PARTIAL

Crystal Phoenix Blade of Nulgath · 714 × 224 · `public/images/aqw/farm-reviewed/crystal-phoenix-blade-of-nulgath.png` · SHA-256 `6fb01ba296ed58ace3772bcc79ed4a9da09ba30e7ce994ec6d1ccbd7a4ba26e9`. [Wiki vật phẩm](https://aqwwiki.wikidot.com/crystal-phoenix-blade-of-nulgath) · [Ảnh gốc](http://i.imgur.com/TtJrTI6.png)

| Route ID | Quest ID | Field | Trước | Sau | Kết luận nguồn |
|---|---|---|---|---|---|
| ∅ | ∅ | Thông số | in_progress | in_progress | Đã đối chiếu tên, rarity và mô tả trên trang đúng vật phẩm. Metadata tổng thể còn thiếu bằng chứng cho các trường đang mở. |
| ∅ | ∅ | Thông số / Membership | in_progress | in_progress | Wiki đánh dấu freeplayer cho vật phẩm. Điều kiện mở map, shop hoặc quest được kiểm riêng. |
| ∅ | ∅ | Thông số / Rarity | in_progress | in_progress | Trang đúng vật phẩm ghi Weird Rarity. |
| ∅ | ∅ | Thông số / Availability | in_progress | in_progress | Nguồn xác nhận phương thức và điều kiện nhận. Chưa xác nhận tình trạng truy cập trong game tại thời điểm kiểm tra. |
| ∅ | ∅ | Thông số / Level | in_progress | in_progress | Trang vật phẩm chưa cung cấp Base Level. Cấp của quest hoặc map được ghi ở tuyến nhận. |
| ∅ | ∅ | Thông số / Mô tả | complete | complete | Đã so bản dịch trong catalog với mô tả Wiki của đúng biến thể. |
| ∅ | ∅ | Boost | not_applicable | in_progress | Nguồn hiện có chưa chứng minh boost âm tính cho món này. Mở lại nhãn N/A cũ. |
| `wiki-location` | ∅ | Nguyên liệu | in_progress | complete | Yulgar đổi bản Dual có sẵn lấy bản đơn, yêu cầu Golden 8th Birthday Candle để vào map. Quest Juggernaut là tuyến nhận kiếm độc lập. Có bảy nguyên liệu và một lựa chọn phần thưởng. Unidentified 13 là điều kiện sở hữu. |
| `wiki-location` | ∅ | Hướng dẫn farm | complete | complete | Yulgar đổi bản Dual có sẵn lấy bản đơn, yêu cầu Golden 8th Birthday Candle để vào map. Quest Juggernaut là tuyến nhận kiếm độc lập. Có bảy nguyên liệu và một lựa chọn phần thưởng. Unidentified 13 là điều kiện sở hữu. |
| `wiki-location` | ∅ | Nguyên liệu từng quest | missing | missing | Bước nhận từ Yulgar là đổi một Dual Crystal có sẵn. Không áp dụng bảng nguyên liệu từng quest cho tuyến này. |

## Khóa mới ngoài baseline

| ID | Route ID | Quest ID | Field | Sau |
|---|---|---|---|---|
| `crystal-phoenix-blade-of-nulgath` | `juggernaut-items-of-nulgath` | ∅ | Nguyên liệu | in_progress |
| `crystal-phoenix-blade-of-nulgath` | `juggernaut-items-of-nulgath` | ∅ | Hướng dẫn farm | complete |
| `crystal-phoenix-blade-of-nulgath` | `juggernaut-items-of-nulgath` | nulgath-s-quests:juggernaut-items-of-nulgath | Nguyên liệu từng quest | complete |
