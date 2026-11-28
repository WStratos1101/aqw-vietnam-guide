import aegirHumanity from "../../content/classes/aegir-humanity.json";
import calendarItemData from "../../content/classes/calendar-items.json";
import {
  Zap,
  Flame,
  ShieldAlert,
  CircleHelp,
  Hourglass,
  FlameKindling,
  Clock,
} from "lucide-react";
import { useId, useState } from "react";
import type { ClassSkill } from "../../types/classes";
import { SkillSequenceFlow } from "./SkillSequenceFlow";
import "../../styles/classes/calendar-v020.css";

type ClassItem = {
  name: string;
  summary: string;
  details?: string[];
  wiki?: string;
  image?: string | null;
  imageStatus?: string;
  group: "hourglass" | "other" | "consumable";
};

// Wiki shop inventory and Artix design notes: 3 Hourglasses + 3 Corruptions/Timepieces per year.
// Item-specific Wiki artwork is documented in docs/calendar-item-art.md.
// No image is assigned until its bytes can be downloaded and visually verified locally.
const itemSets = calendarItemData as Record<
  string,
  { heading: string; second: string; items: ClassItem[] }
>;

const aegirItems: (ClassItem & { id: string })[] = aegirHumanity.items.items.map(item => ({ ...item, group: "consumable" }));

function yearFor(classId?: string) {
  if (/^calendar-(?:corrupted|timeless)-chronomancer$/.test(classId ?? ""))
    return "2019";
  if (/^calendar-(?:underworld|overworld)-chronomancer$/.test(classId ?? ""))
    return "2020";
  return null;
}
export function IconArt({ item }: { item: ClassItem }) {
  const [failedImage, setFailedImage] = useState<string>();
  const Icon =
    item.group === "hourglass"
      ? Hourglass
      : /Corruption$/.test(item.name)
        ? FlameKindling
        : Clock;
  return (
    <span className="calendar-item-icon">
      {item.image && failedImage !== item.image ? (
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          decoding="async"
          width={42}
          height={42}
          onError={() => setFailedImage(item.image ?? undefined)}
        />
      ) : (
        <span
          role="img"
          aria-label={`${item.name}: biểu tượng loại item, ảnh chưa xác minh`}
          title="Biểu tượng loại item · ảnh item chưa xác minh"
        >
          <Icon size={24} aria-hidden="true" />
        </span>
      )}
    </span>
  );
}
export function ClassItems({ classId }: { classId?: string }) {
  const [selection, setSelection] = useState<Record<string, string>>({});
  const id = useId();
  const year = yearFor(classId);
  const calendar = year ? itemSets[year] : undefined;
  const concept = classId === aegirHumanity.classId ? aegirHumanity.items : undefined;
  const data = calendar ?? concept;
  if (!data) return null;

  const groups = calendar
    ? [
        { key: "hourglass", heading: "Hourglasses" },
        { key: "other", heading: calendar.second },
      ]
    : [{ key: "consumable", heading: "Consumables" }];
  const items: readonly ClassItem[] = calendar?.items ?? aegirItems;
  return (
    <section className={concept ? "calendar-item-guide is-auh" : "calendar-item-guide"} aria-label={year ? `Class Items ${year}` : `Class Items · ${data.heading}`}>
      <header>
        <h3>Class Items · {data.heading}</h3>
        <small>{year && `${year} · `}{items.length} {items.length === 1 ? "item" : "items"}</small>
      </header>
      {calendar ? (
        <p>
          Chọn một Hourglass làm nền trước trận, sau đó kết hợp một{" "}
          {year === "2019" ? "Corruption" : "Timepiece"}. Item không thay thế
          Skill 1–5; hiệu ứng tùy thuộc Class đang dùng.
        </p>
      ) : <p>{concept?.description}</p>}
      <div className={groups.length === 1 ? "calendar-item-groups is-single" : "calendar-item-groups"}>
        {groups.map(({ key, heading }) => {
          const groupItems = items.filter((item) => item.group === key);
          const groupId = `${year}-${key}`;
          return (
            <div className="calendar-item-group" key={key}>
              <h4>{heading} · {groupItems.length}</h4>
              <ul className="calendar-item-list">
                {groupItems.map((item) => {
                  const selected = selection[groupId] === item.name;
                  const detailId = `${id}-${key}-${items.indexOf(item)}`;
                  const title = <><IconArt item={item} /><strong>{item.name}</strong></>;
                  return (
                    <li key={item.name}>
                      {item.details ? (
                        <button
                          type="button"
                          className="calendar-item-choice"
                          aria-label={`Chọn ${item.name}`}
                          aria-expanded={selected}
                          aria-controls={detailId}
                          aria-pressed={selected}
                          onClick={() => setSelection((current) => ({
                            ...current,
                            [groupId]: current[groupId] === item.name ? "" : item.name,
                          }))}
                        >
                          {title}
                        </button>
                      ) : <div className="calendar-item-choice is-static">{title}</div>}
                      <div><small>{item.summary}</small></div>
                      {selected && item.details && (
                        <div className="calendar-item-detail" id={detailId}>
                          <ul>
                            {item.details.map((line, i) => <li key={i}>{line}</li>)}
                          </ul>
                          {!item.image && <p>Ảnh item: chưa tải được nguồn xác minh.</p>}
                          {item.wiki && <a href={item.wiki} target="_blank" rel="noreferrer">AQW Wiki</a>}
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
function findSetupItems(
  classId: string,
  comboTitle: string,
  sourceText: string,
): ClassItem[] {
  const year = yearFor(classId);
  if (!year) return [];
  const items = itemSets[year].items;
  const source = sourceText.toLowerCase();
  const title = comboTitle.toLowerCase();
  const matches = (item: ClassItem, text: string) => {
    const short = item.name
      .replace(/^Hourglass of |^Timepiece of /i, "")
      .toLowerCase();
    return (
      text.includes(item.name.toLowerCase()) ||
      new RegExp(
        `\\b${short.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`,
        "i",
      ).test(text)
    );
  };
  // Each setup step only displays items it actually activates. A generic
  // "Hourglass" instruction may take the concrete Hourglass from the combo title.
  const hourglass =
    items.find((item) => item.group === "hourglass" && matches(item, source)) ||
    (/hourglass/i.test(source)
      ? items.find((item) => item.group === "hourglass" && matches(item, title))
      : undefined);
  const other =
    items.find((item) => item.group === "other" && matches(item, source)) ||
    (/corruption|timepiece/i.test(source)
      ? items.find((item) => item.group === "other" && matches(item, title))
      : undefined);
  return [hourglass, other]
    .filter((item): item is ClassItem => !!item)
    .sort(
      (a, b) =>
        source.indexOf(a.name.toLowerCase()) -
        source.indexOf(b.name.toLowerCase()),
    );
}
export function CalendarSetup({
  classId,
  comboTitle,
  text,
  itemId,
}: {
  classId?: string;
  comboTitle: string;
  text: string;
  itemId?: string;
}) {
  const conceptItem = classId === aegirHumanity.classId
    ? aegirItems.find(item => item.id === itemId)
    : undefined;
  if (conceptItem) {
    return (
      <div className="calendar-item-setup">
        <span className="calendar-item-chip">
          <IconArt item={conceptItem} />
          {conceptItem.name}
        </span>
      </div>
    );
  }
  const year = yearFor(classId);
  if (!year) return <p>{text}</p>;
  const items = findSetupItems(classId!, comboTitle, text);
  if (!items.length) return <p>{text}</p>;
  return (
    <div
      className="calendar-item-setup"
      aria-label="Class items dùng để khởi động combo"
    >
      <small>
        {/lại/i.test(text)
          ? "Dùng lại tại bước này:"
          : /trang bị/i.test(text)
            ? "Trước trận: kích hoạt → trang bị"
            : "Dùng tại bước này:"}
      </small>
      {items.map((item) => (
        <span key={item.name} className="calendar-item-chip">
          <IconArt item={item} />
          {item.name}
        </span>
      ))}
    </div>
  );
}
export function AbyssalConditionIcons({
  classId,
  text,
  skills,
  onSelect,
}: {
  classId?: string;
  text: string;
  skills: ClassSkill[];
  onSelect?: (skill: ClassSkill) => void;
}) {
  if (!/abyssal.angel/i.test(classId ?? "")) return null;
  const cases = [
    {
      slot: 3,
      when: "Còn Vantage Point",
      effect: "Skill 3 → Stun",
      Icon: ShieldAlert,
    },
    {
      slot: 3,
      when: "Hết Vantage Point",
      effect: "Skill 3 → Haste",
      Icon: Zap,
    },
    { slot: 5, when: "Thiếu mana", effect: "Ngừng dùng skill 5", Icon: Flame },
    { slot: 4, when: "Cần hồi máu", effect: "Dùng skill 4", Icon: CircleHelp },
  ];
  const supported = cases.filter(({ slot }) =>
    slot === 3
      ? /vantage.point/i.test(text)
      : slot === 5
        ? /mana.*ngưng sử dụng 5/i.test(text)
        : /heal.*sử dụng 4/i.test(text),
  );
  if (!supported.length) return null;
  return (
    <div className="combo-conditional-guide" aria-label="Điều kiện dùng skill">
      {supported.map(({ slot, when, effect, Icon }, i) => (
        <div key={i}>
          <span>
            <Icon size={13} aria-hidden="true" /> {when}
          </span>
          <SkillSequenceFlow
            sequence={[slot]}
            skills={skills}
            label={effect}
            onSelect={(skill) => onSelect?.(skill)}
          />
          <strong>{effect}</strong>
        </div>
      ))}
    </div>
  );
}
