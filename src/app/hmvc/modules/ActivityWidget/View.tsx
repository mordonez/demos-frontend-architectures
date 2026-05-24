"use client";

import React from "react";
import { useActivityController } from "./useController";
import { ACTIVITY_ICONS, ACTIVITY_COLORS } from "./model";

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

export function ActivityView() {
  const ctrl = useActivityController();

  return (
    <WidgetShell title="Activity Feed" badge="ActivityWidget">
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "0.4rem",
          maxHeight: "200px",
          overflowY: "auto",
          marginBottom: "0.6rem",
          paddingRight: "2px",
        }}
      >
        {ctrl.visibleItems.map((item) => (
          <div
            key={item.id}
            style={{
              display: "flex",
              alignItems: "flex-start",
              gap: "0.5rem",
              background: "#0d0d16",
              border: "1px solid #252535",
              borderRadius: "5px",
              padding: "0.45rem 0.6rem",
            }}
          >
            <span style={{ fontSize: "0.875rem", flexShrink: 0, lineHeight: 1.4 }}>
              {ACTIVITY_ICONS[item.type]}
            </span>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: "flex", gap: "0.3rem", alignItems: "baseline" }}>
                <span
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.68rem",
                    color: ACTIVITY_COLORS[item.type],
                    fontWeight: 600,
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    maxWidth: "120px",
                  }}
                >
                  {item.user}
                </span>
                <span
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.65rem",
                    color: "#9ca3af",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  }}
                >
                  {item.action}
                </span>
              </div>
              <div
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.6rem",
                  color: "#4b5563",
                }}
              >
                {item.time}
              </div>
            </div>
          </div>
        ))}
      </div>
      {ctrl.hasMore && (
        <button
          onClick={ctrl.loadMore}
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
          Load More ↓
        </button>
      )}
      {!ctrl.hasMore && (
        <div
          style={{
            textAlign: "center",
            fontFamily: "var(--font-mono)",
            fontSize: "0.65rem",
            color: "#4b5563",
          }}
        >
          — all caught up —
        </div>
      )}
    </WidgetShell>
  );
}
