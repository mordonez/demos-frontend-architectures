// Model — pure TypeScript, no React

export interface RevenueModel {
  usd: number;
  eur: number;
  gbp: number;
  change: number; // % change
}

export type Currency = "usd" | "eur" | "gbp";

export const CURRENCY_SYMBOLS: Record<Currency, string> = {
  usd: "$",
  eur: "€",
  gbp: "£",
};

export const REVENUE_MODEL: RevenueModel = {
  usd: 284750,
  eur: 261340,
  gbp: 224080,
  change: 12.4,
};
