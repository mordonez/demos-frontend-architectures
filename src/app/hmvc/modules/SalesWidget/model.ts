// Model — pure TypeScript, no React

export interface SalesData {
  label: string;
  today: number;
  week: number;
  month: number;
}

export interface SalesModel {
  data: SalesData[];
}

export type SalesFilter = "today" | "week" | "month";

export const SALES_MODEL: SalesModel = {
  data: [
    { label: "Mon", today: 42, week: 210, month: 820 },
    { label: "Tue", today: 58, week: 175, month: 940 },
    { label: "Wed", today: 31, week: 290, month: 710 },
    { label: "Thu", today: 74, week: 320, month: 1100 },
    { label: "Fri", today: 65, week: 245, month: 890 },
    { label: "Sat", today: 89, week: 380, month: 1250 },
    { label: "Sun", today: 47, week: 195, month: 760 },
  ],
};
