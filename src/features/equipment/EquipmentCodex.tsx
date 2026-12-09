import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, ExternalLink, FlaskConical, ScrollText, Search } from "lucide-react";
import { MarkdownBlocks } from "../guides/MarkdownBlocks";
import "../guides/guide-codex.css";
import "./equipment-codex.css";

interface EquipmentSection {
  id: string;
  title: string;
  markdown: string;
}

interface StarterItem {
  id: string;
  name: string;
  wikiUrl: string | null;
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
  id: string;
  name: string;
  aliases?: string[];
  wikiUrl: string | null;
  boostText: string;
  categories: string[];
  tier: "Starter" | "Endgame";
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

type EquipTab = "mechanics" | "starter" | "catalog" | "best-sets";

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
  const [activeTab, setActiveTab] = useState<EquipTab>("mechanics");
  const [query, setQuery] = useState("");
  const [catFilter, setCatFilter] = useState("all");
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

  const filteredCatalog = useMemo(() => {
    if (!data) return [];
    const q = foldVietnamese(query.trim());
    return data.boostedItems.filter((item) => {
      if (tierFilter !== "all" && item.tier !== tierFilter) return false;
      if (catFilter !== "all" && !item.categories.includes(catFilter)) return false;
      if (!q) return true;
      return (
        foldVietnamese(item.name).includes(q) ||
        (item.aliases || []).some((a) => foldVietnamese(a).includes(q)) ||
        foldVietnamese(item.boostText).includes(q) ||
        foldVietnamese(item.howToGetMarkdown).includes(q)
      );
    });
  }, [data, query, catFilter, tierFilter]);

  return (
    <main id="main" className="equipment-codex codex-shell">
      <div className="codex-top-bar">
        <a href="/" className="codex-back-link">
          <ArrowLeft size={16} aria-hidden="true" />
          <span>Quay lại</span>
        </a>
        <div className="equip-top-links">
          <a href="/farm" className="codex-cross-link">
            <span>Farm Codex</span>
            <ArrowRight size={15} aria-hidden="true" />
          </a>
          <a href="/huong-dan" className="codex-cross-link">
            <span>Guide Codex</span>
            <ArrowRight size={15} aria-hidden="true" />
          </a>
        </div>
      </div>

      <header className="guide-codex-intro">
        <p className="codex-eyebrow">AQW VIETNAM GUIDE · BOOSTED ITEMS</p>
        <h1 className="codex-heading">Equipment Codex</h1>
        <p className="aqwvn-page-quip">
          Cơ chế Weapon Range (Unstable / Stable / Static), quy tắc Stack Boosted Items, danh sách trang bị tăng chỉ số cho người mới lẫn Endgame và bộ Best Boosted Set theo từng hệ quái.
        </p>
      </header>

      {/* Cross-link cards for Useful Potions & Scrolls from Hướng dẫn */}
      <section className="equip-consumables-banner" aria-label="Liên kết thuốc và cuộn phép hữu dụng">
        <div className="equip-banner-copy">
          <p className="equip-banner-eyebrow">Bổ trợ chiến đấu từ mục Hướng dẫn</p>
          <h2>Useful Potions &amp; Useful Scrolls</h2>
          <p>
            Tra cứu nhanh danh sách thuốc (Potions / Tonics / Elixirs từ Alchemy) và cuộn phép (Scroll of Enrage, Decay, Bane…) phục vụ cày Endgame và đánh Ultra Boss.
          </p>
        </div>
        <div className="equip-banner-actions">
          <a
            href="/huong-dan?tab=minigames-badges#useful-potions"
            className="equip-banner-btn"
          >
            <FlaskConical size={16} aria-hidden="true" />
            <span>Useful Potions (Alchemy)</span>
            <ArrowRight size={15} aria-hidden="true" />
          </a>
          <a
            href="/huong-dan?tab=minigames-badges#useful-scrolls"
            className="equip-banner-btn"
          >
            <ScrollText size={16} aria-hidden="true" />
            <span>Useful Scrolls (SpellCrafting)</span>
            <ArrowRight size={15} aria-hidden="true" />
          </a>
        </div>
      </section>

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
          <nav className="codex-tabs" role="tablist" aria-label="Mục Trang bị">
            {(
              [
                ["mechanics", "Cơ chế & Stack Rule"],
                ["starter", "Starter Boosted Items"],
                ["catalog", `List all Boosted Items (${data.boostedItems.length})`],
                ["best-sets", "Best Boosted Set"],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={activeTab === id}
                className={`codex-tab-btn ${activeTab === id ? "is-active" : ""}`}
                onClick={() => setActiveTab(id)}
              >
                {label}
              </button>
            ))}
          </nav>

          {/* TAB 1: Mechanics & Stack Rule */}
          {activeTab === "mechanics" && (
            <div className="codex-group-panel" role="tabpanel">
              <div className="codex-jump-bar">
                {data.mechanics.map((sec) => (
                  <a key={sec.id} href={`#${sec.id}`} className="codex-jump-chip">
                    {sec.title}
                  </a>
                ))}
              </div>
              {data.mechanics.map((sec) => (
                <section key={sec.id} id={sec.id} className="codex-card-section">
                  <div className="codex-section-head">
                    <h2>{sec.title}</h2>
                  </div>
                  <MarkdownBlocks markdown={sec.markdown} />
                </section>
              ))}
            </div>
          )}

          {/* TAB 2: Starter Boosted Items */}
          {activeTab === "starter" && (
            <div className="codex-group-panel" role="tabpanel">
              {data.starterSection.introNote && (
                <div className="codex-callout">
                  <MarkdownBlocks markdown={data.starterSection.introNote} />
                </div>
              )}
              {data.starterSection.groups.map((grp) => (
                <section key={grp.id} className="codex-card-section">
                  <div className="codex-section-head">
                    <h2>Nhóm {grp.category}</h2>
                  </div>
                  <div className="equip-starter-list">
                    {grp.items.map((item) => (
                      <article key={item.id} className="equip-item-card">
                        <div className="equip-item-head">
                          <h3>
                            {item.wikiUrl ? (
                              <a href={item.wikiUrl} target="_blank" rel="noreferrer">
                                {item.name}
                                <ExternalLink size={14} aria-hidden="true" />
                              </a>
                            ) : (
                              item.name
                            )}
                          </h3>
                          {item.boostText && (
                            <span className="equip-boost-badge">{item.boostText}</span>
                          )}
                        </div>
                        <MarkdownBlocks markdown={item.howToGetMarkdown} />
                      </article>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          )}

          {/* TAB 3: List all Boosted Items */}
          {activeTab === "catalog" && (
            <div className="codex-group-panel" role="tabpanel">
              <section className="codex-card-section">
                <div className="codex-section-head">
                  <h2>Bảng tra cứu tổng hợp Boosted Items</h2>
                </div>
                <MarkdownBlocks markdown={data.listSection.markdown} />
                {data.listSection.sheetUrl && (
                  <p className="equip-sheet-cta-wrap">
                    <a
                      href={data.listSection.sheetUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="equip-banner-btn"
                    >
                      <span>Mở Google Sheet đầy đủ (List all Boosted Items)</span>
                      <ExternalLink size={15} aria-hidden="true" />
                    </a>
                  </p>
                )}
              </section>

              <section className="codex-card-section">
                <div className="codex-section-head">
                  <h2>Lọc nhanh các trang bị Boost nổi bật trong Guide</h2>
                </div>

                <div className="codex-filter-bar">
                  <label className="codex-search-box">
                    <Search size={16} aria-hidden="true" />
                    <input
                      type="search"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="Tìm tên trang bị hoặc chỉ số boost (vd: NSoD, BLoD, Cape of Awe, +75%)…"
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
                        onClick={() => setTierFilter(id)}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="codex-chip-group equip-cat-filters" role="group" aria-label="Lọc loại boost">
                  <button
                    type="button"
                    className={catFilter === "all" ? "is-active" : ""}
                    onClick={() => setCatFilter("all")}
                  >
                    Tất cả loại
                  </button>
                  {allCategories.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      className={catFilter === cat ? "is-active" : ""}
                      onClick={() => setCatFilter(cat)}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                <p className="codex-result-count">
                  Đang hiển thị {filteredCatalog.length} / {data.boostedItems.length} trang bị
                </p>

                {filteredCatalog.length === 0 ? (
                  <p className="codex-empty-note">Không tìm thấy trang bị phù hợp.</p>
                ) : (
                  <div className="equip-catalog-grid">
                    {filteredCatalog.map((item) => (
                      <article key={item.id} className="equip-item-card">
                        <div className="equip-item-head">
                          <h3>
                            {item.wikiUrl ? (
                              <a href={item.wikiUrl} target="_blank" rel="noreferrer">
                                {item.name}
                                <ExternalLink size={14} aria-hidden="true" />
                              </a>
                            ) : (
                              item.name
                            )}
                          </h3>
                          <span className="equip-tier-tag">{item.tier}</span>
                        </div>
                        {item.boostText && (
                          <p className="equip-boost-line">{item.boostText}</p>
                        )}
                        <div className="equip-tags-row">
                          {item.categories.map((c) => (
                            <span key={c} className="equip-cat-pill">
                              {c}
                            </span>
                          ))}
                        </div>
                        <MarkdownBlocks markdown={item.howToGetMarkdown} />
                      </article>
                    ))}
                  </div>
                )}
              </section>
            </div>
          )}

          {/* TAB 4: Best Boosted Set */}
          {activeTab === "best-sets" && (
            <div className="codex-group-panel" role="tabpanel">
              <div className="codex-jump-bar">
                {data.bestSets.map((set) => (
                  <a key={set.id} href={`#${set.id}`} className="codex-jump-chip">
                    {set.title}
                  </a>
                ))}
              </div>
              {data.bestSets.map((set) => (
                <section key={set.id} id={set.id} className="codex-card-section">
                  <div className="codex-section-head">
                    <h2>{set.title}</h2>
                  </div>
                  <MarkdownBlocks markdown={set.markdown} />
                </section>
              ))}
            </div>
          )}
        </>
      )}
    </main>
  );
}
