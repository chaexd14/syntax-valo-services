import type { RankSelection, RankTier } from "@/types/rank";

export const rankColors: Record<RankTier, string> = {
  Iron: "#8C8179",
  Bronze: "#C37D55",
  Silver: "#B8C6D1",
  Gold: "#E7B84B",
  Platinum: "#5BD7CE",
  Diamond: "#A78BFA",
  Ascendant: "#53D67A",
  Immortal: "#FF5D77",
};

export const defaultCurrentRank: RankSelection = { tier: "Gold", division: 1 };
export const defaultTargetRank: RankSelection = { tier: "Diamond", division: 1 };
