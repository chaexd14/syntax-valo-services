import type { RankKey, RankTier } from "@/types/rank";

export const pricingConfig = {
  rankPerDivision: {
    Iron: 80,
    Bronze: 100,
    Silver: 150,
    Gold: 200,
    Platinum: 300,
    Diamond: 450,
    Ascendant: 650,
    Immortal: 1000,
  } satisfies Record<RankTier, number>,
  divisionOverrides: {} as Partial<Record<RankKey, number>>,
  coachingPerHour: 350,
  rrAdjustment: "proportional" as "proportional" | "none",
  customQuoteTiers: ["Radiant"] as const,
  preferences: [
    { id: "priority", label: "Priority scheduling", price: 0 },
    { id: "stream", label: "Live progress updates", price: 0 },
  ],
} as const;
