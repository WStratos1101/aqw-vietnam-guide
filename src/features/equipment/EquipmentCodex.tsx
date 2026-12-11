import { type KeyboardEvent, useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, Check, ExternalLink, FlaskConical, Minus, ScrollText, Search, X } from "lucide-react";
import { MarkdownBlocks } from "../guides/MarkdownBlocks";
import "../guides/guide-codex.css";
import "./equipment-codex.css";
import { equipmentArt, setArt } from "./equipment-art";

interface EquipmentSection {
  id: string;
  title: string;
  markdown: string;
}

interface StarterItem {
  id: string;
  name: string;
  href: string | null;
  boostText: string;
  category: string;
  tier: "Starter" | "Endgame";
  rawMarkdown: string;
  howToGetMarkdown: string;
}

interface StarterGroup {
  id: string;
  category: string;
  items: StarterItem[];
}

interface CatalogItem {
  slot: string;
  allDamage?: number;
  bossHref?: string;
  allTagged?: number;
  image?: string;
  id: string;
  name: string;
  aliases?: string[];
  href: string | null;
  boostText: string;
  categories: string[];
  tier?: "Starter" | "Endgame";
  howToGetMarkdown: string;
}

interface EquipmentCodexData {
  title: string;
  mechanics: EquipmentSection[];
  listSection: {
    sheetUrl: string;
    markdown: string;
  };
  starterSection: {
    introNote: string;
    groups: StarterGroup[];
  };
  boostedItems: CatalogItem[];
  bestSets: EquipmentSection[];
}

const equipmentTabs = [
  ["catalog", "Tra cứu trang bị"],
  ["starter", "Trang bị khởi đầu"],
  ["best-sets", "Bộ trang bị theo hệ"],
  ["mechanics", "Cơ chế & cộng dồn"],
] as const;

type EquipTab = (typeof equipmentTabs)[number][0];

function GearArt({ id, companion, image }: { id: string; companion?: string; image?: string }) {
  const images = companion ? [...equipmentArt[id] ?? [], ...equipmentArt[companion] ?? []] : equipmentArt[id] ?? (image ? [image] : undefined);
  if (!images) return null;
  return (
    <div className="equip-art">
      {images.map((path) => (
        <img key={path} src={`/images/aqw/${path}`} alt="" loading="lazy" decoding="async" />
      ))}
    </div>
  );
}

const slotOptions = [
  { id: "weapon", title: "Vũ khí" },
  { id: "armor", title: "Giáp" },
  { id: "helm", title: "Nón" },
  { id: "cape", title: "Cape" },
  { id: "pet", title: "Pet" },
];

function availableSlots(items: { slot: string }[]) {
  const slots = new Set(items.map(item => item.slot));
  return slotOptions.filter(option => slots.has(option.id));
}

function EquipmentLink({ item }: { item: { href: string | null; name: string } }) {
  if (!item.href) return item.name;
  const external = /^https?:\/\//i.test(item.href);
  return (
    <a href={item.href} target={external ? "_blank" : undefined} rel={external ? "noreferrer" : undefined}>
      {item.name} {external && <ExternalLink size={14} aria-hidden="true" />}
    </a>
  );
}

function GearResults({ items }: { items: CatalogItem[] }) {
  const [limit, setLimit] = useState(24);
  return (
    <>
    <div className="equip-catalog-grid">
      {items.slice(0, limit).map((item) => (
        <article key={item.id} className="equip-item-card" data-illustrated={!!(equipmentArt[item.id] || item.image)}>
          <GearArt id={item.id} image={item.image} />
          <div className="equip-item-head">
            <h3>
              <EquipmentLink item={item} />
            </h3>
            {item.tier && <span className="equip-tier-tag">{item.tier}</span>}
          </div>
          {item.boostText && <p className="equip-boost-line">{item.boostText}</p>}
          <p className="equip-item-types">{item.categories.join(" · ")}</p>
          {item.bossHref && (
            <div className="equip-codex-links">
              <a href={item.bossHref}>Ultra Boss Codex</a>
            </div>
          )}
          {item.howToGetMarkdown && (
            <details className="equip-acquisition">
              <summary>Cách nhận</summary>
              <MarkdownBlocks markdown={item.howToGetMarkdown} />
            </details>
          )}
        </article>
      ))}
    </div>
    {limit < items.length && <button type="button" onClick={() => setLimit(limit + 24)}>Xem thêm {Math.min(24, items.length - limit)} trang bị</button>}
    </>
  );
}

function EquipmentChoices({
  label, options, selected, onSelect,
}: {
  label: string;
  options: { id: string; title: string }[];
  selected: string;
  onSelect: (id: string) => void;
}) {
  return (
    <div className="codex-chip-group equip-choices" role="group" aria-label={label}>
      {options.map(({ id, title }) => (
        <button key={id} type="button" className={selected === id ? "is-active" : ""}
          aria-pressed={selected === id} onClick={() => onSelect(id)}>
          {title}
        </button>
      ))}
    </div>
  );
}

const boostRules = [
  { label: "Hai món cùng loại boost", icon: X, result: "Không cộng dồn", guide: "Game lấy mức cao nhất cho từng loại." },
  { label: "Sát thương mọi quái + sát thương theo hệ", icon: Check, result: "Nhân hệ số", guide: "Ví dụ với Undead: 1,35 × 1,75 = 2,3625 lần sát thương." },
  { label: "Trang bị + vật phẩm tiêu hao + boost máy chủ", icon: Check, result: "Có thể cộng dồn", guide: "Các nguồn này có thể áp dụng cùng lúc dù cùng loại boost." },
  { label: "Boost sát thương với DoT / HoT", icon: Minus, result: "Không ảnh hưởng", guide: "Không tăng sát thương hoặc hồi máu theo thời gian." },
];

function BoostSummary() {
  return (
    <section className="equip-section">
      <h2>Bảng chỉ dẫn tổng kết</h2>
      <table className="equip-rule-table">
        <thead><tr><th scope="col">Kết hợp</th><th scope="col">Kết quả</th></tr></thead>
        <tbody>
          {boostRules.map(({ label, icon: Icon, result, guide }) => (
            <tr key={label}>
              <th scope="row">{label}</th>
              <td><strong><Icon size={18} aria-hidden="true" />{result}</strong><span>{guide}</span></td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

function EquipmentReadingPane({
  sections, items, summarize = false,
}: {
  sections: EquipmentSection[];
  items?: CatalogItem[];
  summarize?: boolean;
}) {
  const [selection, setSelection] = useState(summarize ? "summary" : sections[0]?.id);
  const section = sections.find((entry) => entry.id === selection);
  const pair = section && items ? setArt[section.id] : undefined;

  return (
    <>
      <EquipmentChoices
        label="Chọn nội dung"
        options={summarize ? [{ id: "summary", title: "Bảng chỉ dẫn tổng kết" }, ...sections] : sections}
        selected={selection}
        onSelect={setSelection}
      />
      {selection === "summary" && <BoostSummary />}
      {section && (
        <section id={section.id} className="equip-section">
          <h2>{section.title}</h2>
          {pair && (
            <div className="equip-set-pair">
              {pair.map((id) => {
                const item = items?.find((entry) => entry.id === id);
                return item && (
                  <figure key={id}>
                    <GearArt id={id} />
                    <figcaption><EquipmentLink item={item} /></figcaption>
                  </figure>
                );
              })}
            </div>
          )}
          <MarkdownBlocks markdown={section.markdown} />
        </section>
      )}
    </>
  );
}

function foldVietnamese(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase();
}

export function EquipmentCodex() {
  const [data, setData] = useState<EquipmentCodexData | null>(null);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState<EquipTab>("catalog");
  const [query, setQuery] = useState("");
  const [chosenCategory, setCatFilter] = useState("");
  const [chosenSlot, setSlot] = useState("");
  const [starterSlot, setStarterSlot] = useState("");
  const [starterGroup, setStarterGroup] = useState("");
  const [tierFilter, setTierFilter] = useState<"all" | "Starter" | "Endgame">("all");

  useEffect(() => {
    const controller = new AbortController();
    fetch("/content/guides-codex/trang-bi.json", { signal: controller.signal })
      .then((r) => {
        const ct = r.headers.get("content-type") || "";
        if (!r.ok || !ct.includes("application/json")) {
          throw Error("Không tải được dữ liệu Trang bị.");
        }
        return r.json();
      })
      .then((json: EquipmentCodexData) => {
        setData(json);
        setError("");
      })
      .catch((e) => {
        if (e.name !== "AbortError") {
          setError(
            e instanceof SyntaxError
              ? "Không tải được dữ liệu Trang bị."
              : e.message || "Không tải được dữ liệu Trang bị.",
          );
        }
      });
    return () => controller.abort();
  }, []);

  const allCategories = useMemo(() => {
    if (!data) return [];
    const set = new Set<string>();
    for (const item of data.boostedItems) {
      for (const c of item.categories) set.add(c);
    }
    return Array.from(set);
  }, [data]);

  const catFilter = chosenCategory || allCategories[0] || "";
  const currentStarterGroup = starterGroup || data?.starterSection.groups[0]?.id || "";

  const categoryItems = useMemo(() => data?.boostedItems.filter(item =>
    item.categories.includes(catFilter) && (tierFilter === "all" || item.tier === tierFilter)
  ) ?? [], [data, catFilter, tierFilter]);
  const slots = availableSlots(categoryItems);
  const slot = slots.find(option => option.id === chosenSlot) ?? slots[0];
  const starterItems = data?.starterSection.groups.find(group => group.id === currentStarterGroup)?.items ?? [];
  const catalogByName = useMemo(() => new Map(data?.boostedItems.map(item => [item.name, item])), [data]);
  const starterSlots = availableSlots(starterItems.flatMap(item => catalogByName.get(item.name) ?? []));
  const selectedStarterSlot = starterSlots.find(option => option.id === starterSlot) ?? starterSlots[0];

  const filteredCatalog = useMemo(() => {
    if (!data) return [];
    const q = foldVietnamese(query.trim());
    return categoryItems.filter((item) => {
      if (item.slot !== slot?.id) return false;
      if (!q) return true;
      return (
        foldVietnamese(item.name).includes(q) ||
        (item.aliases || []).some((a) => foldVietnamese(a).includes(q)) ||
        foldVietnamese(item.boostText).includes(q) ||
        foldVietnamese(item.howToGetMarkdown).includes(q)
      );
    });
  }, [data, categoryItems, query, slot?.id]);

  function navigateTabs(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = equipmentTabs.length - 1;
    const nextIndexes: Record<string, number> = {
      ArrowRight: index === last ? 0 : index + 1,
      ArrowLeft: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    };
    const nextTab = equipmentTabs[nextIndexes[event.key]];
    if (!nextTab) return;
    event.preventDefault();
    setActiveTab(nextTab[0]);
    document.getElementById(`equip-tab-${nextTab[0]}`)?.focus();
  }

  function clearFilters() {
    setQuery("");
    setTierFilter("all");
  }

  return (
    <main id="main" className="equipment-codex codex-shell">
      <header className="equip-masthead">
        <p className="equip-eyebrow">Adventure Quest World / Equipment Codex</p>
        <h1 className="codex-heading">Equipment Codex</h1>
        <p className="aqwvn-page-quip">Tìm món đồ, xem cách nhận và phối boost theo hệ quái.</p>
      </header>

      <nav className="codex-top-bar equip-navigation" aria-label="Điều hướng Trang bị">
        <a href="/" className="codex-back-link">
          <ArrowLeft size={16} aria-hidden="true" />
          <span>Quay lại</span>
        </a>
        <div className="equip-top-links">
          <a href="/farm" className="codex-cross-link">
            <span>Farming Codex</span>
            <ArrowRight size={15} aria-hidden="true" />
          </a>
          <a href="/huong-dan" className="codex-cross-link">
            <span>Guide Codex</span>
            <ArrowRight size={15} aria-hidden="true" />
          </a>
        </div>
      </nav>

      {error && (
        <div className="codex-state-box" role="alert">
          <p>{error}</p>
          <button
            type="button"
            className="button"
            onClick={() => window.location.reload()}
          >
            Tải lại
          </button>
        </div>
      )}

      {!data && !error && (
        <div className="codex-state-box" role="status">
          <p>Đang tải cẩm nang Trang bị…</p>
        </div>
      )}

      {data && (
        <>
          <div className="equip-sheet">
            <div className="equip-tabs" role="tablist" aria-label="Mục Trang bị">
              {equipmentTabs.map(([id, label], index) => (
                <button
                  key={id}
                  id={`equip-tab-${id}`}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === id}
                  aria-controls={`equip-panel-${id}`}
                  tabIndex={activeTab === id ? 0 : -1}
                  onClick={() => setActiveTab(id)}
                  onKeyDown={(event) => navigateTabs(event, index)}
                >
                  {label}
                </button>
              ))}
            </div>

            {equipmentTabs.map(([id]) => (
              <div key={id} id={`equip-panel-${id}`} role="tabpanel"
                aria-labelledby={`equip-tab-${id}`} hidden={activeTab !== id}>
                {activeTab === id && (
                  <div className="equip-panel-content">
                    {id === "mechanics" && (
                      <EquipmentReadingPane sections={data.mechanics} summarize />
                    )}

                    {/* TAB 2: Starter Boosted Items */}
                    {id === "starter" && (
                      <div className="codex-group-panel">
                        {data.starterSection.introNote && (
                          <div className="codex-callout">
                            <MarkdownBlocks markdown={data.starterSection.introNote} />
                            </div>
                          )}
                          <EquipmentChoices label="Nhóm trang bị khởi đầu"
                            options={data.starterSection.groups.map(({ id, category }) => ({ id, title: category }))}
                            selected={currentStarterGroup} onSelect={setStarterGroup} />
                          {data.starterSection.groups.filter((grp) => grp.id === currentStarterGroup).map((grp) => (
                            <section key={grp.id} className="codex-card-section">
                              <div className="codex-section-head">
                                <h2>Nhóm {grp.category}</h2>
                              </div>
                              <h3 className="equip-filter-label">Loại trang bị</h3>
                              <EquipmentChoices label="Loại trang bị khởi đầu" options={starterSlots}
                                selected={selectedStarterSlot?.id ?? ""} onSelect={setStarterSlot} />
                              <div className="equip-starter-list">
                                {grp.items.filter(item => catalogByName.get(item.name)?.slot === selectedStarterSlot?.id).map((item) => {
                                  const artId = catalogByName.get(item.name)?.id ?? item.id;
                                  return (
                                    <article key={item.id} className="equip-item-card" data-illustrated={!!equipmentArt[artId]}>
                                      <GearArt id={artId} companion={artId === "dark-sun-mage" ? "light-mage" : artId === "blade-of-adulation" ? "bladed-cape-of-glorious-destiny" : undefined} />
                                      {artId === "dark-sun-mage" && <p>7 Years Played · Dark Sun Mage &amp; Light Mage</p>}
                                      {artId === "blade-of-adulation" && <p>11 Years Played · Blade of Adulation &amp; Bladed Cape of Glorious Destiny</p>}
                                      <div className="equip-item-head">
                                        <h3>
                                          <EquipmentLink item={item} />
                                        </h3>
                                        {item.boostText && (
                                          <span className="equip-boost-badge">{item.boostText}</span>
                                        )}
                                      </div>
                                      {item.howToGetMarkdown && (
                                        <details className="equip-acquisition">
                                          <summary>Cách nhận</summary>
                                          <MarkdownBlocks markdown={item.howToGetMarkdown} />
                                        </details>
                                      )}
                                    </article>
                                  );
                                })}
                              </div>
                            </section>
                          ))}
                        </div>
                      )}

                      {/* TAB 3: List all Boosted Items */}
                      {id === "catalog" && (
                        <div className="codex-group-panel">
                          <section className="codex-card-section" aria-label="Tra cứu chỉ số boost">
                            <div className="codex-filter-bar">
                              <label className="codex-search-box">
                                <Search size={16} aria-hidden="true" />
                                <input
                                  type="search"
                                  value={query}
                                  onChange={(e) => setQuery(e.target.value)}
                                  placeholder="Tên hoặc chỉ số boost trong nhóm"
                                  aria-label="Tìm kiếm Boosted Item"
                                />
                              </label>
                              <div className="codex-chip-group" role="group" aria-label="Lọc cấp độ">
                                {(
                                  [
                                    ["all", "Tất cả bậc"],
                                    ["Starter", "Starter"],
                                    ["Endgame", "Endgame"],
                                  ] as const
                                ).map(([id, label]) => (
                                  <button
                                    key={id}
                                    type="button"
                                    className={tierFilter === id ? "is-active" : ""}
                                    aria-pressed={tierFilter === id}
                                    onClick={() => setTierFilter(id)}
                                  >
                                    {label}
                                  </button>
                                ))}
                              </div>
                            </div>

                            <h3 className="equip-filter-label">Loại boost</h3>
                            <EquipmentChoices label="Loại boost"
                              options={allCategories.map((id) => ({ id, title: id }))}
                              selected={catFilter} onSelect={setCatFilter} />

                            <h3 className="equip-filter-label">Loại trang bị</h3>
                            <EquipmentChoices label="Loại trang bị" options={slots}
                              selected={slot?.id ?? ""} onSelect={setSlot} />
                            <p className="codex-result-count" role="status">
                              {filteredCatalog.length} kết quả · {catFilter} {slot && "· " + slot.title}
                            </p>

                            {filteredCatalog.length === 0 ? (
                              <div className="equip-empty">
                                <p>Không tìm thấy trang bị phù hợp.</p>
                                <button type="button" onClick={clearFilters}>Xóa bộ lọc</button>
                              </div>
                            ) : (
                              <GearResults key={JSON.stringify([catFilter, slot?.id, tierFilter, query])}
                                items={catFilter === "All DMG" || catFilter === "All Tagged"
                                  ? [...filteredCatalog].sort((a, b) =>
                                      (catFilter === "All DMG"
                                        ? (b.allDamage ?? 0) - (a.allDamage ?? 0)
                                        : (b.allTagged ?? 0) - (a.allTagged ?? 0)) || a.name.localeCompare(b.name, "en"))
                                  : filteredCatalog} />
                            )}
                            <details className="equip-source">
                              <summary>Nguồn tra cứu trang bị</summary>
                              <a href="https://aqwwiki.wikidot.com/boosted-items-sorted-by-boost" target="_blank" rel="noreferrer">AQW Wiki · Boosted Items Sorted By Boost</a>
                              <MarkdownBlocks markdown={data.listSection.markdown} />
                              {data.listSection.sheetUrl && (
                                <a href={data.listSection.sheetUrl} target="_blank" rel="noreferrer">
                                  Mở Google Sheet <ExternalLink size={15} aria-hidden="true" />
                                </a>
                              )}
                            </details>
                          </section>
                        </div>
                      )}

                      {id === "best-sets" && (
                        <EquipmentReadingPane sections={data.bestSets} items={data.boostedItems} />
                      )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </>
      )}

      <p className="equip-art-credit">
        Hình trang bị trong game © Artix Entertainment LLC · <a href="/images/aqw/CREDITS.md">Nguồn ảnh AQW</a>
      </p>
      <aside className="equip-related" aria-label="Vật phẩm bổ trợ">
        <h2>Vật phẩm bổ trợ</h2>
        <a href="/huong-dan?tab=minigames-badges#useful-potions">
          <FlaskConical size={17} aria-hidden="true" /> Useful Potions
          <ArrowRight size={15} aria-hidden="true" />
        </a>
        <a href="/huong-dan?tab=minigames-badges#useful-scrolls">
          <ScrollText size={17} aria-hidden="true" /> Useful Scrolls
          <ArrowRight size={15} aria-hidden="true" />
        </a>
      </aside>
    </main>
  );
}
