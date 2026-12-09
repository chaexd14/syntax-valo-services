import { pricingConfig } from "@/config/pricing";
import { RANK_TIERS, type RankKey, type RankSelection } from "@/types/rank";
import type { PriceResult, QuotationInput } from "@/types/quotation";

const DIVISIONS = [1, 2, 3] as const;

export const orderedRanks: RankSelection[] = RANK_TIERS.flatMap((tier) =>
  DIVISIONS.map((division) => ({ tier, division })),
);

export function getRankIndex(rank: RankSelection) {
  return orderedRanks.findIndex(
    (candidate) => candidate.tier === rank.tier && candidate.division === rank.division,
  );
}

function divisionPrice(rank: RankSelection) {
  const key: RankKey = `${rank.tier}-${rank.division}`;
  return pricingConfig.divisionOverrides[key] ?? pricingConfig.rankPerDivision[rank.tier];
}

export function calculateRankPrice(
  current: RankSelection,
  target: RankSelection,
  currentRr: number,
): PriceResult {
  const currentIndex = getRankIndex(current);
  const targetIndex = getRankIndex(target);

  if (targetIndex <= currentIndex) {
    return {
      status: "invalid",
      basePrice: 0,
      total: 0,
      lines: [],
      message: "Choose a target rank above your current rank.",
    };
  }

  const safeRr = Math.min(99, Math.max(0, currentRr));
  const lines = orderedRanks.slice(currentIndex, targetIndex).map((rank, index) => {
    const fullPrice = divisionPrice(rank);
    const amount =
      index === 0 && pricingConfig.rrAdjustment === "proportional"
        ? fullPrice * ((100 - safeRr) / 100)
        : fullPrice;
    return {
      label: `${rank.tier} ${rank.division} → next division${index === 0 ? ` (${100 - safeRr} RR remaining)` : ""}`,
      amount,
    };
  });

  const basePrice = lines.reduce((sum, line) => sum + line.amount, 0);
  const total = Math.ceil(basePrice);

  return {
    status: "ready",
    basePrice: Math.ceil(basePrice),
    total,
    lines,
  };
}

export function calculateQuotation(input: QuotationInput): PriceResult {
  if (input.service === "rank") {
    return calculateRankPrice(
      input.currentRank,
      input.targetRank,
      input.currentRr,
    );
  }

  const hourlyRate = pricingConfig.coachingPerHour;
  const total = hourlyRate * input.duration;
  return {
    status: "ready",
    basePrice: total,
    total,
    lines: [
      {
        label: `${input.duration} ${input.duration === 1 ? "hour" : "hours"} × ${hourlyRate}`,
        amount: total,
      },
    ],
  };
}
