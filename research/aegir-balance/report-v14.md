# Aegir’s Unnamed Hunter V1.4 — mô phỏng cân bằng

Chọn **18 giây**, **+0,3% Incoming Damage mỗi stack**, tối đa **+6% ở 20 stack**. Giữ nguyên power và cooldown của cả năm skill. Các kết quả trong báo cáo này sử dụng mô hình fan-made trong repo.

## So sánh trước và sau

| Incoming Damage mỗi stack | DPS 15 giây | DPS 30 giây | DPS 60 giây |
| --- | ---: | ---: | ---: |
| 0% · V1.4 không modifier | 175.972 | 177.599 | 179.923 |
| **0,3% · V1.4 chọn** | **184.046** | **182.954** | **185.332** |
| 0,5% | 189.429 | 186.524 | 188.937 |
| 0,75% | 196.157 | 190.987 | 193.445 |
| 1% | 202.886 | 195.449 | 197.952 |
| 1,25% | 209.614 | 199.912 | 202.459 |

Baseline V1.3 đã lưu cho 15/30/60 giây là 175.972/177.599/179.923. Cập nhật chi phí và hồi HP không đổi DPS trên dummy không gây sát thương khi tắt modifier. So với V1.3, cấu hình chọn tăng khoảng 4,59% / 3,01% / 3,01%. Mức thấp nhất trong bốn ứng viên ban đầu đã vượt trần burst tham chiếu 185k, nên thử thêm 0,3%. Mỗi tỷ lệ dùng lại bộ tìm kiếm 408 policy trên cùng điều kiện.

Mức Incoming Damage tại 0/10/15/20 stack lần lượt là 0%/3%/4,5%/6%. Đây là một hệ số riêng dựa trực tiếp trên Corrupted Hunter hiện có, không tạo counter thứ hai. Simulator giữ riêng các nguồn giảm kháng hiện có, áp Incoming Damage một lần cho hit 1–4, rồi áp immunity, shield và cap trước khi lưu lượng damage hợp lệ. Skill 5 chỉ dùng ledger 15 giây và hệ số nuke, vẫn kiểm tra giới hạn boss. Ledger reset sau skill 5, mark hết hạn hoặc mục tiêu chết. Không ghi lại nuke.

Burst của Target vẫn dùng 40 đòn 1–4, chạm 20 stack tại 7,10 giây và nuke tại 15,00 giây. Recorded Damage 784.522, nuke 1.961.304 và tổng 2.760.693. Party support giả định tăng từ 292.954 lên 301.463 DPS cá nhân. Bỏ skill 3 để không áp Shared Burden tăng từ 150.759 lên 157.247 DPS trên dummy và bỏ nguồn lifesteal. Mô hình đo DPS của caster, chưa tính tổng damage đồng minh được hưởng lợi từ Incoming Damage.

## Thời lượng và gián đoạn

Quét 450 ca ở duration 12/15/18/20/25 giây, action lock 0,35/0,60/0,80 giây, Haste nền 0%/25%, với khoảng dừng 0/2/3/4/5 giây tại mốc 5/10/16 giây. Policy thử dùng nuke khi đủ 20 stack và 4 Insight hoặc tại điểm kết thúc. Trong từng tổ hợp lock/Haste/điểm dừng, thay duration cho kết quả giống nhau. Stack refresh nhanh hơn duration ngắn nhất khi phép thử chỉ dừng tối đa 5 giây. Giữ 18 giây vì các ca này chưa cho lý do đổi và cửa sổ ledger vẫn tách riêng ở 15 giây. Unit test kiểm tra ngưỡng hết hạn của cả năm duration. Kết quả không bao quát thời gian ngắt dài hơn, đổi mục tiêu, miễn nhiễm hoặc hụt đòn liên tiếp trong trận thật.

| Action lock | DPS V1.3 | DPS V1.4 | Stack lúc nuke V1.4 |
| --- | ---: | ---: | ---: |
| 0,35 | 175.972 | 184.046 | 20 |
| 0,45 | 146.118 | 152.192 | 20 |
| 0,50 | 134.325 | 139.691 | 20 |
| 0,60 | 115.070 | 119.167 | 20 |
| 0,70 | 104.143 | 107.464 | 20 |
| 0,80 | 87.182 | 89.581 | 18 |

## HP và dữ liệu tái tạo

Skill 4 trừ 6% HP hiện tại, dùng giá trị phân số nên phép trừ giữ HP không âm và tránh làm tròn lên quá mức. Skill 3 tính hồi cơ sở theo min(30% damage thực, 30% Max HP), rồi áp các modifier hồi máu hiện hành và giới hạn HP còn thiếu. Ví dụ Max HP 10.000 có trần cơ sở 3.000, còn 2.700 khi Shared Burden giảm hồi nhận 10%, nếu còn thiếu đủ HP.

Chạy theo thứ tự trong thư mục này:

```sh
PYTHONDONTWRITEBYTECODE=1 python3 test-simulation.py
PYTHONDONTWRITEBYTECODE=1 python3 simulate.py
PYTHONDONTWRITEBYTECODE=1 python3 export-codex.py
PYTHONDONTWRITEBYTECODE=1 python3 sweep-v14.py
```

Các tệp `rotation-15s.json`, `rotation-15s.csv`, `results.json` và `sweep-v14.json` giữ dữ liệu kỹ thuật. Thư mục `v1.3-baseline/` lưu kết quả và đặc tả trước khi sửa. Tab Combo chỉ trình bày nhóm rotation, thời điểm nuke và điều kiện chơi.
