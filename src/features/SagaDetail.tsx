import { useState, type ReactNode } from "react";
import { ArrowLeft, BookOpen } from "lucide-react";
import type { Entry } from "../types/content";
import { getStoryCover } from "../content/story-covers";
import { BookmarkButton } from "./Interactions";
import { href } from "../content/data";
import "../styles/saga-detail.css";

interface StoryRecord {
  id: string;
  title: string;
  href: string;
  description?: string | null;
  chapters?: string[];
  legacy?: { href: string }[];
}

export function SagaDetail({
  entry,
  story,
}: {
  entry: Entry;
  story: StoryRecord;
  children?: ReactNode;
}) {
  const [activeTab, setActiveTab] = useState<"about" | "toc">(() => {
    if (typeof window !== "undefined") {
      const tab = new URLSearchParams(window.location.search).get("tab");
      if (tab === "toc") return "toc";
    }
    return "about";
  });

  const cover = getStoryCover(story.id);
  const summaryText =
    story.description || entry.summary || "Tóm tắt đang được cập nhật.";

  return (
    <main id="main" className="saga-detail">
      <a href="/cot-truyen" className="saga-detail-back">
        <ArrowLeft size={16} aria-hidden="true" />
        <span>Quay lại</span>
      </a>

      <section className="saga-hero" aria-label={`Thông tin ${story.title}`}>
        <div className="saga-hero-cover saga-cover-placeholder">
          <span className="saga-placeholder-label">Cập nhật sau</span>
        </div>

        <div className="saga-hero-info">
          <p className="saga-hero-kicker">{cover.tagline ?? cover.status}</p>
          <h1>{story.title}</h1>

          <div className="saga-hero-stats">
            <span>
              <BookOpen size={15} aria-hidden="true" />0 chương
            </span>
            <span>{cover.status}</span>
          </div>

          <div className="saga-hero-actions">
            <BookmarkButton id={href(entry)} />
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
          <span className="saga-tab-count">0</span>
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
            <p>{summaryText}</p>
          </div>
        </section>
      ) : (
        <section
          id="saga-panel-toc"
          role="tabpanel"
          aria-labelledby="saga-tab-toc"
          className="saga-tab-panel"
        >
          <p className="saga-toc-empty">
            Chưa có chương được duyệt. Nội dung đang được cập nhật.
          </p>
        </section>
      )}
    </main>
  );
}
