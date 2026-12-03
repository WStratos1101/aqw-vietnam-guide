import fs from "node:fs";
import { createHash } from "node:crypto";

const input = JSON.parse(fs.readFileSync("content-sources/lore/phase-03a-canon.json", "utf8"));

export function phase03aLoreSections(routes) {
  const sources = new Map(input.sources.map(source => [source.id, source]));
  const facts = new Map(input.facts.map(fact => [fact.id, fact]));
  if (sources.size !== input.sources.length || facts.size !== input.facts.length)
    throw Error("Duplicate Phase 03A Lore source or fact");
  for (const source of sources.values()) {
    if (new URL(source.url).protocol !== "https:") throw Error("Invalid Lore source " + source.id);
    if (source.path && createHash("sha256").update(fs.readFileSync(source.path)).digest("hex") !== source.sha256)
      throw Error("Phase 03A Lore snapshot changed: " + source.id);
  }
  for (const fact of facts.values()) {
    if (fact.status !== "VERIFIED" || !fact.sourceIds.length || fact.sourceIds.some(id => !sources.has(id)))
      throw Error("Missing Phase 03A Lore evidence: " + fact.id);
  }
  const additions = new Map();
  for (const section of input.sections) {
    if (!routes.has(section.route) || additions.has(section.route)) throw Error("Invalid Phase 03A Lore route: " + section.route);
    additions.set(section.route, {
      id: section.sectionId, title: section.title, paragraphs: [],
      ...(section.links ? { links: section.links } : {}),
      blocks: section.factIds.map(id => {
        const fact = facts.get(id);
        if (!fact) throw Error("Unknown Phase 03A Lore fact: " + id);
        return { id: "canon-" + id, type: "paragraph", runs: [
          { text: fact.text },
          ...fact.sourceIds.map((sourceId, index) => {
            const source = sources.get(sourceId);
            const label = source.readerScope || sourceId;
            return { text: section.sectionId === "canon-breakstone-chiral-valley"
              ? ` ${label}` : ` [${index + 1}]`, href: source.url };
          }),
        ] };
      }),
    });
  }
  return additions;
}
