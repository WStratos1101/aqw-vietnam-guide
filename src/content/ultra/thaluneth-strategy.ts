export type StrategyId = "survival" | "sacrifice";
type Role = "anchor" | "healer" | "support" | "striker" | "breaker";

function fighter(slug: string, name: string, role: Role, primary: string, secondary: string,
  combo: string, priority: string, damageSlots: string, safe: string, recovery: string, lateCombo = combo) {
  return {slug, name, role, primary, secondary, combo, lateCombo, priority, damageSlots, safe, recovery};
}

export const fighters = {
  avenger: fighter("chaos-avenger-cav", "Chaos Avenger", "anchor", "Tank / Focus tự nhiên", "Giữ boss trên ngưỡng",
    "sourced-0", "Giữ Chaos Bulwark khi chịu boss. Dành Flux cho lượt gọi tên và Fury Unleashed cho cửa sổ dồn sát thương phù hợp.",
    "2–5 và Chaos Greatsword", "Trong lượt Ones, Flux cũng gây sát thương. Gọi người dự phòng thay lượt nếu không thể đánh boss.",
    "Dựng lại Chaos Bulwark khi đã chọn đúng mục tiêu. Khôi phục Brand và Ravaged dần.", "sourced-0"),
  paladin: fighter("archpaladin-ap", "ArchPaladin", "healer", "Hồi máu / giảm sát thương", "Focus dự phòng bằng Scroll",
    "support", "Giữ Hymn of Light cho lúc đội mất HP. Dùng Righteous Seal trên monster gây áp lực và để ý Commandment/Eden đánh nhiều mục tiêu.",
    "2, 4, 5 và Auto Attack", "Hymn of Light hồi đồng đội mà không đánh boss. Canh debuff The Call khi hồi.",
    "Ưu tiên Hymn nếu đội yếu. Đặt lại Seal trên đúng mục tiêu trước khi dùng Eden."),
  order: fighter("lord-of-order-loo", "Lord of Order", "support", "Buff tốc độ và chỉ số", "Hồi phụ / chuyển giao Focus",
    "support", "Duy trì Harmony và Axiom. Giữ Ordinance cho lúc đội cần hồi và Blessing of Order cho mục tiêu phù hợp.",
    "5 và Strike of Order", "Harmony, Ordinance và Axiom không gây sát thương lên boss.",
    "Khôi phục Harmony và Axiom. Hồi đội trước khi nối lại Blessing of Order."),
  revenant: fighter("legion-revenant-lr", "Legion Revenant", "striker", "DPS diện rộng", "Buff đội",
    "sourced-0", "Depraved Empowerment hỗ trợ đội. Ưu tiên Anathema trên Choir nhưng giữ đòn lan khi boss gần ngưỡng.",
    "2, 3, 5 và Malevolent Burst", "Depraved Empowerment không đánh boss. Auto và các đòn diện rộng có thể chạm cả hai monster.",
    "Dựng lại Depraved Empowerment, rồi chọn mục tiêu và kiểm tra ngưỡng trước khi dùng AoE."),
  stone: fighter("stone-crusher-sc-infinity-titan-it", "StoneCrusher", "support", "HoT và giảm sát thương", "Haste / Mana / Focus dự phòng",
    "sourced-0", "Land’s Embrace hỗ trợ phòng thủ. Dùng Echoing Earth trước nhịp đánh và theo dõi Magnitude khi phối hợp buff.",
    "2, 5 và Auto Attack", "Echoing Earth và Land’s Embrace vẫn hỗ trợ đồng đội. Kiểm tra đích trước khi đặt Endless Fissure.",
    "Dựng lại Land’s Embrace và Echoing Earth rồi áp lại Stalagmite lên đúng monster."),
  light: fighter("lightcaster-lc", "LightCaster", "healer", "Hồi máu và buff", "Debuff đơn mục tiêu",
    "sourced-0", "Giữ Illuminate cho lúc đội cần hồi. Tích Lingering Light trên mục tiêu còn đủ thời gian sống.",
    "2, 3, 5 và Auto Attack", "Illuminate hỗ trợ đội. Tránh gửi Burned by Light vào boss ngay trước Ones.",
    "Hồi đội bằng Illuminate nếu cần. Tích lại Lingering Light trên mục tiêu hiện tại."),
  verus: fighter("verus-doomknight-vdk", "Verus DoomKnight", "breaker", "Debuff đơn mục tiêu", "DPS / tự hồi",
    "sourced-0", "Đặt Soul Fracture lên Choir trước nhịp burst. Dùng Life Carve để tự hồi và giữ Doom cho cửa sổ phù hợp.",
    "2–5 và Necrotic Blade", "Bộ đòn tấn công cần mục tiêu. Dừng nếu vẫn đang khóa boss.",
    "Áp lại Soul Fracture và dùng Life Carve trên mục tiêu có thể đánh. Chuẩn bị lại Doom.", "sourced-1"),
  void: fighter("void-highlord-vhl-debris-highlord-dhl", "Void Highlord", "striker", "Burst đơn mục tiêu", "Tự thủ / giữ trận khi thiếu người",
    "sourced-0", "Canh Armageddon sau debuff của đồng đội. Dùng Shackle và Highlord’s Gaze khi ưu tiên sống sót.",
    "2–5 và Contract", "Các đòn này cần mục tiêu địch. Kiểm tra HP trước kỹ năng tiêu hao HP.",
    "Ưu tiên Shackle và Highlord’s Gaze trên mục tiêu an toàn trước khi trở lại lối đánh tấn công.", "sourced-1"),
  hunter: fighter("aegirs-unnamed-hunter", "Aegir Nameless Hunter", "striker", "Burst DPS / Debuff tấn công", "Dồn Choir từ ngoài Zone · Zone khẩn cấp",
    "", "Chọn Choir và đặt Prey’s Smell bằng Hunter’s Equation trước. Giữ Auto và 2 theo hồi chiêu khi còn Humanity.",
    "Auto, kỹ năng gây sát thương, proc và DoT", "Canh cả DoT 4 giây của 5 trước Ones và ngưỡng HP.",
    "Chọn lại mục tiêu an toàn, kiểm tra Humanity và dựng lại debuff trên mục tiêu hiện tại."),
  dragon: fighter("dragon-of-time-dt-edot", "Dragon of Time", "striker", "DPS DoT", "Tự hồi và chuyển sang đơn mục tiêu",
    "solo", "Theo dõi Convergence và Rend. Chỉ dùng đòn lan khi đã xác nhận boss còn đủ khoảng HP.",
    "2–5 và Rend Time", "Đổi Choir khi đứng ngoài Zone. Kiểm tra Convergence và DoT cũ trên boss trước khi tiếp tục.",
    "Dùng Dragon’s Will để ổn định HP. Khôi phục Convergence và Rend trên mục tiêu được gọi."),
} as const;

export type FighterId = keyof typeof fighters;
type Slot = readonly [FighterId, ...FighterId[]];
type Team = { id: string; name: string; strength: string; limit: string; slots: readonly [Slot, Slot, Slot, Slot] };
type Strategy = { name: string; subtitle: string; description: string; objective: string; focus: string[]; facts: string[]; teams: Team[] };

export const strategies: Record<StrategyId, Strategy> = {
  survival: {
    name: "Survival", subtitle: "Sinh tồn và kiểm soát", description: "Duy trì đội hình, kiểm soát debuff và hạn chế tử trận.",
    objective: "Giữ đội khỏe qua các nhịp sát thương. Luân phiên người nhận Equation, gỡ Tide of Erosion bằng Zone và giữ Migration thấp.",
    focus: ["Ưu tiên sinh tồn", "Duy trì hồi máu", "Luân phiên Taunt", "Kiểm soát Zone", "Hạ Choir sớm"],
    facts: ["Khi đội cần hồi và giảm sát thương ổn định.", "Tách người vào Zone khỏi người đang nhận The Call.", "Nhiều lớp phòng thủ và người thay lượt.", "Burst giảm khi phải giữ nhiều kỹ năng phòng thủ.", "Mất người hồi lẫn người tiếp quản hoặc đẩy boss qua ngưỡng khi Choir còn sống.", "Cao · gọi lượt Focus và Zone."],
    teams: [
      {id:"watch", name:"Canh giữ vực sâu", strength:"Seal và Hymn giữ đội khỏe, Harmony/Axiom tiếp sức và Legion Revenant dồn sát thương lên Choir.", limit:"Đòn lan của ArchPaladin và Legion Revenant dễ chạm ngưỡng boss.", slots:[["avenger"],["paladin","light"],["order","stone"],["revenant","void"]]},
      {id:"cover", name:"Hai lớp yểm trợ", strength:"Land’s Embrace và Illuminate giữ đội qua nhịp trùng, còn Soul Fracture tăng áp lực đơn mục tiêu.", limit:"Chuyển mục tiêu làm mất đà Lingering Light. Giữ lịch hồi và Scroll rõ ràng.", slots:[["avenger"],["light","paladin"],["stone","order"],["verus","void"]]},
      {id:"nameless-hunter", name:"Team 3", strength:"CAv giữ boss. AP và LoO luân phiên Focus, giữ nhịp hồi và hỗ trợ ANH dồn Choir.", limit:"Hạ Choir trước khi đẩy boss qua ngưỡng HP. Giữ đòn lan của AP và ANH khi thiếu khoảng HP hoặc boss đang Ones.", slots:[["avenger"],["paladin"],["order"],["hunter"]]},
    ],
  },
  sacrifice: {
    name: "Sacrifice", subtitle: "Hy sinh và duy trì giao tranh", description: "Chấp nhận tổn thất chiến thuật để duy trì áp lực lên đối phương.",
    objective: "Giữ Hero trụ cột và nhịp DPS khi mất người. Tận dụng việc Hero Death xóa debuff cá nhân và bàn giao nhiệm vụ trước khi hồi sinh.",
    focus: ["Ưu tiên áp lực tấn công", "Chấp nhận tổn thất", "Hồi sinh và trở lại", "Bảo vệ Hero trụ cột", "Kiểm soát thời gian"],
    facts: ["Khi đội có thể giữ boss với ít người và biết lúc nào nên dừng burst.", "Chỉ chấp nhận mất người khi còn người giữ trận và nhận nhiệm vụ.", "Tập trung burst vào Choir khi Zone chưa sáng.", "Mất DPS hoặc hồi máu trong lúc chờ hồi sinh.", "Mất toàn đội, hoặc mất khả năng sống qua đòn kế tiếp. Hy sinh không bảo đảm vượt Evolution hay Humanity.", "Rất cao · báo người ngã và bàn giao ngay."],
    teams: [
      {id:"breach", name:"Đột phá đơn mục tiêu", strength:"Verus DoomKnight đặt Soul Fracture, Void Highlord dồn burst, Lord of Order giữ buff cho trụ cột.", limit:"Hồi cả đội chủ yếu trông vào Ordinance. Nếu support ngã, phải chuyển sang thủ sớm.", slots:[["avenger"],["order","paladin"],["verus"],["void","dragon"]]},
      {id:"relay", name:"Tiếp sức qua thủy triều", strength:"ArchPaladin hỗ trợ Chaos Avenger trụ trận. Dragon of Time lên Convergence và Verus DoomKnight giữ debuff trên Choir.", limit:"DoT và đòn lan có thể đẩy boss qua ngưỡng. Cần gọi đổi đích trước khi dùng.", slots:[["avenger"],["paladin","stone"],["verus"],["dragon","void"]]},
    ],
  },
};
