import { useState, useCallback } from "react";
import { RevenueModel, Currency, CURRENCY_SYMBOLS, REVENUE_MODEL } from "./model";

export function useRevenueController(model: RevenueModel = REVENUE_MODEL) {
  const [currency, setCurrency] = useState<Currency>("usd");

  const amount = model[currency];
  const symbol = CURRENCY_SYMBOLS[currency];

  const toggleCurrency = useCallback(() => {
    setCurrency((prev) =>
      prev === "usd" ? "eur" : prev === "eur" ? "gbp" : "usd"
    );
  }, []);

  return { currency, amount, symbol, change: model.change, toggleCurrency };
}
