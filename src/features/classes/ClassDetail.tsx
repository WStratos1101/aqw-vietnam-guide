import aegir from "../../content/classes/aegir-concept.json";
import classIntroductions from "../../content/classes/story-introductions.json";
import {classIdentity,classIdentityLabel} from "../../lib/class-identity";
import playstyles from "../../content/classes/rpg-playstyles.json";
import calendarMembership from "../../content/classes/calendar-membership.json";
import { acquisitionSummary } from "../../lib/class-presentation.mjs";
import { calendarCategory } from "../../lib/class-ui-v12-8.mjs";
import {
  calendarFamily,
  primaryCalendarClass,
} from "../../lib/calendar-families";
import variantData from "../../content/classes/calendar-variant-runtime.json";
import type { ClassAcquisition } from "../../types/class-acquisition";
import { AcquisitionInfo } from "./AcquisitionInfo";
import { classColors } from "../../lib/entity-colors.mjs";
import { pickOtherClasses } from "../../lib/other-classes.mjs";
import { ClassArtSelector } from "./ClassArtSelector";
import { ArchmageGear } from "./ArchmageGear";
import "../farm/farm-compact.css";
import { ClassInspectionTabs } from "./ClassInspectionTabs";
import { ClassRoles } from "./ClassRoles";
import { useEffect, useState, type CSSProperties } from "react";
import { ArrowLeft } from "lucide-react";
import type { AqwClass } from "../../types/classes";
import { classProfiles } from "../../content/classes";
import { useClassBody } from "./useClassBody";
import { ClassCard } from "./ClassDirectory";
import { getClassDirectoryReturnUrl } from "./class-directory-history-v4"; // AQWVN-FONT-CLASS-HISTORY-V4
export function ClassDetail({ profile }: { profile: AqwClass }) {
  const isAegir = profile.id === aegir.id;
  const family = calendarFamily(profile.id);
  const defaultIdentity=classIdentity(profile.id);
  const [selectedArt,setSelectedArt]=useState<{name:string;source?:string}>({name:defaultIdentity?.officialName||profile.name});
  const routeSlug = location.pathname.split("/")[2];
  const initialVariant =
    family?.variants.find((v) => v.id === routeSlug) ??
    family?.variants.find((v) => v.classId === profile.id);
  const [selectedVariant, setSelectedVariant] = useState(initialVariant?.id);
  const variant = family?.variants.find((v) => v.id === selectedVariant);
  const variantRecord = variant
    ? variantData[variant.id as keyof typeof variantData]
    : undefined;
  const sharedProfile =
    classProfiles.find((c) => c.id === family?.primaryClassId) ?? profile;
  const selectedProfile =
    classProfiles.find((c) => c.id === variant?.classId) ?? profile;
  const category = calendarCategory(selectedProfile, calendarMembership);
  const progression = category === "Calendar" ? "Calender"
    : category === "HeroMart" ? category : selectedProfile.difficulty || "Newbie";
  const { body, error, retry } = useClassBody(sharedProfile);
  const familyAcquisition = variantRecord
    ? ((variantRecord.acquisition as ClassAcquisition | null) ?? undefined)
    : body?.acquisition;
  const selectedName=variant?.name ?? selectedArt.name;
  const selectedIdentity=classIdentity(variant?.classId||profile.id,selectedName);
  const introduction = (classIntroductions as Record<string, string>)[selectedProfile.id] ?? selectedProfile.shortDescription;
  const acquisition = !family && selectedArt.source && familyAcquisition
    ? {...familyAcquisition,methods:familyAcquisition.methods.filter(m=>m.source===selectedArt.source || m.variantName.replace(/\s*\([^)]*\)/g,'').toLowerCase()===selectedName.toLowerCase())}
    : familyAcquisition;
  const inspectedBody = body && {...body,acquisition,skills:body.skills.map(skill=>{
    const nameOverride=variantRecord?.skillNameOverrides.find(row=>row.skillId===skill.id);
    return nameOverride ? {...skill,name:nameOverride.name,officialName:nameOverride.name}:skill;
  })};
  const [related, setRelated] = useState<AqwClass[]>([]);
  useEffect(() => {
    setRelated(
      pickOtherClasses(
        classProfiles.filter((c) => primaryCalendarClass(c.id) === c.id),
        primaryCalendarClass(profile.id),
      ),
    );
  }, [profile.id]);
  return (
    <main
      id="main"
      className="class-codex class-detail"
      data-reading-pilot={["swordmaster", "infinite-dark-caster", "void-highlord-vhl-debris-highlord-dhl", "aegirs-unnamed-hunter"].includes(selectedProfile.id) || undefined}
      style={
        {
          "--class-accent-dark": classColors(profile).dark,
          "--class-accent-light": classColors(profile).light,
        } as CSSProperties
      }
    >
      <div className="class-back-row">
        <button
          onClick={() => {
            history.pushState({ aqwPrevious: location.pathname + location.search }, "", getClassDirectoryReturnUrl());
            window.dispatchEvent(new PopStateEvent("popstate"));
            scrollTo(0, 0);
          }}
        >
          <ArrowLeft size={18} />
          Quay lại
        </button>
        <span>Class Codex</span>
      </div>
      <section className="class-hero">
        <div className="class-hero-copy">
          <p className="class-label">AQW Class</p>
          <h1>{selectedName}</h1>
          {!isAegir && profile.concept && <p className="class-metadata-note">Fan-made / Custom Class Concept · Cấp {profile.concept.levelRequirement}</p>}
          {selectedIdentity?.primaryAbbreviation && <span className="class-abbreviation hero-abbreviation">{selectedIdentity.primaryAbbreviation}</span>}
          <p className="class-role">
            <ClassRoles roles={profile.role} />
          </p>
          <div className="class-hero-description class-lore-intro" data-class-intro={selectedProfile.id}>
            {introduction.split(/\r?\n\s*\r?\n/).map((paragraph) => (
              <p key={paragraph}>
                {paragraph.split(/(\*[^*]+\*)/g).map((part, idx) =>
                  part.startsWith("*") && part.endsWith("*") ? (
                    <em key={idx}>{part.slice(1, -1)}</em>
                  ) : (
                    part
                  ),
                )}
              </p>
            ))}
          </div>
          <dl>
            <div>
              <dt>Phong cách</dt>
              <dd>{(playstyles as Record<string, string>)[selectedProfile.id] ?? selectedProfile.playstyle}</dd>
            </div>
            <div>
              <dt>Progression</dt>
              <dd>
                <span className="difficulty-badge">
                  {progression}
                </span>
              </dd>
            </div>
            <div>
              <dt>Sở hữu</dt>
              <dd>
                <AcquisitionInfo
                  summary={
                    isAegir ? "Không khả dụng"
                      : variant || selectedArt.source
                        ? acquisitionSummary(acquisition)
                        : profile.acquisitionSummary
                  }
                  acquisition={acquisition}
                />
              </dd>
            </div>
          </dl>
          {profile.strengths[0] && (
            <p className="class-hero-strength">{profile.strengths[0]}</p>
          )}
        </div>
        <div className="class-hero-portrait">
          {family && variantRecord ? (
            <div className="class-art-selector">
              <div
                className="class-art-switch"
                role="group"
                aria-label="Đổi Art"
              >
                {family.variants.map((v) => (
                  <button
                    type="button"
                    key={v.id}
                    aria-pressed={v.id === selectedVariant}
                    onClick={() => setSelectedVariant(v.id)}
                  >
                    {v.name}
                    <small aria-hidden="true">{classIdentity(v.classId,v.name)?.primaryAbbreviation}</small>
                  </button>
                ))}
              </div>
              <div className="class-art">
                <img
                  key={variantRecord.portrait.imagePath}
                  className="class-character-art"
                  src={variantRecord.portrait.imagePath}
                  alt={variant?.name}
                  width={variantRecord.portrait.width}
                  height={variantRecord.portrait.height}
                  style={{
                    maxWidth: variantRecord.portrait.width,
                    maxHeight: variantRecord.portrait.height,
                  }}
                />
              </div>
              <span className="class-art-caption">{classIdentityLabel(variant?.classId||profile.id,variant?.name)}</span>
            </div>
          ) : (
            <ClassArtSelector
              classId={profile.id}
              image={profile.image}
              name={defaultIdentity?.officialName||profile.name}
              onSelect={setSelectedArt}
            />
          )}
        </div>
      </section>
      {!inspectedBody ? (
        <section className="class-content-status" role="status">
          <p>{error || "Đang tải bộ skill và hướng dẫn Class…"}</p>
          {error && <button onClick={retry}>Thử tải lại</button>}
        </section>
      ) : (
        <>
          {selectedProfile.normalEnhancement && (
            <p className="class-guide-links">
              <a href="/he-thong/enhancement">Enhancement cơ bản</a>: {selectedProfile.normalEnhancement}
            </p>
          )}
          <ClassInspectionTabs profile={selectedProfile} body={inspectedBody} variantName={selectedName} />
          {!isAegir && profile.concept?.lore?.length ? (
            <details className="class-practice-notes aqw-cp-panel">
              <summary className="aqw-cp-summary">Truyện kể từ vực sâu <small>Mở / thu gọn</small></summary>
              {profile.concept.lore.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
            </details>
          ) : null}
          {(selectedProfile.id.toLowerCase().includes("archmage") || profile.id.toLowerCase().includes("archmage")) && <ArchmageGear />}
          {!isAegir && profile.weaknesses.length > 0 && (
            <details className="class-practice-notes aqw-cp-panel">
              <summary className="aqw-cp-summary">Lưu ý khi sử dụng <small>Mở / thu gọn</small></summary>
              <ul>
                {profile.weaknesses.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </details>
          )}
          <details className="class-section class-related aqw-cp-panel">
            <summary className="aqw-cp-summary">Các Class Khác <small>Mở / thu gọn</small></summary>
            {related.length > 0 && (
              <div className="class-grid">
                {related.map((c) => (
                  <ClassCard key={c.id} profile={c} />
                ))}
              </div>
            )}
            <div className="class-guide-links">
              <a href="/he-thong/enhancement">Enhancement</a>
              <a href="/ultra-boss">Ultra Boss</a>
            </div>
          </details>
        </>
      )}
    </main>
  );
}
