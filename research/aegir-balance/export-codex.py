"""Export the standalone concept ClassBody from the tested combat model."""
from hashlib import sha256
import json
from simulate import BUFFS, CFG, HUMANITY, HUMANITY_COSTS, ROOT, SKILLS, SPEC, HOMELAND_ELEGY

CLASS_ID = "aegirs-unnamed-hunter"
SOURCE = "aqwvnc-aegir-v1.5-concept"

def effect(text, *targets):
    return dict(text=text, targets=list(targets))

def fmt(value):
    return f"{value:g}".replace(".", ",")

def aura(key, text, *targets):
    data = BUFFS[key]
    return {**effect(text, *targets), "name": data["name"]}

DURATION = SPEC["stack"]["durationSeconds"]
MARK = effect(
    f"Corrupted Hunter tăng 1 stack trên bản thân khi đánh trúng, tối đa 20 stack. "
    f"Mỗi lần áp làm mới toàn bộ thời hạn {DURATION} giây. "
    "Mỗi stack tăng 2% All In, khiến bản thân nhận thêm sát thương, tối đa 40%.", "SELF"
)
PHASES = effect("Damage thay đổi theo số lượng stack Corrupted Hunter: 0–6 stack gây Physical Damage, 7–13 stack gây Hybrid Damage, 14–20 stack gây True Damage dựa trên Hybrid Damage.")
INSIGHT = BUFFS["predators-insight"]
PREY = BUFFS["preys-smell"]
SHARED_BURDEN = BUFFS["shared-burden"]
EROSION = BUFFS["erosion"]
RECOVERY = HUMANITY["finisherRecovery"]
INSIGHT_TEXT = (
    "Predator's Insight tăng 1 stack khi đánh trúng. "
    f"Mỗi stack tăng {fmt(100 * INSIGHT['statsPerStack']['critChance'])}% Crit Chance và "
    f"{fmt(100 * INSIGHT['statsPerStack']['critDamage'])}% Crit Damage trong "
    f"{INSIGHT['durationSeconds']} giây, tối đa {INSIGHT['maxStacks']} stack. "
    "Mỗi lần áp làm mới thời hạn."
)
PREY_TEXT = (
    "Prey's Smell tăng 1 stack khi đánh trúng. "
    f"Mỗi stack giảm {fmt(-100 * PREY['statsPerStack']['damageResistance'])}% Damage Resistance và "
    f"{fmt(-100 * PREY['statsPerStack']['hitChance'])}% Hit Chance trong "
    f"{PREY['durationSeconds']} giây, tối đa {PREY['maxStacks']} stack. Mỗi lần áp làm mới thời hạn."
)
EQUATION_TEXT = (
    "Equation Break tăng 1 stack khi đánh trúng, tối đa 6 stack, thời hạn 4 giây. "
    "Mỗi lần áp làm mới thời hạn. Mỗi stack tăng 4% All Out, 4% Haste, giảm 4% All In. "
    "Tối đa tăng 24% All Out và 24% Haste, giảm 24% All In."
)
SHARED_BURDEN_TEXT = (
    f"Giảm {fmt(-100 * SHARED_BURDEN['stats']['allOut'])}% All Out và "
    f"{fmt(-100 * SHARED_BURDEN['stats']['healingIntake'])}% Healing Intake, "
    f"tăng {fmt(100 * SHARED_BURDEN['stats']['allIn'])}% All In của đồng minh trong "
    f"{SHARED_BURDEN['durationSeconds']} giây. "
    "Không cộng dồn. Mỗi lần sử dụng làm mới thời hạn kể cả khi đánh hụt."
)
CONSUME_MARK = "Tiêu thụ toàn bộ Corrupted Hunter.\n"
EFFECTS = {
    1: [aura("tidal-momentum", "Tidal Momentum tăng 1 stack cho mỗi đòn đánh trúng. Mỗi stack tăng 4% Haste trong 4 giây, tối đa 5 stack. Áp lại làm mới thời hạn.", "SELF"),
        effect("Class sử dụng Humanity thay cho Mana, tối đa 25. Humanity được hồi phục thông qua Rest, Skill 5 và Homeland Elegy.", "SELF")],
    2: [aura("predators-insight", INSIGHT_TEXT, "SELF"),
        aura("preys-smell", PREY_TEXT, "ENEMY")],
    3: [effect("Heal bằng 30% Damage gây ra, tối đa 30% Max HP mỗi lần sử dụng.", "SELF"),
        aura("abyssal-sanctuary", "Tăng 18% Damage Resistance trong 4 giây khi sử dụng.", "SELF"),
        aura("oath-of-drowning", "Giảm 8% sát thương mục tiêu gây ra trong 4 giây khi đánh trúng.", "ENEMY"),
        aura("shared-burden", SHARED_BURDEN_TEXT, "ALLY")],
    4: [effect("Tiêu hao 6% HP hiện tại khi sử dụng.", "SELF"),
        aura("equation-break", EQUATION_TEXT, "SELF"),
        aura("erosion", "Erosion tăng 1 stack khi đánh trúng. "
             f"Mỗi stack giảm {fmt(-100 * EROSION['statsPerStack']['dodge'])}% Dodge và "
             f"{fmt(-100 * EROSION['statsPerStack']['allOut'])}% All Out của mục tiêu, "
             f"tối đa {EROSION['maxStacks']} stack. Stack tồn tại {EROSION['durationSeconds']} giây "
             "và làm mới mỗi khi áp.", "ENEMY"),
        aura("abyssal-precision", "Tăng 10% Crit Damage trong 6 giây khi mục tiêu có từ 3 stack Prey's Smell trở lên. Áp lại làm mới thời hạn.", "SELF"),
        effect("Tăng 20% Hit Chance trong 6 giây khi mục tiêu có đủ 6 stack Prey's Smell. Áp lại làm mới thời hạn.", "SELF")],
    5: [effect("Gây sát thương dựa trên số stack Corrupted Hunter mà bản thân sở hữu.", "ENEMY"),
        effect("Sát thương tăng thêm 15% khi có đủ 6 stack Predator's Insight.", "ENEMY"),
        effect("Dưới 20 stack Corrupted Hunter, tăng 50% Dodge của bản thân trong 2 giây.", "SELF"),
        effect("20 stack Corrupted Hunter, giảm 1000% All In của bản thân trong 2 giây.", "SELF"),
        effect(f"Tiêu thụ toàn bộ Erosion và Prey's Smell để gây DoT lên mục tiêu trong {SPEC['skill5']['dot']['durationSeconds']} giây.", "ENEMY"),
        effect("Tiêu thụ toàn bộ Predator's Insight. Mỗi stack được tiêu thụ tăng 4% Crit Damage, 2% Crit Chance và 2% Hit Chance trong 15 giây.", "SELF"),
        effect("Tiêu thụ toàn bộ Tidal Momentum, tăng 4% END trên mỗi stack được tiêu thụ trong 15 giây.", "SELF"),
        effect("Không hồi Humanity nếu bản thân không có stack Corrupted Hunter.", "SELF"),
        effect(CONSUME_MARK + f"Hồi {RECOVERY['partial']} Humanity nếu bản thân có từ "
               f"{RECOVERY['partialMinStacks']} đến {RECOVERY['fullAtStacks'] - 1} stack Corrupted Hunter.", "SELF"),
        effect(CONSUME_MARK + "Hồi đầy Humanity nếu bản thân có đủ 20 stack Corrupted Hunter.", "SELF"),
        effect("Tiêu thụ toàn bộ Equation Break, Heal 20% Max HP và tăng 15% Hit Chance, 10% Crit Chance cho đồng minh trong 5 giây.", "ALLY")],
}
DESCRIPTIONS = [
    "Chém nhanh một mục tiêu để bắt đầu tích Corrupted Hunter.",
    "Khắc Prey's Smell lên mục tiêu và tích Predator's Insight.",
    "Đánh một mục tiêu để hồi HP. Lời thề bảo vệ bản thân nhưng khiến cả đội dễ bị thương hơn.",
    "Dùng HP hiện tại để cường hóa đòn đánh lên tối đa hai mục tiêu.",
    "Giải phóng sức mạnh tha hóa đã tích trên bản thân.",
]
HUNTER_SONG_LABELS = {"allIn": "All In", "haste": "Haste", "critChance": "Crit Chance",
                      "dodge": "Dodge", "allOut": "All Out"}
PASSIVES = [
    ["Tăng 15% Hit Chance.", "Tăng 10% Crit Chance."],
    ["Tăng 20% END."] + [
        f'Ở {tier["minStacks"]} stack Corrupted Hunter, tăng {fmt(tier["selfDR"] * 100)}% Damage Resistance. Chỉ áp mốc cao nhất.'
        for tier in SPEC["passiveModel"]["covenantTiers"]
    ],
    [f"Tăng {fmt(SPEC['passiveModel']['critDamage'] * 100)}% Crit Damage."] + [
        f"{tier['minStacks']} stack Corrupted Hunter: "
        f"{'Tăng' if value > 0 else 'Giảm'} {fmt(abs(value * 100))}% {HUNTER_SONG_LABELS[stat]}."
        for tier in SPEC["passiveModel"]["hunterSongThresholds"]
        for stat, value in tier.items() if stat != "minStacks"
    ],
]
icons = [
    "01_nameless_slash", "02_hunters_equation", "03_covenant_of_the_still_sea",
    "04_migration_of_the_firstborn", "05_extinction_of_the_nameless", "06_passive_shared",
]

def icon(index):
    return f"/images/aqw/class-skills/auh/{icons[index]}.png"

skills = []
for i, row in SKILLS.items():
    power = row["powerPercent"]
    skills.append(dict(
        id=f"aegir-skill-{i}", classId=CLASS_ID, skillNumber=i, rankRequired=row["rank"],
        name=row["name"], cooldownSeconds=row["cooldownSeconds"], humanityCost=HUMANITY_COSTS[i],
        rangeCategory="Close" if row["range"] == "Short" else row["range"],
        targetCount=2 if i == 4 else 1,
        effectType="Sát thương theo stack", description=DESCRIPTIONS[i - 1], usageNotes=[],
        source=SOURCE, conceptImage=icon(i - 1),
        **({"damageDisplay": f"{power}% sức mạnh kỹ năng · Physical / Hybrid / True theo stack" if power else "Sát thương theo Corrupted Hunter trên bản thân"} if i != 1 else {}),
        effects=[*([MARK, PHASES] if i < 5 else [PHASES]), *EFFECTS[i]],
    ))
for i, row in enumerate(SPEC["passives"]):
    skills.append(dict(id=f"aegir-passive-{i+1}", classId=CLASS_ID, rankRequirement=row["rank"],
                       name=row["name"], effectType="Nội tại", passive=True, description=" ".join(PASSIVES[i]), conceptImage=icon(5),
                       usageNotes=[], source=SOURCE, humanityCost=HUMANITY["passiveCost"],
                       effects=[effect(text, "SELF") for text in PASSIVES[i]]))

rotations = json.loads((ROOT / "nuke-rotation.json").read_text())["rotations"]
item_name = HOMELAND_ELEGY["name"]


def step(id, label, instruction, sequence=(), **options):
    return dict(id=id, label=label, sequences=[list(sequence)] if sequence else [],
                sourceText=instruction, showInstruction=bool(instruction), **{"kind": "sequence", **options})


def rotation_combo(id, title, rotation, finisher):
    policy = rotation["policy"]
    priority = policy["priority"]
    opening = [row["skill"] for row in rotation["casts"] if row["skill"] != 1][:len(priority)]
    description = ""
    flows = [
        step("opening", "Mở đầu", description, opening),
        step("loop", "Combo lặp",
             "",
             priority, kind="loop"),
        step("finisher", "Dùng Skill 5", finisher, [5]),
        step("recovery", "Hồi Humanity",
             f"{item_name} dùng được khi Humanity dưới {HOMELAND_ELEGY['humanityBelow']}. "
             f"Trong vòng lặp, ưu tiên dùng khi còn dưới {policy['item_below']} và chưa thể dùng Skill 5 theo mốc combo. "
             "Vật phẩm giảm 5 Corrupted Hunter. Tích lại stack trước nuke nếu đủ Humanity.",
             kind="setup", itemId=HOMELAND_ELEGY["id"]),
    ]
    return dict(id=id, title=title, situation=title, explanation=description,
                notes=[], sequence=opening, flow=flows, source=SOURCE)


nuke = rotations["nuke"]["policy"]
combos = [
    rotation_combo("burst", "Nuke", rotations["nuke"],
                   f"Canh đủ {nuke['min_mark']} Corrupted Hunter và {nuke['min_insight']} Predator’s Insight cho đòn nuke mạnh nhất. "
                   + (f"Duy trì Prey’s Smell và Erosion, rồi nuke khi có ít nhất 2 Humanity. " if nuke["finish_at_humanity"] == HUMANITY["maximum"] else
                    f"Duy trì Prey’s Smell và Erosion, rồi nuke khi còn 2–{nuke['finish_at_humanity']} Humanity. ") +
                   "Sau nuke, để Auto Attack tích lại Tidal Momentum. "
                   "Nếu còn 2 Humanity và vật phẩm đang hồi, chỉ nuke sớm khi vẫn còn Corrupted Hunter. Với Ultra Boss, chờ cửa sổ hợp lệ và tránh Damage Reversal."),
]


def acquisition():
    config = ROOT.parents[1] / "src/content/classes/aegir-concept.json"
    raw = config.read_bytes()
    profile = json.loads(raw)
    design = profile["acquisitionDesign"]
    source = "AQWVNC fan-made concept"
    method = dict(id="hunter-song", classId=CLASS_ID, type="merge", acquisitionKind="merge",
                  variantName=profile["name"], isAvailable=False, availability="unknown",
                  verificationStatus="concept", detailsStatus="partial", source=source,
                  sourceHash=sha256(raw).hexdigest(), prerequisites=[], notes=[],
                  membershipRequirement=None, levelRequirement=None, baseLevel=None,
                  merge=dict(mergeShop=design["shop"], map=design["location"], mapHref=design["href"],
                             source=None, npc=design["npc"], materials=design["materials"],
                             rawMaterials=[f"{row['name']} ×{row['quantity']}" for row in design["materials"]["requirements"]],
                             prerequisiteItems=[], requiredQuests=[]),
                  evidence=dict(classPage="", priceText=None, locationText=[design["location"]], issues=[]))
    return dict(classId=CLASS_ID, methods=[method], reviewStatus="partial", reviewedPages=[], issues=[])


if __name__ == "__main__":
    path = ROOT.parents[1] / "public/content/classes/aegirs-unnamed-hunter.json"
    body = dict(classContent=True, classId=CLASS_ID, skills=skills, combos=combos, acquisition=acquisition(),
                obtainSteps=[], obtainOverview=[], notes=[])
    path.write_text(json.dumps(body, ensure_ascii=False, indent=2) + "\n")
