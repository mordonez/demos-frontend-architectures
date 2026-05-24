"use client";

import React from "react";
import DemoNav from "@/components/DemoNav";
import { useDashboardController } from "./dashboard/useController";
import { DashboardView } from "./dashboard/View";
import { WIDGET_REGISTRY } from "./dashboard/model";

// ═══════════════════════════════════════════════════════════════════
// SHARED CONSTANTS
// ═══════════════════════════════════════════════════════════════════

const AMBER = "#f59e0b";
const AMBER_DIM = "rgba(245,158,11,0.1)";
const AMBER_BORDER = "rgba(245,158,11,0.3)";

// ═══════════════════════════════════════════════════════════════════
// HIERARCHY SIDEBAR
// ═══════════════════════════════════════════════════════════════════

function HierarchySidebar({ visibleWidgets }: { visibleWidgets: string[] }) {
  return (
    <div
      style={{
        background: "#13131f",
        border: "1px solid #252535",
        borderRadius: "10px",
        padding: "1rem",
      }}
    >
      <h3
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "0.68rem",
          letterSpacing: "0.1em",
          color: "#6b7280",
          textTransform: "uppercase",
          margin: "0 0 0.875rem",
        }}
      >
        Module Hierarchy
      </h3>

      {/* Dashboard root */}
      <div
        style={{
          background: AMBER_DIM,
          border: `1px solid ${AMBER_BORDER}`,
          borderRadius: "6px",
          padding: "0.5rem 0.75rem",
          marginBottom: "0.5rem",
        }}
      >
        <div
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.72rem",
            fontWeight: 700,
            color: AMBER,
          }}
        >
          DashboardModule
        </div>
        <div
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.62rem",
            color: "#6b7280",
            marginTop: "0.15rem",
          }}
        >
          Model · View · Controller
        </div>
      </div>

      {/* Connector line + children */}
      <div
        style={{
          paddingLeft: "0.875rem",
          borderLeft: `1px solid #252535`,
          marginLeft: "0.75rem",
        }}
      >
        {WIDGET_REGISTRY.map((w, i) => {
          const active = visibleWidgets.includes(w.id);
          const isLast = i === WIDGET_REGISTRY.length - 1;
          return (
            <div
              key={w.id}
              style={{
                position: "relative",
                paddingLeft: "0.875rem",
                marginBottom: isLast ? 0 : "0.4rem",
              }}
            >
              {/* horizontal connector */}
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  top: "50%",
                  width: "0.875rem",
                  height: "1px",
                  background: "#252535",
                  transform: "translateY(-50%)",
                }}
              />
              <div
                style={{
                  background: active ? "#0d0d16" : "transparent",
                  border: `1px solid ${active ? "#252535" : "#1a1a2e"}`,
                  borderRadius: "5px",
                  padding: "0.35rem 0.6rem",
                  opacity: active ? 1 : 0.4,
                  transition: "opacity 0.2s",
                }}
              >
                <div
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.7rem",
                    color: active ? "#e2e8f0" : "#4b5563",
                    fontWeight: 500,
                  }}
                >
                  {w.label}
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.58rem",
                    color: active ? AMBER : "#252535",
                    marginTop: "0.1rem",
                  }}
                >
                  {active ? "● active" : "○ hidden"}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* HMVC vs MVC explanation */}
      <div
        style={{
          marginTop: "1rem",
          background: `${AMBER}0a`,
          border: `1px solid ${AMBER}22`,
          borderRadius: "6px",
          padding: "0.7rem",
        }}
      >
        <div
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.62rem",
            color: AMBER,
            letterSpacing: "0.08em",
            marginBottom: "0.4rem",
          }}
        >
          HMVC KEY IDEA
        </div>
        <div
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.68rem",
            color: "#9ca3af",
            lineHeight: 1.65,
          }}
        >
          Each widget is a{" "}
          <span style={{ color: AMBER }}>self-contained MVC</span> module. The
          Dashboard is{" "}
          <span style={{ color: AMBER }}>also an MVC</span> module that
          orchestrates child modules — no shared state, no prop drilling between
          siblings.
        </div>
      </div>

      {/* Diagram: H in HMVC */}
      <div style={{ marginTop: "0.875rem" }}>
        <div
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.6rem",
            color: "#4b5563",
            letterSpacing: "0.08em",
            marginBottom: "0.4rem",
            textTransform: "uppercase",
          }}
        >
          Request / sub-request flow
        </div>
        {[
          "Dashboard → SalesWidget",
          "Dashboard → UsersWidget",
          "Dashboard → RevenueWidget",
          "Dashboard → ActivityWidget",
        ].map((flow) => (
          <div
            key={flow}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.3rem",
              marginBottom: "0.2rem",
            }}
          >
            <div
              style={{
                width: "4px",
                height: "4px",
                borderRadius: "50%",
                background: AMBER,
                flexShrink: 0,
              }}
            />
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.62rem",
                color: "#6b7280",
              }}
            >
              {flow}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════
// HMVC vs MVC EXPLANATION PANEL
// ═══════════════════════════════════════════════════════════════════

function HMVCExplanation() {
  const rows = [
    {
      aspect: "Unit of organisation",
      mvc: "One flat MVC triad",
      hmvc: "Nested MVC triads (hierarchy)",
    },
    {
      aspect: "Widget independence",
      mvc: "Shared controller / state",
      hmvc: "Each widget owns its M+V+C",
    },
    {
      aspect: "Data coupling",
      mvc: "Controller knows all views",
      hmvc: "Parent delegates to child controllers",
    },
    {
      aspect: "Reuse",
      mvc: "Extract into components",
      hmvc: "Drop in any MVC module anywhere",
    },
    {
      aspect: "Testing",
      mvc: "Test whole controller at once",
      hmvc: "Test each module in isolation",
    },
  ];

  return (
    <div
      style={{
        background: "#13131f",
        border: "1px solid #252535",
        borderRadius: "10px",
        padding: "1.25rem",
      }}
    >
      <h3
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "0.7rem",
          letterSpacing: "0.12em",
          color: "#6b7280",
          textTransform: "uppercase",
          margin: "0 0 1rem",
        }}
      >
        HMVC vs MVC — Key Differences
      </h3>

      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              {["Aspect", "MVC (flat)", "HMVC (hierarchical)"].map((h, i) => (
                <th
                  key={h}
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.65rem",
                    color: i === 2 ? AMBER : "#4b5563",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    textAlign: "left",
                    padding: "0.4rem 0.75rem",
                    borderBottom: `1px solid ${i === 2 ? AMBER_BORDER : "#252535"}`,
                    background: i === 2 ? AMBER_DIM : "transparent",
                    borderRadius: i === 2 ? "4px 4px 0 0" : undefined,
                  }}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr
                key={row.aspect}
                style={{
                  background: i % 2 === 0 ? "#0d0d1688" : "transparent",
                }}
              >
                <td
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.7rem",
                    color: "#9ca3af",
                    padding: "0.45rem 0.75rem",
                    borderBottom: "1px solid #1a1a2a",
                  }}
                >
                  {row.aspect}
                </td>
                <td
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.68rem",
                    color: "#6b7280",
                    padding: "0.45rem 0.75rem",
                    borderBottom: "1px solid #1a1a2a",
                  }}
                >
                  {row.mvc}
                </td>
                <td
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.68rem",
                    color: AMBER,
                    padding: "0.45rem 0.75rem",
                    borderBottom: "1px solid #1a1a2a",
                    background: `${AMBER}06`,
                  }}
                >
                  {row.hmvc}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════
// PAGE — orchestrates DashboardModule
// ═══════════════════════════════════════════════════════════════════

export default function HMVCPage() {
  const { model, toggleWidget, toggleLayout } = useDashboardController();

  return (
    <div style={{ minHeight: "100vh", background: "#0d0d16", color: "#e2e8f0" }}>
      <DemoNav title="HMVC" subtitle="Hierarchical MVC — Analytics Dashboard" />

      <main style={{ maxWidth: "1280px", margin: "0 auto", padding: "2rem 1.5rem" }}>

        {/* Page header / Dashboard Controller UI */}
        <div
          style={{
            background: "#13131f",
            border: "1px solid #252535",
            borderRadius: "10px",
            padding: "0.875rem 1.25rem",
            marginBottom: "1.25rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "0.75rem",
          }}
        >
          <div>
            <div
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.65rem",
                color: "#4b5563",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                marginBottom: "0.2rem",
              }}
            >
              DashboardController — widget visibility
            </div>
            <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap" }}>
              {WIDGET_REGISTRY.map((w) => {
                const active = model.visibleWidgets.includes(w.id);
                return (
                  <button
                    key={w.id}
                    onClick={() => toggleWidget(w.id)}
                    style={{
                      background: active ? AMBER_DIM : "transparent",
                      border: `1px solid ${active ? AMBER_BORDER : "#252535"}`,
                      borderRadius: "4px",
                      padding: "0.2rem 0.65rem",
                      color: active ? AMBER : "#4b5563",
                      cursor: "pointer",
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.68rem",
                      transition: "all 0.15s",
                    }}
                  >
                    {active ? "✓ " : ""}
                    {w.label}
                  </button>
                );
              })}
            </div>
          </div>
          <button
            onClick={toggleLayout}
            style={{
              background: "transparent",
              border: "1px solid #252535",
              borderRadius: "5px",
              padding: "0.35rem 0.75rem",
              color: "#6b7280",
              cursor: "pointer",
              fontFamily: "var(--font-mono)",
              fontSize: "0.68rem",
              transition: "all 0.15s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = AMBER_BORDER;
              e.currentTarget.style.color = AMBER;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "#252535";
              e.currentTarget.style.color = "#6b7280";
            }}
          >
            {model.layout === "2x2" ? "⊟ List View" : "⊞ Grid View"}
          </button>
        </div>

        {/* Main content: widgets + sidebar */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 260px",
            gap: "1.25rem",
            marginBottom: "1.5rem",
            alignItems: "start",
          }}
        >
          {/* Dashboard View — widget grid */}
          <DashboardView model={model} />

          {/* Sidebar — hierarchy tree */}
          <HierarchySidebar visibleWidgets={model.visibleWidgets} />
        </div>

        {/* Bottom — HMVC vs MVC explanation */}
        <div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.75rem",
              marginBottom: "1rem",
            }}
          >
            <h3
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.7rem",
                letterSpacing: "0.12em",
                color: "#6b7280",
                textTransform: "uppercase",
                margin: 0,
              }}
            >
              How HMVC differs from MVC
            </h3>
            <div style={{ height: "1px", flex: 1, background: "#252535" }} />
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.65rem",
                color: AMBER,
                background: AMBER_DIM,
                border: `1px solid ${AMBER_BORDER}`,
                borderRadius: "4px",
                padding: "0.15rem 0.5rem",
              }}
            >
              each module is independent
            </span>
          </div>
          <HMVCExplanation />
        </div>
      </main>
    </div>
  );
}
