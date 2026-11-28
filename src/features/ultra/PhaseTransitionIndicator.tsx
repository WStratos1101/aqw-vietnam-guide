import { Clock3, HeartPulse, ChevronRight } from "lucide-react";
import type { BossPhase } from "../../lib/boss-phases";
const indicators = {
  overture: { from: 100, to: 70, next: "Recitative" },
  recitative: { from: 70, to: 20, next: "Aria" },
};
function PhaseHp({hp, marker, label, rush = false}: {
  hp: number; marker?: number; label: string; rush?: boolean;
}) {
  return <div className={rush ? "darkon-hp darkon-hp-rush" : "darkon-hp"}>
    <strong>{label}</strong>
    <div className="darkon-hp-track" role="meter" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={hp} aria-valuetext={marker === undefined ? `${hp}% HP` : `${hp}% HP, mốc ${marker}%`}>
      <span style={{width: `${hp}%`}} />
      {marker !== undefined && <i style={{left: `${marker}%`}} data-hp-marker={marker} />}
    </div>
    <div className="darkon-hp-scale"><span>0% HP</span><span>100% HP</span></div>
  </div>;
}

export function PhaseTransitionIndicator({
  phase,
  id,
}: {
  phase: BossPhase;
  id: string;
}) {
  const hp = indicators[phase.id as keyof typeof indicators];
  return (
    <div
      className="boss-phase-transition phase-transition-status"
      id={id}
      data-phase-indicator={phase.id}
    >
      <div className="phase-status-heading">
        <strong>{phase.name}</strong>
        <small>Minh họa · chọn phase thủ công</small>
      </div>
      {hp ? (
        <>
          <PhaseHp hp={hp.from} marker={hp.to} label={`${hp.from}% HP · mốc ${hp.to}%`} />
          <p>
            {hp.to}% HP <ChevronRight size={14} />
            {hp.next}
          </p>
        </>
      ) : phase.id === "madness" ? (
        <>
          <PhaseHp hp={20} marker={20} label="Trước Aria · 20% HP" />
          <div className="phase-aria-event"><HeartPulse size={22} /><strong>Aria hồi máu</strong><ChevronRight size={16} /></div>
          <PhaseHp hp={90} marker={90} label="Sau Aria · 90% HP" />
          <p>Sống sót trong Aria → các buff chủ chốt hết hạn → Rush</p>
        </>
      ) : (
        <>
          <div className="phase-aria-event">
            <Clock3 size={22} />
            <span>50 giây từ Aria</span>
            <ChevronRight size={16} />
            <strong>RUSH</strong>
          </div>
          <PhaseHp hp={90} rush label="HP minh họa theo mức hồi của Aria" />
          <p>Kết thúc trận trước Curtain Call · không có ngưỡng HP riêng</p>
        </>
      )}
      <details>
        <summary>Điều kiện chuyển phase</summary>
        <p>{phase.trigger}</p>
        <p>{phase.exitCondition}</p>
      </details>
    </div>
  );
}
