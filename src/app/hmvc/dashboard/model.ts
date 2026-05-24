// Model — pure TypeScript, no React

export interface DashboardState {
  visibleWidgets: string[];
  layout: "2x2" | "list";
}

export interface WidgetRegistryEntry {
  id: string;
  label: string;
}

export const WIDGET_REGISTRY: WidgetRegistryEntry[] = [
  { id: "sales", label: "Sales Overview" },
  { id: "users", label: "User Metrics" },
  { id: "revenue", label: "Revenue" },
  { id: "activity", label: "Activity Feed" },
];

export const INITIAL_DASHBOARD_STATE: DashboardState = {
  visibleWidgets: ["sales", "users", "revenue", "activity"],
  layout: "2x2",
};
