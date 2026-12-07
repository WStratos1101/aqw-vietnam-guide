import { ArrowRight, BookOpen, Clock } from "lucide-react";
import { href } from "../content/data";
import registry from "../content/story-registry.json";
import {
  APPROVED_CHAOS_CHAPTER_IDS,
  getStoryCover,
  RECENT_CHAPTER_UPDATES,
} from "../content/story-covers";
import type { Entry } from "../types/content";
import "../styles/story-directory.css";

export function StoryDirectory({
  matches,
  entries,
  searching = false,
}: {
  matches: Entry[];
  entries: Entry[];
  searching?: boolean;
}) {
  const matchedPaths = new Set(matches.map(href));
  const byPath = new Map(entries.map((entry) => [href(entry), entry]));
  const stories = registry.stories.filter(
    (story) =>
      matchedPaths.has(story.href) ||
      story.legacy.some((page) => matchedPaths.has(page.href)),
  );
  const resources = registry.resources.filter((resource) =>
    matchedPaths.has(resource.href),
  );

  const featuredSaga =
    registry.stories.find((s) => s.id === "the-13-lords-of-chaos-saga") ??
    registry.stories[0];
  const featuredCover = featuredSaga ? getStoryCover(featuredSaga.id) : null;
  const approvedChaosCount = APPROVED_CHAOS_CHAPTER_IDS.size;

  return (
    <div className="story-hub" aria-label="Trung tâm Cốt truyện AQW">
      {!searching && featuredSaga && featuredCover && (
        <section className="wn-hub-top" aria-label="Nổi bật và mới cập nhật">
          {/* Cột trái: Saga mới */}
          <div className="wn-hub-col wn-hub-featured">
            <div className="wn-section-head">
              <h2>Saga mới</h2>
              <span className="wn-section-meta">Nổi bật</span>
            </div>

            <article className="wn-featured-card">
              <a
                href={featuredSaga.href}
                className="wn-featured-cover-link"
                aria-label={`Xem chi tiết ${featuredSaga.title}`}
              >
                <div className="wn-cover-frame wn-featured-cover wn-cover-placeholder">
                  <span className="wn-placeholder-label">Cập nhật sau</span>
                  <span className="wn-cover-badge">{featuredCover.status}</span>
                </div>
              </a>

              <div className="wn-featured-body">
                {featuredCover.tagline && (
                  <p className="wn-featured-kicker">{featuredCover.tagline}</p>
                )}
                <h3>
                  <a href={featuredSaga.href}>{featuredSaga.title}</a>
                </h3>
                <p className="wn-featured-desc">
                  Từ biến cố Dreadhaven và ngày sụp đổ của Sepulchure tại đại
                  sảnh Swordhaven, Drakath mở ra kỷ nguyên Age of Chaos với mười
                  ba Chaos Lord rải khắp Lore.
                </p>

                <div className="wn-featured-stats">
                  <span>
                    <BookOpen size={14} aria-hidden="true" />
                    {approvedChaosCount} chương
                  </span>
                  <span>
                    <Clock size={14} aria-hidden="true" />
                    Cập nhật Chương 1
                  </span>
                </div>

                <div className="wn-featured-actions">
                  <a href={featuredSaga.href} className="wn-cta-primary">
                    Xem Saga
                    <ArrowRight size={15} aria-hidden="true" />
                  </a>
                  <a
                    href={`${featuredSaga.href}?read=pilot-1-escherion-mobius`}
                    className="wn-cta-secondary"
                  >
                    Đọc Chương 1
                  </a>
                </div>
              </div>
            </article>
          </div>

          {/* Cột phải: Chương mới cập nhật */}
          <div className="wn-hub-col wn-hub-updates">
            <div className="wn-section-head">
              <h2>Chương mới cập nhật</h2>
              <a
                href={`${featuredSaga.href}?tab=toc`}
                className="wn-section-link"
              >
                Xem mục lục
              </a>
            </div>

            <ul className="wn-updates-list">
              {RECENT_CHAPTER_UPDATES.map((item) => (
                <li key={item.id}>
                  <a href={item.href} className="wn-update-row">
                    <div className="wn-update-text">
                      <div className="wn-update-meta">
                        <span className="wn-update-saga">{item.sagaTitle}</span>
                        {item.badge && (
                          <span className="wn-update-badge">{item.badge}</span>
                        )}
                      </div>
                      <h3 className="wn-update-title">{item.chapterTitle}</h3>
                      <p className="wn-update-summary">{item.summary}</p>
                    </div>
                    <div
                      className="wn-update-thumb wn-cover-placeholder"
                      aria-hidden="true"
                    >
                      <span className="wn-placeholder-label wn-placeholder-sm">
                        Cập nhật sau
                      </span>
                    </div>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Khối dưới: Danh sách các Saga */}
      <section className="wn-hub-catalog" aria-label="Danh sách các Saga">
        <div className="wn-section-head">
          <h2>Danh sách các Saga</h2>
          <p className="wn-section-meta" role="status">
            {stories.length} Saga
          </p>
        </div>

        {stories.length > 0 ? (
          <ul className="wn-saga-grid">
            {stories.map((story) => {
              const cover = getStoryCover(story.id);
              const chapterCount =
                story.id === "the-13-lords-of-chaos-saga"
                  ? approvedChaosCount
                  : 0;
              return (
                <li key={story.id} data-story-id={story.id}>
                  <a href={story.href} className="wn-saga-card">
                    <div className="wn-cover-frame wn-saga-cover wn-cover-placeholder">
                      <span className="wn-placeholder-label">Cập nhật sau</span>
                      {chapterCount > 0 && (
                        <span className="wn-saga-count">
                          {chapterCount} chương
                        </span>
                      )}
                    </div>
                    <div className="wn-saga-info">
                      <h3 className="wn-saga-title">{story.title}</h3>
                      <p className="wn-saga-sub">{cover.status}</p>
                    </div>
                  </a>
                </li>
              );
            })}
          </ul>
        ) : (
          <p className="wn-empty">Chưa tìm thấy tuyến truyện phù hợp.</p>
        )}
      </section>

      {resources.length > 0 && (
        <details
          className="story-directory-resources"
          open={stories.length === 0}
        >
          <summary>Niên biểu và bản đồ nhiệm vụ</summary>
          <ul>
            {resources.map((resource) => (
              <li key={resource.href}>
                <a href={resource.href}>
                  {byPath.get(resource.href)?.title ?? resource.title}
                </a>
              </li>
            ))}
          </ul>
        </details>
      )}
    </div>
  );
}
