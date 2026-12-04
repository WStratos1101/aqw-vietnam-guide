import { ArrowUpRight } from "lucide-react";
import { href } from "../content/data";
import registry from "../content/story-registry.json";
import type { Entry } from "../types/content";
import "../styles/story-directory.css";

export function StoryDirectory({ matches, entries }: { matches: Entry[]; entries: Entry[] }) {
  const matchedPaths = new Set(matches.map(href));
  const byPath = new Map(entries.map(entry => [href(entry), entry]));
  const stories = registry.stories.filter(story =>
    matchedPaths.has(story.href) || story.legacy.some(page => matchedPaths.has(page.href)),
  );
  const resources = registry.resources.filter(resource => matchedPaths.has(resource.href));
  return (
    <section aria-label="Các tuyến truyện" className="story-directory">
      <p className="results-count" role="status">{stories.length} tuyến truyện</p>
      <ul className="story-directory-list">
        {stories.map(story => (
          <li key={story.id} data-story-id={story.id}>
            <h2><a href={story.href}>{story.title}<ArrowUpRight size={18} aria-hidden="true" /></a></h2>
            {story.description && <p>{story.description}</p>}
            {story.id === "the-13-lords-of-chaos-saga" && <a className="story-directory-chapters" href={story.href + "#muc-chinh"}>Mục lục chương</a>}
          </li>
        ))}
      </ul>
      {resources.length > 0 && <details className="story-directory-resources" open={stories.length === 0}>
        <summary>Niên biểu và bản đồ nhiệm vụ</summary>
        <ul>{resources.map(resource =>
          <li key={resource.href}><a href={resource.href}>{byPath.get(resource.href)?.title ?? resource.title}</a></li>,
        )}</ul>
      </details>}
      {!stories.length && !resources.length && <p>Chưa tìm thấy tuyến truyện phù hợp.</p>}
    </section>
  );
}
