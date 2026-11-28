import { calendarFamily } from "./calendar-families";
import { classIdentity } from "./class-identity";
import type { AqwClass } from "../types/classes";

type CardProfile = Pick<AqwClass, "id" | "name">;

export function classCardPresentation(profile: CardProfile) {
  const family = calendarFamily(profile.id);
  const variantName = family?.variants[0]?.name;
  const identity = classIdentity(profile.id, variantName);
  return { family, identity, name: identity?.officialName ?? variantName ?? profile.name };
}

const alphabet = new Intl.Collator("en", { sensitivity: "base", numeric: true });

export function compareClassCards(a: CardProfile, b: CardProfile) {
  return alphabet.compare(classCardPresentation(a).name, classCardPresentation(b).name)
    || a.id.localeCompare(b.id, "en");
}
