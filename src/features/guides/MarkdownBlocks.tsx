import { Fragment, type ReactNode } from "react";

function slugifyHeading(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .replace(/\*\*|__|[*_`]/g, "")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function renderInline(text: string): ReactNode[] {
  const tokens: ReactNode[] = [];
  const pattern =
    /(\*\*\*[^*]+\*\*\*|\*\*[^*]+\*\*|\*[^*\n]+\*|\[[^\]]+\]\([^)]+\)|`[^`]+`)/g;
  let lastIndex = 0;
  let key = 0;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      tokens.push(text.slice(lastIndex, match.index));
    }
    const token = match[0];
    if (token.startsWith("***") && token.endsWith("***")) {
      tokens.push(
        <strong key={key++}>
          <em>{renderInline(token.slice(3, -3))}</em>
        </strong>,
      );
    } else if (token.startsWith("**") && token.endsWith("**")) {
      tokens.push(
        <strong key={key++}>{renderInline(token.slice(2, -2))}</strong>,
      );
    } else if (token.startsWith("*") && token.endsWith("*")) {
      tokens.push(<em key={key++}>{renderInline(token.slice(1, -1))}</em>);
    } else if (token.startsWith("`") && token.endsWith("`")) {
      tokens.push(<code key={key++}>{token.slice(1, -1)}</code>);
    } else if (token.startsWith("[")) {
      const linkMatch = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (linkMatch) {
        const [, label, href] = linkMatch;
        const cleanLabel = label.replace(/\*\*\*/g, "").replace(/\*\*/g, "");
        const isExternal = /^https?:\/\//i.test(href);
        tokens.push(
          <a
            key={key++}
            href={href}
            className={
              label.startsWith("/join") ? "codex-join-link" : "codex-inline-link"
            }
            {...(isExternal
              ? { target: "_blank", rel: "noreferrer" }
              : {})}
          >
            {cleanLabel}
          </a>,
        );
      } else {
        tokens.push(token);
      }
    }
    lastIndex = pattern.lastIndex;
  }

  if (lastIndex < text.length) {
    tokens.push(text.slice(lastIndex));
  }
  return tokens;
}

function parseTableRow(line: string): string[] {
  return line
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((c) => c.trim());
}

export function MarkdownBlocks({
  markdown,
  className = "codex-markdown",
}: {
  markdown: string;
  className?: string;
}) {
  if (!markdown) return null;
  const lines = markdown.split("\n");
  const blocks: ReactNode[] = [];
  let i = 0;
  let key = 0;

  while (i < lines.length) {
    const raw = lines[i];
    const line = raw.trim();

    if (!line) {
      i++;
      continue;
    }

    // Headings
    const headingMatch = line.match(/^(#{3,6})\s+(.+)$/);
    if (headingMatch) {
      const level = headingMatch[1].length;
      const content = headingMatch[2];
      const anchorId = slugifyHeading(content);
      const Tag = level === 3 ? "h3" : level === 4 ? "h4" : level === 5 ? "h5" : "h6";
      blocks.push(
        <Tag key={key++} id={anchorId || undefined} className={`codex-md-h${level}`}>
          {renderInline(content)}
        </Tag>,
      );
      i++;
      continue;
    }

    // Markdown Table
    if (line.startsWith("|")) {
      const tableLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        tableLines.push(lines[i].trim());
        i++;
      }
      const sepIdx = tableLines.findIndex((tl) => /^\|[\s:|-]+\|$/.test(tl));
      let headers: string[] = [];
      let rows: string[][] = [];
      if (sepIdx === 1 && tableLines.length > 2) {
        const firstRow = parseTableRow(tableLines[0]);
        const isGenericEmpty = firstRow.every((c) => !c);
        const looksLikeHeader = firstRow.some((c) => c.startsWith("**")) || tableLines[0].includes("Tên");
        if (looksLikeHeader && !isGenericEmpty) {
          headers = firstRow;
          rows = tableLines.slice(2).map(parseTableRow);
        } else {
          rows = tableLines
            .filter((_, idx) => idx !== sepIdx)
            .map(parseTableRow);
        }
      } else {
        rows = tableLines
          .filter((tl) => !/^\|[\s:|-]+\|$/.test(tl))
          .map(parseTableRow);
      }

      if (rows.length > 0 || headers.length > 0) {
        blocks.push(
          <div key={key++} className="codex-table-wrap" role="region" tabIndex={0}>
            <table className="codex-md-table">
              {headers.length > 0 && (
                <thead>
                  <tr>
                    {headers.map((cell, ci) => (
                      <th key={ci}>{renderInline(cell)}</th>
                    ))}
                  </tr>
                </thead>
              )}
              <tbody>
                {rows.map((row, ri) => (
                  <tr key={ri}>
                    {row.map((cell, ci) => (
                      <td key={ci}>{renderInline(cell)}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>,
        );
      }
      continue;
    }

    // Bullet / arrow / numbered lists
    if (/^[-*•]\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^[-*•]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-*•]\s+/, ""));
        i++;
      }
      blocks.push(
        <ul key={key++} className="codex-md-list">
          {items.map((item, idx) => (
            <li key={idx}>{renderInline(item)}</li>
          ))}
        </ul>,
      );
      continue;
    }

    if (/^\d+\.\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ""));
        i++;
      }
      blocks.push(
        <ol key={key++} className="codex-md-list codex-md-olist">
          {items.map((item, idx) => (
            <li key={idx}>{renderInline(item)}</li>
          ))}
        </ol>,
      );
      continue;
    }

    if (line.startsWith("→")) {
      const items: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith("→")) {
        items.push(lines[i].trim().replace(/^→\s*/, ""));
        i++;
      }
      blocks.push(
        <ul key={key++} className="codex-md-arrow-list">
          {items.map((item, idx) => (
            <li key={idx}>
              <span className="codex-arrow-mark" aria-hidden="true">
                →
              </span>
              <div>{renderInline(item)}</div>
            </li>
          ))}
        </ul>,
      );
      continue;
    }

    // Regular paragraph (accumulate consecutive non-special lines)
    const paraLines: string[] = [line];
    i++;
    while (
      i < lines.length &&
      lines[i].trim() !== "" &&
      !/^(#{3,6}\s+|\||[-*•]\s+|\d+\.\s+|→)/.test(lines[i].trim())
    ) {
      paraLines.push(lines[i].trim());
      i++;
    }
    blocks.push(
      <p key={key++} className="codex-md-p">
        {paraLines.map((pl, pi) => (
          <Fragment key={pi}>
            {pi > 0 && " "}
            {renderInline(pl)}
          </Fragment>
        ))}
      </p>,
    );
  }

  return <div className={className}>{blocks}</div>;
}
