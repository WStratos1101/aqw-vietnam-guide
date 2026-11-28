/**
 * Thalu’neth V9 — incremental, boss-scoped presentation.
 * Reads V4 data and existing Class Codex bodies; never overwrites either.
 * Intentional editor overrides for damage/CD/Boss Shield are listed in README.
 */
import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight, ChevronDown, ChevronRight, Crosshair, Heart, MapPin, Shield, Swords } from "lucide-react";
import type { AqwClass, ClassCombo, ClassSkill } from "../../types/classes";
import type { EncounterInspection, EncounterPassive, EncounterSkill, UltraBoss } from "../../types/ultra";
import v4 from "../../content/ultra/thaluneth-presentation";
import { classProfiles } from "../../content/classes";
import { classIdentity } from "../../lib/class-identity";
import { useClassBody } from "../classes/useClassBody";
import { SkillIcon } from "../classes/SkillIcon";
import { EnemyInspection } from "./EnemyInspection";
import "./thaluneth-v9.css";

type Phase = 0 | 1 | 2;
type Gear = {className: string; icon?: string; role: string; enhancement?: string; notes: string; alternatives: string[]};
const PHASE_NAMES = ["Still Sea", "Abyssal Chorus", "Tidal Calamity"] as const;
const PHASE_LEADS = [
  "Biển lặng trước cơn bão. Tiếng gọi đầu tiên vang lên từ vực thẳm.",
  "Khúc hợp xướng dội về từ đáy sâu. Drowned Choir thức tỉnh khi thủy triều đổi hướng.",
  "Cơn đại hồng thủy trỗi dậy. Đội phải giữ vững chiến tuyến trước hồi kết.",
] as const;
const PHASES = v4.design.phases;
const ROSTERS = v4.boss.recommendedTeams;
const MODIFIERS = {
  auto: { cooldown: "2.5 giây", activation: "Mỗi 2.5 giây", damage: "540–910", damageFormat: "range" as const },
  hunter: { cooldown: "5 giây", activation: "Mỗi 5 giây", damage: "760–1.160", damageFormat: "range" as const },
  truth: { cooldown: "37 giây", activation: "Mỗi 37 giây", targets: "4 người chơi" },
  listen: { cooldown: "22 giây", activation: "Mỗi 22 giây" },
} as const;
const BOSS_SHIELD: EncounterPassive = {
  id:"v9-boss-shield",monsterId:"boss",name:"Boss Shield",label:"Ngưỡng hấp thụ sát thương",
  condition:"Áp dụng khi một đòn vượt 150.000 damage",
  effect:"Ngưỡng 150.000; hệ số lũy thừa 0,1 theo cấu hình encounter của quản trị.",
  values:["Ngưỡng: 150.000","Hệ số lũy thừa: 0,1"],source:"editor-provided-v9"
};
const ALLOWED = [
  ["auto","hunter","truth","listen","zone","song"],
  ["auto","hunter","truth","listen","zone","song","drowned-choir"],
  ["auto","hunter","truth","listen","zone","song","drowned-choir","catastrophe","finale"],
];

export function inspectionForThalunethV9(phase: Phase): EncounterInspection {
  const activeSkills: EncounterSkill[] = v4.inspection.activeSkills
    .filter(s => ALLOWED[phase].includes(s.id))
    .map(s => {
      const override=MODIFIERS[s.id as keyof typeof MODIFIERS];
      const isZone=s.id==="zone";
      return {
        ...s,...(override || {}),
        monsterId:s.id==="drowned-choir" ? "drowned-choir":s.monsterId,
        phase:PHASE_NAMES[phase],
        playerEffects:s.id==="truth" ? [
          "Cả 4 anh hùng là mục tiêu của Ones. Trong 5 giây mang dấu, sát thương gây lên Thalu’neth bị chuyển thành hồi máu cho boss theo tỷ lệ 1:1.",
          "Ones không phụ thuộc Focus. Người mang Ones có thể tấn công Drowned Choir nhưng không nên tấn công Thalu’neth."
        ] : isZone ? [
          "Đứng trong Zone liên tục 4 giây mà không mang dấu Ones hoặc The Call sẽ xóa 2 cộng dồn Tide of Erosion cho cả đội.",
          "Khi Drowned Choir xuất hiện, một người ở lại Zone để giữ Taunt boss; ba đồng đội bên ngoài tập trung tấn công Drowned Choir."
        ] : s.playerEffects,
      } as EncounterSkill;
    });
  const passiveSkills: EncounterPassive[] = v4.inspection.passiveSkills
    .filter(p => (p.id!=="drowned-choir-shield" || phase>0) && (p.id!=="wrath" || phase===2))
    .map(p=>({...p}));
  passiveSkills.unshift(BOSS_SHIELD);
  return {
    ...v4.inspection,
    monsters:phase>0 ? v4.inspection.monsters : v4.inspection.monsters.filter(m=>m.id==="boss"),
    activeSkills,passiveSkills,
  } as EncounterInspection;
}

function PhaseControl({phase,onChange}:{phase:Phase;onChange:(p:Phase)=>void}) {
  const p=PHASES[phase];
  return <div className="ish9-phase-container">
    <div className="ish9-phase-tabs" role="group" aria-label="Chọn phase boss">
      {PHASES.map((item,i)=><button key={item.id} type="button" aria-pressed={phase===i} onClick={()=>onChange(i as Phase)}>
        <span>{String(i+1).padStart(2,"0")}</span><strong>{PHASE_NAMES[i]}</strong>
      </button>)}
    </div>
    <div className="ish9-hp-inspection" aria-live="polite">
      <div className="ish9-hp-top"><strong>{PHASE_NAMES[phase]}</strong><span>Chu kỳ {p.cycleSeconds} giây</span></div>
      <div className="ish9-hp-track" role="img" aria-label={`Pha ${phase+1}: ${p.startHpPercent}% đến ${p.endHpPercent}% HP`}>
        <span style={{width:`${p.endHpPercent}%`, left:"0"}}/>
        <i style={{left:`${p.endHpPercent}%`}} aria-hidden="true"/>
      </div>
      <div className="ish9-hp-labels"><b>{p.startHpPercent}% HP</b><span>Chuyển pha ở {p.endHpPercent}%</span><b>{p.endHpPercent}% HP</b></div>
      <details><summary>Điều kiện chuyển phase <ChevronDown size={17}/></summary><p>{p.telegraph}</p></details>
    </div>
  </div>;
}
function Encounter({phase,onChange,boss}:{phase:Phase;onChange:(p:Phase)=>void;boss:UltraBoss}) {
  const encounter=useMemo(()=>inspectionForThalunethV9(phase),[phase]);
  return <section className="ultra-inspect ultra-reveal ish9-inspection" data-ui="ultra-codex" aria-labelledby="ish9-inspection-title">
    <div className="ultra-panel-heading"><div><p className="ultra-eyebrow">ENEMY INSPECTION · <span style={{ textTransform: "none" }}>Thalu’neth the Firstborn</span></p><h2 id="ish9-inspection-title">Thông tin chiến đấu</h2></div></div>
    <div className="ish9-inspection-inner">
      <PhaseControl phase={phase} onChange={onChange}/>
      <EnemyInspection key={phase} slug={boss.slug} encounter={encounter}/>
    </div>
  </section>;
}

const steps=[
  {id:"01",skill:"Hunter of the Sunless Tide",taunt:"Taunter A",zone:"Chờ",notes:"Đón dấu Hunter, duy trì Focus và chuẩn bị đổi Taunt."},
  {id:"02",skill:"Ones",taunt:"Chặn damage lên boss",zone:"Tránh",notes:"Cả đội chịu cơ chế Ones; trong 5 giây, người bị đánh dấu không gây sát thương lên Thalu’neth."},
  {id:"03",skill:"The Call",taunt:"Taunter B",zone:"Tránh",notes:"Người giữ Focus chú ý chuyển buff và debuff trong cửa sổ 5 giây."},
  {id:"04",skill:"Sanctuary of the Sunless Sea",taunt:"Người sạch dấu",zone:"01 trong",notes:"Giữ Zone liên tục 4 giây; không để người mang Ones/The Call đứng thay."},
  {id:"05",skill:"Song of the We Many",taunt:"Giữ Focus",zone:"Theo pha",notes:"Theo dõi Tide of Erosion và giữ nhịp hồi máu."},
  {id:"06",skill:"Drowned Choir",taunt:"01 giữ boss",zone:"03 ngoài",notes:"Khi Drowned Choir xuất hiện, ba người đứng ngoài Zone hạ Drowned Choir trong 18 giây."},
  {id:"07",skill:"Catastrophe Beneath the Waves",taunt:"Giữ boss",zone:"Theo pha",notes:"Giai đoạn cuối: chỉ vượt Catastrophe khi Drowned Choir đã bị hạ."},
];
const rosterSteps=[steps.slice(0,5),steps.slice(0,6),steps] as const;
const ROLE_ICONS=[Shield,Heart,Crosshair,Swords] as const;
const normalized=(s:string)=>s.toLowerCase().replace(/\([^)]*\)/g,"").replace(/[^a-z0-9]/g,"");
function findProfile(name:string):AqwClass|undefined {
  return classProfiles.find(p=>[...p.name.split(" - "),...p.aliases].some(n=>normalized(n)===normalized(name)));
}
function shortClass(name:string) {
  const p=findProfile(name);
  const identity=p && classIdentity(p.id,name);
  const abbrev=identity?.primaryAbbreviation || (p && classIdentity(p.id)?.primaryAbbreviation);
  const LOCAL:Record<string,string>={"Chaos Avenger":"CAv","ArchPaladin":"AP","Paladin Chronomancer":"PCM","Verus DoomKnight":"VDK","Lord of Order":"LoO","Legion Revenant":"LR","Arcana Invoker":"AI"};
  return abbrev || LOCAL[name] || name;
}
function RoleCard({gear,position,selectedName,active,onOpen,onSelect}:{gear:Gear;position:number;selectedName:string;active:boolean;onOpen:()=>void;onSelect:(name:string)=>void}) {
  const Icon=ROLE_ICONS[position%ROLE_ICONS.length];
  return <article className={`ish9-role-card ${active?"is-active":""}`}>
    <button className="ish9-role-main" aria-pressed={active} onClick={onOpen}>
      <Icon size={21}/><span><small>VỊ TRÍ {position+1}</small><strong>{selectedName}</strong><em>{gear.role}</em></span><ChevronRight size={17}/>
    </button>
    {gear.alternatives.length>0 && <div className="ish9-role-choices" role="group" aria-label={`Class thay thế vị trí ${position+1}`}>
      <span>Thay thế:</span>{[gear.className,...gear.alternatives].map(n=><button type="button" key={n} aria-label={n} title={n} aria-pressed={selectedName===n} onClick={()=>{onSelect(n);onOpen();}}>{shortClass(n)}</button>)}
    </div>}
  </article>;
}
function ComboFromCodex({profile,gear,phase}:{profile:AqwClass;gear:Gear;phase:Phase}) {
  const {body,error}=useClassBody(profile);
  const combos=body?.combos?.length?body.combos:profile.combos;
  const combo=useMemo<ClassCombo|undefined>(()=>combos?.length?combos[Math.floor(Math.random()*combos.length)]:undefined,[combos]);
  const skills=body?.skills?.length?body.skills:profile.skills;
  const [focused,setFocused]=useState<ClassSkill|null>(null);
  return <>
    <p className="ish9-combo-context"><b>Nhiệm vụ trước Thalu’neth</b> · {gear.notes}</p>
    <div className="ish9-combo-line">
      <span>COMBO / CLASS CODEX</span><h4>{combo?.title || "Chưa có combo được biên soạn"}</h4>
      {combo&&<p>{combo.situation || combo.explanation}</p>}
      {combo?.sequence?.length ? <ol className="ish9-sequence" aria-label={`Combo ${profile.name}`}>
        {combo.sequence.map((number,i)=>{
          const candidates=skills.filter(s=>!s.passive&&!s.quarantined&&s.skillNumber===Number(number));
          const skill=candidates.length===1?candidates[0]:undefined;
          return <li key={`${i}-${number}`}>
            {i>0&&<ChevronRight size={17} aria-hidden="true"/>}
            <button type="button" disabled={!skill} title={skill?.name||`Skill ${number}`} aria-label={skill?.name||`Skill ${number}`} onClick={()=>skill&&setFocused(skill)}>
              {skill?<SkillIcon skill={skill}/>:<span className="ish9-combo-placeholder">{number}</span>}
              <small>{number}</small>
            </button>
          </li>;
        })}
      </ol> : null}
      {focused&&<div className="ish9-skill-preview"><strong>{focused.name}</strong><p>{focused.description}</p></div>}
      {combo?.explanation&&<p className="ish9-combo-explanation">{combo.explanation}</p>}
      {combo?.notes?.length?<ul>{combo.notes.slice(0,3).map((n,i)=><li key={i}>{n}</li>)}</ul>:null}
      {!combo&&<p>{error?"Không tải được dữ liệu Class Codex.":"Chưa có combo phù hợp trong hồ sơ Class. Không tự tạo chuỗi skill."}</p>}
    </div>
    <div className="ish9-combo-footer">
      {gear.enhancement&&<p><b>Enhancement</b> · {gear.enhancement}</p>}
      <a href={`/class/${profile.slug}`}>Mở Class Codex <ArrowUpRight size={15}/></a>
    </div>
  </>;
}
function ComboPanel({name,gear,phase}:{name:string;gear:Gear;phase:Phase}) {
  const profile=useMemo(()=>findProfile(name),[name]);
  return <article className="ish9-combo-panel">
    <header><div><span>CLASS ROTATION · PHASE {phase+1}</span><h3>{name}</h3></div><Swords size={24}/></header>
    {profile?<ComboFromCodex key={profile.id} profile={profile} gear={gear} phase={phase}/>:<>
      <p>{gear.notes}</p><p>Chưa tìm thấy class tương ứng trong Class Codex. Không tự tạo combo.</p>
    </>}
  </article>;
}
function PhaseCounter({phase}:{phase:Phase}) {
  const p=PHASES[phase];
  return <section className="ish9-phase-counter" aria-labelledby="ish9-counter-title">
    <span>PHASE {phase+1} / ĐỐI SÁCH</span><h3 id="ish9-counter-title">Chiến thuật theo pha</h3>
    <p>{PHASE_LEADS[phase]}</p><p>{p.tactics}</p>
    {phase>0&&<div className="ish9-drowned-choir-protocol"><b>01 trong Zone</b><span>Giữ Focus và Taunt Thalu’neth</span><b>03 ngoài Zone</b><span>Hạ Drowned Choir trong {v4.design.choirZoneProtocol.choirTimeoutSeconds} giây</span></div>}
  </section>;
}
function TauntBoard({phase}:{phase:Phase}) {
  const [teamId,setTeamId]=useState(0);
  const [stage,setStage]=useState<Phase>(phase);
  const [slot,setSlot]=useState(0);
  const [choices,setChoices]=useState<Record<string,string>>({});
  useEffect(()=>setStage(phase),[phase]);
  const team=ROSTERS[teamId] || ROSTERS[0]!;
  const gear=team.classes[slot] as Gear|undefined;
  const selectedName=gear&&(choices[`${team.id}:${slot}`]||gear.className);
  const rows=rosterSteps[stage];
  return <section className="ultra-section ultra-reveal ish9-taunt" aria-labelledby="ish9-taunt-title">
    <p className="ultra-eyebrow">TEAM COORDINATION / TAUNT BOARD</p><h2 id="ish9-taunt-title">Taunt</h2>
    <div className="ish9-tactical-layout">
      <div className="ish9-board">
        <header><h3>Bảng phân công chiến thuật</h3><p>4 anh hùng · {rows.length} bước chiến thuật</p></header>
        <div className="ish9-team-pick" role="group" aria-label="Chọn đội hình">{ROSTERS.map((t,i)=><button type="button" key={t.id} aria-pressed={i===teamId} onClick={()=>{setTeamId(i);setSlot(0);}}>TEAM {i+1}<small>{i===0?"2 Taunt · Standard":"2 Taunt · Alternative"}</small></button>)}</div>
        <div className="ish9-stage-pick" role="group" aria-label="Chọn giai đoạn Taunt">{["Mở đầu","Pha 2","Pha 3"].map((label,i)=><button type="button" key={label} aria-pressed={stage===i} onClick={()=>setStage(i as Phase)}>{label}</button>)}</div>
        <div className="ish9-board-scroll"><div className="ish9-rotation" role="table" aria-label="Phân công Taunt">
          <div role="row" className="ish9-row ish9-row-head"><span role="columnheader">Bước</span><span role="columnheader">Boss Skill</span><span role="columnheader"><Crosshair size={14}/>Taunt</span><span role="columnheader"><MapPin size={14}/>Zone</span></div>
          {rows.map(s=><div className="ish9-step" key={s.id}>
            <div role="row" className="ish9-row"><span role="cell">{s.id}</span><strong role="cell">{s.skill}</strong><span role="cell">{s.taunt}</span><span role="cell">{s.zone}</span></div>
            <details><summary>Chi tiết bước {s.id}<ChevronDown size={15}/></summary><p>{s.notes}</p></details>
          </div>)}
        </div></div>
      </div>
      <div className="ish9-tactical-right"><div className="ish9-formation">
        <h3>Đội hình đề xuất</h3><p>{team.description}</p>
        <div className="ish9-role-grid">{team.classes.map((g:Gear,i:number)=>{
          const name=choices[`${team.id}:${i}`]||g.className;
          return <RoleCard key={`${team.id}-${i}`} gear={g} position={i} selectedName={name} active={i===slot} onOpen={()=>setSlot(i)} onSelect={name=>setChoices(prev=>({...prev,[`${team.id}:${i}`]:name}))}/>;
        })}</div>
      </div>
      {gear&&selectedName&&<ComboPanel key={`${team.id}:${slot}:${selectedName}`} name={selectedName} gear={gear} phase={stage}/>}
      <PhaseCounter phase={stage}/></div>
    </div>
  </section>;
}
export function ThalunethV9Battle({boss}:{boss:UltraBoss}) {
  const [phase,setPhase]=useState<Phase>(0);
  return <div className="thaluneth-v9" data-thaluneth-v9="true">
    <Encounter phase={phase} onChange={setPhase} boss={boss}/>
    <TauntBoard phase={phase}/>
  </div>;
}
