import { IsharmlaV10Battle } from "./IsharmlaV10Battle";
import { useState, type CSSProperties, type KeyboardEvent } from "react";
import { ArrowLeft, ChevronDown, Shield, Swords, HeartPulse, Crosshair, MapPin, Clock3 } from "lucide-react";
import type { UltraBoss, BossDetailData } from "../../types/ultra";
import dossier from "../../content/ultra/isharmla-presentation";
import { BossPhaseProvider } from "./BossPhaseInspection";
import { BossOfficialTitle } from "./BossOfficialTitle";
import { BossPanel } from "./BossPanel";
import { detailFor } from "./BossTactics";
import { BossRecommendations } from "./BossRecommendations";
import { Asset } from "./Asset";
import { Equipment } from "./Equipment";
import { ISHARMLA_EQUIPMENT_ROUTES } from "./isharmla-equipment";
import { CopyCommand } from "../Interactions";
import "./isharmla-redesign.css";

/**
 * V6: Ishar'mla follows the SAME shared Ultra Boss layout/components used by Ultra Nulgath.
 * Only bespoke mechanics from the AQWVNC V4 encounter retain custom markup.
 * Community Arknights-inspired encounter, NOT a confirmed official AQW monster.
 * Never changes the V4 encounter JSON or substitutes unapproved artwork.
 */
const v4 = dossier;
const fmt = (n: number) => new Intl.NumberFormat("vi-VN").format(n);
const firstbornName = "Ishar'mla the Firstborn";

function IsharmlaTactics() {
  const [phaseIdx, setPhaseIdx] = useState(0);
  const phases = v4.design.phases;
  const selected = phases[phaseIdx] ?? phases[0]!;
  const core = v4.design.heartZoneProtocol;
  const onPhaseKeys = (event: KeyboardEvent<HTMLButtonElement>, current: number) => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const next = event.key === "Home" ? 0 : event.key === "End" ? phases.length - 1 :
      (current + (event.key === "ArrowRight" ? 1 : -1) + phases.length) % phases.length;
    setPhaseIdx(next);
    document.getElementById(`ish-v7-phase-${next}`)?.focus();
  };
  return <section className="ultra-section ultra-reveal ish-v7-phases" aria-labelledby="ish-v7-phases-title">
    <p className="ultra-eyebrow">THE FIRSTBORN / PHASE INSPECTION</p>
    <h2 id="ish-v7-phases-title">Ba pha giao tranh</h2>
    <p className="ultra-section-lead">Đọc dấu hiệu chuyển pha, chọn đối sách và giữ nhịp chiến đấu. Bảng sử dụng cùng cấu trúc phase selector và tactical inspection của Darkon.</p>
    <div className="boss-phase-control">
      <div className="boss-phase-selector ish-v7-phase-selector" role="group" aria-label="Chọn phase" style={{ "--phase-index": phaseIdx } as CSSProperties}>
        {phases.map((phase, index) => <button type="button" key={phase.id} id={`ish-v7-phase-${index}`}
          aria-pressed={phaseIdx === index} onClick={() => setPhaseIdx(index)}
          onKeyDown={event => onPhaseKeys(event, index)}>
          <span>{String(phase.order).padStart(2,"0")}</span>{phase.title.replace(/^Pha \d+\s*[—–-]\s*/, "").toUpperCase()}
        </button>)}
      </div>
      <div className="boss-phase-transition ish-v7-transition" aria-live="polite">
        <strong>PHA {selected.order} · HP {selected.startHpPercent}% → {selected.endHpPercent}%</strong>
        <span>Chu kỳ {selected.cycleSeconds} giây</span>
        <p>{selected.telegraph}</p>
      </div>
    </div>
    <div className="darkon-tactical-inspection ish-v7-tactical" key={selected.id}>
      <div className="tactical-heading"><h3>{selected.title}</h3><span>FIRSTBORN / PHASE {selected.order}</span></div>
      <div className="tactical-layout">
        <div className="tactical-overview">
          <h4><Shield size={19} aria-hidden="true"/> Phán đoán chiến trường</h4>
          <div className="tactical-objective"><strong>MỤC TIÊU</strong><p>{selected.tactics}</p></div>
          <p className="ish-v7-phase-lore">{selected.telegraph}</p>
        </div>
        <div className="tactical-formation">
          <h4><Swords size={19} aria-hidden="true"/> Đối sách theo pha</h4>
          <dl className="ish-v7-phase-stats">
            <div><dt>Ngưỡng máu</dt><dd>{selected.startHpPercent}% → {selected.endHpPercent}%</dd></div>
            <div><dt>Nhịp tấn công</dt><dd>{selected.cycleSeconds} giây</dd></div>
            {phaseIdx > 0 && <>
              <div><dt>Heart</dt><dd>{fmt(core.heartHp)} HP</dd></div>
              <div><dt>Thời hạn phá Heart</dt><dd>{core.heartTimeoutSeconds} giây</dd></div>
            </>}
          </dl>
          <p className="ish-v7-phase-task">{phaseIdx > 0 ? "Một người giữ boss trong Zone, ba người còn lại phá Heart ngoài Zone. Người giữ Zone không tấn công Heart." : "Phân công người nhận Hunter và chuẩn bị luân phiên Focus/Taunt từ đầu chu kỳ."}</p>
        </div>
      </div>
    </div>
    <div className="ish-n6-protocol" aria-label="Mốc cơ chế">
      <div><strong>{core.zoneValidationSeconds}s</strong><span>Kiểm tra Zone</span></div>
      <div><strong>{core.heartTimeoutSeconds}s</strong><span>Phá Heart</span></div>
      <div><strong>{fmt(core.heartHp)}</strong><span>Heart HP</span></div>
      <div><strong>1 + 3</strong><span>Zone / Ngoài Zone</span></div>
    </div>
    <details className="ish-n6-disclosure">
      <summary><span>Lịch hành động trong một chu kỳ</span><ChevronDown size={18} aria-hidden="true" /></summary>
      <ol className="ish-n6-timeline">{v4.design.eventCycle.map(event => <li key={event.mechanicId}>
        <strong>{event.relativeTimeSeconds}s · {event.callout}</strong><span>{event.counter}</span>
      </li>)}</ol>
    </details>
    <details className="ish-n6-disclosure">
      <summary><span>Điều kiện thất bại</span><ChevronDown size={18} aria-hidden="true" /></summary>
      <ul className="ish-n6-failure-list">{v4.design.failConditions.map(rule => <li key={rule.id}><strong>{rule.when}:</strong> {rule.result}</li>)}</ul>
    </details>
  </section>;
}

function IsharmlaTaunt({ detail }: { detail: BossDetailData }) {
  const [page, setPage] = useState(0);
  const guides = detail.tauntGuide;
  const pages = [
    { label: "HUNTER / ONES", entries: guides.slice(0, 2) },
    { label: "THE CALL", entries: guides.slice(2, 3) },
    { label: "HEART / ZONE", entries: guides.slice(3, 4) },
  ];
  const current = pages[page] ?? pages[0]!;
  const core = v4.design.heartZoneProtocol;
  return <section className="ultra-section ultra-reveal boss-taunt boss-speaker-tactics ish-v7-taunt" aria-labelledby="ish-v7-taunt-heading">
    <p className="ultra-eyebrow">TEAM COORDINATION / TACTICAL BOARD</p>
    <h2 id="ish-v7-taunt-heading">Taunt</h2>
    <div className="speaker-tactical-layout">
      <div className="speaker-taunt-column">
        <section className="speaker-tutorial ish-v7-tutorial">
          <h3>Hướng dẫn Focus / Taunt &amp; Zone</h3>
          <div className="speaker-lessons">
            <article><h4><Crosshair size={18} aria-hidden="true"/> HUNTER / TAUNT</h4><p>{guides[0]?.instruction}</p></article>
            <article><h4><Shield size={18} aria-hidden="true"/> ONES</h4><p>{guides[1]?.instruction}</p></article>
            <article><h4><HeartPulse size={18} aria-hidden="true"/> THE CALL</h4><p>{guides[2]?.instruction}</p></article>
            <article><h4><MapPin size={18} aria-hidden="true"/> ZONE / HEART</h4><p>{guides[3]?.instruction}</p></article>
          </div>
          <div className="speaker-swap-flow ish-v7-swap-flow" aria-label="Phân công Zone">
            <div><strong>Giữ chiến tuyến</strong><span>1 người sạch Ones / The Call giữ Focus và Taunt boss trong Zone</span></div>
            <div><strong>Phá trái tim</strong><span>3 người ngoài Zone tấn công Heart, không giữ Taunt boss</span></div>
            <small><Clock3 size={14} aria-hidden="true"/> Đủ {core.zoneValidationSeconds} giây trong Zone, phá Heart trong {core.heartTimeoutSeconds} giây</small>
          </div>
        </section>
      </div>
      <div className="speaker-right-column">
        <section className="speaker-tactical-board ish-v7-board" aria-label="Bảng phân công Taunt Ishar'mla">
          <header><h3>Bảng phân công chiến thuật</h3><p>Đi theo cơ chế của encounter · Chọn nhóm để xem nhiệm vụ</p></header>
          <div className="speaker-team-selector ish-v7-board-tabs" role="group" aria-label="Chọn lượt chiến thuật">
            {pages.map((item, i) => <button type="button" key={item.label} aria-pressed={page === i} onClick={() => setPage(i)}>{item.label}<small>{item.entries.length} cơ chế</small></button>)}
          </div>
          <div className="rotation-table ish-v7-rotation" role="table" aria-label={`Bảng phân công ${current.label}`}>
            <div className="rotation-row rotation-header" role="row"><span role="columnheader">Mốc</span><span role="columnheader">Cơ chế</span><span role="columnheader"><Crosshair size={12}/> Taunt</span><span role="columnheader"><MapPin size={12}/> Zone</span></div>
            <div className="rotation-page" key={page}>
              {current.entries.map((entry, index) => <div className="rotation-step" key={entry.id}>
                <div className="rotation-row" role="row"><span role="cell">{String(index+1).padStart(2,"0")}</span><strong role="cell">{entry.target}</strong><span role="cell">{entry.role}</span><span role="cell">{entry.id === "taunt-heart-zone" ? "1 trong / 3 ngoài" : "Tránh nhận dấu"}</span></div>
                <details className="rotation-note ish-v7-note"><summary>Chi tiết / Lưu ý <ChevronDown size={15}/></summary><p><b>{entry.timing}.</b> {entry.instruction}</p><p>{entry.failureRisk}</p></details>
              </div>)}
            </div>
          </div>
          <p className="ish-v7-board-caption">Bảng phục vụ phân công thủ công, không đồng bộ thời gian trong game.</p>
        </section>
      </div>
    </div>
  </section>;
}

function IsharmlaTeams() {
  const [selected, setSelected] = useState(0);
  const teams = v4.boss.recommendedTeams;
  const team = teams[selected] ?? teams[0]!;
  return <section className="ultra-section ultra-reveal ish-n6-teams" aria-labelledby="ish-n6-teams-title">
    <p className="ultra-eyebrow">COMMUNITY FORMATIONS</p>
    <h2 id="ish-n6-teams-title">Đội hình đề xuất</h2>
    <p className="ultra-section-lead">Bốn vị trí. Một người giữ Zone, ba người đánh Heart đúng thời điểm.</p>
    <div className="ish-n6-team-switch" role="tablist" aria-label="Đội hình Ishar'mla">
      {teams.map((choice,index) => <button type="button" role="tab" key={choice.id} id={`ish-n6-team-tab-${index}`}
        aria-controls="ish-n6-team-panel" aria-selected={selected === index}
        tabIndex={selected === index ? 0 : -1}
        onClick={() => setSelected(index)}>{index === 0 ? "Đội hình đề xuất" : `Đội hình thay thế ${index}`}</button>)}
    </div>
    <div className="ish-n6-team-panel ultra-tab-content" id="ish-n6-team-panel" role="tabpanel" aria-labelledby={`ish-n6-team-tab-${selected}`} key={team.id}>
      <h3>{team.title}</h3><p>{team.description}</p>
      <div className="ish-n6-roles">{team.classes.map((slot,index) => <article key={`${team.id}-${index}`}>
        <span className="ish-n6-index">VỊ TRÍ {index+1}</span>
        <h4>{slot.className}</h4><p className="ish-n6-role">{slot.role}</p>
        <details><summary>Phân công <ChevronDown size={15} aria-hidden="true" /></summary><p>{slot.notes}</p>
          {slot.alternatives.length > 0 && <p>Thay thế: {slot.alternatives.join(", ")}</p>}
        </details>
      </article>)}</div>
    </div>
  </section>;
}


export function IsharmlaRedesign({ boss }: { boss: UltraBoss }) {
  const detail = detailFor(boss.slug);
  const heroText = "Từ vực biển nơi ánh sáng lịm tắt, một khúc ca cổ xưa đã thức tỉnh. Ishar'mla the Firstborn, thủy quái đầu đàn của biển sâu, trỗi dậy như điềm báo của cơn triều đen và cơn đói vô tận. Trước sự hiện diện ấy, lời cầu nguyện hóa thành lời nguyền, còn vết thương của quái vật lại được nuôi lớn bởi nỗi tuyệt vọng của kẻ đối đầu. Muốn chặt đứt khúc ca của vực thẳm, bốn anh hùng phải giữ vững ý chí, chia nhau trấn giữ chiến tuyến và phá tan trái tim hắc thủy trước khi đại hồng triều cuốn cả chiến trường vào màn đêm muối mặn.";
  return <BossPhaseProvider key={boss.slug}>
    <main id="main" className="ultra-codex ultra-detail isharmla-v6 isharmla-v7"
      style={{ "--boss-accent-dark": "#93b4ee", "--boss-accent-light": "#183664" } as CSSProperties}>
      <div className="ultra-back-row">
        <button type="button" className="ultra-back" onClick={() => {
          history.pushState(null, "", "/ultra-boss");
          window.dispatchEvent(new PopStateEvent("popstate"));
          window.scrollTo(0,0);
        }}><ArrowLeft size={18} /> Quay lại</button>
        <span>Ultra Boss Codex</span>
      </div>

      <section className="ultra-hero" aria-labelledby="boss-name">
        <BossOfficialTitle preserveCase name={firstbornName} eyebrow="ADVENTURE QUEST WORLD / WEEKLY BOSS CODEX" />
        <div className="ultra-hero-copy">
          <p className="ultra-subtitle">Ultra Ishar'mla</p>
          <p className="ultra-description">{heroText}</p>
          <dl className="ultra-hero-meta">
            <div><dt>Map</dt><dd>{boss.location}</dd></div>
            <div><dt>Mở khóa</dt><dd>Hoàn thành Mirgation of Sea Saga, level 80 trở lên để vào map.</dd></div>
            <div><dt>Quest</dt><dd>{v4.rewardExchange.questName} · Weekly</dd></div>
            <div><dt>Reset</dt><dd>Quest tuần · Thứ Sáu, 12:01 AM EST theo giờ server trong cẩm nang</dd></div>
          </dl>
          <CopyCommand command={boss.joinCommand} />

        </div>
        <div className="ultra-hero-art">
          <div className="ultra-portrait-frame"><Asset id={boss.images.portrait} eager label={firstbornName} /></div>
          <span className="ultra-art-caption">Ishar'mla the Firstborn</span>
        </div>
      </section>

      {/* This is the exact inspection system Nulgath uses: stats, active/passive skills and notes. */}
      <IsharmlaV10Battle boss={boss} />
      
      
      
      <div className="ish-v7-equipment"><Equipment boss={{ ...boss, equipmentRoutes: ISHARMLA_EQUIPMENT_ROUTES }} title="TRANG BỊ ENDGAME" headingId="ish-v7-equipment-heading" /></div>
      <BossRecommendations currentSlug={boss.slug} />
    </main>
  </BossPhaseProvider>;
}
