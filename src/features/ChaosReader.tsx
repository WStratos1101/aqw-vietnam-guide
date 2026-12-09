import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import {
  ArrowLeft,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Clock,
  List,
  Minus,
  Plus,
  SlidersHorizontal,
  X,
} from "lucide-react";
import type { Entry, RichBlock } from "../types/content";
import {
  APPROVED_CHAOS_CHAPTER_IDS,
  getStoryCover,
} from "../content/story-covers";
import { BookmarkButton } from "./Interactions";
import { RichContent } from "./RichContent";
import "../styles/chaos-reader.css";
import "../styles/saga-detail.css";

type Section = Entry["sections"][number];
type ReaderTheme = "light" | "sepia" | "chaos";
type LineHeightOption = 1.7 | 1.8 | 1.95;
type ViewMode = "saga" | "reader";

interface ChapterGroup {
  id: string;
  title: string;
  blocks: RichBlock[];
  wordCount: number;
}

interface ReaderPrefs {
  fontSize: number;
  lineHeight: LineHeightOption;
  theme: ReaderTheme;
}

const PREFS_KEY = "aqw-wn-reader-prefs-v1";
const LAST_READ_KEY = "aqw-chaos-last-read-v1";
const MIN_FONT = 15;
const MAX_FONT = 23;

const CHAOS_SUMMARY =
  "Từ biến cố Dreadhaven và ngày sụp đổ của Sepulchure tại đại sảnh Swordhaven, Drakath mở ra kỷ nguyên Age of Chaos với mười ba Chaos Lord rải khắp Lore. Hero buộc phải đi qua thỏa ước mong manh giữa Swordhaven và Shadowfall, lần theo từng chiến tuyến từ Mobius đến Mount DoomSkull để chặn âm mưu giải thoát Queen of All Monsters.";

function getDefaultTheme(): ReaderTheme {
  if (typeof document !== "undefined") {
    return document.documentElement.getAttribute("data-theme") === "dark"
      ? "chaos"
      : "light";
  }
  return "light";
}

function loadPrefs(): ReaderPrefs {
  const fallback: ReaderPrefs = {
    fontSize: 18,
    lineHeight: 1.8,
    theme: getDefaultTheme(),
  };
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(PREFS_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<ReaderPrefs>;
    const fontSize =
      typeof parsed.fontSize === "number"
        ? Math.min(MAX_FONT, Math.max(MIN_FONT, parsed.fontSize))
        : fallback.fontSize;
    const lineHeight: LineHeightOption =
      parsed.lineHeight === 1.7 ||
      parsed.lineHeight === 1.8 ||
      parsed.lineHeight === 1.95
        ? parsed.lineHeight
        : fallback.lineHeight;
    const theme: ReaderTheme =
      parsed.theme === "light" ||
      parsed.theme === "sepia" ||
      parsed.theme === "chaos"
        ? parsed.theme
        : fallback.theme;
    return { fontSize, lineHeight, theme };
  } catch {
    return fallback;
  }
}

function loadLastReadId(): string | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage.getItem(LAST_READ_KEY);
  } catch {
    return null;
  }
}

function countWords(blocks: RichBlock[]): number {
  let count = 0;
  for (const b of blocks) {
    if (b.type === "table") continue;
    const text = b.runs
      .map((r) => r.text)
      .join(" ")
      .trim();
    if (text) count += text.split(/\s+/).length;
  }
  return count;
}

function groupApprovedChapters(blocks: RichBlock[]): ChapterGroup[] {
  const chapters: ChapterGroup[] = [];
  let current: ChapterGroup | null = null;

  for (const block of blocks) {
    if (block.id === "pilot-about") continue;
    if (block.type === "heading" && block.level === 3) {
      const title = block.runs
        .map((r) => r.text)
        .join("")
        .trim();
      current = { id: block.id, title, blocks: [], wordCount: 0 };
      chapters.push(current);
      continue;
    }
    if (current) {
      current.blocks.push(block);
    }
  }

  return chapters
    .filter((ch) => APPROVED_CHAOS_CHAPTER_IDS.has(ch.id))
    .map((ch) => ({ ...ch, wordCount: countWords(ch.blocks) }));
}

function findChapterIndexForId(
  chapters: ChapterGroup[],
  targetId: string,
): number {
  if (!targetId) return -1;
  return chapters.findIndex(
    (ch) => ch.id === targetId || ch.blocks.some((b) => b.id === targetId),
  );
}

function resolveInitialLocation(chapters: ChapterGroup[]): {
  mode: ViewMode;
  chapterIndex: number;
  tab: "about" | "toc";
} {
  if (typeof window === "undefined") {
    return { mode: "saga", chapterIndex: 0, tab: "about" };
  }
  const params = new URLSearchParams(window.location.search);
  const readParam = params.get("read") ?? "";
  const tabParam = params.get("tab");
  const hashId = window.location.hash.slice(1);

  if (readParam) {
    const idx = findChapterIndexForId(chapters, readParam);
    return { mode: "reader", chapterIndex: idx >= 0 ? idx : 0, tab: "toc" };
  }
  if (hashId && hashId !== "muc-chinh") {
    const idx = findChapterIndexForId(chapters, hashId);
    if (idx >= 0) {
      return { mode: "reader", chapterIndex: idx, tab: "toc" };
    }
  }
  return {
    mode: "saga",
    chapterIndex: 0,
    tab: tabParam === "toc" || hashId === "muc-chinh" ? "toc" : "about",
  };
}

export function ChaosReader({
  literary,
}: {
  literary: Section;
  reference?: Section;
  archive?: Section[];
  children?: ReactNode;
  legacy?: { href: string }[];
}) {
  const chapters = useMemo(
    () => groupApprovedChapters(literary.blocks ?? []),
    [literary.blocks],
  );

  const initial = useMemo(() => resolveInitialLocation(chapters), [chapters]);

  const [viewMode, setViewMode] = useState<ViewMode>(initial.mode);
  const [activeTab, setActiveTab] = useState<"about" | "toc">(initial.tab);
  const [activeIndex, setActiveIndex] = useState<number>(initial.chapterIndex);
  const [lastReadId, setLastReadId] = useState<string | null>(loadLastReadId);

  const [prefs, setPrefs] = useState<ReaderPrefs>(loadPrefs);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  const proseRef = useRef<HTMLElement>(null);
  const readerTopRef = useRef<HTMLDivElement>(null);

  const activeChapter = chapters[activeIndex] ?? chapters[0];
  const prevChapter = activeIndex > 0 ? chapters[activeIndex - 1] : null;
  const nextChapter =
    activeIndex < chapters.length - 1 ? chapters[activeIndex + 1] : null;

  const sagaCover = getStoryCover("the-13-lords-of-chaos-saga");
  const lastReadIndex = useMemo(
    () => (lastReadId ? findChapterIndexForId(chapters, lastReadId) : -1),
    [chapters, lastReadId],
  );
  const lastReadChapter =
    lastReadIndex >= 0 ? chapters[lastReadIndex] : undefined;

  useEffect(() => {
    try {
      window.localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
    } catch {
      // Ignore storage quota errors
    }
  }, [prefs]);

  useEffect(() => {
    if (viewMode === "reader" && activeChapter) {
      setLastReadId(activeChapter.id);
      try {
        window.localStorage.setItem(LAST_READ_KEY, activeChapter.id);
      } catch {
        // Ignore storage quota errors
      }
    }
  }, [viewMode, activeChapter]);

  useEffect(() => {
    const syncLocation = () => {
      const resolved = resolveInitialLocation(chapters);
      setViewMode(resolved.mode);
      setActiveTab(resolved.tab);
      if (resolved.mode === "reader") {
        setActiveIndex(resolved.chapterIndex);
      }
    };
    window.addEventListener("popstate", syncLocation);
    window.addEventListener("hashchange", syncLocation);
    return () => {
      window.removeEventListener("popstate", syncLocation);
      window.removeEventListener("hashchange", syncLocation);
    };
  }, [chapters]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDrawerOpen(false);
        setSettingsOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (viewMode !== "reader") {
      setProgress(0);
      return;
    }
    const updateProgress = () => {
      const el = proseRef.current;
      if (!el) {
        setProgress(0);
        return;
      }
      const rect = el.getBoundingClientRect();
      const total = Math.max(1, el.offsetHeight - window.innerHeight * 0.65);
      const scrolled = Math.max(0, -rect.top + 80);
      const pct = Math.min(100, Math.max(0, (scrolled / total) * 100));
      setProgress(pct);
    };
    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, [viewMode, activeIndex, prefs.fontSize, prefs.lineHeight]);

  const openChapter = (index: number) => {
    const target = chapters[index];
    if (!target) return;
    setActiveIndex(index);
    setViewMode("reader");
    setDrawerOpen(false);
    setSettingsOpen(false);
    try {
      const nextUrl = `${window.location.pathname}?read=${encodeURIComponent(target.id)}`;
      window.history.pushState(null, "", nextUrl);
    } catch {
      // Ignore history errors
    }
    requestAnimationFrame(() => {
      const topEl = readerTopRef.current;
      if (topEl) {
        const y = topEl.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });
  };

  const backToSagaDetail = () => {
    setViewMode("saga");
    setDrawerOpen(false);
    setSettingsOpen(false);
    try {
      window.history.pushState(null, "", window.location.pathname);
    } catch {
      // Ignore history errors
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const adjustFontSize = (delta: number) => {
    setPrefs((prev) => ({
      ...prev,
      fontSize: Math.min(MAX_FONT, Math.max(MIN_FONT, prev.fontSize + delta)),
    }));
  };

  const estimatedMinutes = activeChapter
    ? Math.max(1, Math.round(activeChapter.wordCount / 220))
    : 1;

  // =========================================================================
  // VIEW 1: SAGA DETAIL PAGE
  // =========================================================================
  if (viewMode === "saga") {
    const totalWords = chapters.reduce((acc, ch) => acc + ch.wordCount, 0);
    const totalMinutes = Math.max(1, Math.round(totalWords / 220));
    const latestChapterIndex = chapters.length > 0 ? chapters.length - 1 : -1;
    const latestChapterLabel =
      latestChapterIndex >= 0
        ? chapters[latestChapterIndex].title.split(":")[0].trim()
        : "";

    return (
      <main id="main" className="saga-detail">
        <a href="/cot-truyen" className="saga-detail-back">
          <ArrowLeft size={16} aria-hidden="true" />
          <span>Quay lại</span>
        </a>

        <section
          className="saga-hero"
          aria-label={`Thông tin ${literary.title}`}
        >
          <div className="saga-hero-cover saga-cover-placeholder">
            <span className="saga-placeholder-label">Cập nhật sau</span>
          </div>

          <div className="saga-hero-info">
            <p className="saga-hero-kicker">
              {sagaCover.tagline ?? sagaCover.status}
            </p>
            <h1>{literary.title}</h1>

            <div className="saga-hero-stats">
              <span>
                <BookOpen size={15} aria-hidden="true" />
                {chapters.length} chương
              </span>
              <span>
                <Clock size={15} aria-hidden="true" />
                Khoảng {totalMinutes} phút đọc
              </span>
              <span>{sagaCover.status}</span>
            </div>

            <div className="saga-hero-actions">
              {chapters.length > 0 && (
                <button
                  type="button"
                  className="saga-btn-primary"
                  onClick={() => openChapter(0)}
                >
                  <BookOpen size={16} aria-hidden="true" />
                  <span>Đọc từ đầu</span>
                </button>
              )}

              {lastReadChapter ? (
                <button
                  type="button"
                  className="saga-btn-secondary"
                  onClick={() => openChapter(lastReadIndex)}
                >
                  <span>Đọc tiếp · {lastReadChapter.title}</span>
                </button>
              ) : (
                latestChapterIndex >= 0 && (
                  <button
                    type="button"
                    className="saga-btn-secondary"
                    onClick={() => openChapter(latestChapterIndex)}
                  >
                    <span>Đọc {latestChapterLabel} (Mới nhất)</span>
                  </button>
                )
              )}

              <BookmarkButton id="/cot-truyen/the-13-lords-of-chaos-saga" />
            </div>
          </div>
        </section>

        <div className="saga-tabs-nav" role="tablist" aria-label="Thông tin Saga">
          <button
            type="button"
            role="tab"
            id="saga-tab-about"
            aria-selected={activeTab === "about"}
            aria-controls="saga-panel-about"
            className="saga-tab-btn"
            onClick={() => setActiveTab("about")}
          >
            Thông tin truyện
          </button>
          <button
            type="button"
            role="tab"
            id="saga-tab-toc"
            aria-selected={activeTab === "toc"}
            aria-controls="saga-panel-toc"
            className="saga-tab-btn"
            onClick={() => setActiveTab("toc")}
          >
            <span>Mục lục</span>
            <span className="saga-tab-count">{chapters.length}</span>
          </button>
        </div>

        {activeTab === "about" ? (
          <section
            id="saga-panel-about"
            role="tabpanel"
            aria-labelledby="saga-tab-about"
            className="saga-tab-panel"
          >
            <div className="saga-about-box">
              <h2>Tóm tắt</h2>
              <p>{CHAOS_SUMMARY}</p>
            </div>
          </section>
        ) : (
          <section
            id="saga-panel-toc"
            role="tabpanel"
            aria-labelledby="saga-tab-toc"
            className="saga-tab-panel"
          >
            <ol className="saga-toc-list">
              {chapters.map((ch, idx) => {
                const mins = Math.max(1, Math.round(ch.wordCount / 220));
                const isLastRead = ch.id === lastReadId;
                return (
                  <li key={ch.id}>
                    <button
                      type="button"
                      className={`saga-toc-item ${isLastRead ? "saga-toc-item-active" : ""}`}
                      onClick={() => openChapter(idx)}
                    >
                      <span className="saga-toc-item-left">
                        <span className="saga-toc-num">
                          {String(idx).padStart(2, "0")}
                        </span>
                        <span className="saga-toc-title">{ch.title}</span>
                      </span>
                      <span className="saga-toc-meta">
                        {isLastRead ? "Đang đọc · " : ""}
                        {mins} phút
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </section>
        )}
      </main>
    );
  }

  // =========================================================================
  // VIEW 2: CHAPTER READER
  // =========================================================================
  const readerVars = {
    "--wn-font-size": `${prefs.fontSize}px`,
    "--wn-line-height": String(prefs.lineHeight),
  } as CSSProperties;

  return (
    <main
      id="main"
      className="article-page chaos-reader wn-reader"
      data-reader-theme={prefs.theme}
      style={readerVars}
    >
      <div ref={readerTopRef} id="muc-chinh" className="wn-top-anchor" />

      <div
        className="wn-bar"
        role="region"
        aria-label="Thanh điều khiển đọc truyện"
      >
        <div
          className="wn-progress"
          role="progressbar"
          aria-label="Tiến độ đọc chương"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress)}
        >
          <span
            className="wn-progress-fill"
            style={{ width: `${progress.toFixed(1)}%` }}
          />
        </div>

        <div className="wn-bar-inner">
          <div className="wn-bar-left">
            <button
              type="button"
              className="wn-btn wn-back-btn"
              onClick={backToSagaDetail}
              title={`Quay lại trang ${literary.title}`}
            >
              <ArrowLeft size={16} aria-hidden="true" />
              <span>Quay lại</span>
            </button>

            <button
              type="button"
              className="wn-btn wn-toc-btn"
              onClick={() => {
                setDrawerOpen((v) => !v);
                setSettingsOpen(false);
              }}
              aria-expanded={drawerOpen}
              aria-controls="wn-chapter-drawer"
            >
              <List size={16} aria-hidden="true" />
              <span>Mục lục</span>
            </button>

            <div className="wn-bar-titles">
              <span className="wn-bar-saga">{literary.title}</span>
              <span className="wn-bar-sep" aria-hidden="true">
                /
              </span>
              <span className="wn-bar-chapter">
                {activeChapter?.title ?? literary.title}
              </span>
            </div>
          </div>

          <div className="wn-bar-right">
            <div className="wn-quick-font" aria-label="Cỡ chữ nhanh">
              <button
                type="button"
                className="wn-icon-btn"
                onClick={() => adjustFontSize(-1)}
                disabled={prefs.fontSize <= MIN_FONT}
                aria-label="Giảm cỡ chữ"
                title="Giảm cỡ chữ"
              >
                A-
              </button>
              <button
                type="button"
                className="wn-icon-btn"
                onClick={() => adjustFontSize(1)}
                disabled={prefs.fontSize >= MAX_FONT}
                aria-label="Tăng cỡ chữ"
                title="Tăng cỡ chữ"
              >
                A+
              </button>
            </div>

            <button
              type="button"
              className="wn-btn wn-settings-btn"
              onClick={() => {
                setSettingsOpen((v) => !v);
                setDrawerOpen(false);
              }}
              aria-expanded={settingsOpen}
              aria-controls="wn-settings-panel"
            >
              <SlidersHorizontal size={15} aria-hidden="true" />
              <span>Hiển thị</span>
            </button>
          </div>
        </div>

        {settingsOpen && (
          <div
            id="wn-settings-panel"
            className="wn-settings-panel"
            role="region"
            aria-label="Tùy chỉnh hiển thị đọc truyện"
          >
            <div className="wn-setting-group">
              <span className="wn-setting-label">Cỡ chữ</span>
              <div className="wn-segmented">
                <button
                  type="button"
                  onClick={() => adjustFontSize(-1)}
                  disabled={prefs.fontSize <= MIN_FONT}
                  aria-label="Giảm cỡ chữ"
                >
                  <Minus size={14} aria-hidden="true" />
                  <span>A-</span>
                </button>
                <span className="wn-setting-value">{prefs.fontSize}px</span>
                <button
                  type="button"
                  onClick={() => adjustFontSize(1)}
                  disabled={prefs.fontSize >= MAX_FONT}
                  aria-label="Tăng cỡ chữ"
                >
                  <span>A+</span>
                  <Plus size={14} aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="wn-setting-group">
              <span className="wn-setting-label">Giãn dòng</span>
              <div
                className="wn-segmented"
                role="group"
                aria-label="Chọn độ giãn dòng"
              >
                {(
                  [
                    [1.7, "Gọn"],
                    [1.8, "Chuẩn"],
                    [1.95, "Thoáng"],
                  ] as const
                ).map(([val, label]) => (
                  <button
                    key={val}
                    type="button"
                    aria-pressed={prefs.lineHeight === val}
                    onClick={() =>
                      setPrefs((prev) => ({ ...prev, lineHeight: val }))
                    }
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="wn-setting-group">
              <span className="wn-setting-label">Nền đọc</span>
              <div
                className="wn-segmented"
                role="group"
                aria-label="Chọn nền đọc"
              >
                {(
                  [
                    ["light", "Sáng"],
                    ["sepia", "Sepia"],
                    ["chaos", "Tối Chaos"],
                  ] as const
                ).map(([mode, label]) => (
                  <button
                    key={mode}
                    type="button"
                    aria-pressed={prefs.theme === mode}
                    onClick={() =>
                      setPrefs((prev) => ({ ...prev, theme: mode }))
                    }
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {drawerOpen && (
        <div
          className="wn-drawer-backdrop"
          onClick={() => setDrawerOpen(false)}
          aria-hidden="false"
        >
          <aside
            id="wn-chapter-drawer"
            className="wn-drawer"
            aria-label="Mục lục chương truyện"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="wn-drawer-head">
              <div>
                <p className="wn-drawer-kicker">{literary.title}</p>
                <h2>Mục lục chương</h2>
              </div>
              <button
                type="button"
                className="wn-icon-btn"
                onClick={() => setDrawerOpen(false)}
                aria-label="Đóng mục lục"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <ol className="wn-chapter-list">
              {chapters.map((ch, idx) => (
                <li key={ch.id}>
                  <button
                    type="button"
                    className="wn-chapter-item"
                    aria-current={idx === activeIndex ? "true" : undefined}
                    onClick={() => openChapter(idx)}
                  >
                    <span className="wn-chapter-num">
                      {String(idx).padStart(2, "0")}
                    </span>
                    <span className="wn-chapter-name">{ch.title}</span>
                  </button>
                </li>
              ))}
            </ol>

            <div className="wn-drawer-foot">
              <button
                type="button"
                className="wn-btn"
                onClick={backToSagaDetail}
              >
                <ArrowLeft size={15} aria-hidden="true" />
                <span>Về trang chi tiết Saga</span>
              </button>
            </div>
          </aside>
        </div>
      )}

      <div className="wn-sheet">
        <header className="wn-chapter-header">
          <div className="wn-chapter-kicker">
            <BookOpen size={14} aria-hidden="true" />
            <span>{literary.title}</span>
            <span aria-hidden="true">·</span>
            <span>
              Chương {activeIndex} / {Math.max(0, chapters.length - 1)}
            </span>
          </div>

          <h1 id={activeChapter?.id ?? literary.id}>
            {activeChapter?.title ?? literary.title}
          </h1>

          <div className="wn-chapter-meta">
            <span>Khoảng {estimatedMinutes} phút đọc</span>
            <span aria-hidden="true">·</span>
            <span>{activeChapter?.wordCount.toLocaleString("vi-VN")} từ</span>
            <BookmarkButton id="/cot-truyen/the-13-lords-of-chaos-saga" />
          </div>
        </header>

        <article
          ref={proseRef}
          className="chaos-reader-prose wn-prose"
          aria-label={activeChapter?.title ?? literary.title}
          id={literary.id}
        >
          {activeChapter && (
            <RichContent blocks={activeChapter.blocks} literaryChapters />
          )}
        </article>

        <nav className="wn-pager" aria-label="Điều hướng chương">
          {prevChapter ? (
            <button
              type="button"
              className="wn-pager-btn wn-pager-prev"
              onClick={() => openChapter(activeIndex - 1)}
            >
              <ChevronLeft size={18} aria-hidden="true" />
              <span className="wn-pager-text">
                <small>Chương trước</small>
                <strong>{prevChapter.title}</strong>
              </span>
            </button>
          ) : (
            <span
              className="wn-pager-btn wn-pager-disabled"
              aria-disabled="true"
            >
              <ChevronLeft size={18} aria-hidden="true" />
              <span className="wn-pager-text">
                <small>Chương trước</small>
                <strong>Đầu truyện</strong>
              </span>
            </span>
          )}

          <button
            type="button"
            className="wn-pager-btn wn-pager-toc"
            onClick={() => {
              setDrawerOpen(true);
              setSettingsOpen(false);
            }}
          >
            <List size={16} aria-hidden="true" />
            <span>Mục lục</span>
          </button>

          {nextChapter ? (
            <button
              type="button"
              className="wn-pager-btn wn-pager-next"
              onClick={() => openChapter(activeIndex + 1)}
            >
              <span className="wn-pager-text">
                <small>Chương sau</small>
                <strong>{nextChapter.title}</strong>
              </span>
              <ChevronRight size={18} aria-hidden="true" />
            </button>
          ) : (
            <span
              className="wn-pager-btn wn-pager-disabled"
              aria-disabled="true"
            >
              <span className="wn-pager-text">
                <small>Chương sau</small>
                <strong>Hết phần hiện tại</strong>
              </span>
              <ChevronRight size={18} aria-hidden="true" />
            </span>
          )}
        </nav>
      </div>
    </main>
  );
}
