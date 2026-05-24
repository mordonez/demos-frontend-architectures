"use client";

import React from "react";
import { useSalesController } from "./useController";
import { SalesFilter } from "./model";

const AMBER = "#f59e0b";
const AMBER_DIM = "rgba(245,158,11,0.1)";
const AMBER_BORDER = "rgba(245,158,11,0.3)";

function WidgetShell({
  title,
  badge,
  accentColor,
  children,
}: {
  title: string;
  badge?: string;
  accentColor?: string;
  children: React.ReactNode;
}) {
  const accent = accentColor ?? AMBER;
  return (
    <div
      style={{
        background: "#13131f",
        border: `1px solid ${accent}44`,
        borderRadius: "10px",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          background: `${accent}0d`,
          borderBottom: `1px solid ${accent}33`,
          padding: "0.6rem 0.875rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.78rem",
            fontWeight: 600,
            color: "#e2e8f0",
          }}
        >
          {title}
        </span>
        <div style={{ display: "flex", gap: "0.3rem", alignItems: "center" }}>
          {["MODEL", "VIEW", "CONTROLLER"].map((layer) => (
            <span
              key={layer}
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.55rem",
                letterSpacing: "0.08em",
                color: accent,
                background: `${accent}15`,
                border: `1px solid ${accent}33`,
                borderRadius: "3px",
                padding: "0.1rem 0.3rem",
              }}
            >
              {layer}
            </span>
          ))}
          {badge && (
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.6rem",
                color: "#4b5563",
                marginLeft: "0.25rem",
              }}
            >
              {badge}
            </span>
          )}
        </div>
      </div>
      <div style={{ padding: "0.875rem" }}>{children}</div>
    </div>
  );
}

export function SalesView() {
  const ctrl = useSalesController();

  return (
    <WidgetShell title="Sales Overview" badge="SalesWidget">
      {/* Filter controls */}
      <div style={{ display: "flex", gap: "0.4rem", marginBottom: "0.875rem" }}>
        {(["today", "week", "month"] as SalesFilter[]).map((f) => (
          <button
            key={f}
            onClick={
              f === "today"
                ? ctrl.setFilterToday
                : f === "week"
                ? ctrl.setFilterWeek
                : ctrl.setFilterMonth
            }
            style={{
              background: ctrl.filter === f ? AMBER_DIM : "transparent",
              border: `1px solid ${ctrl.filter === f ? AMBER_BORDER : "#252535"}`,
              borderRadius: "4px",
              padding: "0.2rem 0.6rem",
              color: ctrl.filter === f ? AMBER : "#6b7280",
              cursor: "pointer",
              fontFamily: "var(--font-mono)",
              fontSize: "0.68rem",
              transition: "all 0.15s",
              textTransform: "capitalize",
            }}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Bar chart */}
      <div
        style={{
          display: "flex",
          alignItems: "flex-end",
          gap: "0.4rem",
          height: "90px",
        }}
      >
        {ctrl.labels.map((label, i) => {
          const pct = ctrl.maxVal > 0 ? (ctrl.values[i] / ctrl.maxVal) * 100 : 0;
          return (
            <div
              key={label}
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "0.25rem",
                height: "100%",
                justifyContent: "flex-end",
              }}
            >
              <div
                style={{
                  width: "100%",
                  height: `${pct}%`,
                  background: `linear-gradient(180deg, ${AMBER} 0%, ${AMBER}88 100%)`,
                  borderRadius: "3px 3px 0 0",
                  transition: "height 0.35s ease",
                  minHeight: "3px",
                }}
              />
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.58rem",
                  color: "#4b5563",
                }}
              >
                {label}
              </span>
            </div>
          );
        })}
      </div>

      <div
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "0.65rem",
          color: "#4b5563",
          marginTop: "0.5rem",
          textAlign: "right",
        }}
      >
        Total: {ctrl.values.reduce((a, b) => a + b, 0).toLocaleString()} units
      </div>
    </WidgetShell>
  );
}
