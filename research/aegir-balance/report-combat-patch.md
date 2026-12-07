# Aegir Nameless Hunter • Combat Balance

## Quy tắc cập nhật

| Cơ chế | Trước | Sau |
| --- | --- | --- |
| Auto Attack | Có thể tiêu hết Humanity | Tự dừng ở 0–2 và tiếp tục khi trên 2 |
| Shared Burden | −20% All Out, −30% Healing Intake, +20% All In | −10%, −15%, +10%. Vẫn áp lên đồng minh trong 4 giây và làm mới kể cả khi đánh hụt |
| Erosion | Mô hình dùng cap 6, mô tả thiếu giới hạn | Ghi rõ cap 6 trên từng mục tiêu. Đạt cap là −6% Dodge và −18% All Out |
| Skill 5, 0 stack | Hồi 10 Humanity | Hồi 0 Humanity. Vẫn mất 2 Humanity để dùng |
| Skill 5, 1–19 / 20 stack | Hồi 10 / đầy 25 Humanity | Hồi 10 / đầy 25 Humanity |
| Nuke tại 20 stack | 480.000 cơ bản, 552.000 với 6 Insight | 480.000 / 552.000 |

Snapshot dùng stack lúc bắt đầu cast. Quy tắc `onHit` có sẵn của Skill 5 được giữ nguyên. Nếu mục tiêu chuyển sang bất khả xâm phạm trước impact, mô hình ghi nhận miss, trừ 2 Humanity và giữ các aura chưa bị tiêu thụ. Normalized nuke và DoT không Crit. Đòn Skill 1–4 vẫn dùng mô hình Crit hiện có. DoT theo Damage Type của snapshot, dùng tổng hệ số 0,25 mỗi stack Prey’s Smell hoặc Erosion đã tiêu thụ, chia thành bốn tick cách nhau 1 giây.

Ở 20 stack, riêng Corrupted Hunter cho +40% All In. Tính thêm Hunter Song và 0–6 Equation Break, All In thuần trong mô hình là +38% đến +26% trước Damage Resistance. Full release giữ −1000% All In trong 2 giây. Damage thường có sàn 0. Mô hình bỏ qua defensive release cho True Damage, đòn bắt buộc, sát thương cơ chế và wipe. Boss Shield vẫn giới hạn nuke lẫn DoT. Cửa sổ bảo vệ pha hoặc Damage Reversal được mô hình hóa bằng khoảng ngừng đánh. Cơ chế Ones và thứ tự xử lý riêng của AQW chưa được mô phỏng.

## Rotation và kết quả

Quét 360 chính sách ưu tiên trên cùng fixture 6.000 Base Hybrid Damage, action lock 0,35 giây, sàn cooldown 0,75 giây, Haste cap 50%. So sánh trước và sau chạy lại từ cùng working tree và cùng điều kiện. Chỉ combo Nuke xuất hiện trên Codex.

- **Nuke** ưu tiên 4 → 2 → 3 và để Auto Attack chạy khi trên 2 Humanity. Nuke đầu lúc 12,170 giây với 20 Corrupted Hunter, 6 Insight, 6 Prey’s Smell, 6 Erosion và 6 Humanity. Chạm 20 Corrupted Hunter lần đầu lúc 8,180 giây và 6 Insight lúc 9,660 giây. Đòn đầu kèm tối đa 18.000 DoT đã lên lịch.
- **Duy trì nội bộ** ưu tiên 2 → 3 → 4, nuke đầu lúc 9,635 giây và thực hiện 12 nuke trong 120 giây. Kết quả này dùng để so sánh throughput, trang chỉ có Nuke.
- Sau nuke tích lại các aura. Ở 2 Humanity, dừng builder chủ động. Nuke sớm khi có Corrupted Hunter nếu hồi chiêu và Homeland Elegy đang hồi. Nếu Corrupted Hunter đã hết, chờ vật phẩm hoặc thoát combat. Dùng Homeland Elegy dưới 5 Humanity khi cần. Từ 4 Humanity và 20 Corrupted Hunter, vật phẩm đưa về 14 Humanity và 15 Corrupted Hunter.
- Trong 120 giây của policy Nuke, Humanity trước từng nuke là 6, 3, 2, 6, 2, 2, 6, 3, 2, 6. Cả 10 chu kỳ đều trở về 25. Dùng vật phẩm 4 lần, kết thúc ở 5 Humanity. Chu kỳ trung bình 11,00 giây. Nuke trung bình 530.400, chiếm 52,4% damage. DoT đạt 1.325 DPS. Uptime Predator buff, Erosion và Prey’s Smell lần lượt 89,9%, 90,2% và 92,5%.

| Chính sách | 15 giây | 30 giây | 60 giây | 120 giây |
| --- | ---: | ---: | ---: | ---: |
| Nuke trước → sau | 75.985 → 75.985 | 76.693 → 76.693 | 83.226 → 83.226 | 84.352 → 84.352 |
| Duy trì trước → sau | 73.740 → 73.740 | 93.743 → 93.743 | 94.484 → 94.484 | 94.820 → 94.820 |

| Kịch bản 120 giây | DPS trước → sau | Quan sát |
| --- | ---: | --- |
| Boss Dodge cao | 75.194 → 75.737 | Humanity cuối tăng 0 → 8 |
| Boss ngừng nhận đòn 6 giây | 17.025 → 38.612 | Nuke tăng 4 → 14 |
| Bắt đầu 1 Humanity, vật phẩm sẵn sau 6 giây | 11.298 → 34.857 | Policy bảo toàn Humanity trước lúc hồi |
| Party PvE | 127.172 → 127.172 | Shared Burden uptime 98,8%. Mỗi đồng minh mất 23.800 → 11.900 damage theo fixture và nhận 36.183 → 33.192 damage |
| Party PvE giữ Skill 3 | 136.654 → 136.654 | Không có Shared Burden. HP thấp nhất của caster là 109 so với 8.836 khi dùng Skill 3 |
| Farming hai mục tiêu | 95.751 → 95.751 | Skill 4 có thể tạo damage trên hai mục tiêu nhưng vẫn chỉ thêm một stack Corrupted Hunter |
| Nuke ngay khi có thể, không vật phẩm | 10.425 → 31.465 | 16 nuke sau patch. Nuke 0 stack không hồi tài nguyên. Nuke sớm lặp được ở 8 stack trong fixture nhưng DPS thấp hơn nhiều |

Fixture solo Base Hybrid 4.000 đạt 55.373 DPS. Solo Boss Shield và sát thương áp lực cao đạt 6.055 DPS trong cửa sổ 120 giây, caster gục ở giây 21. Fixture Ultra có ba đồng minh và Shield đạt 28.044 DPS, caster gục ở giây 55. Đòn bắt buộc loại forced bỏ qua defensive release, fixture đạt 12.838 DPS và caster gục ở giây 28. Đây là tín hiệu rủi ro sống sót, phụ thuộc profile sát thương giả định. Khi phối hợp đội, cân nhắc trì hoãn Skill 3 lúc cả đội cần hồi máu hay burst. Ở 98,8% uptime, Healing Intake penalty bình quân theo thời gian là khoảng 14,8%.

`nuke-rotation.json` lưu bảng 4 cửa sổ, 4 mức Haste ngoài class và 5 mức effective hit của đòn có thể hụt. Mỗi ô lấy trung bình ba seed. Các skill có quy tắc trúng riêng trong spec giữ nguyên quy tắc đó. Một số ô Haste cao cho DPS thấp hơn vì shared action lock thay đổi cơ hội dùng kỹ năng và điểm tiêu Humanity. Đây là độ nhạy của policy đang dạy, không phải tối ưu từng ô. Case chuyển mục tiêu, hết hạn, miss Skill 5, cap và 0/1/19/20 stack có kiểm thử trực tiếp trong `test-simulation.py`.

## Enhancement

Full Hybrid là stat model. Các mẫu Class Enhancement dưới đây dùng số liệu Lv100 không Legend từ mục Armor Enhancement. Artix xác nhận hướng chuyển đổi của Full Hybrid, STR → Attack Power, INT → Spell Power và END → Max HP. Mô hình ANH hiện có Base Hybrid Damage làm đầu vào, chưa có công thức chuyển Core Stats sang damage và Haste được kiểm chứng cho class này. So sánh dưới đây theo chỉ số trang bị và hướng tác động, phần Forge mô phỏng riêng độ nhạy của trait. [Stat Models](https://www.aq.com/lore/guides/stats) · [Forge Traits](https://www.aq.com/Lore/Guides/EnhancementTraits)

| Mẫu | STR | INT | DEX | WIS | END | LUK | Định hướng |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| Lucky | 15 | 15 | 15 | 15 | 15 | 75 | Crit cho chu kỳ tích stack. [Lv 100 Lucky](https://aqwwiki.wikidot.com/lvl-50-lucky-enh) |
| Fighter | 66 | 0 | 19 | 0 | 64 | 0 | Physical và dự trữ HP. [Lv 100 Fighter](https://aqwwiki.wikidot.com/lvl-50-fighter-enh) |
| Wizard | 0 | 75 | 0 | 30 | 15 | 30 | Ưu tiên Spell Power khi cần Magical Damage. [Lv 100 Wizard](https://aqwwiki.wikidot.com/lvl-50-wizard-enh) |
| Hybrid | 42 | 40 | 30 | 0 | 37 | 0 | Mẫu trang bị cân bằng STR và INT. [Lv 100 Hybrid](https://aqwwiki.wikidot.com/lvl-50-hybrid-enh) |

Standard dùng Lucky + Valiance/Forge/Penitence và Survivability dùng Fighter + Valiance/Hearty/Penitence. Ba build còn lại dùng Lucky với Ravenous, Arcana’s Concerto hoặc Lacerate. Trong một fixture Ultra 120 giây với độ trượt và Boss Shield, các mô hình trait lần lượt cho 20.490, 21.025, 24.031, 13.098 và 32.337 DPS. Hearty dùng độ nhạy HP +10%, không thay thế công thức Core Stats thật. Lacerate giúp môi trường Dodge của fixture, nên không suy rộng thứ hạng này sang boss khác. Không có proc hồi Mana nào hồi Humanity hay tạo Corrupted Hunter.

## Tái lập

Chạy từ repo root.

```sh
python3 research/aegir-balance/nuke_rotation.py
python3 research/aegir-balance/export-codex.py
python3 research/aegir-balance/test-simulation.py
python3 research/aegir-balance/test-nuke-rotation.py
node --test tests/aegir-class-concept.test.mjs
```
