"use client";

export type BadgeColor = "blue" | "green" | "red" | "yellow" | "purple" | "gray" | "lime";

export interface BadgeAtomProps {
  label: string;
  color?: BadgeColor;
}

export const BADGE_COLORS: Record<BadgeColor, { bg: string; text: string; border: string }> = {
  blue:   { bg: "rgba(59,130,246,0.12)",  text: "#60a5fa", border: "rgba(59,130,246,0.3)"  },
  green:  { bg: "rgba(34,197,94,0.12)",   text: "#4ade80", border: "rgba(34,197,94,0.3)"   },
  red:    { bg: "rgba(239,68,68,0.12)",   text: "#f87171", border: "rgba(239,68,68,0.3)"   },
  yellow: { bg: "rgba(234,179,8,0.12)",   text: "#fbbf24", border: "rgba(234,179,8,0.3)"   },
  purple: { bg: "rgba(168,85,247,0.12)",  text: "#c084fc", border: "rgba(168,85,247,0.3)"  },
  gray:   { bg: "rgba(107,114,128,0.12)", text: "#9ca3af", border: "rgba(107,114,128,0.3)" },
  lime:   { bg: "rgba(132,204,22,0.12)",  text: "#84cc16", border: "rgba(132,204,22,0.3)"  },
};

export function Badge({ label, color = "lime" }: BadgeAtomProps) {
  const c = BADGE_COLORS[color];
  return (
    <span
      style={{
        display: "inline-block",
        background: c.bg,
        color: c.text,
        border: `1px solid ${c.border}`,
        borderRadius: 5,
        padding: "0.12rem 0.5rem",
        fontFamily: "var(--font-mono)",
        fontSize: "0.68rem",
        fontWeight: 600,
        whiteSpace: "nowrap" as const,
      }}
    >
      {label}
    </span>
  );
}
