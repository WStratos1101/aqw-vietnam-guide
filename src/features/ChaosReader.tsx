import { useEffect, type ReactNode } from "react";
import type { Entry } from "../types/content";
import { BookmarkButton } from "./Interactions";
import { RichContent } from "./RichContent";
import "../styles/chaos-reader.css";

type Section = Entry["sections"][number];

export function ChaosReader({ literary, reference, archive, children, legacy }: {
  literary: Section; reference: Section; archive: Section[]; children: ReactNode; legacy?: { href: string }[];
}) {
  useEffect(() => {
    const revealArchive = () => {
      const target = document.getElementById(location.hash.slice(1));
      const details = target?.closest<HTMLDetailsElement>(".chaos-reader-archive");
      if (details && !details.open) {
        details.open = true;
        target?.scrollIntoView();
      }
    };
    revealArchive();
    window.addEventListener("hashchange", revealArchive);
    return () => window.removeEventListener("hashchange", revealArchive);
  }, []);
  const blocks = literary.blocks ?? [];
  const chapters = blocks.flatMap(block => block.type === "heading" && block.level === 3 ? [block] : []);
  return (
    <main id="main" className="article-page chaos-reader">
      <header className="chaos-reader-heading">
        <h1>{literary.title}</h1>
        <RichContent blocks={blocks.filter(block => block.id === "pilot-about")} />
        <nav id="muc-chinh" aria-label="Chương truyện">
          <ol>{chapters.map(chapter => <li key={chapter.id}>
            <a href={"#" + chapter.id}>{chapter.runs.map(run => run.text).join("")}</a>
          </li>)}</ol>
          <a href={"#" + reference.id}>Đối chiếu chính sử và nguồn</a>
        </nav>
        <BookmarkButton id="/cot-truyen/the-13-lords-of-chaos-saga" />
      </header>
      <article className="chaos-reader-prose" aria-label={literary.title} id={literary.id}>
        <RichContent blocks={blocks.filter(block => block.id !== "pilot-about")} literaryChapters />
      </article>
      <aside className="chaos-reader-reference" aria-labelledby={reference.id + "-heading"}>
        <section id={reference.id} tabIndex={-1}>
          <h2 id={reference.id + "-heading"}>{reference.title}</h2>
          <RichContent blocks={reference.blocks ?? []} canonSources />
          {reference.links?.length ? <ul>{reference.links.map(link => <li key={link.url}>
            <a href={link.url}>{link.title}</a>
          </li>)}</ul> : null}
        </section>
        <details className="chaos-reader-archive">
          <summary>Cẩm nang gốc và các tuyến nhiệm vụ</summary>
          <nav aria-label="Mục lục cẩm nang gốc">
            <ul>{archive.map(section => <li key={section.id}><a href={"#" + section.id}>{section.title}</a></li>)}</ul>
          </nav>
          {children}
          {!!legacy?.length && <ul>{legacy.map((page, index) => <li key={page.href}><a href={page.href}>{index === 0 ? "Mục lục Chương 1" : "Theo dấu Chaos"}</a></li>)}</ul>}
        </details>
      </aside>
    </main>
  );
}
