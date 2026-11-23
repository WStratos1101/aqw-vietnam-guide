# Nghiên cứu nguồn Awe / Forge Enhancements — 21/11/2026

## Phân chia theo vị trí yêu cầu

**AWE (Museum):** 5 Weapon Traits (Spiral Carve, Awe Blast, Mana Vamp, Health Vamp, Powerword Die). Docs `Farming Item Guide` khoảng dòng 2135–2170, Quest Valencia. Để unlock, hoàn thành 5 quest Blade of Awe, sau đó nhận quyền mua Awe Enhancements ở Museum. Quest `Awe Enhancements At Home` là tùy chọn lấy Wall Awe Plaque.

**BLACKSMITHING (Forge):** 22 Enhancements: 10 Weapon, 6 Helm, 6 Cape. Docs dòng 2421–2805 (3 quest base và các quest trait). Forge Cysero ở `/join forge` và Rank Blacksmithing/cấp tùy quest.

## Trang nguồn đã kiểm tra

- AQW official (hiệu ứng được mô tả định lượng): https://www.aq.com/lore/guides/enhancementtraits
- AQW Wiki Valencia Quests: https://aqwwiki.wikidot.com/valencia-s-quests
- AQW Wiki Awe shop mẫu: https://aqwwiki.wikidot.com/lucky-awe-enh
- AQW Wiki Forge Quests: https://aqwwiki.wikidot.com/cysero-s-forge-s-quests
- AQW Wiki Forge Weapon: https://aqwwiki.wikidot.com/forge-weapon-enhancements
- AQW Wiki Forge Helm: https://aqwwiki.wikidot.com/forge-helmet-enhancements
- AQW Wiki Forge Cape: https://aqwwiki.wikidot.com/forge-cape-enhancements
- Artix Blacksmithing release announcement: https://www.aq.com/gamedesignnotes/aqw-7jul22-blacksmithingupdate-8842
- Tài liệu người dùng: Farming Item Guide, 9.212 dòng, SHA-256 ở `data/enhancement-research-seed.json`.

**Thông tin khác biệt cần giữ:**

- `Awe` là một *trait* trên nhiều stat patterns; không phải 5 vật phẩm có thể merge như vũ khí.
- `Forge` là nhóm source / faction: Weapon/Cape/Helm phải tách identity.
- `Vim` và `Examen` có **Ether** giảm 33% Mana Consumption; `Anima` và `Pneuma` có **Clairvoyance** tăng 10% Hit Chance.
- `Hearty` là stat-focused và không có quest Cysero độc lập. Requires Rank 7 Grimskull Trolling theo Wiki; docs cũng xác nhận.
- `Forge base` trong 3 slot không có proc đặc biệt.
- `Praxis`, `Ravenous` được official ghi có thể thay đổi; Codex phải đối chiếu hiện hành với Wiki và ghi ngày kiểm chứng.
- V4 Farm hiện không hỗ trợ category `Enhancements` trong schema/validator và `Boost` hiện hiển thị chung. Phải sửa riêng đường hiển thị Enhancement, không đổi Boost toàn site.
- Wiki có trang chung cho từng slot, không giả lập một canonical wiki URL riêng cho mỗi trait.

## Trạng thái nguồn

Dữ liệu `enhancement-research-seed.json` là tóm lược, không phải bài Wiki gốc hay production catalog. Nội dung số liệu đã đối chiếu từ AQ.com/Wiki trong phiên, nhưng khi áp dụng vào site cần mở lại Wiki, kiểm tra thay đổi mới và lưu evidence ngày/URL. Bảng stats theo level/giá ở Wiki cần được trích có cấu trúc bởi Codex; seed không tự chép toàn bộ bảng do có nhiều lựa chọn level.
