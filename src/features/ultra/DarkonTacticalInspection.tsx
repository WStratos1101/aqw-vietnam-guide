import { useState } from "react";
import {
  Compass,
  Crosshair,
  Shield,
  AlertTriangle,
  Repeat2,
  Swords,
} from "lucide-react";
import type { BossPhase } from "../../lib/boss-phases";
import { findBoss } from "../../content/ultra";
import type { ClassLoadout } from "../../types/team-assignments";
import { assignmentsFor, roleFor } from "./TeamAssignments";
import { FormationCard, RotationHeader, TacticalRotation, tacticalClassKey, tacticalProfile } from "./TacticalFormation";
import { presentPhaseRotation } from "./tactical-rotation";
import "../../styles/ultra/tactical-v12-4.css";

function darkonRole(choice: ClassLoadout, tauntNames: string[]) {
  const role = roleFor(choice).label;
  return tauntNames.includes(choice.name) && !/taunt/i.test(role)
    ? `${role} / Taunt`
    : role;
}

function Rotation({ choice, phase, teamId, role }: {
  choice: ClassLoadout;
  phase: BossPhase;
  teamId: string;
  role: string;
}) {
  const rotation = phase.recommendedRotations.find((entry) =>
    entry.teamIds.includes(teamId) &&
    entry.className.split(" / ").some((name) => tacticalClassKey(name) === tacticalClassKey(choice.name)),
  );
  const profile = tacticalProfile(choice.classId, choice.name);
  return (
    <section className="tactical-class-inspection" aria-label="Class Rotation theo phase">
      <h5>Class Rotation</h5>
      <RotationHeader name={choice.name} role={role} context={`Nhiệm vụ · ${phase.name}`} />
      {rotation ? (
        <TacticalRotation profile={profile} className={choice.name}
          presentation={() => presentPhaseRotation(rotation.sequence, rotation.notes, phase.id === "overture", choice.classId)} />
      ) : <>
        <p>Chưa có rotation riêng cho lựa chọn này trong phase hiện tại.</p>
        {profile && <a href={`/class/${profile.slug}`} className="tactical-source">Mở Class Codex</a>}
      </>}
      {choice.enhancement.length > 0 && (
        <div className="tactical-enhancement">
          <strong>Enhancement</strong>
          {choice.enhancement.map((entry) => <p key={entry}>{entry}</p>)}
        </div>
      )}
    </section>
  );
}

export function DarkonTacticalInspection({ phase }: { phase: BossPhase }) {
  const boss = findBoss("darkon-the-conductor")!;
  const [teamId, setTeamId] = useState(boss.recommendedTeams[0].id);
  const [slot, setSlot] = useState(0);
  const [alternatives, setAlternatives] = useState<Record<string, string>>({});
  const [tauntMethod, setTauntMethod] = useState<"docs" | "site">("docs");
  const team =
    boss.recommendedTeams.find((t) => t.id === teamId) ||
    boss.recommendedTeams[0];
  const assignments = assignmentsFor(boss.slug, team.id);
  const activeSlot = assignments[Math.min(slot, assignments.length - 1)];
  const selected = (assignment: typeof activeSlot) =>
    [assignment.primaryClass, ...assignment.alternativeClasses].find(
      (c) => c.classId === alternatives[assignment.id],
    ) || assignment.primaryClass;
  const active = activeSlot && selected(activeSlot);
  const tauntNames = team.id.endsWith("-4")
    ? [assignments[2], assignments[3]].map((a) => selected(a).name)
    : [assignments[1], assignments[2]].map((a) => selected(a).name);
  const risk =
    phase.id === "overture"
      ? "Stun lặp và Do Dusk"
      : phase.id === "recitative"
        ? "Grown → Harvested"
        : phase.id === "madness"
          ? "Heal In −80% và người Taunt tử vong"
          : "The Last Symphony và Mana Cost tích lũy";
  return (
    <section
      className="darkon-tactical-inspection"
      aria-labelledby="darkon-tactical-title"
      data-ui="darkon-tactical"
    >
      <header className="tactical-heading">
        <h3 id="darkon-tactical-title">Tactical Inspection</h3>
        <span>
          {phase.name === phase.officialState
            ? phase.name
            : `${phase.name} · ${phase.officialState}`}
        </span>
      </header>
      <div className="tactical-layout">
        <div className="tactical-overview">
          <h4>
            <Compass size={18} />
            Tactical Overview
          </h4>
          <div className="tactical-objective">
            <strong>Phase Objective</strong>
            <p>{phase.objective}</p>
          </div>
          <section className="tactical-focus" aria-label="Focus / Taunt">
            <header>
              <h5>Focus / Taunt</h5>
              <div role="group" aria-label="Phương án Taunt">
                <button
                  aria-pressed={tauntMethod === "docs"}
                  onClick={() => setTauntMethod("docs")}
                >
                  2 người chính
                </button>
                <button
                  aria-pressed={tauntMethod === "site"}
                  onClick={() => setTauntMethod("site")}
                >
                  3 Support
                </button>
              </div>
            </header>
            <div className="tactical-focus-row">
              <Crosshair size={18} />
              <div>
                <strong>Focus</strong>
                <p>Target: Darkon. Auto Attack bỏ qua Focus.</p>
              </div>
            </div>
            <div className="tactical-focus-row">
              <Shield size={18} />
              <div>
                <strong>Taunt assignment</strong>
                {tauntMethod === "docs" ? (
                  <ul>
                    <li>{tauntNames.join(" ↔ ")} · hai người Taunt chính.</li>
                    <li>
                      Bật Class Actives/Auras UI; dùng SoE so le khi Focus còn
                      khoảng 1/8.
                    </li>
                    <li>
                      {team.id.endsWith("-4")
                        ? "Đội Speedrun: LR và LoO giữ phân công Taunt chính."
                        : "LoO có thể dự bị khi một người chính chết, đến khi họ trở lại."}
                    </li>
                    <li>DPS chính không Taunt thường quy.</li>
                  </ul>
                ) : (
                  <ul>
                    <li>LoO mở đầu và dùng Scroll of Enrage khi hồi xong.</li>
                    <li>
                      Hai Support còn lại so le khi Focus còn khoảng 1/8–1/10.
                    </li>
                    <li>
                      Nếu LoO chết hoặc Stun: hai Support bù nhịp đến khi LoO
                      trở lại.
                    </li>
                    <li>Không nhầm icon Decay của LR với Focus.</li>
                  </ul>
                )}
              </div>
            </div>
            <div className="tactical-focus-row">
              <Repeat2 size={18} />
              <div>
                <strong>Tactical Sequence</strong>
                <p>
                  {tauntMethod === "docs"
                    ? "Taunter 1 → Focus gần hết → Taunter 2 → lặp; LoO dự bị theo đội hình."
                    : "LoO → Support 2 → LoO → Support 3 → lặp."}
                </p>
              </div>
            </div>
            <div className="tactical-focus-row is-threat">
              <AlertTriangle size={18} />
              <div>
                <strong>Nguy cơ · {risk}</strong>
                <p>
                  Không để khoảng trống Focus; thay người dự bị theo phân công
                  khi người chính chết.
                </p>
              </div>
            </div>
          </section>
          <div className="tactical-mechanics">
            <h5>Important Mechanics / Phase Response</h5>
            <ul>
              {phase.combatNotes.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
            <p className="tactical-warning">
              Khuyến cáo: Tránh Vainglory nếu gây bất lợi cho hồi máu trong
              Aria. Một số loadout vẫn liệt kê Vainglory; ưu tiên khả năng sống
              sót của đội.
            </p>
          </div>
        </div>
        <section className="tactical-formation" aria-label="Đội hình kiến nghị">
          <h4>
            <Swords size={18} />
            Đội hình kiến nghị
          </h4>
          <div
            className="tactical-team-selector"
            role="group"
            aria-label="Chọn đội hình Darkon"
          >
            {boss.recommendedTeams.map((t, i) => (
              <button
                key={t.id}
                aria-pressed={t.id === team.id}
                onClick={() => {
                  if (t.id === team.id) return;
                  const next = assignmentsFor(boss.slug, t.id);
                  const compatible = next.flatMap((assignment, index) => {
                    const previous = assignments[index];
                    const id = previous && alternatives[previous.id];
                    return id && !alternatives[assignment.id] &&
                      [assignment.primaryClass, ...assignment.alternativeClasses].some((choice) => choice.classId === id)
                      ? [[assignment.id, id]] : [];
                  });
                  setAlternatives((previous) => ({ ...previous, ...Object.fromEntries(compatible) }));
                  setTeamId(t.id);
                  if (!next[slot]) setSlot(0);
                }}
              >
                Team {i + 1}
              </button>
            ))}
          </div>
          <p className="tactical-team-summary">{team.description}</p>
          <div className="tactical-formation-slots">
            {assignments.map((assignment, index) => {
              const choice = selected(assignment);
              return <FormationCard
                key={assignment.id}
                position={index + 1}
                current={choice}
                primary={assignment.primaryClass.classId}
                choices={[assignment.primaryClass, ...assignment.alternativeClasses]}
                role={darkonRole(choice, tauntMethod === "docs" ? tauntNames : [])}
                selected={slot === index}
                onSelect={() => setSlot(index)}
                onReplace={(id) => {
                  setAlternatives((previous) => ({ ...previous, [assignment.id]: id }));
                  setSlot(index);
                }}
              />;
            })}
          </div>
          {active && <Rotation key={`${team.id}:${slot}:${active.classId}:${phase.id}`}
            choice={active} phase={phase} teamId={team.id} role={darkonRole(active, tauntMethod === "docs" ? tauntNames : [])} />}
        </section>
      </div>
    </section>
  );
}
