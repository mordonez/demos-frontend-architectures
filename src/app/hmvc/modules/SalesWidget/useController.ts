import { useState, useCallback } from "react";
import { SalesModel, SalesFilter, SALES_MODEL } from "./model";

export function useSalesController(model: SalesModel = SALES_MODEL) {
  const [filter, setFilter] = useState<SalesFilter>("week");

  const setFilterToday = useCallback(() => setFilter("today"), []);
  const setFilterWeek = useCallback(() => setFilter("week"), []);
  const setFilterMonth = useCallback(() => setFilter("month"), []);

  const values = model.data.map((d) => d[filter]);
  const maxVal = Math.max(...values);

  return {
    filter,
    values,
    labels: model.data.map((d) => d.label),
    maxVal,
    setFilterToday,
    setFilterWeek,
    setFilterMonth,
  };
}
