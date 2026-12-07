# Aegir's Unnamed Hunter V1.2 — cân bằng mô phỏng

**Đề xuất dùng Conservative cho đợt thử balance đầu tiên, giữ Target làm chuẩn đối chiếu.** Target tái tạo được 175.972 DPS trên dummy. Mức này phụ thuộc mạnh vào nhịp thao tác và chưa được xác nhận với một bộ Forge + consumable trong game. Shared Burden gần như liên tục là rủi ro lớn nhất cho đội.

## Nguồn và giả định

- `spec.json` giữ nguyên đặc tả concept từ ZIP. Đã đọc Python tham chiếu và chạy `simulate_rotation.py --base 6000 --json`. Simulator độc lập dùng cooldown, power, thời lượng và giới hạn stack trong đặc tả.
- Repo hiện có logic trình bày cooldown/rotation trong `src/lib/class-presentation.mjs` và quy tắc pha theo từng boss. Các module này phục vụ hiển thị, chưa cung cấp engine thực thi có thể dùng để xác nhận DPS của class mới.
- [Artix Character Stats](https://www.aq.com/lore/guides/stats) xác nhận Haste là Cooldown Reduction, Hit Chance quyết định kết nối đòn và hiệu ứng, AP/SP bổ sung damage vật lý/phép, và hệ số quy đổi phụ thuộc stat model. [Hướng dẫn Artix về stat](https://www.aq.com/lore/guides/enhancementsandstats) giải thích vai trò STR/INT/END/DEX/WIS/LUK. [Thảo luận trên diễn đàn Artix](https://forums2.battleon.com/f/tm.asp?m=20894132) ghi lại tooltip gồm auto attack và giới hạn 50%. Chưa đo runtime, độ trễ client/server, auto song song, floor 0,75 giây hoặc lock trên client thật.
- Mô hình chụp Haste tại thời điểm bắt đầu cast và áp cooldown `max(0.75, baseCD × (1 − haste))`, Haste trần 50%. Impact có timestamp riêng khi đặt cast time. Lock áp cho cả năm skill. Start 0 stack, HP 10.000 đầy, crit gốc 20% và x1,50. Fathomless +10 điểm % crit được tính riêng. Hit scenario là hit **hiệu dụng** đã bao gồm nội tại +15 điểm %, trước Seal −10 dodge. HP nhập đã bao gồm END, không nhân 20% lần nữa.
- Chưa có stat model AP/SP của class này. `base` là damage thử nghiệm trên 100% power và có thể override theo `base_by_phase_0/1/2`. STR/AP và INT/SP cần đo riêng cho Physical/Magical. DEX và WIS cần hiệu chuẩn hit/haste theo model, LUK cần hiệu chuẩn crit chance/multiplier. END là đầu vào HP và ảnh hưởng đồng thời cost 6% và heal cap 10%. Chưa quy đổi một điểm stat thành DPS.
- Mô phỏng incoming bằng hit định kỳ và kỳ vọng xác suất. DR cộng/trừ tuyến tính, True bỏ qua DR/shred trong mô hình, vẫn kiểm tra immunity, shield và cap. Shield thử nghiệm dùng ngưỡng + lũy thừa phần vượt ngưỡng. Đây là tham số boss tổng hợp. Không đặt một cap chung cho mọi boss.
- [Artix Enhancement Traits](https://www.aq.com/lore/guides/enhancementtraits) ghi Vainglory +15% damage và −50% Healing Intake, Dauntless có proc, Haste, crit và Decay, còn Valiance tác động core stats. Kịch bản cape chỉ áp hai thông số Vainglory. Kịch bản consumable +10% base là phép thử độ nhạy giả định. [Patch notes Artix](https://www.aq.com/gamedesignnotes/AQW-Balance-PatchNotes-9515) mô tả thay đổi tonic/elixir dùng trước giao tranh. Chưa có hồ sơ trang bị và công thức để xác nhận một loadout Forge + consumable đạt 175k. Proc ngoại lai không vào ledger. Các buff hỗ trợ có thể nhập theo timestamp bằng `support_windows`.
- Đây là combat đơn mục tiêu theo mặc định. Skill 4 hỗ trợ hai mục tiêu ở API, dùng ledger riêng và snapshot caster trước khi xử lý từng đòn. Không có profile AQW server, cooldown reset ngoài mô hình, mô hình HP của mục tiêu hoặc mô phỏng HP riêng cho đồng minh. Sự kiện mục tiêu chết đi qua `kill_target`.

## Baseline và tối ưu

| Chỉ tiêu | Python trong ZIP | Simulator độc lập |
|---|---:|---:|
| Cast 1–4 | 40 | 40 |
| Chạm 20 stack | 7,10 s | 7,10 s |
| Recorded damage | 749.918,50 | 749.918,50 |
| Nuke | 1.874.796,26 | 1.874.796,26 |
| Tổng damage | 2.639.582,76 | 2.639.582,76 |
| DPS | 175.972,18 | 175.972,18 |

Rotation burst tốt nhất trong tập đã xét là **ưu tiên 2 → 4 → 1 → 3 khi hồi chiêu, dành slot 5 tại giây 15**. Số cast tương ứng là 10, 8, 15, 7. Hit mở đầu 14.868 damage tạo mark và không vào ledger. Bản tham chiếu giả định mọi hit trúng và không áp giảm hồi máu Shared Burden lên lifesteal. Mô hình mới áp giảm heal và tiêu thụ Insight khi dùng 5. Các khác biệt đó không đổi DPS trên dummy trong cửa sổ này.

Tìm kiếm vét cạn 24 thứ tự ưu tiên × 17 luật dùng nuke. Các luật xét giữ nuke đến cuối hoặc nuke theo stack, ledger và Insight. Mỗi horizon tối ưu riêng, được dùng 5 nếu cooldown cho phép, và tính cả damage tại điểm kết thúc. Đây là optimum trong tập policy đã xét. Lịch cast tuỳ ý, cố ý đợi giữa hai skill đang sẵn sàng và tối ưu adaptive theo kết quả ngẫu nhiên nằm ngoài phạm vi. Đầu ra JSON/CSV chứa timeline thật và `results.json` có policy từng trường hợp.

| Profile, dummy 6.000 | Damage 15 s | Nuke lớn nhất trong rotation 15 s | DPS 15 s | DPS 30 s | DPS 60 s |
|---|---:|---:|---:|---:|---:|
| Conservative | 2.244.607 | 775.955 | 149.640 | 153.802 | 154.255 |
| Target | 2.639.583 | 1.874.796 | 175.972 | 177.599 | 179.923 |
| Aggressive | 2.740.788 | 1.947.086 | 182.719 | 184.744 | 187.152 |

Cả ba profile dùng chung power 130/210/150/280%, cooldown 1/1,75/2,5/2,5/6 giây và các aura trong spec trừ override được ghi trong config. Conservative thử cap hệ số 200%, cap finisher 1 triệu và Shared Burden 1,5 giây. Target giữ 250% và Shared Burden 3 giây. Aggressive nâng riêng Surge từ +20% lên +25% outgoing và tăng DR phải trả từ −10 lên −16 điểm %, giữ hệ số 250% với cap finisher 2,2 triệu. Cap riêng vẫn chịu thêm cap/shield của mục tiêu. Target sustained dùng 5 khi đạt 20 stack và giữ quyền nuke cuối nếu hồi chiêu. Ưu tiên tối ưu 30 s là 4 → 2 → 3 → 1, 60 s là 2 → 4 → 3 → 1.

| Lock | Cast 1–4 | Đạt 20 stack | Stack trước nuke | Hệ số | DPS 15 s |
|---:|---:|---:|---:|---:|---:|
| 0,35 | 40 | 7,10 | 20 | 250% | 175.972 |
| 0,45 | 32 | 8,80 | 20 | 250% | 146.118 |
| 0,50 | 29 | 9,50 | 20 | 250% | 134.325 |
| 0,60 | 24 | 11,40 | 20 | 250% | 115.070 |
| 0,70 | 21 | 13,30 | 20 | 250% | 104.143 |
| 0,80 | 18 | — | 18 | 230% | 87.182 |

Solo 4.000 base với hit hiệu dụng 95% cho trung bình **116.874 DPS** trên 500 lượt Monte Carlo có seed cố định, P10–P90 là 110.235–123.601. Tìm kiếm trước đó dùng kỳ vọng crit/hit, giả sử aura có thể nhận trên mọi đòn với xác suất hit dương. Monte Carlo tính lại stack/ledger theo hit thật của từng lượt, vì vậy trung bình Monte Carlo là kết quả phù hợp hơn khi có miss. Hit gốc thấp hơn làm nuke giảm gián tiếp qua cả stack và lượng ledger.

Ideal mọi đòn crit đạt **235.086 DPS**, cao hơn mục tiêu 200–230k. Một policy khác tối đa hóa riêng nuke cho **2.500.712**. Party giả định +25% Haste, +35% outgoing, +20 điểm % shred và +15 điểm % crit cho **292.954 DPS**, dưới mục tiêu 300–360k. Nếu vừa có các buff trên vừa luôn crit, nuke lớn nhất tìm được là **3.768.811** trước cap. Target 175k là điểm hiệu chuẩn baseline. Chưa suy ra đây là hiệu năng Forge + consumable trong game.

Khi giữ base giả định 6.000 và cộng riêng thông số Vainglory, mô hình cho **196.362 DPS**. Khi tăng thêm base lên 6.600 để thử độ nhạy với consumable giả định, kết quả là **215.998 DPS**. Cả hai vượt dải 170–185k, cho thấy không thể dùng base 6.000 như thông số trước Forge đã biết rồi cộng thêm toàn bộ buff. Các số này không dùng để chốt loadout.

## Kiểm toán rủi ro

- Skill 3 có 3 giây Shared Burden, dài hơn cả cooldown gốc 2,5 giây. Target giữ aura **93%** cửa sổ 15 s và **98,8%** cửa sổ 60 s tối ưu. Conservative giảm còn khoảng **74,3%** trong 60 s. Ở đồng minh DR 0, −12 điểm % DR tăng damage nhận **12%**, và heal nhận giảm **10%** trước các hệ số khác. Nếu DR ban đầu 50%, tỷ lệ damage nhận tăng từ 0,50 lên 0,62, tức **24% tương đối**. Chưa có cơ chế opt-out cho đồng minh trong đặc tả.
- Abyssal Sanctuary +18 điểm % DR bù Shared Burden cho caster, nhưng ở True với Surge, tổng riêng bốn thành phần là **−16 điểm % DR**. Ca thử boss tổng hợp nhịp 1 s, DR boss 35%, shield 150k và cap 500k, hit hiệu dụng caster 80%, hit boss 90%. Với policy 2 → 4 → 3 → 1, đòn vào cơ sở 250 mỗi giây sống hết 60 s với khoảng 6.898 HP. Ở 500 chết giây 39, 1.200 chết giây 13. Bỏ skill 3 giúp đội tránh Burden nhưng caster chết ở giây 20 ngay ở mức 250. Spam skill 4 một mình bị sàn 1 HP giữ sống trên dummy, cần đánh đổi rõ ràng khi boss gây damage.
- Nuke 1,875 triệu trên dummy xuống gần ngưỡng 150k dưới shield minh họa. Kịch bản boss 1.200 incoming tối ưu kỳ vọng đạt 59.178 DPS, nhưng Monte Carlo chỉ khoảng **53.169 DPS**, cả 500 lượt tử trận trong cửa sổ và không có nuke 250%. Không dùng kết quả dummy để suy ra sức mạnh trước Ultra Boss cụ thể.
- True bỏ DR trong mô hình và vẫn được Firstborn Hunt +15% đúng một lần. Ledger chỉ chứa damage thực đã xử lý mitigation, ghi một lần mỗi hit và reset khi nuke, hết mark hoặc mục tiêu chết. Các hệ số outgoing/crit/shred không chạy lần hai. Nuke không có crit roll và không tự tạo damage ledger. Thiết kế này chặn vòng lặp nuke tự ghi nuke.
- Đổi mục tiêu giữ ledger cũ chỉ khi mark cũ còn hiệu lực và mục vẫn trong cửa sổ 15 giây. Strike trên mục tiêu khác không cộng sang ledger mục tiêu hiện tại. Insight là buff caster nên có thể nạp trên mục tiêu A và hưởng trên B. Skill 4 có thể chuẩn bị hai mark cùng lúc, còn cooldown 5 dùng chung. Pre-stack trước pull vẫn là rủi ro khi encounter không reset mark/ledger. Khuyến nghị thực thi reset khi bắt đầu encounter hoặc reset boss và khóa ledger theo encounter/target ID nếu đưa class sang prototype.
- Trước thử trong game, cần đo animation/queue với auto attack thực, AP/SP theo stat model, tương tác Decay và HP cost, điều kiện immunity, cách shield xử lý True/nuke và buff consumable từ bảng stat. Giữ Target làm chuẩn A/B và thử Conservative trước với party bị Shared Burden.

## Chạy lại

```sh
cd research/aegir-balance
PYTHONDONTWRITEBYTECODE=1 python3 test-simulation.py
PYTHONDONTWRITEBYTECODE=1 python3 simulate.py
```

Đã chạy 6 unit tests, `git diff --check`, `npm run typecheck` và `npm run build`. Build prerender 1.160 route. Nguồn class/boss/farm hiện hành ngoài thư mục thử nghiệm không được dùng làm nơi tích hợp mô phỏng.
