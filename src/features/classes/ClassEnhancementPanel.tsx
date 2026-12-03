import enhancementLore from "../../content/classes/enhancement-lore-owner.json";
import aegir from "../../content/classes/aegir-concept.json";
import aegirEnhancements from "../../content/classes/aegir-enhancements.json";
import { useEffect, useMemo, useState } from "react";
import { FarmTypeIcon } from "../farm/FarmTypeIcon";
import {
  enhancementOptions,
  enhancementSourceUrl,
  findClassEnhancements,
  forgeAvailable,
} from "./enhancement-data";
import type { SourceEnhancementRecord, EnhancementSlot } from "./enhancement-data";

const slots: Array<{ id: EnhancementSlot; title: string; icon: string }> = [
  { id: "weapon", title: "Weapon", icon: "Weapons" },
  { id: "helm", title: "Helm", icon: "Helms" },
  { id: "cape", title: "Cape", icon: "Capes / Back Items" },
];

function EnhancementSlots({ choicesFor, selected, onSelect, missing }: {
  choicesFor: (slot: EnhancementSlot) => string[];
  selected: Record<EnhancementSlot, string>;
  onSelect?: (slot: EnhancementSlot, choice: string) => void;
  missing?: (slot: EnhancementSlot) => string;
}) {
  return (
    <div className="aqw-class-enh__grid">
      {slots.map(({ id, title, icon }) => {
        const choices = choicesFor(id);
        const current = choices.includes(selected[id]) ? selected[id] : choices[0];
        return (
          <section key={id} className="aqw-class-enh__slot">
            <h3><FarmTypeIcon name={icon} /> {title}</h3>
            {choices.length > 0 ? (
              <div className="aqw-class-enh__choices" role="group" aria-label={`Lựa chọn ${title} Enhancement`}>
                {choices.map(choice => onSelect
                  ? <button key={choice} type="button" aria-pressed={current === choice} onClick={() => onSelect(id, choice)}>{choice}</button>
                  : <span key={choice}>{choice}</span>)}
              </div>
            ) : <p className="aqw-class-enh__unknown">{missing?.(id)}</p>}
          </section>
        );
      })}
    </div>
  );
}

function AegirEnhancements() {
  const { builds, statModel } = aegirEnhancements;
  const recommended = builds.find(build => build.recommended) ?? builds[0];
  const [selected, setSelected] = useState(recommended.id);
  const [mode, setMode] = useState<"forge" | "awe">("forge");
  const build = builds.find(candidate => candidate.id === selected) ?? recommended;
  return (
    <section className="aqw-class-enh" data-class-enhancement={aegir.name}>
      <div className="aqw-class-enh__heading">
        <div><h2>Enhancement</h2><p>{enhancementLore[aegir.id as keyof typeof enhancementLore]}</p></div>
      </div>
      <div className="aqw-class-enh__modes" role="group" aria-label="Chế độ Enhancement">
        <button type="button" aria-pressed={mode === "forge"} onClick={() => setMode("forge")}>Forge</button>
        <button type="button" aria-pressed={mode === "awe"} onClick={() => setMode("awe")}>Awe / Chưa có Forge</button>
      </div>
      {mode === "forge" && (<>
      <div className="aqw-class-enh__modes" role="group" aria-label="Bộ Enhancement">
        {builds.map(candidate => (
          <button key={candidate.id} type="button" aria-pressed={candidate.id === build.id}
            onClick={() => setSelected(candidate.id)}>
            {candidate.name}{candidate.recommended ? " · Khuyến nghị" : ""}
          </button>
        ))}
      </div>
      <div className="aqw-class-enh__class">
        <h3>Stat Model</h3>
        <div className="aqw-class-enh__choices"><span>{statModel}</span></div>
      </div>
      <div className="aqw-class-enh__class">
        <h3><FarmTypeIcon name="Classes" /> Class Enhancement</h3>
        <div className="aqw-class-enh__choices"><span>{build.class}</span></div>
      </div>
      <EnhancementSlots choicesFor={slot => [build[slot]]} selected={build} />
      </>)}
      {mode === "awe" && <p className="aqw-class-enh__unknown">Chưa có cấu hình Awe được xác nhận cho ANH.</p>}
    </section>
  );
}

export function ClassEnhancementPanel({
  profile,
  variantName,
}: {
  profile: { id: string; name: string };
  variantName?: string;
}) {
  return profile.id === aegir.id
    ? <AegirEnhancements />
    : <SourceClassEnhancementPanel profile={profile} variantName={variantName} />;
}

function SourceClassEnhancementPanel({
  profile,
  variantName,
}: {
  profile: { id: string; name: string };
  variantName?: string;
}) {
  const match = useMemo(
    () => findClassEnhancements(profile, variantName),
    [profile.id, profile.name, variantName],
  );
  const row = match.row;
  const hasForge = row ? forgeAvailable(row) : false;
  const [mode, setMode] = useState<"forge" | "awe">(hasForge ? "forge" : "awe");
  const [selectedClass, setSelectedClass] = useState("");
  const [selectedSlots, setSelectedSlots] = useState<Record<EnhancementSlot, string>>({
    weapon: "", helm: "", cape: "",
  });

  const classChoices = row
    ? enhancementOptions(mode === "forge" && hasForge ? row.class : row.base)
    : [];
  const optionsFor = (slot: EnhancementSlot, data: SourceEnhancementRecord) => {
    if (mode === "awe") return slot === "weapon" ? enhancementOptions(data.aweWeapon) : [];
    return enhancementOptions(data[slot]);
  };
  const identity = `${profile.id}::${variantName ?? ""}::${row?.sheetRow ?? "unknown"}`;
  useEffect(() => {
    setMode(hasForge ? "forge" : "awe");
    setSelectedClass("");
    setSelectedSlots({ weapon: "", helm: "", cape: "" });
  }, [identity, hasForge]);
  useEffect(() => {
    if (!classChoices.includes(selectedClass)) setSelectedClass(classChoices[0] ?? "");
    setSelectedSlots({ weapon: "", helm: "", cape: "" });
  }, [mode, row?.sheetRow, selectedClass]);

  if (!row) {
    return (
      <div className="aqw-class-enh" data-class-enhancement="unverified">
        <h2>Enhancement</h2>
        <p>{enhancementLore[profile.id as keyof typeof enhancementLore]}</p>
        <p>Chưa có dòng Enhancement khớp chính xác với <strong>{variantName || profile.name}</strong>.</p>
        <p>Không tự gán cấu hình của Class khác hoặc biến thể khác.</p>
        <a href={enhancementSourceUrl} target="_blank" rel="noreferrer">Đối chiếu bảng nguồn</a>
      </div>
    );
  }

  return (
    <section className="aqw-class-enh" data-class-enhancement={row.name}>
      <div className="aqw-class-enh__heading">
        <div>

          <h2>Enhancement</h2>
          <p>{enhancementLore[profile.id as keyof typeof enhancementLore]}</p>
        </div>
        <a href={enhancementSourceUrl} target="_blank" rel="noreferrer">Nguồn dữ liệu ↗</a>
      </div>
      <div className="aqw-class-enh__modes" role="group" aria-label="Chế độ Enhancement">
        <button type="button" aria-pressed={mode === "forge"} disabled={!hasForge} onClick={() => setMode("forge")}>Forge</button>
        <button type="button" aria-pressed={mode === "awe"} onClick={() => setMode("awe")}>Awe / Chưa có Forge</button>
      </div>
      {!hasForge && <p className="aqw-class-enh__note">Nguồn chưa có cấu hình Forge riêng cho Class này. Đang hiển thị Base và Awe.</p>}
      <div className="aqw-class-enh__class">
        <h3><FarmTypeIcon name="Classes" /> Class Enhancement <small>{mode === "awe" || !hasForge ? "(Base)" : "(Forge)"}</small></h3>
        {classChoices.length ? (
          <div className="aqw-class-enh__choices" role="group" aria-label="Lựa chọn Class Enhancement">
            {classChoices.map((choice) => (
              <button key={choice} type="button" aria-pressed={selectedClass === choice} onClick={() => setSelectedClass(choice)}>{choice}</button>
            ))}
          </div>
        ) : <p className="aqw-class-enh__unknown">Chưa có khuyến nghị Class trong bảng nguồn.</p>}
      </div>
      <EnhancementSlots key={`${identity}:${mode}`} choicesFor={slot => optionsFor(slot, row)}
        selected={selectedSlots}
        onSelect={(slot, choice) => setSelectedSlots(prev => ({ ...prev, [slot]: choice }))}
        missing={slot => mode === "awe" && slot !== "weapon" ? "Bảng nguồn chưa đề xuất slot này cho Awe." : "Chưa có dữ liệu xác minh."} />
    </section>
  );
}
