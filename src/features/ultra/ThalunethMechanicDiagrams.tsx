import { useState, type ReactNode } from "react";
import { ArrowRight, Check, Clock, Crosshair, Heart, Lock, MapPin, Shield, Skull, Swords, User, X } from "lucide-react";
import type { StrategyId } from "../../content/ultra/thaluneth-strategy";
import { choirDotExamples, choirPowerProgression } from "./thaluneth-choir";
import { checkZone, choir, mechanics, phaseNames, phases, slotLabel, type HeroStatus } from "./thaluneth-tactics";
import { HeroDeathPanel, MigrationPanel } from "./ThalunethMechanicPanels";
import type { ThalunethPhase } from "./thaluneth-v10-balance";

export const formatCombatNumber = (value: number) => new Intl.NumberFormat("vi-VN").format(value);

const zoneCases: {label: string; inside: number[]; statuses: HeroStatus[]}[] = [
  {label:"Zone hợp lệ", inside:[0], statuses:["clean","ones","call","dead"]},
  {label:"Zone trống", inside:[], statuses:["clean","clean","dead","clean"]},
  {label:"Quá số người", inside:[0,1], statuses:["clean","clean","clean","dead"]},
  {label:"Hero mang Ones", inside:[0], statuses:["ones","clean","clean","dead"]},
  {label:"Hero mang The Call", inside:[0], statuses:["call","clean","clean","dead"]},
];
const statusLabels = {clean:"Sạch dấu", ones:"Ones", call:"The Call", dead:"Tử trận"};

function MechanicGroup({ title, summary, children, keepState = false }: { title: string; summary: string; children: ReactNode; keepState?: boolean }) {
  const [visibility, setVisibility] = useState<"unopened" | "open" | "closed">("unopened");
  return <details className="th-mechanic-group" onToggle={(event) =>
    setVisibility(event.currentTarget.open ? "open" : keepState ? "closed" : "unopened")}>
    <summary><strong>{title}</strong><span>{summary}</span></summary>
    {visibility !== "unopened" && <div className="th-mechanic-body">{children}</div>}
  </details>;
}

function ZoneDiagram({phase, selected, setSelected, zoneAssignments}: {
  phase: ThalunethPhase; selected: number; setSelected: (i: number) => void; zoneAssignments: string[];
}) {
  const {zone} = mechanics;
  const scenario = zoneCases[selected];
  const heroes = scenario.statuses.map((status, i) => ({status, inside:scenario.inside.includes(i), id:i}));
  const success = checkZone(heroes);
  const renderHero = ({id,status}: typeof heroes[number]) => <li key={id} data-status={status}>
    {status === "dead" ? <Skull/> : <User/>}<strong>{slotLabel(id)}</strong><span>{statusLabels[status]}</span>
  </li>;
  return <>
    <h4>Sanctuary of the Sunless Sea</h4>
    <p>{zoneAssignments.length ? `Ưu tiên Hero còn sống và sạch dấu theo thứ tự: ${zoneAssignments.join(" → ")}.` : "Nếu hết người được phân công, chọn bất kỳ Hero còn sống và sạch dấu."}</p>
    <div className="th-inline-picks" role="group" aria-label="Tình huống Zone">
      {zoneCases.map((item,i) => <button key={item.label} type="button" aria-pressed={selected===i} onClick={() => setSelected(i)}>{item.label}</button>)}
    </div>
    <div className="th-arena">
      <div><Shield/> Thalu’neth</div>
      <div className="th-zone-ring"><strong><MapPin/> Trong Zone</strong>
        <ul>{heroes.filter(hero => hero.inside).map(renderHero)}</ul>
        {!scenario.inside.length && <span>Trống</span>}
      </div>
      <div><strong>Ngoài Zone</strong><ul>{heroes.filter(hero => !hero.inside).map(renderHero)}</ul></div>
      <div><Swords/> Drowned Choir</div>
    </div>
    <ol className="th-chain" aria-label="Trình tự Zone">
      <li>Z+0 · “{zone.dialogue.en}”<span>Hồi chiêu {zone.cooldownSeconds}s</span></li><li>Zone sáng {zone.glowDurationSeconds} giây</li><li>Z+{zone.glowDurationSeconds} · Kiểm tra</li>
    </ol>
    <p className="th-zone-result" data-valid={success} role="status">
      {success ? <Check/> : <X/>}
      {success
        ? `Thành công · −${zone.success.partyTideOfErosionRemoved} Tide of Erosion trên Hero còn sống · tối đa −${zone.success.holderEquationRemovedUpTo} Equation trên người vào Zone`
        : `Thất bại · ${zone.failure.partyMaxHpDamagePercent}% HP tối đa lên mọi Hero còn sống`}
      {phase === 2 && (success ? " · −1 Migration" : " · +1 Migration")}
    </p>
  </>;
}

function ChoirDiagram({phase, handling}: {phase:ThalunethPhase; handling: ReactNode}) {
  const {nuke} = choir;
  return <>
    <p>{phase === 0 ? "Mở trận với Choir." : `Choir trở lại sau chuyển pha ở ${phases[phase].startHpPercent}% HP.`} Giữ boss trên mốc {phases[phase].endHpPercent}% khi Choir còn sống. {phase === 2 && "Hạ trước Nuke đầu tiên để giảm 1 Migration."}</p>
    <ol className="th-chain th-choir-cycle">
      {phases.map((entry,i) => <li key={entry.id} aria-current={phase===i ? "step" : undefined}>
        <strong>{entry.startHpPercent}% · {phaseNames[i]}</strong><span>{i ? "Choir tái kích hoạt" : "Choir xuất hiện"} · {formatCombatNumber(choir.maxHp)} HP</span>
      </li>)}
      <li><strong>0% HP</strong><span>Hoàn thành nếu Choir đã bị hạ</span></li>
    </ol>
    <p><Shield/> Choir còn sống · Thalu’neth nhận {choir.protection.bossIncomingDamageMultiplier * 100}% sát thương. Hạ Choir để gỡ bảo vệ.</p>
    <ol className="th-chain" aria-label="Đồng hồ Choir">
      <li>C+0s</li>{Array.from({length:4}, (_,i) => <li key={i}>C+{nuke.triggerSecondsAfterActivation + i*nuke.cooldownSeconds}s</li>)}<li>…</li>
    </ol>
    <p><Heart/> Mỗi Nuke · {nuke.damage.targetMaxHpPercent}% HP tối đa True Damage · +{formatCombatNumber(nuke.bossSupport.healHp)} HP boss · cập nhật bonus theo tầng{phase === 2 ? " · +1 Migration" : ""}.</p>
    <h4>Power Progression · Drowned Choir</h4>
      <p>Giả định mọi đòn đều trúng, chưa tính tác động của Haste lên hồi chiêu thường. Damage Resistance cộng tuyến tính, chưa tính All In. Tầng của Choir không giới hạn.</p>
      <div className="th-table-scroll" role="region" aria-label="Bảng Power Progression" tabIndex={0}>
        <table className="thaluneth-progression"><thead><tr><th scope="col">Thời gian</th><th scope="col">Tidal Momentum</th><th scope="col">Predator’s Insight</th><th scope="col">Equation Break</th><th scope="col">Nuke</th><th scope="col">Damage Resistance</th></tr></thead>
          <tbody>{choirPowerProgression.map(row => <tr key={row.second}><th scope="row">{row.second}s</th><td>{row.tidalMomentum}</td><td>{row.predatorsInsight}</td><td>{row.equationBreak}</td><td>{row.nukes}</td><td>{row.damageResistance}%</td></tr>)}</tbody>
        </table>
      </div>
      <p>DoT riêng từng Hero: {nuke.dot.damagePerCombinedStack} × (Prey’s Smell + Abyssal Wound) mỗi {nuke.dot.tickSeconds}s. Ví dụ {choirDotExamples.map(example => `${example.stacksPerEffect} + ${example.stacksPerEffect} tầng → ${example.damage}`).join(" · ")}. Mỗi Nuke thay giá trị trước đó.</p>
    <h4>Phân công khi thiếu người</h4>{handling}
  </>;
}

function EvolutionDiagram() {
  const {evolution} = mechanics;
  return <>
    <ol className="th-chain th-hp-gates">
      <li><strong>100%</strong><span>{formatCombatNumber(phases[0].startHp)} HP</span></li>
      {phases.map(phase => <li key={phase.id}><strong>{phase.endHpPercent}%</strong><span>{formatCombatNumber(phase.endHp)} HP</span></li>)}
    </ol>
    <div className="th-branches">
      <p data-valid="true"><Check/> Choir đã chết <ArrowRight/> Chuyển pha hoặc hoàn thành</p>
      <p data-valid="false"><X aria-hidden="true"/> Choir còn sống <ArrowRight aria-hidden="true"/> <Lock aria-hidden="true"/> Khóa pha <ArrowRight aria-hidden="true"/> <Clock aria-hidden="true"/> Niệm {evolution.castSeconds}s <ArrowRight aria-hidden="true"/> <Crosshair aria-hidden="true"/> {formatCombatNumber(evolution.damage)} True Damage</p>
    </div>
    <h4>Thứ tự xử lý và khóa pha</h4>
      <p>Xử lý toàn bộ damage rồi xử lý Choir Death trước khi xét ngưỡng. AoE có thể hạ Choir và chạm ngưỡng cùng lúc. Hạ Choir hoặc hồi HP sau khi Evolution bắt đầu đều không hủy niệm. Đòn kết liễu ở Pha 3 khóa boss tại {evolution.finalPhaseHpLock} HP nếu Evolution kích hoạt.</p>
  </>;
}

const overlaps = [
  {label:"Zone + Ones", tracks:["Ones","Đòn thường",null,"Zone sáng","Ones"], survival:"Dừng đòn lên boss và hồi cho đội. Chốt người đã sạch dấu ở lúc Zone tắt.", sacrifice:"Đổi sang Choir khi ngoài Zone. Nếu mọi Hero còn mang Ones, chuẩn bị nhận sát thương Zone và giữ Hero trụ cột."},
  {label:"Zone + The Call", tracks:["The Call","Đòn thường",null,"Zone sáng","The Call"], survival:"Taunter báo hai người trúng The Call. Người dự phòng sạch dấu vào Zone.", sacrifice:"Bàn giao Zone cho người sạch dấu. Giữ người dồn Choir ở ngoài nếu có thể."},
  {label:"Choir Nuke + Catastrophe", tracks:["Catastrophe","Đòn thường","Nuke",null,null], survival:"Giữ kỹ năng hồi cho sau cụm sát thương, tránh lên ngưỡng boss trong lúc đang hồi phục.", sacrifice:"Giữ HP trụ cột đủ qua hai đòn. Ngưng burst nếu đội không chịu nổi nhịp chồng lấn."},
  {label:"Choir Nuke + Call of the Drowned Choir", tracks:["Call of the Drowned Choir","Đòn thường","Nuke",null,null], survival:"Chuẩn bị hồi sau Nuke, kiểm tra Equation và HP trong lúc boss niệm.", sacrifice:"Giữ debuff trên Choir và bảo vệ người còn sống. Cân nhắc bỏ burst để giữ trận nếu support vừa ngã."},
  {label:"Hero Death + Taunt", tracks:["Hunter","Đòn thường",null,null,"Taunter tử trận"], survival:"Người dự phòng kiểm tra Equation, chọn đúng boss và nhận Hunter nếu Focus đã sẵn sàng.", sacrifice:"Người còn sống tiếp quản lượt sắp tới. Hero hồi sinh dựng lại phòng thủ trước khi nhận lượt."},
];
const laneNames = ["Thalu’neth","Đòn Choir","Nuke Choir","Zone","Debuff / Hero"];

function OverlapDiagram({phase,strategy,scenario,onScenario}: {phase:ThalunethPhase;strategy:StrategyId;scenario:number;onScenario:(value:number)=>void}) {
  const phaseThreeOnly = (index: number) => index === 2 || index === 3;
  const activeScenario = phase !== 2 && phaseThreeOnly(scenario) ? 0 : scenario;
  const selection = overlaps[activeScenario];
  const icons = [Shield, Swords, Crosshair, MapPin, User];
  return <>
    <label>Ví dụ tình huống <select value={activeScenario} onChange={event => onScenario(Number(event.target.value))}>
      {overlaps.map((entry,i) => (phase === 2 || !phaseThreeOnly(i)) && <option key={entry.label} value={i}>{entry.label}</option>)}
    </select></label>
    <dl className="th-lanes" aria-label="Timeline tình huống minh họa">
      {laneNames.map((label,i) => {
        const Icon = icons[i];
        return <div className="th-lane" key={label}>
          <dt><Icon aria-hidden="true"/> {label}</dt>
          <dd data-risk={Boolean(selection.tracks[i])}>{selection.tracks[i] ?? "—"}{i === 1 && " · Theo hồi chiêu"}</dd>
        </div>;
      })}
    </dl>
    <p>{selection[strategy]}</p>
    <p className="th-muted">Minh họa thứ tự và khả năng trùng. Hồi chiêu không xác định lịch cast tuyệt đối.</p>
  </>;
}

export function ThalunethMechanicDiagrams({phase,strategy,scenario,onScenario,choirHandling,zoneAssignments,heroNames,rosterKey}: {
  phase:ThalunethPhase;strategy:StrategyId;scenario:number;onScenario:(value:number)=>void;
  choirHandling:ReactNode;zoneAssignments:string[];heroNames:string[];rosterKey:string;
}) {
  const [zoneScenario, setZoneScenario] = useState(0);
  return <section className="th-section th-diagrams" aria-labelledby="th-mechanics">
    <h3 id="th-mechanics">Sơ đồ cơ chế</h3>
    <MechanicGroup title="Xử lý Drowned Choir" summary="Hạ Choir trước ngưỡng HP kế tiếp và phân công lại nếu thiếu Hero.">
      <ChoirDiagram phase={phase} handling={choirHandling}/>
    </MechanicGroup>
    <MechanicGroup title="Zone và điều kiện hợp lệ"
      summary={`Chốt đúng ${mechanics.zone.requiredLivingHeroesInside} Hero còn sống, sạch Ones và The Call, khi cửa sổ ${mechanics.zone.glowDurationSeconds}s tắt.`}>
      <ZoneDiagram phase={phase} selected={zoneScenario} setSelected={setZoneScenario} zoneAssignments={zoneAssignments}/>
    </MechanicGroup>
    <MechanicGroup title="Chuyển phase và Evolution" summary="Chạm ngưỡng khi Choir còn sống sẽ khóa pha và kích hoạt Evolution.">
      <EvolutionDiagram/>
    </MechanicGroup>
    <MechanicGroup keepState title="Migration và Extinction of Humanity"
      summary={`Pha ${mechanics.migration.phase} · Đủ ${mechanics.migration.maxStacks} tầng sẽ kích hoạt niệm ${mechanics.extinction.castSeconds}s.`}>
      <MigrationPanel/>
    </MechanicGroup>
    <MechanicGroup keepState title="Hero Death và hồi sinh" summary="Mô phỏng đội đang chọn · Còn Hero sống thì trận tiếp diễn.">
      <HeroDeathPanel key={`${rosterKey}:${phase}`} names={heroNames} phase={phase}/>
    </MechanicGroup>
    <MechanicGroup title="Cơ chế chồng lấn" summary="Kiểm tra dấu và chuẩn bị hồi khi các sự kiện trùng nhau.">
      <OverlapDiagram phase={phase} strategy={strategy} scenario={scenario} onScenario={onScenario}/>
    </MechanicGroup>
  </section>;
}
