"use client";

import { ALL_TAGS, TAG_COLORS } from "./types";

export function TagCloud({
  activeTag,
  onSelect,
}: {
  activeTag: string | null;
  onSelect: (tag: string | null) => void;
}) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
      <button
        onClick={() => onSelect(null)}
        style={{
          background: activeTag === null ? "#ef4444" : "#1a1a2e",
          color: activeTag === null ? "#fff" : "#94a3b8",
          border: `1px solid ${activeTag === null ? "#ef4444" : "#252535"}`,
          borderRadius: 6,
          padding: "5px 12px",
          fontSize: 12,
          fontWeight: 600,
          cursor: "pointer",
          transition: "all 0.15s",
        }}
      >
        All
      </button>
      {ALL_TAGS.map((tag) => {
        const c = TAG_COLORS[tag] ?? {
          bg: "#1e2535",
          text: "#94a3b8",
          border: "#334155",
        };
        const isActive = activeTag === tag;
        return (
          <button
            key={tag}
            onClick={() => onSelect(isActive ? null : tag)}
            style={{
              background: isActive ? c.border : c.bg,
              color: isActive ? "#fff" : c.text,
              border: `1px solid ${c.border}`,
              borderRadius: 6,
              padding: "5px 12px",
              fontSize: 12,
              fontWeight: 600,
              cursor: "pointer",
              transition: "all 0.15s",
            }}
          >
            {tag}
          </button>
        );
      })}
    </div>
  );
}
