export interface StoryCoverMeta {
  status: string;
  tagline?: string;
}

export interface RecentChapterUpdate {
  id: string;
  chapterTitle: string;
  sagaId: string;
  sagaTitle: string;
  summary: string;
  href: string;
  badge?: string;
}

export const APPROVED_CHAOS_CHAPTER_IDS = new Set([
  "pilot-0-champion-of-chaos",
  "pilot-1-escherion-mobius",
]);

const DEFAULT_COVER: StoryCoverMeta = {
  status: "Phụ Truyện",
};

export const STORY_COVERS: Record<string, StoryCoverMeta> = {
  "the-13-lords-of-chaos-saga": {
    status: "Đang ra chương mới",
    tagline: "Tuyến chính Classic · 13 Lords of Chaos",
  },
  "the-queen-of-monsters-saga": {
    status: "Chính sử AQW",
  },
  "shadows-of-war-saga": {
    status: "Chính sử AQW",
  },
  "age-of-ruin-saga": {
    status: "Chính sử AQW",
  },
  "darkon-s-saga": {
    status: "Elegy of Madness",
  },
  "dage-s-saga": {
    status: "Underworld Legion",
  },
  "nulgath-s-saga": {
    status: "Nation of Nulgath",
  },
  "the-hollowborn-saga": {
    status: "Phụ Truyện",
  },
  "celestial-realm-saga": {
    status: "Phụ Truyện",
  },
  "doomwood-saga": {
    status: "Phụ Truyện",
  },
  "sepulchure-s-saga": {
    status: "Shadowscythe",
  },
  "yokai-dragons-saga": {
    status: "Yokai Isle",
  },
  "shogun-of-shadows": {
    status: "Yokai Isle",
  },
  "unseen-depths-saga": {
    status: "Phụ Truyện",
  },
  "xan-s-saga": {
    status: "Pyromancer Saga",
  },
  "dragonfable-origins-story": {
    status: "Tiền truyện",
  },
  "the-seven-deadly-dragons-saga-mysterious-egg": {
    status: "Phụ Truyện",
  },
  "etherstorm-saga": {
    status: "Phụ Truyện",
  },
  "skyguard-saga": {
    status: "Swordhaven Alliance",
  },
  "crystallis-saga": {
    status: "Phụ Truyện",
  },
  "diabolical-saga": {
    status: "Phụ Truyện",
  },
  "frozen-northlands-nythera-s-saga": {
    status: "Northlands",
  },
  "ravenloss-saga": {
    status: "Phụ Truyện",
  },
  "plane-of-monsters-the-queen-s-past": {
    status: "Chính sử AQW",
  },
  "queen-of-chaos-origin-story": {
    status: "Tiền truyện",
  },
  "shadows-rising-saga": {
    status: "Phụ Truyện",
  },
  "bocklin-grove-saga": {
    status: "Phụ Truyện",
  },
  "j6-saga": {
    status: "Phụ Truyện",
  },
  "the-throne-of-darkness-saga": {
    status: "Phụ Truyện",
  },
  "return-of-the-devs": {
    status: "Sự kiện đặc biệt",
  },
  "memet-s-realm": {
    status: "Phụ Truyện",
  },
};

export function getStoryCover(storyId: string): StoryCoverMeta {
  return STORY_COVERS[storyId] ?? DEFAULT_COVER;
}

export const RECENT_CHAPTER_UPDATES: RecentChapterUpdate[] = [
  {
    id: "pilot-1-escherion-mobius",
    chapterTitle: "Chương 1: Thị Trấn Đảo Ngược",
    sagaId: "the-13-lords-of-chaos-saga",
    sagaTitle: "Biên niên sử Chaos",
    summary:
      "Thị trấn Mobius bị vặn ngược bởi cây trượng của Escherion. Hero gặp Renn, Zio và nhận mảnh Runix Cube đầu tiên từ Anna và Otto.",
    href: "/cot-truyen/the-13-lords-of-chaos-saga?read=pilot-1-escherion-mobius",
    badge: "Mới nhất",
  },
  {
    id: "pilot-0-champion-of-chaos",
    chapterTitle: "Chương 0: Champion of Chaos",
    sagaId: "the-13-lords-of-chaos-saga",
    sagaTitle: "Biên niên sử Chaos",
    summary:
      "Lời kể của Drakath trước Chaos Gate: ngày sụp đổ Dreadhaven, khế ước với Queen of All Monsters và trận quyết đấu tại Swordhaven.",
    href: "/cot-truyen/the-13-lords-of-chaos-saga?read=pilot-0-champion-of-chaos",
    badge: "Tiền truyện",
  },
];
