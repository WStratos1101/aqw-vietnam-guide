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
  "pilot-2-escherion-faerie",
  "pilot-3-escherion-cornelis",
  "pilot-4-escherion-hydra",
  "pilot-5-escherion-finale",
  "pilot-6-vath-dwarfhold",
  "pilot-7-vath-trap",
  "pilot-8-vath-prison",
  "pilot-9-vath-uprising",
  "pilot-10-vath-convoy",
  "pilot-11-vath-roc",
  "pilot-12-vath-showdown",
  "pilot-13-vath-finale",
  "pilot-14-kitsune-yokai",
  "pilot-15-kitsune-palace",
  "pilot-16-kitsune-coast",
  "pilot-17-kitsune-bamboo",
  "pilot-18-kitsune-siege",
  "pilot-19-kitsune-graveyard",
  "pilot-20-kitsune-odokuro",
  "pilot-21-kitsune-lair",
  "pilot-22-kitsune-finale",
  "pilot-23-wolfwing-graveyard",
  "pilot-24-wolfwing-forest",
  "pilot-25-wolfwing-safiria",
  "pilot-26-wolfwing-lycan",
  "pilot-27-wolfwing-wargrounds",
  "pilot-28-wolfwing-dracowerepyre",
  "pilot-29-wolfwing-finale",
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
    id: "pilot-29-wolfwing-finale",
    chapterTitle: "Chương 29: Mũi Tên Cuối Cùng",
    sagaId: "the-13-lords-of-chaos-saga",
    sagaTitle: "Biên niên sử Chaos",
    summary: "Hero đối mặt Wolfwing trong sào huyệt dưới lòng núi.",
    href: "/cot-truyen/the-13-lords-of-chaos-saga?read=pilot-29-wolfwing-finale",
    badge: "Mới nhất",
  },
  {
    id: "pilot-28-wolfwing-dracowerepyre",
    chapterTitle: "Chương 28: Hang Hỗn Mang",
    sagaId: "the-13-lords-of-chaos-saga",
    sagaTitle: "Biên niên sử Chaos",
    summary: "Hero tiến vào Hang Hỗn Mang và chạm trán Dracowerepyre.",
    href: "/cot-truyen/the-13-lords-of-chaos-saga?read=pilot-28-wolfwing-dracowerepyre",
  },
  {
    id: "pilot-27-wolfwing-wargrounds",
    chapterTitle: "Chương 27: Thỏa Ước Thung Lũng",
    sagaId: "the-13-lords-of-chaos-saga",
    sagaTitle: "Biên niên sử Chaos",
    summary: "Hai phe thương lượng tại Thung Lũng Tử Thần.",
    href: "/cot-truyen/the-13-lords-of-chaos-saga?read=pilot-27-wolfwing-wargrounds",
  },
  {
    id: "pilot-26-wolfwing-lycan",
    chapterTitle: "Chương 26: Ngôi Đầu Bầy",
    sagaId: "the-13-lords-of-chaos-saga",
    sagaTitle: "Biên niên sử Chaos",
    summary: "Hero gặp những người sói ở Darkovia.",
    href: "/cot-truyen/the-13-lords-of-chaos-saga?read=pilot-26-wolfwing-lycan",
  },
  {
    id: "pilot-25-wolfwing-safiria",
    chapterTitle: "Chương 25: Thuế Máu Thành Safiria",
    sagaId: "the-13-lords-of-chaos-saga",
    sagaTitle: "Biên niên sử Chaos",
    summary: "Hero đến thành của Nữ hoàng Safiria.",
    href: "/cot-truyen/the-13-lords-of-chaos-saga?read=pilot-25-wolfwing-safiria",
  },
];
