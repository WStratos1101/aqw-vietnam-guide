import thaluneth from "../../content/ultra/thaluneth-presentation";
import "../../styles/ultra/thaluneth.css";

/** Encounter phases, shared with the standard AQWVNC Ultra Boss Codex. */
export function ThalunethPhases() {
  const { design, boss, drops, rewardExchange } = thaluneth;
  return (
    <section className="ultra-section thaluneth-encounter" aria-labelledby="thaluneth-phase-title">
      <p className="ultra-eyebrow">WEEKLY BOSS · FIRSTBORN OF THE ABYSS</p>
      <h2 id="thaluneth-phase-title">Ba pha giao tranh — Thalu’neth the Firstborn</h2>
      <p>Boss: {Number(boss.stats.find(s => s.key === "hp")?.value ?? 0).toLocaleString("vi-VN")} HP · Map: <code>{boss.location}</code></p>
      {design.debuffs.filter(debuff => debuff.id === "ones" || debuff.id === "the-call").map(debuff => (
        <p key={debuff.id}><strong>{debuff.name} — {debuff.durationSeconds} giây:</strong> {debuff.effect}</p>
      ))}
      <p>Ones bỏ qua Focus. The Call chịu Focus và chỉ chuyển trạng thái hợp lệ; không chuyển phase flags hay passive bất biến, không tự gây Stun.</p>
      <div className="thaluneth-phase-grid">
        {design.phases.map((phase) => (
          <article key={phase.id} className="thaluneth-phase-card">
            <small>Pha {phase.order} · HP {phase.startHpPercent}% → {phase.endHpPercent}%</small>
            <h3>{phase.title}</h3>
            <p>{phase.telegraph}</p>
            <p><strong>Loại sát thương</strong> · {phase.damageType}</p>
            <p><strong>Xử lý:</strong> {phase.tactics}</p>
          </article>
        ))}
      </div>
      <h3>Drowned Choir — phân công Zone khi đủ đội</h3>
      <p><strong>Drowned Choir HP</strong> · {design.choirZoneProtocol.choirHp.toLocaleString("vi-VN")} · <strong>Extinction of the Nameless</strong> · lần đầu ở giây {design.choirZoneProtocol.choirFirstNukeSeconds}, lặp lại mỗi {design.choirZoneProtocol.choirNukeCooldownSeconds} giây khi Choir còn sống.</p>
      <p>{design.exceptions[0]} {design.choirZoneProtocol.success}</p>
      <p>{design.rotationSummary}</p>
      <div className="thaluneth-phase-grid">
        {design.choirZoneProtocol.positions.map((assignment) => (
          <article key={assignment.role} className="thaluneth-phase-card">
            <h3>{assignment.count} người — {assignment.position === "inside-zone" ? "Trong Zone" : "Ngoài Zone"}</h3>
            <p><strong>Mục tiêu:</strong> {assignment.target}</p>
            <p>{assignment.action}</p>
          </article>
        ))}
      </div>
      <p><strong>Đổi tank:</strong> {design.choirZoneProtocol.tauntSwap}</p>
      <h3>Đội hình khuyến nghị</h3>
      <div className="thaluneth-phase-grid">
        {boss.recommendedTeams.map((team) => (
          <article key={team.id} className="thaluneth-phase-card">
            <h3>{team.title}</h3>
            <p>{team.description}</p>
            <ul>
              {team.classes.map((slot) => (
                <li key={slot.className}>
                  <strong>{slot.className}</strong> — {slot.role}. {slot.notes}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      <h3>Phần thưởng Weekly</h3>
      <p><strong>Boss drop:</strong> {drops[0].name} ×{drops[0].quantity} (Misc).</p>
      <p><strong>Quest Weekly:</strong> {rewardExchange.questName} · dùng {rewardExchange.requiredItems[0].name} ×{rewardExchange.requiredItems[0].quantity} → nhận <strong>{rewardExchange.rewards[0].name} ×{rewardExchange.rewards[0].quantity}</strong>.</p>
      <p>Insigina nhận từ quest, không rơi trực tiếp từ boss. NPC nhận quest và thời điểm reset chưa được quy định.</p>
      <h3>Điều kiện thất bại</h3>
      <ul className="thaluneth-failures">
        {design.failConditions.map((rule) => (
          <li key={rule.id}><strong>{rule.when}:</strong> {rule.result}</li>
        ))}
      </ul>
    </section>
  );
}
