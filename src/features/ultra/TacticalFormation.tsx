import { useId, useState, type ReactNode } from "react";
import { ArrowLeftRight, Clock, Repeat2, ScrollText, UserRound } from "lucide-react";
import { classProfiles } from "../../content/classes";
import art from "../../content/classes/art-runtime.json";
import calendarArt from "../../content/classes/calendar-variant-runtime.json";
import { classes as skillClassRegistry } from "../../content/classes/skill-registry.json";
import { calendarFamily, primaryCalendarClass } from "../../lib/calendar-families";
import { classIdentity } from "../../lib/class-identity";
import type { AqwClass, ClassSkill } from "../../types/classes";
import type { ClassLoadout } from "../../types/team-assignments";
import { ClassAsset } from "../classes/ClassAsset";
import { SkillIcon } from "../classes/SkillIcon";
import { useClassBody } from "../classes/useClassBody";
import type { RotationPresentation, RotationStep, SkillReference } from "./tactical-rotation";
import { inlineSkillRuns } from "./tactical-rotation";
import "./tactical-formation.css";

export const tacticalClassKey = (value: string) =>
  value.replace(/\([^)]*\)/g, "").toLowerCase().replace(/[^a-z0-9]/g, "");

export function tacticalProfile(classId: string, name: string) {
  return classProfiles.find((profile) => profile.id === classId || profile.slug === classId) ??
    classProfiles.find((profile) =>
      classIdentity(profile.id, name) || [...profile.name.split(" - "), ...profile.aliases].some(
        (alias) => tacticalClassKey(alias) === tacticalClassKey(name),
      ),
    );
}

function calendarVariant(profile: AqwClass, name: string) {
  const variant = calendarFamily(profile.id)?.variants.find((entry) => tacticalClassKey(entry.name) === tacticalClassKey(name));
  return variant && calendarArt[variant.id as keyof typeof calendarArt];
}

function hasOwnProfile(profile: AqwClass, name: string) {
  const identity = classIdentity(profile.id, name);
  return identity ? identity.primary : tacticalClassKey(profile.name.split(" - ")[0]) === tacticalClassKey(name);
}

function hasVerifiedSkillProfile(profile: AqwClass, name: string) {
  const registry = skillClassRegistry as Record<string, { sameSkillVariants?: { name: string }[] }>;
  return hasOwnProfile(profile, name) || calendarVariant(profile, name) ||
    registry[profile.id]?.sameSkillVariants?.some((variant) => tacticalClassKey(variant.name) === tacticalClassKey(name));
}

function Portrait({ profile, name }: { profile?: AqwClass; name: string }) {
  const nameKey = tacticalClassKey(name);
  const variantPortrait = profile && calendarVariant(profile, name)?.portrait;
  const specific = variantPortrait ?? art.find((entry) => entry.classId === profile?.id &&
    entry.verificationStatus === "verified" && entry.usageStatus === "approved_noncommercial" &&
    tacticalClassKey(entry.variantName.replace(/\s*·\s*(Male|Female)$/i, "")) === nameKey);
  const [failed, setFailed] = useState(false);
  // A family portrait is safe only for the class that owns the shared default artwork.
  if (specific && !failed) return <img src={specific.imagePath} width={specific.width} height={specific.height} loading="lazy" decoding="async" alt="" onError={() => setFailed(true)} />;
  if (!specific && profile && hasOwnProfile(profile, name)) return <ClassAsset id={profile.image} compact name={name} />;
  return <UserRound size={24} aria-hidden="true" />;
}

type FormationChoice = Pick<ClassLoadout, "classId" | "name" | "abbreviation">;
export function tacticalAbbreviation(choice: FormationChoice) {
  const profile = tacticalProfile(choice.classId, choice.name);
  const identity = profile && classIdentity(profile.id, choice.name);
  return identity?.primaryAbbreviation || choice.abbreviation || choice.name;
}

export function FormationCard({ position, current, primary, choices, role, selected, onSelect, onReplace, children }: {
  position: number; current: FormationChoice; primary: string; choices: FormationChoice[];
  role: string; selected: boolean; onSelect: () => void; onReplace: (id: string) => void;
  children?: ReactNode;
}) {
  const profile = tacticalProfile(current.classId, current.name);
  return (
    <div className={`formation-slot tactical-card${selected ? " is-selected" : ""}`}>
      <button type="button" className="formation-primary" aria-pressed={selected} onClick={onSelect}>
        <span className="tactical-portrait" aria-hidden="true">
          <Portrait key={current.classId} profile={profile} name={current.name} />
        </span>
        <span><small>Vị trí {position}</small><strong>{current.name}</strong><small>{role}</small></span>
      </button>
      {children}
      {choices.length > 1 ? (
        <div className="formation-alternatives" role="group" aria-label={`Class thay thế vị trí ${position}`}>
          {choices.map((option) => (
            <button type="button" key={option.classId} title={option.name}
              aria-label={`${option.name} · ${option.classId === primary ? "Class chính" : "Class thay thế"}`}
              aria-pressed={current.classId === option.classId}
              data-primary={option.classId === primary || undefined}
              onClick={() => onReplace(option.classId)}>
              {tacticalAbbreviation(option)}
              <span className="tactical-choice-label" aria-hidden="true">{option.name}{option.classId === primary ? " · chính" : ""}</span>
            </button>
          ))}
        </div>
      ) : <span className="tactical-class-abbreviation">{tacticalAbbreviation(current)}</span>}
    </div>
  );
}

export function RotationHeader({ name, role, context }: { name: string; role: string; context?: string }) {
  return <header className="tactical-rotation-header"><div>
    {context && <span>{context}</span>}
    <div className="tactical-role-heading"><h4>{name}</h4>{role && <span>· {role}</span>}</div>
  </div></header>;
}

function RotationContent({ presentation, skills }: { presentation: RotationPresentation; skills: ClassSkill[] }) {
  const id = useId();
  const [selected, setSelected] = useState<{ id: string; name: string; description: string }>();
  const skillFor = (ref: SkillReference) => {
    const matches = skills.filter((skill) => !skill.passive && !skill.quarantined &&
      (skill.verificationStatus === "verified" || (skill.classId === "aegirs-unnamed-hunter" && skill.conceptImage)) &&
      (typeof ref === "number" ? skill.skillNumber === ref : tacticalClassKey(skill.name) === tacticalClassKey(ref)));
    return matches.length === 1 ? matches[0] : undefined;
  };
  const scrollToken = <span className="tactical-item-token" title="Scroll of Enrage (SoE) · ảnh vật phẩm chưa có trong registry">
    <ScrollText size={16} aria-hidden="true" /><span>SoE</span><span className="sr-only">Scroll of Enrage</span>
  </span>;
  const skillButton = (ref: SkillReference) => {
    const item = ref === 6 && presentation.classConsumable;
    if (item) {
      const show = () => setSelected({ id: item.name, name: item.name, description: item.summary });
      return <button type="button" aria-label={`Slot 6 · ${item.name}`} aria-controls={id}
        aria-expanded={selected?.id === item.name} onFocus={show} onClick={show}>
        <img src={item.image} alt="" width={32} height={32}/><span aria-hidden="true">6</span>
      </button>;
    }
    const skill = skillFor(ref);
    if (!skill) return typeof ref === "number" ? (
      <span className="tactical-slot-pending" role="img" aria-label={`Phím ${ref} · chưa có icon xác minh`}
        title="Chưa có icon xác minh">{ref}</span>
    ) : <span className="tactical-unresolved-skill">{ref}</span>;
    const exactImage = Boolean(skill.classId === "aegirs-unnamed-hunter" && skill.conceptImage) || skill.iconAsset?.verificationStatus === "verified" &&
      skill.iconAsset.usageStatus === "approved_noncommercial" && skill.iconAsset.skillId === skill.id &&
      skill.iconAsset.classId === skill.classId;
    return (
      <button type="button" title={`${skill.name} · ${skill.effectType || skill.description}`}
        aria-label={`Skill ${skill.skillNumber} · ${skill.name}`} aria-controls={id}
        aria-expanded={selected?.id === skill.id}
        onFocus={() => setSelected(skill)} onClick={() => setSelected(skill)}>
        {exactImage ? <SkillIcon skill={skill} /> : (
          <span className="tactical-slot-pending" role="img" aria-label="Chưa có icon xác minh">{skill.skillNumber}</span>
        )}
        {exactImage && <span aria-hidden="true">{skill.skillNumber}</span>}
      </button>
    );
  };
  const arrow = <span aria-hidden="true">→</span>;
  const skillList = (steps: RotationStep[], mode: "ordered" | "priority" | "alternating") => (
    <ol className="tactical-rotation-sequence">
      {steps.map((ref, index) => <li key={index}>
        {index > 0 && (mode === "ordered" ? arrow : mode === "alternating" ? <ArrowLeftRight size={13} aria-hidden="true" /> : null)}
        {typeof ref !== "object" ? skillButton(ref) : ref.kind === "repeat" ? (
          <span className="tactical-repeat-group" role="group" aria-label={`Lặp ${ref.times} lần`}>
            {ref.skills.map((skill, i) => <span key={i}>{i > 0 && arrow}{skillButton(skill)}</span>)}
            <small>×{ref.times}</small>
          </span>
        ) : <span className="tactical-optional-step" title="Skill tùy tình huống">{skillButton(ref.skill)} <small>Tùy tình huống</small></span>}
      </li>)}
    </ol>
  );
  const tauntNotes = presentation.notes.filter((note) => note.taunt);
  const otherNotes = presentation.notes.filter((note) => !note.taunt);
  const notes = (entries: RotationPresentation["notes"]) => <ul className="tactical-skill-notes">
    {entries.map(({ skill, label, text, useScroll, tauntCycle }, i) => {
      const runs = inlineSkillRuns(text);
      return <li key={i}>
      {tauntCycle ? <figure className="tactical-taunt-cycle" aria-label={text} title={text}>
        <div className="tactical-action-line tactical-rotation-sequence">
          {skillButton(tauntCycle.skill)}{arrow}
          <span><Clock size={14} aria-hidden="true" /> CD {tauntCycle.skill} gần {tauntCycle.skillCooldown}</span>{arrow}
          {scrollToken}{arrow}
          <span><Clock size={14} aria-hidden="true" /> CD SoE gần {tauntCycle.scrollCooldown}</span>{arrow}
          {skillButton(tauntCycle.skill)} <Repeat2 size={14} aria-label="Lặp lại" />
        </div>
      </figure> : <>
        {skill !== undefined && runs.length === 1 && <span className="tactical-rotation-sequence">{skillButton(skill)}</span>}
        {useScroll && scrollToken}
        <span>{label && <strong>{label} · </strong>}
          {runs.map((part, index) => "steps" in part && part.steps ? (
            <span key={index} className="tactical-inline-run tactical-rotation-sequence">
              {part.steps.map((slot, position) => <span key={position}>{position > 0 && arrow}{skillButton(slot)}</span>)}
            </span>
          ) : <span key={index}>{part.text}</span>)}
        </span>
      </>}
      </li>;
    })}
  </ul>;
  return <div className="tactical-rotation-parts">
    {presentation.prebuff.length > 0 && <section><h5>Prebuff</h5>{skillList(presentation.prebuff, "ordered")}</section>}
    {presentation.combos.length > 0 && <section><h5>Combo</h5>{presentation.combos.map((combo, i) =>
      <div className="tactical-combo" key={i} title={combo.cooldown?.source}>
        {combo.label && <small>{combo.label}</small>}
        <div>{skillList(combo.steps, combo.mode === "spam" && combo.cooldown ? "alternating" :
          combo.mode === "sequence" || combo.mode === "loop" ? "ordered" : "priority")}
          {combo.mode === "loop" && <small><Repeat2 size={14} aria-hidden="true" /> LOOP</small>}
          {combo.mode === "spam" && <small>SPAM</small>}
          {combo.mode === "priority" && <small>Ưu tiên</small>}
        </div>
        {combo.cooldown && <div className="tactical-cooldown tactical-rotation-sequence" aria-label={combo.cooldown.source}>
          <Clock size={16} aria-hidden="true" /> {skillButton(combo.cooldown.skill)}
          <span>sẵn sàng</span>{arrow}{skillList(combo.cooldown.then, "ordered")}
        </div>}
      </div>)}</section>}
    {presentation.warnings?.map((warning) => <p className="tactical-rotation-warning" key={warning}>{warning}</p>)}
    {tauntNotes.length > 0 && <details className="tactical-rotation-fold"><summary>Loop Taunt</summary>{notes(tauntNotes)}</details>}
    {otherNotes.length > 0 && <details className="tactical-rotation-fold"><summary>Lưu ý khác</summary>{notes(otherNotes)}</details>}
    <div id={id} className="tactical-skill-preview" hidden={!selected}>
      {selected && <><strong>{selected.name}</strong><p>{selected.description}</p></>}
    </div>
  </div>;
}

type RotationFactory = (body: ReturnType<typeof useClassBody>["body"]) => RotationPresentation;
function ProfileRotation({ profile, className, presentation }: { profile: AqwClass; className: string; presentation: RotationFactory }) {
  const variant = calendarVariant(profile, className);
  const bodyProfile = variant
    ? classProfiles.find((entry) => entry.id === primaryCalendarClass(profile.id)) ?? profile
    : profile;
  const { body, error, retry } = useClassBody(bodyProfile);
  const skills = (body?.skills ?? []).map((skill) => {
    const override = variant?.skillNameOverrides.find((entry) => entry.skillId === skill.id);
    return override ? { ...skill, name: override.name } : skill;
  });
  return <>
    <RotationContent presentation={presentation(body)} skills={skills} />
    {error && <p>{error} <button type="button" onClick={retry}>Thử lại</button></p>}
    <a className="tactical-source" href={`/class/${profile.slug}`}>Mở Class Codex</a>
  </>;
}

export function TacticalRotation({ profile, className, presentation }: { profile?: AqwClass; className: string; presentation: RotationFactory }) {
  if (profile && hasVerifiedSkillProfile(profile, className)) {
    return <ProfileRotation key={profile.id + className} profile={profile} className={className} presentation={presentation} />;
  }
  return <>
    <RotationContent presentation={presentation(null)} skills={[]} />
    {profile && <a className="tactical-source" href={`/class/${profile.slug}`}>Mở Class Codex</a>}
  </>;
}
