import encounter from "./isharmla-encounter.json";
import { isharmlaLabel } from "../../lib/isharmla-label.mjs";

const displayFields = new Set([
  "name", "subtitle", "description", "explanation", "subject", "encounterTitle",
  "canonicalName", "prerequisites", "questName", "questRequirements", "target",
]);

function normalizeDisplay(value: object) {
  for (const [key, child] of Object.entries(value)) {
    if (displayFields.has(key) && typeof child === "string") {
      Reflect.set(value, key, isharmlaLabel(child));
    } else if (displayFields.has(key) && Array.isArray(child)) {
      Reflect.set(value, key, child.map(item => typeof item === "string" ? isharmlaLabel(item) : item));
    } else if (child && typeof child === "object") {
      normalizeDisplay(child);
    }
  }
}

const presentation: typeof encounter = structuredClone(encounter);
normalizeDisplay(presentation);
export default presentation;
