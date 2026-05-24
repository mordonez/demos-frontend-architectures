"use client";

import type { MicroFrontend, MFEStatus } from "./types";

// ─────────────────────────────────────────────────────────────────────────────
// MFE REGISTRY SIDEBAR
// ─────────────────────────────────────────────────────────────────────────────

interface MFERegistryProps {
  mfes: MicroFrontend[];
  activeId: string;
  loadingIds: Set<string>;
  loadedIds: Set<string>;
}

export default function MFERegistry({ mfes, activeId, loadingIds, loadedIds }: MFERegistryProps) {
  return (
    <div
      style={{
        background: "#13131f",
        border: "1px solid #252535",
        borderRadius: 12,
        padding: "1.25rem",
        height: "fit-content",
      }}
    >
      <h3
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "0.65rem",
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          color: "#6b7280",
          margin: "0 0 1rem",
        }}
      >
        MFE Registry
      </h3>

      <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
        {mfes.map((mfe) => {
          const isLoading = loadingIds.has(mfe.id);
          const isLoaded = loadedIds.has(mfe.id);
          const status: MFEStatus = isLoading ? "loading" : isLoaded ? "loaded" : "error";
          return (
            <div
              key={mfe.id}
              style={{
                background: "rgba(255,255,255,0.02)",
                border: `1px solid ${activeId === mfe.id ? mfe.color + "44" : "#1e1e30"}`,
                borderRadius: 8,
                padding: "0.7rem 0.85rem",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "0.3rem" }}>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.78rem", fontWeight: 600, color: mfe.dotColor }}>
                  {mfe.name}
                </span>
                <span
                  style={{
                    fontSize: "0.6rem",
                    background: status === "loaded" ? "rgba(34,197,94,0.1)" : status === "loading" ? "rgba(234,179,8,0.1)" : "rgba(239,68,68,0.1)",
                    color: status === "loaded" ? "#4ade80" : status === "loading" ? "#fbbf24" : "#f87171",
                    border: `1px solid ${status === "loaded" ? "rgba(34,197,94,0.3)" : status === "loading" ? "rgba(234,179,8,0.3)" : "rgba(239,68,68,0.3)"}`,
                    borderRadius: 4,
                    padding: "0.1rem 0.35rem",
                    fontFamily: "var(--font-mono)",
                  }}
                >
                  {status}
                </span>
              </div>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.67rem", color: "#4b5563" }}>{mfe.team}</div>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.67rem", color: "#374151", marginTop: "0.15rem" }}>{mfe.version}</div>
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <div style={{ marginTop: "1.25rem", paddingTop: "1rem", borderTop: "1px solid #1e1e30" }}>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.62rem", color: "#4b5563", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "0.5rem" }}>
          Status
        </div>
        {[{ s: "loaded", c: "#4ade80" }, { s: "loading", c: "#fbbf24" }, { s: "error", c: "#f87171" }].map(({ s, c }) => (
          <div key={s} style={{ display: "flex", alignItems: "center", gap: "0.4rem", marginBottom: "0.3rem" }}>
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: c }} />
            <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: "#6b7280" }}>{s}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
