import { normalizeThalunethDisplay } from '../../lib/thaluneth-display';
import { isUltraGuideContent } from "../../lib/ultra-progress";
import { useEffect, useState } from "react";
import type { ContentSection } from "../../types/content";
import type { UltraBoss, UltraGuideContent } from "../../types/ultra";
import { initialImportedBody } from "../../lib/imported";
import { RichContent } from "../RichContent";
function initialContent(bossId: string) {
  const value = initialImportedBody() as unknown as UltraGuideContent | null;
  return isUltraGuideContent(value, bossId) ? value : null;
}
export function useUltraContent(boss: UltraBoss) {
  const [content, setContent] = useState<UltraGuideContent | null>(() =>
    normalizeThalunethDisplay(initialContent(boss.id), boss.slug),
  );
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    if (!boss.sourceContentUrl || content) return;
    const controller = new AbortController();
    fetch(boss.sourceContentUrl, { signal: controller.signal })
      .then((r) => {
        const ct = r.headers.get("content-type") || "";
        if (!r.ok || !ct.includes("application/json")) {
          throw Error("Không tải được phần hướng dẫn chi tiết.");
        }
        return r.json();
      })
      .then((value) => {
        if (!isUltraGuideContent(value, boss.id))
          throw Error("Dữ liệu hướng dẫn chưa hợp lệ.");
        setContent(normalizeThalunethDisplay(value, boss.slug));
        setError("");
      })
      .catch((e) => {
        if (e.name !== "AbortError") {
          setError(
            e instanceof SyntaxError
              ? "Không tải được phần hướng dẫn chi tiết."
              : e.message || "Không tải được phần hướng dẫn chi tiết.",
          );
        }
      });
    return () => controller.abort();
  }, [boss.sourceContentUrl, content, attempt]);
  return { content, error, retry: () => setAttempt((n) => n + 1) };
}
export function SourceSections({
  sections,
  title,
}: {
  sections: ContentSection[];
  title?: string;
}) {
  return (
    <div className="ultra-source-guide">
      {title && <h3>{title}</h3>}
      {sections.map((s) => (
        <section key={s.id} id={s.id}>
          <h3>{s.title}</h3>
          {s.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
          {s.blocks && <RichContent blocks={s.blocks} />}
        </section>
      ))}
    </div>
  );
}
