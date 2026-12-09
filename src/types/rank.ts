export const RANK_TIERS = [
  "Iron",
  "Bronze",
  "Silver",
  "Gold",
  "Platinum",
  "Diamond",
  "Ascendant",
  "Immortal",
] as const;

export type RankTier = (typeof RANK_TIERS)[number];
export type Division = 1 | 2 | 3;

export type RankSelection = {
  tier: RankTier;
  division: Division;
};

export type RankKey = `${RankTier}-${Division}`;
