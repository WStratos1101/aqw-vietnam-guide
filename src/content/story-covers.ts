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
  "pilot-30-mythsong-stairway",
  "pilot-31-mythsong-beehive",
  "pilot-32-mythsong-orkestra",
  "pilot-33-mythsong-war",
  "pilot-34-mythsong-discordia",
  "pilot-35-mythsong-pony-gary-yellow",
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
    id: "pilot-35-mythsong-pony-gary-yellow",
    chapterTitle: "Chương 35: Pony Gary Yellow",
    sagaId: "the-13-lords-of-chaos-saga",
    sagaTitle: "Biên niên sử Chaos",
    summary:
      "Kimberly mở khe thời gian đẩy Hero chạm trán Pony Gary Yellow trước khi quay lại sân khấu đối đầu ban nhạc One-Eyed Doll.",
    href: "/cot-truyen/the-13-lords-of-chaos-saga?read=pilot-35-mythsong-pony-gary-yellow",
    badge: "Mới nhất",
  },
  {
    id: "pilot-34-mythsong-discordia",
    chapterTitle: "Chương 34: Chiếc mặt nạ rơi",
    sagaId: "the-13-lords-of-chaos-saga",
    sagaTitle: "Biên niên sử Chaos",
    summary:
      "Hero chặn đứng Discordia tại lễ hội Lorestockapalooza và phát hiện Kimberly của One-Eyed Doll mới là Chaos Lord thật sự.",
    href: "/cot-truyen/the-13-lords-of-chaos-saga?read=pilot-34-mythsong-discordia",
  },
  {
    id: "pilot-33-mythsong-war",
    chapterTitle: "Chương 33: Qua boong Lead Zeppelin",
    sagaId: "the-13-lords-of-chaos-saga",
    sagaTitle: "Biên niên sử Chaos",
    summary:
      "Hero cùng Mozzy giành lại quyền điều khiển tàu Lead Zeppelin từ tay Captain Livefire và đám Music Pirates để bay tới lễ hội.",
    href: "/cot-truyen/the-13-lords-of-chaos-saga?read=pilot-33-mythsong-war",
  },
  {
    id: "pilot-32-mythsong-orkestra",
    chapterTitle: "Chương 32: Tờ khế ước trước trăng lên",
    sagaId: "the-13-lords-of-chaos-saga",
    sagaTitle: "Biên niên sử Chaos",
    summary:
      "Hero xuống gian ngầm giành lại tờ khế ước từ Faust giúp Don Giovanni tiêu hủy trước khi trăng lên và lần ra dấu vết của Discordia.",
    href: "/cot-truyen/the-13-lords-of-chaos-saga?read=pilot-32-mythsong-orkestra",
  },
  {
    id: "pilot-31-mythsong-beehive",
    chapterTitle: "Chương 31: Đôi giày ở Beehive",
    sagaId: "the-13-lords-of-chaos-saga",
    sagaTitle: "Biên niên sử Chaos",
    summary:
      "Hero lấy Royal Honey ở tổ ong, kiểm chứng đôi giày của Lord Ovthedance và thi nhảy thay hắn trên sàn gỗ Beehive.",
    href: "/cot-truyen/the-13-lords-of-chaos-saga?read=pilot-31-mythsong-beehive",
  },
];
