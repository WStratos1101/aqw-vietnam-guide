import isharmla from "../../content/ultra/isharmla-encounter.json";
import "../../styles/ultra/isharmla.css";

/** Encounter phases, shared with the standard AQWVNC Ultra Boss Codex. */
export function IsharmlaPhases() {
  const { design, boss, drops, rewardExchange } = isharmla;
  return (
    <section className="ultra-section isharmla-encounter" aria-labelledby="isharmla-phase-title">
      <p className="ultra-eyebrow">WEEKLY BOSS · FIRSTBORN OF THE ABYSS</p>
      <h2 id="isharmla-phase-title">Ba pha giao tranh — Ishar'mla The Firstborn</h2>
      <p>Boss: {Number(boss.stats.find(s => s.key === "hp")?.value ?? 0).toLocaleString("vi-VN")} HP · Map: <code>{boss.location}</code></p>
      {design.debuffs.filter(debuff => debuff.id === "ones" || debuff.id === "the-call").map(debuff => (
        <p key={debuff.id}><strong>{debuff.name} — {debuff.durationSeconds} giây:</strong> {debuff.effect}</p>
      ))}
      <p>Ones bỏ qua Focus. The Call chịu Focus và chỉ chuyển trạng thái hợp lệ; không chuyển phase flags hay passive bất biến, không tự gây Stun.</p>
      <div className="isharmla-phase-grid">
        {design.phases.map((phase) => (
          <article key={phase.id} className="isharmla-phase-card">
            <small>Pha {phase.order} · HP {phase.startHpPercent}% → {phase.endHpPercent}%</small>
            <h3>{phase.title}</h3>
            <p>{phase.telegraph}</p>
            <p><strong>Chu kỳ:</strong> {phase.cycleSeconds} giây</p>
            <p><strong>Xử lý:</strong> {phase.tactics}</p>
          </article>
        ))}
      </div>
      <h3>Lịch hành động trong một chu kỳ</h3>
      <p>Pha 1 kéo dài 30 giây mỗi chu kỳ; Pha 2 và 3 rút ngắn còn 27 và 24 giây. Khi chuyển pha, ưu tiên Heart of the Seaborn.</p>
      <ol className="isharmla-timeline">
        {design.eventCycle.map((event) => (
          <li key={event.mechanicId}>
            <strong>{event.relativeTimeSeconds}s · {event.callout}</strong>
            <span>{event.counter}</span>
          </li>
        ))}
      </ol>
      <h3>Heart of the Seaborn — phân công theo Zone</h3>
      <p><strong>Vị trí triệu hồi:</strong> Ngoài Zone · <strong>Thời hạn:</strong> {design.heartZoneProtocol.heartTimeoutSeconds} giây · <strong>Heart HP:</strong> {design.heartZoneProtocol.heartHp.toLocaleString("vi-VN")}.</p>
      <p>Duy trì đúng 1 Zone tank sạch Ones/The Call trong Zone và Taunt boss trong suốt thời gian Heart tồn tại; cả 3 người ngoài Zone đánh Heart. Người trong Zone không gây damage lên Heart. Ones không chuyển damage lên Heart từ người đứng ngoài Zone.</p>
      <div className="isharmla-phase-grid">
        {design.heartZoneProtocol.positions.map((assignment) => (
          <article key={assignment.role} className="isharmla-phase-card">
            <h3>{assignment.count} người — {assignment.position === "inside-zone" ? "Trong Zone" : "Ngoài Zone"}</h3>
            <p><strong>Mục tiêu:</strong> {assignment.target}</p>
            <p>{assignment.action}</p>
          </article>
        ))}
      </div>
      <p><strong>Đổi tank:</strong> {design.heartZoneProtocol.tauntSwap}</p>
      <h3>Đội hình khuyến nghị</h3>
      <div className="isharmla-phase-grid">
        {boss.recommendedTeams.map((team) => (
          <article key={team.id} className="isharmla-phase-card">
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
      <ul className="isharmla-failures">
        {design.failConditions.map((rule) => (
          <li key={rule.id}><strong>{rule.when}:</strong> {rule.result}</li>
        ))}
      </ul>
    </section>
  );
}
