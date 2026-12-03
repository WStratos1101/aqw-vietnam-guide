import balance from "../../content/ultra/thaluneth-v10-balance.json";
import { useMemo, useState } from "react";
import { ChevronDown } from "lucide-react";
import type { UltraBoss } from "../../types/ultra";
import v4 from "../../content/ultra/thaluneth-presentation";
import { EnemyInspection } from "./EnemyInspection";
import "./thaluneth-v9.css";
import "./thaluneth-v10.css";
import { inspectionForThalunethV10, type ThalunethPhase } from "./thaluneth-v10-balance";
import { ThalunethCombatStrategy } from "./ThalunethCombatStrategy";

export { inspectionForThalunethV10 } from "./thaluneth-v10-balance";

type Phase = ThalunethPhase;
const PHASES = v4.design.phases;
const PHASE_NAMES = balance.phaseNames;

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

export function ThalunethV10Battle({boss}:{boss:UltraBoss}) {
  const [phase,setPhase]=useState<Phase>(0);
  return <div className="thaluneth-v9 thaluneth-v10" data-thaluneth-v10="true" data-thaluneth-version={v4.encounterVersion} data-thaluneth-strategy-version="12.1">
    <Encounter phase={phase} onChange={setPhase} boss={boss}/>
    <ThalunethCombatStrategy phase={phase} onPhase={setPhase}/>
  </div>;
}
