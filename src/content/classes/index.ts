import aegir from "./aegir-concept.json";
import data from "./catalog.json";
import assets from "./assets.json";
import type { AqwClass } from "../../types/classes";
import type { GameAsset } from "../../types/ultra";
const aegirProfile: AqwClass = {
  ...aegir,
  role: ["DPS", "Solo", "Utility"],
  difficulty: "Endgame",
  progressionTier: "Endgame",
  status: "Hồ sơ biên soạn",
};
export const classProfiles = [...(data as unknown as AqwClass[]), aegirProfile];
export const classAssets = assets as GameAsset[];
export const findClass = (slug: string) =>
  classProfiles.find((c) => c.slug === slug || c.aliases.includes(slug));
