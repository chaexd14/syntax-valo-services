import { pricingConfig } from "@/config/pricing";
import type { ServiceId } from "@/types/service";

export const services: Array<{
  id: ServiceId;
  name: string;
  shortName: string;
  description: string;
  startingPrice: number;
  note: string;
}> = [
  {
    id: "rank",
    name: "Rank Boosting",
    shortName: "Rank",
    description: "Build a division-by-division estimate from your current rank and RR to your target.",
    startingPrice: pricingConfig.rankPerDivision.Iron,
    note: "Account sharing and rank manipulation may violate Riot Games rules and can result in penalties.",
  },
  {
    id: "coaching",
    name: "Personal Coaching",
    shortName: "Coach",
    description: "Focused one-to-one sessions for mechanics, game sense, positioning, and decisions.",
    startingPrice: pricingConfig.coachingPerHour,
    note: "Session scope and schedule are confirmed directly before payment arrangements.",
  },
];
