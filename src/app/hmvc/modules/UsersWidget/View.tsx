"use client";

import React from "react";
import { useUsersController } from "./useController";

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

export function UsersView() {
  const ctrl = useUsersController();

  const stats = [
    { label: "Total Users", value: ctrl.data.total.toLocaleString(), color: "#e2e8f0" },
    { label: "Active Now", value: ctrl.data.active.toLocaleString(), color: "#10b981" },
    { label: "New Today", value: `+${ctrl.data.new}`, color: AMBER },
    { label: "Churn", value: `-${ctrl.data.churn}`, color: "#ef4444" },
  ];

  return (
    <WidgetShell title="User Metrics" badge="UsersWidget">
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "0.5rem",
          marginBottom: "0.75rem",
        }}
      >
        {stats.map((s) => (
          <div
            key={s.label}
            style={{
              background: "#0d0d16",
              border: "1px solid #252535",
              borderRadius: "6px",
              padding: "0.5rem 0.625rem",
            }}
          >
            <div
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.62rem",
                color: "#4b5563",
                marginBottom: "0.2rem",
              }}
            >
              {s.label}
            </div>
            <div
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "1rem",
                fontWeight: 700,
                color: s.color,
                opacity: ctrl.refreshing ? 0.4 : 1,
                transition: "opacity 0.2s",
              }}
            >
              {s.value}
            </div>
          </div>
        ))}
      </div>
      <button
        onClick={ctrl.handleRefresh}
        disabled={ctrl.refreshing}
        style={{
          width: "100%",
          background: ctrl.refreshing ? "transparent" : AMBER_DIM,
          border: `1px solid ${AMBER_BORDER}`,
          borderRadius: "5px",
          padding: "0.35rem",
          color: ctrl.refreshing ? "#4b5563" : AMBER,
          cursor: ctrl.refreshing ? "not-allowed" : "pointer",
          fontFamily: "var(--font-mono)",
          fontSize: "0.7rem",
          transition: "all 0.15s",
        }}
      >
        {ctrl.refreshing ? "Refreshing…" : "↺ Refresh"}
      </button>
    </WidgetShell>
  );
}
