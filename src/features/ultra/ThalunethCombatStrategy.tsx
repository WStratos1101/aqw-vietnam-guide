import { useState } from "react";
import { Check, Clock, Crosshair, Heart, MapPin, RefreshCw, Shield, Swords, UserMinus } from "lucide-react";
import { findClass } from "../../content/classes";
import { fighters, strategies, type FighterId, type StrategyId } from "../../content/ultra/thaluneth-strategy";
import type { AqwClass } from "../../types/classes";
import { clock, choir, flux, focusFor, mechanics, phaseNames, phases, planFor, scroll, skills, slotLabel, verifiedRotation } from "./thaluneth-tactics";
import type { ThalunethPhase } from "./thaluneth-v10-balance";
import { ThalunethMechanicDiagrams } from "./ThalunethMechanicDiagrams";
import { FormationCard, RotationHeader, TacticalRotation } from "./TacticalFormation";
import { anhTeamRotation, homelandElegy, hunterEnhancements } from "./thaluneth-anh-rotation";
import { classIdentity } from "../../lib/class-identity";
import type { RotationPresentation } from "./tactical-rotation";
import "./thaluneth-strategy.css";

const strategyIds = ["survival","sacrifice"] as const;
const phaseIds = [0,1,2] as const;
const overviewLabels = ["Khi nên dùng", "Điều kiện", "Điểm mạnh", "Hạn chế", "Thất bại", "Phối hợp"];
const focusIcons = [[Shield,Heart,Crosshair,MapPin,Swords], [Swords,UserMinus,RefreshCw,Shield,Clock]];
type Plan = ReturnType<typeof planFor>;

function formationChoice(id: FighterId) {
  const hero = fighters[id];
  const profile = findClass(hero.slug);
  return { classId: hero.slug, name: hero.name,
    abbreviation: classIdentity(profile?.id ?? "", hero.name)?.primaryAbbreviation ?? "" };
}

const boardViews = ["Phân công", "Focus · Thalu’neth", "Focus · Drowned Choir", "Zone"] as const;

function AssignmentBoard({plan, ids}: {plan:Plan;ids:FighterId[]}) {
  const [view, setView] = useState<(typeof boardViews)[number]>(boardViews[0]);
  return <section className="th-section th-board" aria-labelledby="ish9-taunt-title">
    <h3 id="ish9-taunt-title">Taunt</h3>
    <details open><summary>Bảng phân công chiến thuật</summary>
    <div className="th-inline-picks th-board-views" role="group" aria-label="Xem phân công Taunt">
      {boardViews.map((option) => <button key={option} type="button" aria-pressed={option === view}
        onClick={() => setView(option)}>{option}</button>)}
    </div>
    {view === "Phân công" && <div className="th-board-rows" aria-label="Các bước phân công">
      <div className="th-board-row th-board-column-names" aria-hidden="true">
        <small>Bước</small><strong>Sự kiện</strong><strong>Taunt</strong><strong>Zone</strong>
      </div>
      {plan.rows.map((row, index) => {
        const focus = row.event === skills.hunter.name
          ? plan.focusOrder.map(slotLabel).join(" → ")
          : row.event === skills.listen.name ? plan.focusOrder.slice(1).map(slotLabel).join(" / ") : "—";
        const zone = row.event === skills.zone.name ? plan.zoneOrder.map(slotLabel).join(" → ") : "—";
        return <details className="th-board-step" key={row.event}>
          <summary className="th-board-row">
            <small>{String(index + 1).padStart(2, "0")}</small>
            <span><strong>{row.event}</strong><small>{row.timing}</small></span>
            <span><span className="sr-only">Taunt </span>{focus}</span>
            <span><span className="sr-only">Zone </span>{zone}</span>
          </summary>
          <dl className="th-board-assignments">
            {row.action.map((text, i) => <div key={i}><dt>{plan.ally(i)}</dt><dd>{text}</dd></div>)}
          </dl>
          <p>{row.result}</p>
        </details>;
      })}
      <small>Hồi chiêu là khoảng hồi kỹ năng. C là thời điểm Choir kích hoạt, Z là lúc Zone sáng.</small>
    </div>}
    {view === "Focus · Thalu’neth" && <div className="th-board-guide">
      <ol className="th-chain">{plan.focusOrder.map((i, turn) => {
        const tool = focusFor(ids[i]);
        return <li key={i}><strong>{plan.ally(i)}</strong><span>Hunter {turn+1} · {tool.name} · Focus {tool.duration}s / hồi {tool.cooldown}s</span></li>;
      })}</ol>
      <p>Ví dụ tính từ Hunter đầu tiên quan sát được: H+0, +{clock.hunter}, +{clock.hunter * 2}s. Nếu các lượt cách nhau theo hồi chiêu, mỗi người trở lại sau {clock.hunter * 3}s, dài hơn {clock.equation}s của Equation. Giữa hai nhịp Hunter còn khoảng {clock.hunter - flux.duration}s sau Flux hoặc {clock.hunter - scroll.duration}s sau Scroll.</p>
      {plan.hunterTeam && <p>H0 → H+8 → H+16 → H+24 → H+32 → H+40. Dùng Focus ngay trước hit, chừa độ trễ. Khi The Call trùng Hunter, tận dụng Focus còn hiệu lực hoặc Scroll dự phòng của CAv. Giữ Scroll AP/LoO cho lượt kế tiếp. Khi Ones còn hiệu lực, giữ Flux và bàn giao nếu có Scroll an toàn. Kiểm tra Equation và giao Zone cho Hero sạch dấu trước khi quyết định.</p>}
      <p>Người nhận The Call dùng Focus nếu sẵn sàng. Khi trùng lượt hoặc người chính ngã, gọi người kế tiếp còn sống và sạch Equation. Chờ lần đổi an toàn và kiểm tra Scroll đã hồi.</p>
      <p>Đồng hồ pha bắt đầu khi chuyển pha. Pha 3 giới hạn {mechanics.phase3TimeLimitSeconds}s. Hồi chiêu không xác định thời điểm tung chiêu đầu.</p>
      <p><a href={flux.source}>Dữ liệu Flux</a> · <a href={scroll.source}>Dữ liệu Scroll of Enrage</a></p>
    </div>}
    {view === "Focus · Drowned Choir" && <p>Focus của Choir độc lập. Có thể dùng nguồn Focus rảnh trên Choir để kéo đòn thường khỏi đồng đội đang thấp HP. Giữ nguồn dành cho Hunter trên Thalu’neth. Ones, Nuke Choir và các đòn bỏ qua Focus cần xử lý riêng.</p>}
    {view === "Zone" && <div className="th-board-guide">
      <ol className="th-chain">{plan.zoneOrder.map((i, n) => <li key={i}><strong>{["Chính", "Dự phòng", "Khẩn cấp"][n]}</strong><span>{plan.ally(i)}</span></li>)}</ol>
      <p>Đổi người nếu ứng viên tử trận hoặc còn Ones/The Call lúc chốt. Mọi người khác ra ngoài. Nếu hết ứng viên, bất kỳ Hero còn sống và sạch dấu đều có thể vào. {plan.hunterTeam && "P1 vào khi thật sự cần và đã bàn giao được nhịp Focus."}</p>
      <p>Z+0 nghe thoại và di chuyển khi Zone sáng. Z+{mechanics.zone.glowDurationSeconds}s chốt vị trí. Nếu mọi người còn dấu, chuẩn bị nhận sát thương và hồi sau Zone.</p>
    </div>}
    </details>
  </section>;
}

function ClassRotation({profile,id,slot,strategy,phase,plan}: {profile:AqwClass;id:FighterId;slot:number;strategy:StrategyId;phase:ThalunethPhase;plan:Plan}) {
  const hero = fighters[id];
  const comboId = phase === 2 ? hero.lateCombo : hero.combo;
  const zoneTurn = plan.zoneOrder.indexOf(slot);
  const partyFocus = plan.focusOrder.indexOf(slot);
  const next = partyFocus < 0 ? plan.focusOrder[0] : plan.focusOrder[(partyFocus+1)%plan.focusOrder.length];
  const safe = strategy === "survival" ? "Giữ công cụ sinh tồn trước khi dùng đòn kết liễu." : "Ưu tiên sát thương khi Hero trụ cột ổn định.";
  return <section className="th-section th-rotation" aria-labelledby="th-rotation">
    <h3 id="th-rotation">Class Rotation</h3>
    <RotationHeader name={hero.name} role={hero.primary} context={`${strategies[strategy].name} · ${phaseNames[phase]}`} />
    <p>{hero.secondary}</p>
    <TacticalRotation profile={profile} className={hero.name} presentation={(body) => {
      const recommendation = plan.hunterTeam && anhTeamRotation[id];
      if (recommendation) {
        return {
          ...recommendation,
          classConsumable: id === "hunter" ? homelandElegy : undefined,
          prebuff: phase === 0 ? recommendation.prebuff : [],
          notes: [
            ...(partyFocus >= 0 ? [{
              taunt: true, ...(id === "avenger" ? { skill: 3 } : { useScroll: true }),
              text: `Lượt ${partyFocus + 1} · ${focusFor(id).name} ngay trước hit Hunter lên Thalu’neth. Gọi ${plan.ally(next)} nếu cần bàn giao và họ sạch Equation.`,
            }] : []),
            ...recommendation.notes,
          ],
        };
      }
      const rotation = body && verifiedRotation(body, comboId);
      const steps = rotation?.combo.sequence;
      const combos: RotationPresentation["combos"] = [];
      if (steps?.length) {
        if (id === "light") {
          // Codex documents an opener. It does not establish an encounter prebuff.
          combos.push({ steps: [4], mode: "sequence", label: "Mở đầu · Class Codex" });
          combos.push({ steps: steps.filter((number) => number !== 4), mode: "priority", label: "Duy trì · giữ Heal theo HP đội" });
        } else {
          combos.push({ steps, mode: id === "order" || id === "paladin" ? "priority" : "sequence",
            label: `Tham khảo Class Codex · ${rotation?.combo.title}` });
        }
      }
      const keySkill = { avenger: "Flux", paladin: "Hymn of Light", order: "Ordinance",
        revenant: "Anathema", stone: "Land’s Embrace", light: "Illuminate", verus: "Soul Fracture",
        void: "Armageddon", hunter: "Hunter’s Equation", dragon: "Convergence" }[id];
      return { prebuff: [], combos, notes: [
        ...(partyFocus >= 0 ? [{
          taunt: true,
          ...(id === "avenger" ? { skill: "Flux" } : { useScroll: true }),
          text: `Lượt Hunter ${partyFocus + 1} · ${focusFor(id).name} lên Thalu’neth. Nếu trùng The Call hoặc thiếu người, gọi ${plan.ally(next)} nếu còn sống và sạch Equation.`,
        }] : []),
        { skill: keySkill, text: hero.priority },
        { text: safe },
        ...(phase === 2 ? [{ text: "Giữ HP qua đòn trùng và theo dõi Migration trước khi dùng kỹ năng gây sát thương lên boss." }] : []),
      ] };
    }} />
    {plan.hunterTeam && <div className="th-enhancement">
      <h5>Enhancement</h5>
      {id === "hunter" ? hunterEnhancements.map(build => <p key={build.id}>
        <strong>{build.id === "survivability" ? "Khởi đầu" : "Khi đội ổn định"}</strong> · {build.class} class + {build.weapon} + {build.helm} helm + {build.cape}
      </p>) : <p>{id === "avenger" ? "Lucky class + Ravenous + Fighter helm + Penitence"
        : id === "paladin" ? "Lucky class + Valiance + Forge helm + Penitence"
        : "Healer class + Lucky Awe Blast + Healer helm + Absolution"}</p>}
      <p>Slot 6 · {id === "hunter" ? "Homeland Elegy" : id === "avenger" ? "Scroll of Enrage (tùy chọn dự phòng)" : "Scroll of Enrage"}</p>
    </div>}
    <details><summary>Phản ứng theo cơ chế</summary>
      <dl className="th-response">
        <dt>Ones</dt><dd>Dừng {hero.damageSlots} hướng vào boss khi còn dấu. {hero.safe} DoT đã đặt có thể tiếp tục. Chỉ đánh từ ngoài Zone và tránh đòn lan trúng boss. Nối lại khi Ones hết.</dd>
        <dt>The Call</dt><dd>Kiểm tra ai bị trúng. Trong 5 giây chuyển aura, giữ lại buff có thể chuyển nếu đội vẫn sống được. Trao Zone cho người sạch dấu.</dd>
        <dt>Zone và Focus</dt><dd>{zoneTurn>=0 ? `Ưu tiên Zone ${zoneTurn+1} nếu sạch dấu. Di chuyển trong lúc Zone sáng.` : "Đứng ngoài, sẵn sàng thế chỗ nếu các ứng viên khác không hợp lệ."} {partyFocus < 0 && (id === "hunter" ? "Dừng đánh Choir khi đứng trong Zone. Ra ngoài sau khi chốt vị trí rồi mới đánh tiếp." : "Giữ Scroll nếu đội yêu cầu dự phòng.")}</dd>
        <dt>Choir xuất hiện</dt><dd>{slot===plan.anchor ? "Giữ boss, theo dõi ngưỡng và dùng đòn lên Choir từ ngoài Zone nếu có người thay lượt." : "Đổi sang Choir từ ngoài Zone. Giữ một nhịp hồi hoặc phòng thủ nếu đang phụ trách."}</dd>
        <dt>Đồng đội tử trận</dt><dd>{plan.ally(next)} là người thay lượt Focus theo thứ tự nếu còn sống. Báo người sạch dấu tiếp theo vào Zone. {slot===plan.sustain ? "Ưu tiên hồi trước khi nối combo." : "Giảm áp lực nếu người hồi ngã."}</dd>
        <dt>Sau hồi sinh</dt><dd>{hero.recovery} Kiểm tra Migration và báo đội trước khi tiếp quản.</dd>
      </dl>
    </details>
  </section>;
}

function ChoirHandling({ids,plan,strategy,fallen,onToggle}: {ids:FighterId[];plan:Plan;strategy:StrategyId;fallen:number[];onToggle:(slot:number)=>void}) {
  const alive = ids.map((_,i) => i).filter(i => !fallen.includes(i));
  const anchor = alive.includes(plan.anchor) ? plan.anchor : alive.includes(plan.emergency) ? plan.emergency : alive[0];
  const sustain = alive.includes(plan.sustain) ? plan.sustain : alive.find(i => ["support","healer"].includes(plan.team[i].role));
  const zone = plan.zoneOrder.find(i => alive.includes(i)) ?? alive[0];
  const attackers = alive.filter(i => i !== anchor);
  return <div className="th-choir">
    <div className="th-inline-picks" role="group" aria-label="Đánh dấu Hero còn sống">
      {ids.map((id,i) => <button type="button" key={i} aria-pressed={!fallen.includes(i)} onClick={() => onToggle(i)}>{slotLabel(i)} · {fighters[id].name}</button>)}
    </div>
    <div className="th-choir-response" aria-live="polite">
      <strong>{alive.length} Hero còn sống</strong>
      {alive.length === 0 ? <p>Encounter reset.</p> : alive.length === 1 ? <p>{plan.ally(anchor)} giữ trận và tự bảo vệ trong lúc chờ hồi sinh. Có thể giải Zone nếu sạch dấu. Chỉ đánh Choir khi đứng ngoài và đủ an toàn.</p> : <>
        <p>{plan.ally(anchor)} giữ áp lực từ Thalu’neth. {sustain!==undefined ? `${plan.ally(sustain)} phụ trách hồi hoặc phòng thủ.` : "Đội thiếu người hồi. Dùng tự thủ và giảm nhịp tấn công."} {plan.ally(zone)} ưu tiên Zone nếu sạch dấu.</p>
        <p>{attackers.map(plan.ally).join(", ")} có thể đánh Choir từ ngoài Zone. {strategy==="sacrifice" ? "Khi Zone chưa sáng và trụ cột ổn định, trụ cột chỉ đổi đích nếu có người giữ lại được boss. Mất người đồng nghĩa mất DPS đến lúc hồi sinh." : "Giữ thời gian cho hồi máu và bàn giao Focus, kể cả khi phải bỏ nhịp burst."}</p>
      </>}
    </div>
    {plan.hunterTeam && <ol className="th-chain">
      <li><strong>C+0–15</strong><span>ANH bám Choir ngoài Zone. AP giữ Seal, LoO giữ hồi và buff. CAv giữ ngưỡng HP boss.</span></li>
      <li><strong>C+15–18</strong><span>Dồn Choir khi an toàn, chuẩn bị hồi. Giữ đòn lan nếu có nguy cơ chạm ngưỡng hoặc Ones.</span></li>
      <li><strong>Sau khi hạ Choir</strong><span>Chuyển boss, đặt lại debuff. Qua ngưỡng mới có Choir tiếp theo. Pha 3 giữ Migration thấp và canh 150s.</span></li>
    </ol>}
    <p>{ids.includes("verus") && "Đặt Soul Fracture lên Choir trước burst. "}{ids.includes("void") && "Dành Armageddon cho cửa sổ burst. "}{ids.includes("dragon") && "Đợi Convergence và dự trù thời gian dựng Rend. "}{ids.includes("revenant") && "Kiểm tra đòn lan của Legion Revenant ngay cả khi chọn Choir. "}Nếu Choir còn sống tại C+{choir.nuke.triggerSecondsAfterActivation}s, ổn định HP qua Nuke và tiếp tục đánh Choir. Chừa thời gian đổi đích, Taunt và Zone.</p>
  </div>;
}

export function ThalunethCombatStrategy({phase,onPhase}: {phase:ThalunethPhase;onPhase:(phase:ThalunethPhase)=>void}) {
  const [selectedStrategy,setStrategy] = useState<StrategyId>("survival");
  const [selectedTeamId,setTeam] = useState(strategies.survival.teams[0].id);
  const [selectedClassSlot,setSlot] = useState(0);
  const [selectedClassVariant,setVariants] = useState<Partial<Record<number,FighterId>>>({});
  const [selectedMechanicScenario,setScenario] = useState(0);
  const [fallen, setFallen] = useState<number[]>([]);
  const strategy = strategies[selectedStrategy];
  const team = strategy.teams.find(entry => entry.id===selectedTeamId) ?? strategy.teams[0];
  const ids = team.slots.map((options, i) => {
    const choice = selectedClassVariant[i];
    return choice && options.includes(choice) ? choice : options[0];
  });
  const plan = planFor(selectedStrategy,ids,phase);
  const focused = ids[selectedClassSlot];
  const profile = findClass(fighters[focused].slug);
  function chooseTeam(next: typeof team) {
    setTeam(next.id);
    setVariants(Object.fromEntries(next.slots.flatMap((options, i) => {
      const current = selectedClassVariant[i];
      return current && options.includes(current) ? [[i, current]] : [];
    })));
    if (!next.slots[selectedClassSlot]) setSlot(0);
    setFallen([]);
  }
  return <section className="ultra-section th-strategy thaluneth-strategy" aria-labelledby="thaluneth-strategy-title">
    <h2 id="thaluneth-strategy-title">Chiến thuật giao tranh</h2>
    <div className="th-strategy-picks" role="group" aria-label="Chọn chiến thuật">
      {strategyIds.map((id,i) => {
        const entry = strategies[id];
        const Icon = i === 0 ? Shield : Swords;
        return <button key={id} type="button" aria-pressed={selectedStrategy===id} onClick={() => {
          if (selectedStrategy===id) return;
          setStrategy(id);
          chooseTeam(entry.teams[0]);
        }}><Icon/><span><strong>{entry.name}</strong><b>{entry.subtitle}</b><small>{entry.description}</small></span>{selectedStrategy===id && <Check/>}</button>;
      })}
    </div>
    <section className="th-section th-overview" aria-label={`Tổng quan ${strategy.name}`}>
      <h3>{strategy.name} · {strategy.subtitle}</h3><p>{strategy.objective}</p>
      <ul className="th-priorities">{strategy.focus.map((label,i) => {
        const Icon = focusIcons[selectedStrategy==="survival" ? 0 : 1][i];
        return <li key={label}><Icon/>{label}</li>;
      })}</ul>
      <dl className="th-facts">{strategy.facts.map((text,i) => <div key={text}><dt>{overviewLabels[i]}</dt><dd>{text}</dd></div>)}</dl>
    </section>
    <section className="th-section" aria-labelledby="th-phase">
      <h3 id="th-phase"><span id="ish9-counter-title">Chọn pha giao tranh</span></h3>
      <div className="th-inline-picks" role="group" aria-label="Chọn pha chiến thuật">{phaseIds.map(index =>
        <button type="button" key={index} aria-pressed={phase===index} onClick={() => onPhase(index)}>Pha {index+1} · {phaseNames[index]}</button>)}</div>
      <p>{phases[phase].telegraph} {phase===2 ? `Ưu tiên Migration, đòn niệm và giới hạn ${mechanics.phase3TimeLimitSeconds}s.` : phase===1 ? "Ưu tiên đợt sát thương Magical và nhịp Focus." : "Ưu tiên ổn định Focus và hạ Choir đầu trận."}</p>
    </section>
    <h3 className="th-tactical-title">Phân công chiến thuật</h3>
    <div className="th-tactical-grid tactical-pair">
      <AssignmentBoard plan={plan} ids={ids}/>
      <section className="th-section th-roster" aria-labelledby="th-roster">
        <h3 id="th-roster">Đội hình kiến nghị</h3>
        <div className="th-inline-picks" role="group" aria-label="Chọn đội hình">
          {strategy.teams.map((entry, index) => <button key={entry.id} type="button"
            aria-pressed={entry.id === team.id} onClick={() => { if (entry.id !== team.id) chooseTeam(entry); }}>Team {index + 1}</button>)}
        </div>
        {ids.every((id, i) => id === team.slots[i][0])
          ? <><p>{team.strength}</p><p className="th-muted">{team.limit}</p></>
          : <p>{plan.ally(plan.anchor)} giữ boss, {plan.ally(plan.sustain)} giữ nhịp hỗ trợ và {plan.ally(plan.striker)} ưu tiên sát thương lên Choir. Kiểm tra lại nguồn hồi và độ an toàn của đòn lan sau khi đổi class.</p>}
        <div className="th-team-grid tactical-formation-slots">{team.slots.map((options, index) => {
          const id = ids[index];
          const zone = plan.zoneOrder.indexOf(index);
          return <FormationCard key={index} position={index + 1} current={formationChoice(id)}
            primary={fighters[options[0]].slug} choices={options.map(formationChoice)} role={fighters[id].primary}
            selected={selectedClassSlot === index} onSelect={() => setSlot(index)}
            onReplace={(slug) => {
              const replacement = options.find(option => fighters[option].slug === slug);
              if (replacement) setVariants((previous) => ({ ...previous, [index]: replacement }));
              setSlot(index);
            }}>
            <ul className="th-card-actions">
              {plan.focusOrder.includes(index) && <li>{focusFor(id).name} · Thalu’neth</li>}
              {zone >= 0 && <li>Zone · {["Chính", "Dự phòng", "Khẩn cấp"][zone]}</li>}
              <li>{index === plan.anchor ? "Giữ boss" : "Choir từ ngoài Zone"}</li>
            </ul>
          </FormationCard>;
        })}</div>
        {profile && <ClassRotation key={`${team.id}:${selectedClassSlot}:${focused}:${phase}`}
          profile={profile} id={focused} slot={selectedClassSlot} strategy={selectedStrategy} phase={phase} plan={plan}/>}
      </section>
    </div>
    <ThalunethMechanicDiagrams phase={phase} strategy={selectedStrategy} scenario={selectedMechanicScenario} onScenario={setScenario}
      heroNames={ids.map(id => formationChoice(id).abbreviation || fighters[id].name)}
      rosterKey={ids.join(":")}
      zoneAssignments={plan.zoneOrder.filter((index) => !fallen.includes(index)).map(plan.ally)}
      choirHandling={<ChoirHandling plan={plan} ids={ids} strategy={selectedStrategy} fallen={fallen}
        onToggle={(slot) => setFallen((previous) => previous.includes(slot) ? previous.filter((index) => index !== slot) : [...previous, slot])} />} />
  </section>;
}
