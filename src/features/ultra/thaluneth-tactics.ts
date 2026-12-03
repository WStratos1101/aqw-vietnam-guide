import balance from "../../content/ultra/thaluneth-v10-balance.json";
import dossier from "../../content/ultra/thaluneth-presentation";
import { fighters, type FighterId, type StrategyId } from "../../content/ultra/thaluneth-strategy";
import type { ThalunethPhase } from "./thaluneth-v10-balance";
import type { ClassBody, ClassSkill } from "../../types/classes";

export const { skills, mechanics, choir } = balance;
export const phases = dossier.design.phases;
export const phaseNames = balance.phaseNames;
export const scroll = {name: "Scroll of Enrage", duration: 6, cooldown: 20, source: "https://aqwwiki.wikidot.com/scroll-of-enrage"};
export const flux = {name: "Flux", duration: 4, cooldown: 15, source: "https://aqwwiki.wikidot.com/chaos-avenger"};
export const clock = { hunter: Number.parseInt(skills.hunter.cooldown), equation: mechanics.equation.durationSeconds };
export const choirDps = [choir.baseDamageResistancePercent, choir.baseDamageResistancePercent + choir.attacks["covenant-of-the-still-sea"].effects["Abyssal Sanctuary"].modifiers["Damage Resistance"]]
  .map(resistance => {
    const damage = choir.maxHp / (1 - resistance / 100);
    return { resistance, damage: Math.round(damage), dps: Math.round(damage / choir.nuke.triggerSecondsAfterActivation) };
  });

export type HeroStatus = "clean" | "ones" | "call" | "dead";
export function checkZone(heroes: {inside: boolean; status: HeroStatus}[]) {
  const livingInside = heroes.filter(hero => hero.inside && hero.status !== "dead");
  return livingInside.length === mechanics.zone.requiredLivingHeroesInside && livingInside.every(hero => hero.status === "clean");
}

export function focusFor(id: FighterId) {
  return id === "avenger" ? flux : scroll;
}

export function verifiedRotation(body: Pick<ClassBody, "skills" | "combos">, comboId: string) {
  const combo = body.combos?.find(entry => entry.id === comboId);
  if (!combo?.sequence?.length) return;
  const steps: ClassSkill[] = [];
  for (const number of combo.sequence) {
    const eligible = body.skills.filter(skill => !skill.passive && !skill.quarantined && skill.verificationStatus === "verified" &&
      skill.skillNumber === Number(number) && Number(number) > 1);
    if (eligible.length !== 1) return;
    steps.push(eligible[0]);
  }
  return {combo, steps};
}

export const slotLabel = (i: number) => `P${i + 1}`;
export function planFor(strategy: StrategyId, ids: FighterId[], phase: ThalunethPhase) {
  const hunterTeam = ids.includes("hunter");
  const team = ids.map(id => fighters[id]);
  const anchor = team.findIndex(hero => hero.role === "anchor");
  const sustain = team.findIndex(hero => hero.role === "healer" || hero.role === "support");
  const damage = team.map((_, i) => i).filter(i => i !== anchor && i !== sustain);
  const secondarySupport = damage.find(i => ["support","healer"].includes(team[i].role));
  const striker = damage.find(i => team[i].role === "striker" || team[i].role === "breaker") ?? damage[0];
  const zoneSupport = damage.find(i => ids[i] === "stone" || ids[i] === "light") ?? secondarySupport;
  const zone = hunterTeam ? [2, 1, 3] : strategy === "survival"
    ? [zoneSupport ?? sustain, phase === 2 ? anchor : sustain, striker, anchor, ...damage]
    : [phase === 2 || ids[striker] === "dragon" ? sustain : damage[0], sustain, anchor, ...damage];
  const zoneOrder = [...new Set(zone)].slice(0, 3);
  // Scroll users take separate Hunter turns, leaving 24 seconds between their uses in the example.
  const focusOrder = hunterTeam ? [0, 1, 2] : strategy === "survival" ? [anchor, sustain, secondarySupport ?? striker] : [anchor, damage[0], sustain];
  const selfSustain = [striker,...damage].find(i => ["void","dragon","verus"].includes(ids[i]));
  const emergency = strategy === "survival" ? sustain : selfSustain ?? striker;
  const ally = (i: number) => `${slotLabel(i)} · ${team[i].name}`;
  const gate = phases[phase].endHpPercent;
  const timing = (key: keyof typeof skills) => skills[key].cooldown + " hồi chiêu";
  const map = (callback: (i: number) => string) => team.map((_, i) => callback(i));
  const row = (event: string, timing: string, action: string[], result: string) => ({event, timing, action, result});
  const rows = [
    row("Drowned Choir xuất hiện",
      phase === 0 ? "Mở encounter" : "Sau chuyển pha thành công",
      map(i => i === anchor ? "Giữ Thalu’neth và khoảng HP đến ngưỡng" : ids[i] === "hunter" ? "Chọn Choir ngoài Zone, dùng 2 rồi canh 5. Giữ 4 nếu đòn lan chạm boss sai nhịp." : i === sustain ? "Hỗ trợ đội, đánh Choir từ ngoài" : "Chuyển Choir, giữ khoảng HP boss"),
      strategy === "survival" ? "Giữ nhịp hồi, ưu tiên hạ trước Nuke đầu." : "Dồn thêm người đánh Choir khi trụ cột ổn định."),
    row(skills.hunter.name, timing("hunter"),
      map(i => focusOrder.includes(i) ? `Lượt ${focusOrder.indexOf(i) + 1} · ${focusFor(ids[i]).name} lên Thalu’neth` : "Theo dõi Equation, tránh giành Focus"),
      phase === 2 ? "Đổi trước lần chạm 3 tầng, tránh +1 Migration." : "Đổi người để Equation có thời gian hết."),
    row(skills.truth.name, timing("truth"), map(i => i === sustain ? "Ngưng gây damage boss, duy trì hỗ trợ an toàn" : "Dừng Auto lên boss, đổi Choir nếu an toàn"), "Ones bỏ qua Focus. Kiểm tra cả đòn lan và DoT tồn dư."),
    row(skills.listen.name, timing("listen"), map(i => hunterTeam ? (i === anchor ? "Tận dụng Focus còn hiệu lực hoặc Scroll dự phòng nếu đã trang bị và hồi xong" : "Báo dấu, giữ Scroll cho Hunter nếu sắp đến lượt và hoãn buff có thể bị chuyển") : i === focusOrder[1] ? "Nhận bằng Focus nếu sẵn sàng, báo người thứ hai trúng" : i === focusOrder[2] ? "Dự phòng Scroll nếu người chính bận Hunter" : "Theo dõi dấu, giữ buff có thể bị chuyển"), "Bàn giao Zone nếu dính dấu. The Call vẫn đánh hai mục tiêu."),
    row(skills.zone.name, timing("zone"), map(i => zoneOrder.includes(i) ? `Ưu tiên ${zoneOrder.indexOf(i) + 1} nếu sạch dấu` : "Ra ngoài trước lúc tắt sáng"), "Chốt đúng một người sạch dấu ở Z+4. Nếu mọi người còn Ones, chuẩn bị hồi sau Zone thất bại."),
    row(skills.song.name, timing("song"), map(i => i === sustain ? "Chuẩn bị hồi hoặc giảm sát thương" : "Theo dõi Tide, giữ HP"), "Đổi Zone theo dấu và người còn sống."),
    row(choir.nuke.name, `C+${choir.nuke.triggerSecondsAfterActivation}s, rồi mỗi ${choir.nuke.cooldownSeconds}s`,
      map(i => i === sustain ? "Giữ hồi cho sau cú đánh" : i === anchor ? "Giữ boss và tự thủ" : "Bám Choir, kiểm tra đòn lan"), phase === 2 ? "Hồi boss và +1 Migration mỗi Nuke. Hồi đội rồi tiếp tục đánh Choir." : "Hồi đội sau Nuke và tiếp tục hạ Choir."),
    row("Ngưỡng Evolution", `${gate}% HP boss`, map(i => i === anchor ? "Gọi dừng DPS boss" : "Hạ Choir rồi mới vượt ngưỡng"), "Xử lý Choir Death trước khi xét ngưỡng."),
    row("Hero tử trận", "Khi mất người", map(i => i === emergency ? "Giữ trận, gọi bàn giao" : i === sustain ? "Giữ hồi và hỗ trợ Hero còn sống" : "Nhận nhiệm vụ trống theo lượt"), "Người kế tiếp còn sống tiếp quản. Hero hồi sinh báo sẵn sàng."),
  ];
  if (phase === 2) {
    for (const key of ["catastrophe", "finale"] as const) {
      rows.push(row(skills[key].name, `${timing(key)} · ${skills[key].activation}`,
        map(i => i === sustain ? "Chuẩn bị hồi và báo nếu trùng Nuke" : "Giữ HP, tránh kéo boss qua ngưỡng"), "Kỹ năng vượt Focus, có thể trùng Nuke Choir."));
    }
    rows.push(row(mechanics.extinction.name, `${mechanics.migration.maxStacks} Migration`,
      map(i => i === anchor ? "Gọi cửa sổ boss nhận thêm damage" : "Dồn boss nếu đã hạ Choir và còn an toàn"), "Niệm 20 giây. Ưu tiên tránh dồn qua ngưỡng nếu Choir còn sống."));
  }
  return { hunterTeam, team, rows, anchor, sustain, striker, emergency, zoneOrder, focusOrder, ally };
}
