import type { RankSelection } from "@/types/rank";
import type { ServiceId } from "@/types/service";

export type PriceLine = {
  label: string;
  amount: number;
};

export type PriceResult = {
  status: "ready" | "custom" | "invalid";
  basePrice: number;
  total: number;
  lines: PriceLine[];
  message?: string;
};

export type QuotationInput = {
  service: ServiceId;
  currentRank: RankSelection;
  targetRank: RankSelection;
  currentRr: number;
  duration: number;
  focus: string;
  preferences: string[];
};
