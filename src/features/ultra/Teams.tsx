import teamUi from "../../content/ultra/team-ui.json";
import { RichContent } from "../RichContent";
import { useState } from "react";
import { Crosshair } from "lucide-react";
import type { UltraBoss, UltraGuideContent } from "../../types/ultra";
import type { ClassLoadout } from "../../types/team-assignments";
import { assignmentsFor, Enhancement, roleFor } from "./TeamAssignments";
import { FormationCard, RotationHeader, TacticalRotation, tacticalProfile } from "./TacticalFormation";
import { presentLoadout } from "./tactical-rotation";

function encounterRole(choice: ClassLoadout) {
  const fallback = roleFor(choice).label;
  if (choice.roles?.length) return fallback;
  const ownInstructions = choice.instructions.flatMap((line) => {
    const actor = line.match(/^→\s*([A-Za-z]+(?:\/[A-Za-z]+)*)\s+(.*)$/);
    return actor?.[1].split("/").some((name) => name.toLowerCase() === choice.abbreviation.toLowerCase())
      ? [actor[2]]
      : [];
  });
  if (ownInstructions.some((line) => /^(?:sẽ\s+)?(?:đảm nhận|thực hiện|phụ trách)\s+(?:việc\s+)?(?:focus|taunt)/i.test(line))) {
    return /taunt/i.test(fallback) ? fallback : `${fallback} / Taunt`;
  }
  if (ownInstructions.some((line) => /^(?:chỉ cần\s+)?tập trung gây sát thương/i.test(line))) return "DPS";
  return fallback;
}

export function Teams({ boss, guide }: { boss: UltraBoss; guide?: UltraGuideContent | null }) {
  const [teamIndex, setTeamIndex] = useState(0);
  const [slot, setSlot] = useState(0);
  const [alternatives, setAlternatives] = useState<Record<string, string>>({});
  const team = boss.recommendedTeams[teamIndex];
  const assignments = team ? assignmentsFor(boss.slug, team.id) : [];
  const roster = assignments.map((assignment) =>
    [assignment.primaryClass, ...assignment.alternativeClasses].find(
      (choice) => choice.classId === alternatives[team.id + assignment.id],
    ) ?? assignment.primaryClass,
  );
  const activeSlot = roster[slot] ? slot : 0;
  const active = roster[activeSlot];
  const profile = active ? tacticalProfile(active.classId, active.name) : undefined;
  const rotation = active ? presentLoadout(active) : undefined;
  const consumables = active?.instructions.filter((line) => /^Potion(?:\/Scroll)?:/i.test(line)) ?? [];

  return (
    <section className="ultra-section ultra-reveal tactical-formation tactical-shared-team" aria-labelledby="teams-title">
      <h2 id="teams-title">Đội hình kiến nghị</h2>
      {team ? <>
        <div className="tactical-team-selector" role="group" aria-label="Chọn đội hình">
          {boss.recommendedTeams.map((entry, index) => (
            <button key={entry.id} type="button" aria-pressed={teamIndex === index} onClick={() => {
              if (index === teamIndex) return;
              const next = assignmentsFor(boss.slug, entry.id);
              const compatible = next.flatMap((assignment, i) => {
                const previous = assignments[i];
                const id = previous && alternatives[team.id + previous.id];
                return id && !alternatives[entry.id + assignment.id] &&
                  [assignment.primaryClass, ...assignment.alternativeClasses].some((choice) => choice.classId === id)
                  ? [[entry.id + assignment.id, id]] : [];
              });
              setAlternatives((previous) => ({ ...previous, ...Object.fromEntries(compatible) }));
              setTeamIndex(index);
              if (!next[slot]) setSlot(0);
            }}>Team {index + 1}</button>
          ))}
        </div>
        {!team.description.includes("các tên ngăn bằng /") && <p className="tactical-team-summary">{team.description}</p>}
        {assignments.length ? <div className="tactical-formation-slots">
          {assignments.map((assignment, index) => <FormationCard
            key={assignment.id}
            position={index + 1}
            current={roster[index]}
            primary={assignment.primaryClass.classId}
            choices={[assignment.primaryClass, ...assignment.alternativeClasses]}
            role={encounterRole(roster[index])}
            selected={activeSlot === index}
            onSelect={() => setSlot(index)}
            onReplace={(id) => {
              setAlternatives((previous) => ({ ...previous, [team.id + assignment.id]: id }));
              setSlot(index);
            }}
          />)}
        </div> : <p>{team.description.includes("các tên ngăn bằng /") ? team.description : "Chưa có phân công chi tiết cho đội hình này."}</p>}
        {active && rotation && (
          <section className="tactical-class-inspection" aria-label="Class Rotation">
            <h3>Class Rotation</h3>
            <RotationHeader name={active.name} role={encounterRole(active)} />
            <TacticalRotation key={`${team.id}:${slot}:${active.classId}`} profile={profile} className={active.name} presentation={() => rotation} />
            {active.enhancement.length > 0 && <div className="tactical-enhancement">
              <strong>Enhancement</strong>
              {active.enhancement.map((value, i) => <Enhancement key={i} value={value} />)}
            </div>}
            {consumables.length > 0 && <div className="tactical-enhancement">
              <strong>Consumables</strong>
              {consumables.map((line, i) => <p key={i}>{line.replace(/^Potion(?:\/Scroll)?:\s*/i, "")}</p>)}
            </div>}
          </section>
        )}
        {guide?.teamSetup.length ? <details className="ultra-team-setup">
          <summary>Chuẩn bị và phân công chung</summary>
          <RichContent blocks={guide.teamSetup} />
        </details> : null}
        <TeamNotes slug={boss.slug} teamId={team.id} />
      </> : <p className="ultra-empty">Chưa có đề xuất hoàn chỉnh cho hồ sơ này.</p>}
    </section>
  );
}

export function TeamNotes({ slug, teamId }: { slug: string; teamId: string }) {
  const notes =
    (teamUi as unknown as Record<string, Record<string, { notes: string[] }>>)[
      slug
    ]?.[teamId]?.notes || [];
  if (!notes.length) return null;
  const rows = (
    <ul>
      {notes.map((n, i) => (
        <li key={i}>
          <Crosshair size={15} />
          <span>{n}</span>
        </li>
      ))}
    </ul>
  );
  return notes.length > 3 || notes.some((n) => n.length > 180) ? (
    <details className="team-general-notes">
      <summary>Lưu ý</summary>
      {rows}
    </details>
  ) : (
    <section className="team-general-notes">
      <h4>Lưu ý</h4>
      {rows}
    </section>
  );
}
