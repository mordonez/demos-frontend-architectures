"use client";

import type { MicroFrontend } from "./types";

// ─────────────────────────────────────────────────────────────────────────────
// SHELL NAV  (tab bar navigation between MFEs)
// ─────────────────────────────────────────────────────────────────────────────

interface ShellNavProps {
  mfes: MicroFrontend[];
  activeId: string;
  loadingIds: Set<string>;
  onTabClick: (id: string) => void;
}

function colorRgb(hex: string): string {
  if (hex === "#3b82f6") return "59,130,246";
  if (hex === "#f97316") return "249,115,22";
  if (hex === "#22c55e") return "34,197,94";
  return "168,85,247";
}

export default function ShellNav({ mfes, activeId, loadingIds, onTabClick }: ShellNavProps) {
  return (
    <div
      style={{
        background: "#13131f",
        border: "1px solid #252535",
        borderRadius: 12,
        padding: "0.6rem 0.75rem",
        marginBottom: "1.25rem",
        display: "flex",
        alignItems: "center",
        gap: "0.5rem",
        flexWrap: "wrap",
      }}
    >
      {/* Shell label */}
      <span
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "0.65rem",
          color: "#ec4899",
          background: "rgba(236,72,153,0.1)",
          border: "1px solid rgba(236,72,153,0.3)",
          borderRadius: 4,
          padding: "0.15rem 0.5rem",
          letterSpacing: "0.08em",
          marginRight: "0.5rem",
        }}
      >
        SHELL
      </span>

      {/* Tabs */}
      {mfes.map((mfe) => {
        const isLoading = loadingIds.has(mfe.id);
        const isActive = activeId === mfe.id;
        return (
          <button
            key={mfe.id}
            onClick={() => !isLoading && onTabClick(mfe.id)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.4rem",
              background: isActive ? `rgba(${colorRgb(mfe.color)},0.12)` : "transparent",
              border: `1px solid ${isActive ? mfe.color + "55" : "#252535"}`,
              borderRadius: 7,
              padding: "0.35rem 0.75rem",
              color: isActive ? mfe.dotColor : "#6b7280",
              cursor: isLoading ? "wait" : "pointer",
              fontFamily: "var(--font-mono)",
              fontSize: "0.78rem",
              fontWeight: isActive ? 600 : 400,
              transition: "all 0.15s",
              opacity: isLoading ? 0.6 : 1,
            }}
          >
            {/* Health dot */}
            <span
              style={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                background: isLoading ? "#eab308" : mfe.dotColor,
                boxShadow: isLoading ? "0 0 6px rgba(234,179,8,0.6)" : `0 0 6px ${mfe.dotColor}88`,
                flexShrink: 0,
                animation: isLoading ? "pulse 1s ease-in-out infinite" : "none",
              }}
            />
            {mfe.name}
            {isLoading && (
              <span style={{ fontSize: "0.62rem", color: "#eab308" }}>loading…</span>
            )}
            {!isLoading && (
              <span
                style={{
                  fontSize: "0.6rem",
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid #252535",
                  borderRadius: 3,
                  padding: "0.05rem 0.3rem",
                  color: "#4b5563",
                }}
              >
                {mfe.version}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
