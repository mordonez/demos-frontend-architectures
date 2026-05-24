"use client";

import React from "react";
import { useRevenueController } from "./useController";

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

export function RevenueView() {
  const ctrl = useRevenueController();

  return (
    <WidgetShell title="Revenue" badge="RevenueWidget">
      <div style={{ textAlign: "center", padding: "0.5rem 0 0.75rem" }}>
        <div
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.68rem",
            color: "#4b5563",
            marginBottom: "0.3rem",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
          }}
        >
          Monthly Revenue
        </div>
        <div
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "2rem",
            fontWeight: 800,
            color: AMBER,
            lineHeight: 1,
            marginBottom: "0.4rem",
            transition: "all 0.2s",
          }}
        >
          {ctrl.symbol}
          {ctrl.amount.toLocaleString()}
        </div>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.3rem",
            background: "rgba(16,185,129,0.1)",
            border: "1px solid rgba(16,185,129,0.25)",
            borderRadius: "4px",
            padding: "0.15rem 0.5rem",
          }}
        >
          <span style={{ color: "#10b981", fontSize: "0.75rem" }}>▲</span>
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.72rem",
              color: "#10b981",
              fontWeight: 600,
            }}
          >
            {ctrl.change}% vs last month
          </span>
        </div>
      </div>

      <button
        onClick={ctrl.toggleCurrency}
        style={{
          width: "100%",
          background: AMBER_DIM,
          border: `1px solid ${AMBER_BORDER}`,
          borderRadius: "5px",
          padding: "0.35rem",
          color: AMBER,
          cursor: "pointer",
          fontFamily: "var(--font-mono)",
          fontSize: "0.7rem",
          transition: "all 0.15s",
        }}
      >
        Toggle Currency →{" "}
        {ctrl.currency === "usd" ? "EUR" : ctrl.currency === "eur" ? "GBP" : "USD"}
      </button>
    </WidgetShell>
  );
}
