import balance from "../../content/ultra/thaluneth-v10-balance.json";
import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight, ChevronDown, ChevronRight, Crosshair, Heart, MapPin, Shield, Swords } from "lucide-react";
import type { AqwClass, ClassCombo, ClassSkill } from "../../types/classes";
import type { UltraBoss } from "../../types/ultra";
import v4 from "../../content/ultra/thaluneth-presentation";
import { classProfiles } from "../../content/classes";
import { classIdentity } from "../../lib/class-identity";
import { useClassBody } from "../classes/useClassBody";
import { SkillIcon } from "../classes/SkillIcon";
import { EnemyInspection } from "./EnemyInspection";
import "./thaluneth-v9.css";
import "./thaluneth-v10.css";
import { inspectionForThalunethV10, renameThalunethAuras, type ThalunethPhase } from "./thaluneth-v10-balance";
import { choir, choirDotExamples, choirPowerProgression } from "./thaluneth-choir";

export { inspectionForThalunethV10 } from "./thaluneth-v10-balance";

type Phase = ThalunethPhase;
type Gear = {className: string; icon?: string; role: string; enhancement?: string; notes: string; alternatives: string[]};
const PHASES = v4.design.phases;
const PHASE_NAMES = balance.phaseNames;
const ROSTERS = v4.boss.recommendedTeams;

function PhaseControl({phase,onChange}:{phase:Phase;onChange:(p:Phase)=>void}) {
  const p=PHASES[phase];
  return <div className="ish9-phase-container">
    <div className="ish9-phase-tabs" role="group" aria-label="Chọn phase boss">
      {PHASES.map((item,i)=><button key={item.id} type="button" aria-pressed={phase===i} onClick={()=>onChange(i as Phase)}>
        <span>{String(i+1).padStart(2,"0")}</span><strong>{PHASE_NAMES[i]}</strong>
      </button>)}
    </div>
    <div className="ish9-hp-inspection" aria-live="polite">
      <div className="ish9-hp-top"><strong>{PHASE_NAMES[phase]}</strong><span>{p.damageType}</span></div>
      <div className="ish9-hp-track" role="meter" aria-label={`HP boss · ${PHASE_NAMES[phase]}`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={p.startHpPercent} aria-valuetext={`HP ${p.startHpPercent}%; thang 0–100%; chuyển pha ở ${p.endHpPercent}%`}>
        <span style={{width:`${p.startHpPercent}%`, left:"0"}}/>
        <i style={{left:`${p.endHpPercent}%`}} aria-hidden="true"/>
      </div>
      <div className="ish9-hp-labels"><b>0% HP</b><span>Chuyển pha ở {p.endHpPercent}%</span><b>100% HP</b></div>
      <details><summary>Điều kiện chuyển phase <ChevronDown size={17}/></summary>
        <p>{p.startHp.toLocaleString("vi-VN")} → {p.endHp.toLocaleString("vi-VN")} HP · {p.damageType}</p>
        <p>{p.telegraph} {p.tactics}</p>
      </details>
    </div>
  </div>;
}
function Encounter({phase,onChange,boss}:{phase:Phase;onChange:(p:Phase)=>void;boss:UltraBoss}) {
  const encounter=useMemo(()=>inspectionForThalunethV10(phase),[phase]);
  return <section className="ultra-inspect ultra-reveal ish9-inspection" data-ui="ultra-codex" aria-labelledby="ish9-inspection-title">
    <div className="ultra-panel-heading"><div><p className="ultra-eyebrow">ENEMY INSPECTION · <span style={{ textTransform: "none" }}>Thalu’neth the Firstborn</span></p><h2 id="ish9-inspection-title">Thông tin chiến đấu</h2></div></div>
    <div className="ish9-inspection-inner">
      <PhaseControl phase={phase} onChange={onChange}/>
      <EnemyInspection slug={boss.slug} encounter={encounter} phaseStatus={{name: PHASE_NAMES[phase], damageType: PHASES[phase].damageType}}/>
    </div>
  </section>;
}

const steps=[
  {id:"01",skill:"Hunter of the Sunless Tide",taunt:"Taunter A",zone:"Chờ",notes:"Nhận Equation (18 giây; 3 tầng tối đa). Luân phiên Focus/Taunt để tránh quá tải Equation."},
  {id:"02",skill:"Ones",taunt:"Chặn damage lên boss",zone:"Tránh",notes:"Cả đội chịu cơ chế Ones; trong 5 giây, người bị đánh dấu không gây sát thương lên Thalu’neth."},
  {id:"03",skill:"The Call",taunt:"Taunter B",zone:"Tránh",notes:"The Call kéo dài 8 giây và giảm Haste/hồi máu; chọn người sạch dấu để giải Zone."},
  {id:"04",skill:"Sanctuary of the Sunless Sea",taunt:"Tùy chọn",zone:"1 lúc tắt sáng",notes:balance.skills.zone.playerEffects.join(" ")},
  {id:"05",skill:"Song of the We Many",taunt:"Giữ Focus",zone:"Theo pha",notes:"Theo dõi Tide of Erosion và giữ nhịp hồi máu."},
  {id:"06",skill:"Drowned Choir",taunt:"Theo mục tiêu",zone:"Đánh từ ngoài",notes:"Choir có mặt ngay khi mở trận, rồi trở lại với đầy HP và bộ đếm mới sau mỗi lần chuyển pha thành công. Hero ở ngoài Zone có thể đánh Choir ở mọi quy mô đội. Pha 3 hạ trước Nuke đầu tiên giảm 1 Migration."},
  {id:"07",skill:"Extinction of the Nameless",taunt:"Bỏ qua Focus",zone:"Mọi vị trí",notes:v4.design.choirZoneProtocol.failure},
  {id:"08",skill:"Evolution",taunt:"Bỏ qua Focus",zone:"Mọi vị trí",notes:v4.design.failConditions.find(rule=>rule.id==="evolution")!.result},
  {id:"09",skill:"Catastrophe Beneath the Waves",taunt:"Giữ boss",zone:"Theo pha",notes:"Niệm 3 giây. Drowned Choir còn tồn tại làm Catastrophe mạnh thêm 50%."},
  {id:"10",skill:"Call of the Drowned Choir",taunt:"Theo lượt",zone:"Xóa Equation",notes:`Cooldown ${balance.skills.finale.cooldown}, niệm 5 giây. Mỗi tầng Migration giảm 30% sát thương người chơi gây ra và tăng 20% sát thương họ nhận vào.`},
  {id:"11",skill:"Extinction of Humanity",taunt:"Không thể né",zone:"Wipe check",notes:"Migration đạt 5 stack → niệm 20 giây → 100.000.000 True Damage lên từng mục tiêu → người sống nhận DoT Extinction."},
];
const rosterSteps=[steps.slice(0,8),steps.slice(0,8),steps] as const;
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
// These source icons include a white slot number in the lower-left corner.
const numberedRotationIcons = new Set([
  "2f5cbec6bcfd5b24f3338338.png", "8775814afe7c95ecb1cf63e3.png",
  "0c2adb0c806d44d558d3b5fb.png", "1e5268a836657ab060b122bc.png",
]);
function RotationBadge({number}: {number: string | number}) {
  return <span className="ish10-rotation-badge" aria-hidden="true">{number}</span>;
}
function ComboFromCodex({profile,gear,phase}:{profile:AqwClass;gear:Gear;phase:Phase}) {
  const {body,error}=useClassBody(profile);
  const combos=body?.combos?.length?body.combos:profile.combos;
  const combo=useMemo<ClassCombo|undefined>(()=>combos?.length?combos[Math.floor(Math.random()*combos.length)]:undefined,[combos]);
  const skills=body?.skills?.length?body.skills:profile.skills;
  const [focused,setFocused]=useState<ClassSkill|null>(null);
  return <>
    <p className="ish9-combo-context"><b>Nhiệm vụ trước Thalu’neth</b> · {renameThalunethAuras(gear.notes)}</p>
    <div className="ish9-combo-line">
      <span>COMBO / CLASS CODEX</span><h4>{combo?.title || "Chưa có combo được biên soạn"}</h4>
      {combo&&<p>{combo.situation || combo.explanation}</p>}
      {combo?.sequence?.length ? <ol className="ish10-sequence" tabIndex={0} aria-label={`Combo ${profile.name}`}>
        {combo.sequence.map((number,i)=>{
          const candidates=skills.filter(s=>!s.passive&&!s.quarantined&&s.skillNumber===Number(number));
          const skill=candidates.length===1?candidates[0]:undefined;
          const filename = skill?.iconAsset?.imagePath.split("/").at(-1);
          const printedNumber = filename !== undefined && numberedRotationIcons.has(filename);
          return <li key={`${i}-${number}`}>
            {i>0&&<ChevronRight size={17} aria-hidden="true"/>}
            <button type="button" className={printedNumber ? "ish10-printed-slot" : undefined} disabled={!skill} title={skill?.name||`Skill ${number}`} aria-label={skill?.name||`Skill ${number}`} onClick={()=>skill&&setFocused(skill)}>
              {skill?<SkillIcon skill={skill}/>:<span className="ish9-combo-placeholder" aria-hidden="true">—</span>}
              <RotationBadge number={number}/>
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
      <p>{renameThalunethAuras(gear.notes)}</p><p>Chưa tìm thấy class tương ứng trong Class Codex. Không tự tạo combo.</p>
    </>}
  </article>;
}
function PowerProgression() {
  return <details>
    <summary>Power Progression · Drowned Choir</summary>
    <p>Mốc tham khảo kể từ khi Choir xuất hiện, giả định mọi đòn đều trúng và chưa tính Haste. Damage Resistance cộng tuyến tính, chưa tính All In.</p>
    <p>Không giới hạn stack. Prey’s Smell và Abyssal Wound được tính riêng trên từng Hero.</p>
    <div className="thaluneth-progression-scroll" role="region" aria-label="Bảng Power Progression" tabIndex={0}>
      <table className="thaluneth-progression">
        <thead><tr>
          <th scope="col">Thời gian</th><th scope="col">Tidal Momentum</th><th scope="col">Predator’s Insight</th>
          <th scope="col">Equation Break</th><th scope="col">Nuke</th><th scope="col">Damage Resistance</th>
        </tr></thead>
        <tbody>{choirPowerProgression.map(row => <tr key={row.second}>
          <th scope="row">{row.second}s</th>
          <td>{row.tidalMomentum}</td><td>{row.predatorsInsight}</td><td>{row.equationBreak}</td>
          <td>{row.nukes}</td><td>{row.damageResistance}%</td>
        </tr>)}</tbody>
      </table>
    </div>
    <p>Ví dụ DoT mỗi nhịp nếu hai hiệu ứng có cùng số tầng trên một Hero.</p>
    <ul>{choirDotExamples.map(row => <li key={row.stacksPerEffect}>{row.stacksPerEffect} + {row.stacksPerEffect} tầng → {row.damage} sát thương</li>)}</ul>
  </details>;
}

function PhaseCounter({phase}:{phase:Phase}) {
  const p=PHASES[phase];
  return <section className="ish9-phase-counter" aria-labelledby="ish9-counter-title">
    <span>PHASE {phase+1} / ĐỐI SÁCH</span><h3 id="ish9-counter-title">Chiến thuật theo pha</h3>
    <p>{p.telegraph}</p><p>{p.tactics}</p>
    <div className="ish9-drowned-choir-protocol"><b>Khi đủ đội</b><span>Đề xuất 1 trong Zone</span><b>3 ngoài Zone</b><span>Ưu tiên hạ Drowned Choir</span></div>
    <PowerProgression />
    <details>
      <summary>Các đòn Nuke và điều kiện thất bại</summary>
      <ul>
        {v4.design.failConditions.filter(rule => phase === 2 || !["extinction-of-humanity", "final-wipe"].includes(rule.id)).map(rule =>
          <li key={rule.id}><strong>{rule.when}.</strong> {rule.result}</li>
        )}
      </ul>
    </details>
    <details>
      <summary>Chuyển pha và phân công Zone</summary>
      <ul>{v4.design.exceptions.slice(0,4).map(rule => <li key={rule}>{rule}</li>)}</ul>
      <p>{v4.design.choirZoneProtocol.success}</p>
      <p>{v4.design.choirZoneProtocol.tauntSwap}</p>
    </details>
  </section>;
}
function CombatStrategy() {
  return <section className="ultra-section ultra-reveal thaluneth-strategy" aria-labelledby="thaluneth-strategy-title">
    <h2 id="thaluneth-strategy-title">Chiến thuật giao tranh</h2>
    <div className="thaluneth-strategy-grid">
      {v4.design.strategies.map(strategy => <article key={strategy.id}>
        <h3>{strategy.title}</h3>
        <p>{strategy.goal}</p>
        <p>{strategy.priorities}</p>
        <p>{strategy.team ?? strategy.cost}</p>
      </article>)}
    </div>
    <details open>
      <summary>Hero Death và hồi sinh</summary>
      <p>{v4.design.heroDeath.cleanse}</p>
      <p>{v4.design.heroDeath.persistence}</p>
    </details>
    <details open>
      <summary>Cơ chế chồng lấn</summary>
      <p>{v4.design.rotationSummary}</p>
      <p>{v4.design.choirZoneProtocol.failure}</p>
      <p>Gợi ý hạ Choir trước Nuke đầu tiên ở giây {choir.nuke.triggerSecondsAfterActivation}. Mỗi lần chuyển pha thành công bắt đầu một lượt mới của Choir.</p>
    </details>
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
        <h3>Đội hình đề xuất</h3><p>{renameThalunethAuras(team.description)}</p>
        <div className="ish9-role-grid">{team.classes.map((g:Gear,i:number)=>{
          const name=choices[`${team.id}:${i}`]||g.className;
          return <RoleCard key={`${team.id}-${i}`} gear={g} position={i} selectedName={name} active={i===slot} onOpen={()=>setSlot(i)} onSelect={name=>setChoices(prev=>({...prev,[`${team.id}:${i}`]:name}))}/>;
        })}</div>
      </div>
      {gear&&selectedName&&<ComboPanel key={`${team.id}:${slot}:${selectedName}`} name={selectedName} gear={gear} phase={stage}/>}
      </div>
    </div>
    <PhaseCounter phase={stage}/>
  </section>;
}
export function ThalunethV10Battle({boss}:{boss:UltraBoss}) {
  const [phase,setPhase]=useState<Phase>(0);
  return <div className="thaluneth-v9 thaluneth-v10" data-thaluneth-v10="true" data-thaluneth-version={v4.encounterVersion}>
    <Encounter phase={phase} onChange={setPhase} boss={boss}/>
    <CombatStrategy/>
    <TauntBoard phase={phase}/>
  </div>;
}
