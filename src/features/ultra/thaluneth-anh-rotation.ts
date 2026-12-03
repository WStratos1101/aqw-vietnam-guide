import enhancements from "../../content/classes/aegir-enhancements.json";
import humanity from "../../content/classes/aegir-humanity.json";
import type { FighterId } from "../../content/ultra/thaluneth-strategy";
import type { RotationPresentation } from "./tactical-rotation";

export const homelandElegy = humanity.items.items[0];
export const hunterEnhancements = enhancements.builds.filter(build =>
  build.id === "survivability" || build.id === "standard"
).sort((a, b) => Number(a.recommended) - Number(b.recommended));

const priority = (steps: number[]): RotationPresentation["combos"] =>
  [{ steps, mode: "priority", label: "Lặp theo hồi chiêu" }];

export const anhTeamRotation: Partial<Record<FighterId, RotationPresentation>> = {
  avenger: {
    prebuff: [], combos: [{ steps: [4, 2], mode: "sequence", label: "Mở trận khi đã chọn đích" }, ...priority([4, 2])],
    notes: [
      { skill: 3, text: "Flux dành cho cue Hunter. Khi Ones còn hiệu lực, gọi đổi lượt hoặc dùng Scroll dự phòng nếu đã trang bị và sẵn sàng." },
      { skill: 4, text: "Duy trì Chaos Bulwark. Kỹ năng cần mục tiêu và gây sát thương." },
      { skill: 5, text: "Dồn sát thương khi đủ Ravaged và boss đã qua cửa sổ Ones. Canh cả Auto và proc khi Choir còn sống." },
    ],
  },
  paladin: {
    prebuff: [3], combos: priority([2]),
    notes: [
      { skill: 3, text: "Mở bằng Hymn khi an toàn và còn đủ thời gian hồi trước nhịp cần heal. Trong trận giữ Hymn theo HP đội." },
      { skill: 4, text: "Dùng Righteous Seal trên mục tiêu gây áp lực trước nhịp sát thương." },
      { skill: 5, text: "Eden tiêu Seal. Giữ Seal nếu đội còn cần giảm sát thương. Cả 2 và 5 đánh lan, kiểm tra Ones và ngưỡng HP trước khi dùng." },
    ],
  },
  order: {
    prebuff: [2, 4], combos: priority([2, 4]),
    notes: [
      { skill: 3, text: "Dành Ordinance cho lúc đội cần hồi. Canh 5 giây chuyển aura của The Call trước khi buff hoặc hồi." },
      { skill: 5, text: "Dùng Blessing of Order đúng mục tiêu và cue. Bản giảm sát thương mạnh có thời gian khóa áp lại, ưu tiên nhịp nguy hiểm." },
    ],
  },
  hunter: {
    prebuff: [], warnings: ["Corrupted Hunter chỉ tích khi trúng, làm mới 6s và tăng 2% All In mỗi tầng. Sát thương đổi từ Physical (0–6) sang Magical (7–13) rồi True (14–20). Giữ mọi đòn lên boss khi Ones còn hiệu lực."], combos: [{ steps: [2, { kind: "optional", skill: 4 }], mode: "sequence", label: "Mở Choir từ ngoài Zone" }, ...priority([1, 2])],
    notes: [
      { text: "Bắt đầu đầy với 25 Humanity. Kỹ năng 1–4 tốn 1, kỹ năng 5 tốn 2. Auto dừng ở 2 trở xuống. Humanity không tự hồi trong combat và Rest chỉ dùng ngoài giao tranh." },
      { skill: 2, text: "Tích Predator’s Insight (bản thân) và Prey’s Smell (mục tiêu). Khi chuyển từ Choir sang boss, đặt lại debuff trên boss." },
      { skill: 3, text: "Tự hồi khi cần. Shared Burden áp lên đồng đội cả khi hụt, giảm 10% All Out, giảm 15% hồi máu nhận vào và tăng 10% All In trong 4s. Tránh nhịp heal hoặc burst của đội." },
      { skill: 4, text: "Đánh tối đa 2 mục tiêu, tốn 6% HP hiện tại. Dùng sau 2 nếu cả hai đích an toàn. Equation Break buff bản thân, Erosion bám đích. Từ 3 Prey’s Smell được +10% Crit Damage, đủ 6 thêm +20% Hit Chance." },
      { skill: 5, text: "Ưu tiên 20 Corrupted Hunter và 6 Predator’s Insight nếu kịp. Kết liễu Choir sớm trước C+18 hoặc khi còn 2–6 Humanity và có stack. Giữ 2 cho 5 khi Auto dừng. 0 tầng hồi 0, 1–19 hồi 10, 20 hồi đầy. Dưới 20 tầng cho Dodge 2s, đủ 20 giảm All In 2s. Equation Break cấp hồi/buff Hit và Crit theo điều kiện. Tính DoT 4s của Erosion/Prey’s Smell trước Ones và ngưỡng HP." },
      { skill: 6, text: homelandElegy.summary + " Giữ riêng slot 6 cho Elegy. Dùng khi đủ điều kiện và 5 chưa sẵn sàng hoặc thiếu stack." },
    ],
  },
};
