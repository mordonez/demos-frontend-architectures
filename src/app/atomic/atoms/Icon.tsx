"use client";

export const ICON_MAP: Record<string, string> = {
  search: "🔍", bell: "🔔", star: "⭐", check: "✅", warning: "⚠️",
  rocket: "🚀", chart: "📊", user: "👤", chat: "💬", heart: "❤️",
  code: "💻", fire: "🔥", lock: "🔒", arrow: "→", plus: "+",
  close: "✕", settings: "⚙️", home: "🏠", mail: "📧", eye: "👁",
};

export interface IconAtomProps {
  name: string;
  size?: "sm" | "md" | "lg";
}

const ICON_SIZES = { sm: "0.85rem", md: "1.1rem", lg: "1.4rem" };

export function Icon({ name, size = "md" }: IconAtomProps) {
  return (
    <span style={{ fontSize: ICON_SIZES[size], lineHeight: 1, display: "inline-block" }}>
      {ICON_MAP[name] ?? "●"}
    </span>
  );
}
