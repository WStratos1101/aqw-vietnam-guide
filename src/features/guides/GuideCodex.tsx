import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, ExternalLink, Search } from "lucide-react";
import { MarkdownBlocks } from "./MarkdownBlocks";
import "./guide-codex.css";

interface AcronymCategory {
  id: string;
  title: string;
  rows: { term: string; meaning: string }[];
}

interface GuideSection {
  id: string;
  title: string;
  markdown: string;
}

interface ReputationEntry {
  id: string;
  name: string;
  wikiUrl: string | null;
  isMemberOnly: boolean;
  isSeasonal: boolean;
  usesSummary: string;
  markdown: string;
}

interface GuideGroup {
  id: string;
  label: string;
  description: string;
  acronyms?: AcronymCategory[];
  sections: GuideSection[];
  reputationGuide?: {
    id: string;
    title: string;
    introMarkdown: string;
    noteMarkdown: string;
    reputations: ReputationEntry[];
  };
}

interface GuideCodexData {
  title: string;
  groups: GuideGroup[];
}

function foldVietnamese(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase();
}

export function GuideCodex() {
  const [data, setData] = useState<GuideCodexData | null>(null);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState<string>(() => {
    if (typeof window === "undefined") return "acronyms-commands-settings";
    const tab = new URLSearchParams(window.location.search).get("tab");
    if (tab) return tab;
    const hash = window.location.hash.slice(1);
    if (hash === "useful-potions" || hash === "useful-scrolls") {
      return "minigames-badges";
    }
    return "acronyms-commands-settings";
  });

  const [acronymQuery, setAcronymQuery] = useState("");
  const [acronymCat, setAcronymCat] = useState("all");
  const [repQuery, setRepQuery] = useState("");
  const [repFilter, setRepFilter] = useState<"all" | "non-mem" | "member" | "seasonal">("all");

  useEffect(() => {
    const controller = new AbortController();
    fetch("/content/guides-codex/huong-dan.json", { signal: controller.signal })
      .then((r) => {
        const ct = r.headers.get("content-type") || "";
        if (!r.ok || !ct.includes("application/json")) {
          throw Error("Không tải được dữ liệu Hướng dẫn.");
        }
        return r.json();
      })
      .then((json: GuideCodexData) => {
        setData(json);
        setError("");
      })
      .catch((e) => {
        if (e.name !== "AbortError") {
          setError(
            e instanceof SyntaxError
              ? "Không tải được dữ liệu Hướng dẫn."
              : e.message || "Không tải được dữ liệu Hướng dẫn.",
          );
        }
      });
    return () => controller.abort();
  }, []);

  // Scroll to hash anchor (e.g., #useful-potions or #useful-scrolls) once loaded
  useEffect(() => {
    if (!data || typeof window === "undefined") return;
    const hash = window.location.hash.slice(1);
    if (!hash) return;
    let timer = 0;
    const raf = window.requestAnimationFrame(() => {
      timer = window.setTimeout(() => {
        const target = document.getElementById(hash);
        if (target) target.scrollIntoView({ behavior: "auto", block: "start" });
      }, 160);
    });
    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(timer);
    };
  }, [data, activeTab]);

  const currentGroup = useMemo(() => {
    if (!data) return null;
    return data.groups.find((g) => g.id === activeTab) || data.groups[0];
  }, [data, activeTab]);

  const filteredAcronyms = useMemo(() => {
    const categories = currentGroup?.acronyms || [];
    const q = foldVietnamese(acronymQuery.trim());
    return categories
      .filter((cat) => acronymCat === "all" || cat.id === acronymCat)
      .map((cat) => ({
        ...cat,
        rows: q
          ? cat.rows.filter(
              (r) =>
                foldVietnamese(r.term).includes(q) ||
                foldVietnamese(r.meaning).includes(q),
            )
          : cat.rows,
      }))
      .filter((cat) => cat.rows.length > 0);
  }, [currentGroup, acronymQuery, acronymCat]);

  const filteredReps = useMemo(() => {
    const reps = currentGroup?.reputationGuide?.reputations || [];
    const q = foldVietnamese(repQuery.trim());
    return reps.filter((rep) => {
      if (repFilter === "member" && !rep.isMemberOnly) return false;
      if (repFilter === "non-mem" && rep.isMemberOnly) return false;
      if (repFilter === "seasonal" && !rep.isSeasonal) return false;
      if (!q) return true;
      return (
        foldVietnamese(rep.name).includes(q) ||
        foldVietnamese(rep.usesSummary).includes(q) ||
        foldVietnamese(rep.markdown).includes(q)
      );
    });
  }, [currentGroup, repQuery, repFilter]);

  const selectTab = (tabId: string) => {
    setActiveTab(tabId);
    try {
      const url = new URL(window.location.href);
      url.searchParams.set("tab", tabId);
      url.hash = "";
      window.history.replaceState(null, "", url.pathname + url.search);
    } catch {
      // Ignore history errors
    }
  };

  return (
    <main id="main" className="guide-codex codex-shell">
      <div className="codex-top-bar">
        <a href="/" className="codex-back-link">
          <ArrowLeft size={16} aria-hidden="true" />
          <span>Quay lại</span>
        </a>
        <a href="/trang-bi" className="codex-cross-link">
          <span>Xem Trang bị &amp; Boosted Items</span>
          <ArrowRight size={15} aria-hidden="true" />
        </a>
      </div>

      <header className="guide-codex-intro">
        <p className="codex-eyebrow">AQW VIETNAM GUIDE · GENERAL CODEX</p>
        <h1 className="codex-heading">Guide Codex</h1>
        <p className="aqwvn-page-quip">
          Cẩm nang tổng hợp từ Guild AQW Vietnam Collector: thuật ngữ, lệnh game, lộ trình cày Level / Gold / Reputation, chế tạo Potions &amp; Scrolls, cùng hướng dẫn Membership, ACs và IoDA.
        </p>
      </header>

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
          <p>Đang tải cẩm nang Hướng dẫn…</p>
        </div>
      )}

      {data && currentGroup && (
        <>
          <nav className="codex-tabs" role="tablist" aria-label="Nhóm hướng dẫn">
            {data.groups.map((group) => (
              <button
                key={group.id}
                type="button"
                role="tab"
                aria-selected={currentGroup.id === group.id}
                className={`codex-tab-btn ${currentGroup.id === group.id ? "is-active" : ""}`}
                onClick={() => selectTab(group.id)}
              >
                {group.label}
              </button>
            ))}
          </nav>

          <section className="codex-group-panel" role="tabpanel" aria-label={currentGroup.label}>
            <p className="codex-group-desc">{currentGroup.description}</p>

            {/* Quick Section Jump Links */}
            <div className="codex-jump-bar" aria-label="Mục trong phần này">
              {currentGroup.acronyms && (
                <a href="#acronyms-section" className="codex-jump-chip">
                  Từ điển viết tắt
                </a>
              )}
              {currentGroup.sections.map((sec) => (
                <a key={sec.id} href={`#${sec.id}`} className="codex-jump-chip">
                  {sec.title}
                </a>
              ))}
              {currentGroup.reputationGuide && (
                <a href="#reputation-guide" className="codex-jump-chip">
                  Tra cứu Reputation ({currentGroup.reputationGuide.reputations.length})
                </a>
              )}
              {currentGroup.id === "minigames-badges" && (
                <>
                  <a href="#useful-potions" className="codex-jump-chip codex-jump-highlight">
                    Useful Potions
                  </a>
                  <a href="#useful-scrolls" className="codex-jump-chip codex-jump-highlight">
                    Useful Scrolls
                  </a>
                </>
              )}
            </div>

            {/* Tab 1 Acronyms with live filter */}
            {currentGroup.acronyms && (
              <section id="acronyms-section" className="codex-card-section">
                <div className="codex-section-head">
                  <h2>Thuật ngữ &amp; Viết tắt (Acronyms)</h2>
                </div>

                <div className="codex-filter-bar">
                  <label className="codex-search-box">
                    <Search size={16} aria-hidden="true" />
                    <input
                      type="search"
                      value={acronymQuery}
                      onChange={(e) => setAcronymQuery(e.target.value)}
                      placeholder="Tìm thuật ngữ (vd: LR, NSoD, DoT, LoO, AFDL)…"
                      aria-label="Tìm kiếm thuật ngữ viết tắt"
                    />
                  </label>
                  <div className="codex-chip-group" role="group" aria-label="Nhóm thuật ngữ">
                    <button
                      type="button"
                      className={acronymCat === "all" ? "is-active" : ""}
                      onClick={() => setAcronymCat("all")}
                    >
                      Tất cả
                    </button>
                    {currentGroup.acronyms.map((cat) => (
                      <button
                        key={cat.id}
                        type="button"
                        className={acronymCat === cat.id ? "is-active" : ""}
                        onClick={() => setAcronymCat(cat.id)}
                      >
                        {cat.title}
                      </button>
                    ))}
                  </div>
                </div>

                {filteredAcronyms.length === 0 ? (
                  <p className="codex-empty-note">Không tìm thấy thuật ngữ phù hợp.</p>
                ) : (
                  <div className="codex-acronym-grid">
                    {filteredAcronyms.map((cat) => (
                      <div key={cat.id} className="codex-acronym-card">
                        <h3>
                          {cat.title} <span>({cat.rows.length})</span>
                        </h3>
                        <div className="codex-table-wrap">
                          <table className="codex-md-table">
                            <thead>
                              <tr>
                                <th>Viết tắt</th>
                                <th>Ý nghĩa</th>
                              </tr>
                            </thead>
                            <tbody>
                              {cat.rows.map((row, idx) => (
                                <tr key={`${cat.id}-${idx}`}>
                                  <td className="codex-term-cell">{row.term}</td>
                                  <td>{row.meaning}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            )}

            {/* Main Sections */}
            {currentGroup.sections.map((sec) => (
              <section key={sec.id} id={sec.id} className="codex-card-section">
                <div className="codex-section-head">
                  <h2>{sec.title}</h2>
                </div>
                <MarkdownBlocks markdown={sec.markdown} />
              </section>
            ))}

            {/* Tab 2: Searchable Reputations */}
            {currentGroup.reputationGuide && (
              <section id="reputation-guide" className="codex-card-section">
                <div className="codex-section-head">
                  <h2>{currentGroup.reputationGuide.title}</h2>
                </div>

                <MarkdownBlocks markdown={currentGroup.reputationGuide.introMarkdown} />
                {currentGroup.reputationGuide.noteMarkdown && (
                  <div className="codex-callout">
                    <MarkdownBlocks markdown={currentGroup.reputationGuide.noteMarkdown} />
                  </div>
                )}

                <div className="codex-filter-bar codex-rep-toolbar">
                  <label className="codex-search-box">
                    <Search size={16} aria-hidden="true" />
                    <input
                      type="search"
                      value={repQuery}
                      onChange={(e) => setRepQuery(e.target.value)}
                      placeholder="Tìm nhanh Reputation (vd: Arcangrove, DoomWood, Yokai, Alchemy)…"
                      aria-label="Tìm kiếm Reputation"
                    />
                  </label>
                  <div className="codex-chip-group" role="group" aria-label="Lọc Reputation">
                    {(
                      [
                        ["all", `Tất cả (${currentGroup.reputationGuide.reputations.length})`],
                        ["non-mem", "Non-Member"],
                        ["member", "Yêu cầu Member"],
                        ["seasonal", "Seasonal"],
                      ] as const
                    ).map(([id, label]) => (
                      <button
                        key={id}
                        type="button"
                        className={repFilter === id ? "is-active" : ""}
                        onClick={() => setRepFilter(id)}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>

                <p className="codex-result-count">
                  Đang hiển thị {filteredReps.length} / {currentGroup.reputationGuide.reputations.length} Reputation
                </p>

                {filteredReps.length === 0 ? (
                  <p className="codex-empty-note">Không tìm thấy Reputation phù hợp.</p>
                ) : (
                  <div className="codex-rep-list">
                    {filteredReps.map((rep) => (
                      <details
                        key={rep.id}
                        className="codex-rep-item"
                        open={Boolean(repQuery.trim()) && filteredReps.length <= 5}
                      >
                        <summary className="codex-rep-summary">
                          <span className="codex-rep-title">
                            <strong>{rep.name}</strong>
                            {rep.isMemberOnly && <span className="codex-pill-mem">Member</span>}
                            {rep.isSeasonal && <span className="codex-pill-seasonal">Seasonal</span>}
                          </span>
                          {rep.usesSummary && (
                            <span className="codex-rep-uses">{rep.usesSummary}</span>
                          )}
                        </summary>
                        <div className="codex-rep-body">
                          {rep.wikiUrl && (
                            <p className="codex-rep-wiki">
                              <a href={rep.wikiUrl} target="_blank" rel="noreferrer">
                                Mở trang Wiki Faction ({rep.name})
                                <ExternalLink size={13} aria-hidden="true" />
                              </a>
                            </p>
                          )}
                          <MarkdownBlocks markdown={rep.markdown} />
                        </div>
                      </details>
                    ))}
                  </div>
                )}
              </section>
            )}
          </section>
        </>
      )}
    </main>
  );
}
