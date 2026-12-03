import { useState } from "react";
import { normalizeThalunethDisplay } from '../../lib/thaluneth-display';
import {
  AlertTriangle,
  Heart,
  Crosshair,
  Shield,
  Clock,
  MapPin,
} from "lucide-react";
import data from "../../content/ultra/details.json";
import thaluneth from "../../content/ultra/thaluneth-presentation";
import recovery from '../../content/ultra/recovery.json';
import type { BossDetailData } from "../../types/ultra";
import { RichContent } from "../RichContent";
import { Asset } from "./Asset";
import { TacticalBoard } from './TacticalBoard';
import { SpeakerTutorial } from './SpeakerTutorial';
import {WeaponStatStrip,MaterialRequirements,equipmentFor} from './EquipmentMetadata';
import {combatNotesFor,combatNoteText} from '../../lib/combat-inspection';
export const detailFor = (slug: string) =>
  normalizeThalunethDisplay(slug === "ultra-thaluneth" ? (thaluneth.detail as unknown as BossDetailData) :
  ({...data,...recovery.details} as unknown as Record<string, BossDetailData>)[slug], slug);
const icons: Record<string, typeof AlertTriangle> = {
  heal: Heart,
  taunt: Crosshair,
  target: Crosshair,
  shield: Shield,
  timer: Clock,
  zone: MapPin,
};
export function QuickNotes({ detail }: { detail: BossDetailData }) {
  const notes=combatNotesFor(detail.notes);
  if(!notes.length)return null;
  return (
    <div className="boss-quick-notes">
      {notes.map((n) => {
        const Icon = icons[n.icon] || AlertTriangle;
        return (
          <article key={n.id}>
            <Icon size={20} aria-hidden="true" />
            <p>{n.shortText}</p>
          </article>
        );
      })}
    </div>
  );
}
export function TauntPanel({ detail }: { detail: BossDetailData }) {
  if(!detail.tauntGuide.length&&!detail.tauntTables?.length)return null;
  if (detail.tauntTables?.length) {
    return (
      <section className="ultra-section ultra-reveal boss-taunt boss-speaker-tactics">
        <p className="ultra-eyebrow">Team coordination / Community formation</p>
        <h2>Taunt</h2>
        <div className="speaker-tactical-layout">
          <div className="speaker-taunt-column">
            <SpeakerTutorial />
          </div>
          <TacticalBoard />
        </div>
      </section>
    );
  }
  return <TauntGuide entries={detail.tauntGuide} />;
}

function TauntGuide({ entries }: { entries: BossDetailData["tauntGuide"] }) {
  const [selected, setSelected] = useState(0);
  const entry = entries[selected] ?? entries[0];
  if (!entry) return null;
  return (
    <section className="ultra-section ultra-reveal boss-taunt tactical-taunt" aria-label="Taunt">
      <h2>Taunt</h2>
      {entries.length > 1 && (
        <div className="tactical-team-selector" role="group" aria-label="Chọn mục tiêu Taunt">
          {entries.map((choice, index) => (
            <button key={choice.id} type="button" aria-pressed={entry.id === choice.id}
              onClick={() => setSelected(index)}>{choice.target}</button>
          ))}
        </div>
      )}
      <div className="boss-taunt-entries">
        <article key={entry.id}>
          <h3>{entry.target}</h3>
          <dl>
            <div><dt>Khi nào</dt><dd>{entry.timing}</dd></div>
            <div><dt>Người đảm nhiệm</dt><dd>{entry.role}</dd></div>
            <div><dt>Thực hiện</dt><dd>{entry.instruction}</dd></div>
            {entry.failureRisk && <div><dt>Lưu ý</dt><dd>{combatNoteText(entry.failureRisk)}</dd></div>}
          </dl>
        </article>
      </div>
    </section>
  );
}
const canonicalEquipmentKey = (id: string | undefined, name: string) =>
  equipmentFor(name)?.id || (id || name).normalize("NFKC").toLocaleLowerCase("en-US").replace(/\s+/g, " ").trim();

function additionalItems(detail: BossDetailData, routes: import("../../types/ultra").EquipmentRoute[]) {
  const routeIds = new Set(routes.map((route) => canonicalEquipmentKey(route.canonicalId, route.itemName)));
  return detail.additionalEquipment.filter((item) =>
    recovery.legacyEquipmentGroups.includes(item.canonicalId||'')?false:item.canonicalItemIds?.length
      ? !item.canonicalItemIds.every(id=>routeIds.has(id))
      : !routeIds.has(canonicalEquipmentKey(item.canonicalId, item.name)),
  );
}
export function hasProgressionJournal(detail: BossDetailData, routes: import("../../types/ultra").EquipmentRoute[]) {
  return detail.progressionTimelines.length > 0 || additionalItems(detail, routes).length > 0;
}
export function ProgressionJournal({ detail, routes = [] }: { detail: BossDetailData; routes?: import("../../types/ultra").EquipmentRoute[] }) {
  const additionalEquipment = additionalItems(detail, routes);
  if (!hasProgressionJournal(detail, routes)) return null;
  return (
    <div className="boss-progression-journal">
      {additionalEquipment.length > 0 && (
        <section>
          <h3>Trang bị liên quan</h3>
          <div className="boss-additional-items">
            {additionalEquipment.map((item) => (
              <article key={item.id}>
                <Asset
                  id={item.image || `pending-${item.id}`}
                  label={item.name}
                />
                <h4>{item.name}</h4>
                <WeaponStatStrip name={item.name}/>
                <MaterialRequirements name={item.name}/>
              </article>
            ))}
          </div>
        </section>
      )}
      {detail.progressionTimelines.map((t) => (
        <details className="boss-route-timeline" id={t.id} key={t.id}>
          <summary>{t.title}</summary>
          {!routes.some(r=>r.itemName==='Exalted Apotheosis')&&<p>{t.dependencyNote}</p>}
          {!!t.notes?.length && (
            <details>
              <summary>Lưu ý lộ trình</summary>
              <RichContent blocks={t.notes} />
            </details>
          )}
          <ol>
            {t.steps.map((s, i) => (
              <li key={s.id}>
                <span>{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h4>{s.title}</h4>
                  <details>
                    <summary>Điều kiện · Quest / Map · Mốc mở khóa</summary>
                    <RichContent blocks={s.blocks} />
                  </details>
                </div>
              </li>
            ))}
          </ol>
        </details>
      ))}
    </div>
  );
}
