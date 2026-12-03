import { useReducer, useState } from "react";
import { Check, Clock, Crosshair, Heart, MapPin, Shield, Skull, User, X } from "lucide-react";
import { mechanics } from "./thaluneth-tactics";
import { applyHeroAction, applyMigration, heroDebuffs, nextMigrationEvent, startHeroDemo, startMigration, type MigrationEvent } from "./thaluneth-mechanic-demo";

const number = new Intl.NumberFormat("vi-VN");
const { migration, extinction, evolution } = mechanics;
const events = [
  { id: "zone-failure", delta: 1, title: "Zone thất bại", Icon: X, detail: "Một kết quả mỗi Zone tại Z+4. Hai cue Zone cách nhau theo hồi chiêu 29s." },
  { id: "choir-nuke", delta: 1, title: "Choir Nuke", Icon: Crosshair, detail: "C+18 và mỗi 18s tiếp theo khi Choir còn sống." },
  { id: "overload", delta: 1, title: "Equation quá tải", Icon: Clock, detail: "Khi chạm 3 tầng. Tối đa một lần trong chu kỳ 18s." },
  { id: "zone-success", delta: -1, title: "Zone hợp lệ", Icon: MapPin, detail: "Một Hero sống, sạch Ones và The Call tại Z+4." },
  { id: "choir-clear", delta: -1, title: "Hạ Choir", Icon: Check, detail: "Giảm một lần nếu hạ trước Nuke đầu của Choir trong pha." },
] as const satisfies readonly { id: MigrationEvent; delta: number; title: string; Icon: typeof Check; detail: string }[];

export function MigrationPanel() {
  const [state, dispatch] = useReducer(applyMigration, 0, startMigration);
  const { stacks, cast, resolved } = state;
  const select = (value: number) => dispatch({ type: "scenario", stacks: value });
  const sequence = [
    `${migration.maxStacks} tầng`,
    `Tiêu ${extinction.consumeMigrationStacksOnCast} tầng`,
    `Niệm ${extinction.castSeconds}s · boss nhận +${extinction.bossIncomingDamageIncreasePercent}% sát thương`,
    `${number.format(extinction.damage)} True Damage`,
  ];
  return <div className="th-demo">
    <div className="th-demo-header">
      <div>
        <strong>Chọn tầng bắt đầu</strong>
        <div className="th-stack-picks" role="group" aria-label="Tầng Migration ban đầu">
          {Array.from({ length: migration.maxStacks }, (_, i) => i + 1).map(value => <button type="button" key={value}
            aria-label={`${value} tầng Migration`} aria-pressed={value === state.initialStacks}
            data-filled={value <= stacks} onClick={() => select(value)}>{value}</button>)}
          <button type="button" aria-pressed={state.initialStacks === 0} onClick={() => select(0)}>Đặt về 0</button>
        </div>
      </div>
      <p role="status"><strong>{stacks}/{migration.maxStacks} tầng</strong> · −{migration.playerPenaltyPerStack.outgoingDamageLossPercent}% gây ra / +{migration.playerPenaltyPerStack.incomingDamageTakenIncreasePercent}% nhận vào mỗi tầng
        {stacks > 0 && <small>Tổng theo số tầng · −{stacks * migration.playerPenaltyPerStack.outgoingDamageLossPercent}% gây ra / +{stacks * migration.playerPenaltyPerStack.incomingDamageTakenIncreasePercent}% nhận vào. Sàn sát thương gây ra chưa được xác định.</small>}
      </p>
    </div>
    <p className="th-muted">Mô phỏng Pha 3. Chọn sự kiện để đến mốc minh họa kế tiếp. Zone và Equation dùng cue mẫu, Choir Nuke tính từ C+0.</p>
    <div className="th-demo-columns">
      {[1, -1].map(delta => <section key={delta}>
        <h4>{delta > 0 ? "Tăng tầng" : "Giảm tầng"}</h4>
        {events.filter(event => event.delta === delta).map(({ id, title, Icon, detail }) => {
          const at = nextMigrationEvent(state, id);
          const choirEvent = id === "choir-nuke" || id === "choir-clear";
          const effect = id === "choir-clear" && state.nukes ? "0" : delta > 0 ? "+1" : "−1";
          return <div className="th-demo-event" key={id}>
            <span><Icon aria-hidden="true"/> {title}</span>
            <button type="button" disabled={Boolean(cast || resolved || (choirEvent && !state.choirAlive))}
              aria-label={`${title}, minh họa ở giây ${at}`} title={detail}
              onClick={() => dispatch({ type: "event", event: id, at, phase: migration.phase })}>
              {effect} · {at}s
            </button>
          </div>;
        })}
      </section>)}
    </div>
    <ol className="th-demo-steps" aria-label="Trình tự Extinction of Humanity">
      {sequence.map((label, i) => <li key={label} aria-current={(i === 2 && cast?.kind === "humanity") ||
        (i === 3 && resolved === "humanity") ? "step" : undefined}>{label}</li>)}
    </ol>
    <div className="th-demo-controls">
      <button type="button" disabled={!state.choirAlive || Boolean(resolved) || cast?.kind === "evolution"}
        onClick={() => dispatch({ type: "evolution" })}>Mô phỏng Evolution</button>
      {cast && <button type="button" onClick={() => dispatch({ type: "step", seconds: cast.remaining })}>Đến hết niệm</button>}
    <p role="status">
      {cast ? <strong>Đang niệm {cast.kind === "humanity" ? extinction.name : evolution.name} · còn {cast.remaining}s
        {cast.kind === "humanity" && ` · boss nhận +${extinction.bossIncomingDamageIncreasePercent}% sát thương`}</strong>
        : resolved ? <strong>{resolved === "humanity" ? extinction.name : evolution.name} · {number.format(resolved === "humanity" ? extinction.damage : evolution.damage)} True Damage</strong>
        : state.last && <strong>{state.at}s · {state.last}</strong>}
    </p>
    </div>
    <p><Shield aria-hidden="true"/> DoT trên người sống sót · {number.format(extinction.dotTickDamage)} mỗi {extinction.dotTickIntervalSeconds}s trong {extinction.dotDurationSeconds}s.</p>
    <details className="th-demo-rules">
      <summary>Giới hạn sự kiện và ưu tiên Evolution</summary>
      <ul>{events.map(event => <li key={event.id}><strong>{event.title}</strong> · {event.detail}</li>)}</ul>
      <p>Evolution kết thúc niệm Humanity và cửa sổ boss nhận thêm sát thương. Các tầng đã tiêu giữ nguyên.</p>
    </details>
    {cast && <small>Dữ liệu chưa quy định cách tính Migration mới trong lúc Humanity niệm.</small>}
  </div>;
}

const deathSteps = ["Mang debuff", "Tử trận", "Xóa debuff cá nhân", "Hồi sinh", "Quay lại"];

export function HeroDeathPanel({ names, phase }: { names: string[]; phase: number }) {
  const [state, setState] = useState(() => startHeroDemo(phase));
  const alive = state.heroes.filter(hero => hero.alive).length;
  const reset = state.stage === "reset";
  const activeSteps = state.stage === "death" ? [1, 2] : state.stage === "revive" ? [3, 4] : [0];
  return <div className="th-demo th-death-demo">
    <div className="th-demo-controls th-death-status">
      <strong role="status">{alive}/4 Hero sống · {reset ? "Reset encounter" : "Trận tiếp diễn"}</strong>
      <button type="button" onClick={() => setState(startHeroDemo(reset ? 0 : phase))}>{reset ? "Bắt đầu lại" : "Đặt lại mô phỏng"}</button>
    </div>
    {reset && <p role="status">Bắt đầu lại ở Pha 1 với {number.format(state.encounter.bossHp)} HP boss, Choir đầu và {state.encounter.migration} Migration.</p>}
    <div className="th-hero-picks" role="group" aria-label="Trạng thái Hero">
      {state.heroes.map((hero, i) => {
        const Icon = hero.alive ? User : Skull;
        const verb = hero.alive ? "Tử trận" : "Hồi sinh";
        return <button type="button" key={i} disabled={reset} data-alive={hero.alive}
          aria-label={`P${i + 1} ${names[i]} · ${verb}`}
          onClick={() => setState(current => applyHeroAction(current, i, !hero.alive))}>
          <Icon aria-hidden="true"/><strong>P{i + 1} · {names[i]}</strong>
          <small>{hero.alive ? "Còn sống" : "Tử trận"} <span>· {verb}</span></small>
        </button>;
      })}
    </div>
    <ol className="th-demo-steps" aria-label="Trình tự Hero Death">
      {deathSteps.map((label, i) => <li key={label} aria-current={!reset && activeSteps.at(-1) === i ? "step" : undefined} data-active={!reset && activeSteps.includes(i)}>{label}</li>)}
    </ol>
    <div className="th-demo-columns">
      <p><Skull aria-hidden="true"/> <strong>Xóa trên Hero tử trận</strong><br/>{heroDebuffs.join(", ")}.</p>
      <p><Clock aria-hidden="true"/> <strong>Giữ trong encounter</strong><br/>HP, pha, buff/tầng monster, Migration, debuff Hero khác và mọi đồng hồ, kể cả đòn đang niệm.</p>
    </div>
    <p><Heart aria-hidden="true"/> Tử trận không hồi HP boss, thêm buff hay Migration. Hero hồi sinh vẫn chịu Migration toàn trận.</p>
  </div>;
}
