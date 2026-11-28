/**
 * Thalu’neth V8: page-scoped phase/inspection/taunt/formation presentation.
 * V4 encounter JSON is read-only. The numerical V8 overlay is explicitly
 * marked as editor-provided, not independently verified game data.
 * Other Ultra bosses remain on their existing rendering path.
 */
import { useEffect, useMemo, useState } from "react";
import { ChevronDown, Crosshair, Heart, Info, MapPin, Shield, Swords } from "lucide-react";
import type { BossDetailData, EncounterInspection, EncounterPassive, EncounterSkill, UltraBoss } from "../../types/ultra";
import v4 from "../../content/ultra/thaluneth-presentation";
import { EnemyInspection } from "./EnemyInspection";
import "./thaluneth-v8.css";

type Phase = 0 | 1 | 2;
type Gear = {className: string; icon: string; role: string; enhancement?: string; notes: string; alternatives: string[]};
const PHASE_NAMES = ["Still Sea", "Abyssal Chorus", "Tidal Calamity"] as const;
const PHASE_LEADS = [
  "The Hunters hear the song. Những đợt sóng đầu tiên thăm dò chiến tuyến.",
  "The We Many awakens. Hắc tâm trỗi dậy giữa vực sâu.",
  "The Last Tide. Thủy triều bùng lên và tiếng gọi cuối cùng vang vọng.",
] as const;
const PHASES = v4.design.phases;
const ROSTERS = v4.boss.recommendedTeams;
const TAUNTS = v4.detail.tauntGuide;

/** Deliberate examples in user's requested 500–1200 range; not wiki damage. */
export const THALUNETH_V8_SKILL_OVERRIDE = {
  auto: { cooldown: "2.5 giây", activation: "Mỗi 2.5 giây", damage: "540–910 (minh họa)", damageFormat: "range" as const },
  hunter: { cooldown: "5 giây", activation: "Mỗi 5 giây", damage: "760–1.160 (minh họa)", damageFormat: "range" as const },
  truth: { cooldown: "37 giây", activation: "Mỗi 37 giây" },
  listen: { cooldown: "22 giây", activation: "Mỗi 22 giây" },
} as const;
const BOSS_SHIELD: EncounterPassive = {
  id: "v8-boss-shield",
  monsterId: "boss",
  name: "Boss Shield",
  label: "Giới hạn sát thương của Thalu’neth",
  condition: "Khi một đòn đánh vượt quá 150.000 sát thương",
  effect: "Phần sát thương vượt 150.000 được giảm theo lũy thừa 0,1; sát thương không thấp hơn ngưỡng 150.000. Công thức trình bày: D ≤ 150.000 giữ nguyên; D > 150.000 ⇒ 150.000 + (D − 150.000)^0,1.",
  values: ["Ngưỡng: 150.000", "Số mũ: 0,1"],
  source: "aqwvnc-editor-provided-v8",
};

const flags = [
  ["auto", "hunter", "truth", "listen", "zone", "song"],
  ["auto", "hunter", "truth", "listen", "zone", "song"],
  ["auto", "hunter", "truth", "listen", "zone", "song", "catastrophe", "finale"],
] as const;

export function inspectionForThalunethPhase(phase: Phase): EncounterInspection {
  const activeSkills: EncounterSkill[] = v4.inspection.activeSkills
    .filter(s => flags[phase].some(id => id === s.id) || (phase > 0 && s.id === "drowned-choir"))
    .map(s => {
      // Drowned Choir actions are displayed under the summoned entity, not the boss.
      const monsterId = s.id === "drowned-choir" ? "drowned-choir" : s.monsterId;
      const overrides = THALUNETH_V8_SKILL_OVERRIDE[s.id as keyof typeof THALUNETH_V8_SKILL_OVERRIDE];
      return { ...s, ...(overrides ?? {}), monsterId, phase: PHASE_NAMES[phase] } as EncounterSkill;
    });
  const passiveSkills: EncounterPassive[] = v4.inspection.passiveSkills
    .filter(p => (p.id !== "drowned-choir-shield" || phase > 0) && (p.id !== "wrath" || phase === 2))
    .map(p => ({ ...p } as EncounterPassive));
  passiveSkills.unshift(BOSS_SHIELD);
  return {
    ...v4.inspection,
    monsters: phase > 0 ? v4.inspection.monsters : v4.inspection.monsters.filter(m => m.id === "boss"),
    activeSkills,
    passiveSkills,
  } as EncounterInspection;
}

function PhaseChoice({ phase, select }: { phase: Phase; select: (p: Phase) => void }) {
  return <div className="ish8-phase-switch" role="group" aria-label="Chọn pha giao tranh Thalu’neth">
    {PHASES.map((p, i) => <button key={p.id} type="button" aria-pressed={phase === i} onClick={() => select(i as Phase)}>
      <span>{String(i + 1).padStart(2, "0")}</span><strong>{PHASE_NAMES[i]}</strong><small>{p.startHpPercent}% → {p.endHpPercent}%</small>
    </button>)}
  </div>;
}

function Encounter({ phase, setPhase, boss }: { phase: Phase; setPhase: (p: Phase) => void; boss: UltraBoss }) {
  const encounter = useMemo(() => inspectionForThalunethPhase(phase), [phase]);
  return <section className="ultra-inspect ultra-reveal ish8-inspection" data-ui="ultra-codex" aria-labelledby="ish8-inspect-title">
    <div className="ultra-panel-heading"><div><p className="ultra-eyebrow">ENEMY INSPECTION · <span style={{ textTransform: "none" }}>Thalu’neth the Firstborn</span></p><h2 id="ish8-inspect-title">Thông tin chiến đấu</h2></div></div>
    <div className="ish8-inspect-body">
      <PhaseChoice phase={phase} select={setPhase}/>
      <div className="ish8-phase-synopsis"><div><span>PHASE {phase + 1}</span><strong>{PHASE_NAMES[phase]}</strong></div><p>{PHASE_LEADS[phase]}</p></div>
      <EnemyInspection key={phase} slug={boss.slug} encounter={encounter}/>
      <p className="ish8-data-caveat">Đối chiếu dữ liệu V4. CD và Boss Shield do quản trị bổ sung trong V8; hai khoảng damage 540–910 / 760–1.160 chỉ là giá trị minh họa theo yêu cầu, chưa phải số liệu đã xác minh.</p>
    </div>
  </section>;
}

function Phases({ phase, setPhase }: { phase: Phase; setPhase: (p: Phase) => void }) {
  const p=PHASES[phase];
  return <section className="ultra-section ultra-reveal ish8-phases" aria-labelledby="ish8-phase-title">
    <p className="ultra-eyebrow">FIRSTBORN / PHASE INSPECTION</p><h2 id="ish8-phase-title">Ba pha giao tranh</h2>
    <p className="ultra-section-lead">Hãy đọc nhịp thủy triều, chọn pha và nắm điều kiện chuyển pha trước khi xông trận.</p>
    <PhaseChoice phase={phase} select={setPhase}/>
    <div className="ish8-phase-track" aria-live="polite"><div><strong>{PHASE_NAMES[phase]}</strong><span>Chu kỳ {p.cycleSeconds} giây</span></div><div className="ish8-hp-track"><span style={{width:`${p.endHpPercent}%`}}/></div><div className="ish8-hp-numbers"><b>{p.startHpPercent}% HP</b><b>{p.endHpPercent}% HP</b></div><details><summary>Điều kiện chuyển phase</summary><p>{p.telegraph}</p></details></div>
    <div className="ish8-phase-cards"><article><span>GIAI ĐOẠN {phase + 1}</span><h3>{PHASE_NAMES[phase]}</h3><p>{PHASE_LEADS[phase]}</p></article><article><span>ĐỐI SÁCH</span><h3>Chiến thuật theo pha</h3><p>{p.tactics}</p>{phase > 0 && <p>Trong pha Drowned Choir: một người giữ boss trong Zone, ba người đứng ngoài hạ Drowned Choir trong {v4.design.choirZoneProtocol.choirTimeoutSeconds} giây.</p>}</article></div>
  </section>;
}

const rotations = [
  { step:"01", skill:"Hunter of the Sunless Tide", taunt:"Taunter A", zone:"Chờ", explanation:"Nhận Hunter và bàn giao Focus theo đội hình. CD kỹ năng hiển thị: 5 giây." },
  { step:"02", skill:"Ones", taunt:"Bỏ qua Focus", zone:"Tránh", explanation:"Người dính Ones không đánh boss trong 5 giây. CD độc lập được cung cấp: 37 giây." },
  { step:"03", skill:"The Call", taunt:"Taunter B", zone:"Tránh", explanation:"Điều hướng bằng Focus; hạn chế trao đổi buff/debuff trong 5 giây. CD 22 giây." },
  { step:"04", skill:"Sanctuary of the Sunless Sea", taunt:"Người sạch dấu", zone:"01 trong", explanation:"Zone cần đủ 4 giây để xác lập. Người giữ boss phải sạch Ones / The Call." },
  { step:"05", skill:"Song of the We Many", taunt:"Duy trì Focus", zone:"Theo pha", explanation:"Giữ ổn định nhịp đội hình, kiểm soát Tide of Erosion." },
  { step:"06", skill:"Drowned Choir", taunt:"01 giữ boss", zone:"03 ngoài", explanation:"Chỉ khi Drowned Choir xuất hiện ở 70% / 35%; 3 người ngoài Zone hạ Drowned Choir 300.000 HP trong 18 giây. Drowned Choir là quái phụ." },
  { step:"07", skill:"Catastrophe Beneath the Waves", taunt:"Giữ boss", zone:"Theo pha", explanation:"Chỉ ở Pha 3; xử lý sau khi Drowned Choir đã bị phá." },
];
const rotationsByPhase = [rotations.slice(0,5), rotations.slice(0,6), rotations];
const rolesIcon = [Crosshair, Heart, Shield, Swords] as const;

function TeamSlots({teamId}:{teamId:number}){
  const team = ROSTERS[teamId] ?? ROSTERS[0]!;
  return <div className="ish8-team-slot-grid">{team.classes.map((c:Gear,idx:number)=><TeamSlot key={`${team.id}-${idx}`} classData={c} index={idx}/>)}</div>;
}
function TeamSlot({classData,index}:{classData:Gear;index:number}) {
  const names=[classData.className,...classData.alternatives];
  const [selected,setSelected]=useState(0);
  const [open,setOpen]=useState(false);
  const Icon=rolesIcon[index%rolesIcon.length];
  const isMain=selected===0;
  return <article className="ish8-class-card">
    <small>{isMain?"CLASS CHÍNH":"CLASS THAY THẾ"}</small>
    <button type="button" className="ish8-class-main" aria-expanded={open} onClick={()=>setOpen(v=>!v)}><Icon size={22}/><span><strong>{names[selected]}</strong><em>{classData.role}</em></span><ChevronDown size={18}/></button>
    {names.length>1 && <div className="ish8-class-alternatives"><span>Thay thế:</span>{names.map((n,i)=><button type="button" key={n} aria-pressed={selected===i} onClick={()=>setSelected(i)}>{i===0? `${n} · chính`:n}</button>)}</div>}
    {open && <div className="ish8-class-details"><p>{classData.notes}</p>{classData.enhancement && <p><b>Enhancement:</b> {classData.enhancement}</p>}</div>}
  </article>;
}

function TauntBoard({phase}:{phase:Phase}) {
  const [teamId,setTeamId]=useState(0);
  const [page,setPage]=useState<Phase>(phase);
  const team = ROSTERS[teamId] ?? ROSTERS[0]!;
  // Sync the table to the shared phase selector while permitting local navigation.
  useEffect(() => setPage(phase), [phase]);
  const currentPage = page;
  const steps=rotationsByPhase[currentPage];
  return <section className="ultra-section ultra-reveal ish8-taunt" aria-labelledby="ish8-taunt-title">
    <p className="ultra-eyebrow">TEAM COORDINATION / TAUNT BOARD</p><h2 id="ish8-taunt-title">Taunt</h2>
    <div className="ish8-taunt-layout"><div className="ish8-board">
      <header><h3>Bảng phân công chiến thuật</h3><p>4 người · {steps.length} bước · {team.title}</p></header>
      <div className="ish8-team-pick" role="group" aria-label="Chọn đội hình">{ROSTERS.map((t,i)=><button key={t.id} aria-pressed={teamId===i} onClick={()=>setTeamId(i)}>TEAM {i+1}<small>{i===0?"2 Taunt · Standard":"2 Taunt · Alternative"}</small></button>)}</div>
      <nav className="ish8-rotation-pick" aria-label="Chọn phần chiến thuật"><div role="group">{["Mở đầu","Pha 2","Pha 3"].map((label,i)=><button type="button" key={label} onClick={()=>setPage(i as Phase)} aria-pressed={currentPage===i}>{label}</button>)}</div></nav>
      <div className="ish8-rotation-scroller"><div className="ish8-rotation-table" role="table" aria-label="Bảng Taunt theo pha">
        <div role="row" className="ish8-rotation-row ish8-rotation-head"><span role="columnheader">Bước</span><span role="columnheader">Skill</span><span role="columnheader"><Crosshair size={14}/> Taunt</span><span role="columnheader"><MapPin size={14}/> Zone</span></div>
        {steps.map(s=><div className="ish8-rotation-entry" key={s.step}><div role="row" className="ish8-rotation-row"><span role="cell">{s.step}</span><strong role="cell">{s.skill}</strong><span role="cell">{s.taunt}</span><span role="cell">{s.zone}</span></div><details><summary><Info size={15}/> Chi tiết bước {s.step}</summary><p>{s.explanation}</p></details></div>)}
      </div></div>
      <p className="ish8-footnote">Mốc bước là thứ tự thao tác tham khảo, không đồng nghĩa cooldown hoặc thời điểm kích hoạt tuyệt đối. CD mới của Ones/The Call độc lập với chu kỳ pha V4.</p>
    </div><div className="ish8-formations"><h3>Đội hình đề xuất</h3><p>{team.description}</p><TeamSlots key={team.id} teamId={teamId}/></div></div>
  </section>;
}

export function ThalunethV8Battle({boss}: {boss:UltraBoss;detail?:BossDetailData}) {
  const [phase,setPhase]=useState<Phase>(0);
  return <div className="thaluneth-v8" data-thaluneth-v8="true">
    <Encounter boss={boss} phase={phase} setPhase={setPhase}/>
    <Phases phase={phase} setPhase={setPhase}/>
    <TauntBoard phase={phase}/>
  </div>;
}
