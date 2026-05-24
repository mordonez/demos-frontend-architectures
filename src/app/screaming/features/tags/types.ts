export type Tag = string;

export const ALL_TAGS: Tag[] = [
  "React",
  "TypeScript",
  "Architecture",
  "CSS",
  "Performance",
  "Testing",
];

export const TAG_COLORS: Record<string, { bg: string; text: string; border: string }> = {
  React: { bg: "#1e3a5f", text: "#60a5fa", border: "#1d4ed8" },
  TypeScript: { bg: "#1e3a5f", text: "#818cf8", border: "#4338ca" },
  Architecture: { bg: "#3b1f2b", text: "#f87171", border: "#ef4444" },
  CSS: { bg: "#1a3a2a", text: "#4ade80", border: "#16a34a" },
  Performance: { bg: "#2d2210", text: "#fb923c", border: "#ea580c" },
  Testing: { bg: "#1e2d3d", text: "#38bdf8", border: "#0284c7" },
};
