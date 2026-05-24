import { useState, useCallback } from "react";
import { DashboardState, INITIAL_DASHBOARD_STATE } from "./model";

export function useDashboardController() {
  const [model, setModel] = useState<DashboardState>(INITIAL_DASHBOARD_STATE);

  const toggleWidget = useCallback((id: string) => {
    setModel((prev) => ({
      ...prev,
      visibleWidgets: prev.visibleWidgets.includes(id)
        ? prev.visibleWidgets.filter((w) => w !== id)
        : [...prev.visibleWidgets, id],
    }));
  }, []);

  const toggleLayout = useCallback(() => {
    setModel((prev) => ({
      ...prev,
      layout: prev.layout === "2x2" ? "list" : "2x2",
    }));
  }, []);

  return { model, toggleWidget, toggleLayout };
}
