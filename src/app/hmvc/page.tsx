"use client";

import React, { useState, useCallback } from "react";
import DemoNav from "@/components/DemoNav";

// ═══════════════════════════════════════════════════════════════════
// SHARED UTILITIES
// ═══════════════════════════════════════════════════════════════════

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
      {/* Widget header with MVC label */}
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

// ═══════════════════════════════════════════════════════════════════
// WIDGET 1 — SALES (bar chart, filter: today/week/month)
// ═══════════════════════════════════════════════════════════════════

// Model
interface SalesModel {
  data: { label: string; today: number; week: number; month: number }[];
}

const SALES_MODEL: SalesModel = {
  data: [
    { label: "Mon", today: 42, week: 210, month: 820 },
    { label: "Tue", today: 58, week: 175, month: 940 },
    { label: "Wed", today: 31, week: 290, month: 710 },
    { label: "Thu", today: 74, week: 320, month: 1100 },
    { label: "Fri", today: 65, week: 245, month: 890 },
    { label: "Sat", today: 89, week: 380, month: 1250 },
    { label: "Sun", today: 47, week: 195, month: 760 },
  ],
};

type SalesFilter = "today" | "week" | "month";

// Controller hook
function useSalesController(model: SalesModel) {
  const [filter, setFilter] = useState<SalesFilter>("week");

  const setFilterToday = useCallback(() => setFilter("today"), []);
  const setFilterWeek = useCallback(() => setFilter("week"), []);
  const setFilterMonth = useCallback(() => setFilter("month"), []);

  const values = model.data.map((d) => d[filter]);
  const maxVal = Math.max(...values);

  return { filter, values, labels: model.data.map((d) => d.label), maxVal, setFilterToday, setFilterWeek, setFilterMonth };
}

// View
function SalesWidgetView() {
  const ctrl = useSalesController(SALES_MODEL);

  return (
    <WidgetShell title="Sales Overview" badge="SalesWidget">
      {/* Filter controls */}
      <div style={{ display: "flex", gap: "0.4rem", marginBottom: "0.875rem" }}>
        {(["today", "week", "month"] as SalesFilter[]).map((f) => (
          <button
            key={f}
            onClick={f === "today" ? ctrl.setFilterToday : f === "week" ? ctrl.setFilterWeek : ctrl.setFilterMonth}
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

// ═══════════════════════════════════════════════════════════════════
// WIDGET 2 — USERS (stat cards, refresh)
// ═══════════════════════════════════════════════════════════════════

// Model
interface UsersModel {
  total: number;
  active: number;
  new: number;
  churn: number;
}

const INITIAL_USERS: UsersModel = {
  total: 12847,
  active: 9231,
  new: 347,
  churn: 23,
};

// Controller hook
function useUsersController(initial: UsersModel) {
  const [data, setData] = useState<UsersModel>(initial);
  const [refreshing, setRefreshing] = useState(false);

  const handleRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setData({
        total: initial.total + Math.floor(Math.random() * 50 - 10),
        active: initial.active + Math.floor(Math.random() * 100 - 30),
        new: Math.floor(Math.random() * 100) + 300,
        churn: Math.floor(Math.random() * 15) + 15,
      });
      setRefreshing(false);
    }, 600);
  }, [initial]);

  return { data, refreshing, handleRefresh };
}

// View
function UsersWidgetView() {
  const ctrl = useUsersController(INITIAL_USERS);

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

// ═══════════════════════════════════════════════════════════════════
// WIDGET 3 — REVENUE (big number, currency toggle)
// ═══════════════════════════════════════════════════════════════════

// Model
interface RevenueModel {
  usd: number;
  eur: number;
  gbp: number;
  change: number; // % change
}

const REVENUE_MODEL: RevenueModel = {
  usd: 284750,
  eur: 261340,
  gbp: 224080,
  change: 12.4,
};

type Currency = "usd" | "eur" | "gbp";

const CURRENCY_SYMBOLS: Record<Currency, string> = { usd: "$", eur: "€", gbp: "£" };

// Controller hook
function useRevenueController(model: RevenueModel) {
  const [currency, setCurrency] = useState<Currency>("usd");

  const amount = model[currency];
  const symbol = CURRENCY_SYMBOLS[currency];

  const toggleCurrency = useCallback(() => {
    setCurrency((prev) =>
      prev === "usd" ? "eur" : prev === "eur" ? "gbp" : "usd"
    );
  }, []);

  return { currency, amount, symbol, change: model.change, toggleCurrency };
}

// View
function RevenueWidgetView() {
  const ctrl = useRevenueController(REVENUE_MODEL);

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
        Toggle Currency → {ctrl.currency === "usd" ? "EUR" : ctrl.currency === "eur" ? "GBP" : "USD"}
      </button>
    </WidgetShell>
  );
}

// ═══════════════════════════════════════════════════════════════════
// WIDGET 4 — ACTIVITY FEED (load more)
// ═══════════════════════════════════════════════════════════════════

// Model
interface ActivityItem {
  id: number;
  user: string;
  action: string;
  time: string;
  type: "purchase" | "signup" | "refund" | "login";
}

const ALL_ACTIVITIES: ActivityItem[] = [
  { id: 1, user: "alice@co.io", action: "purchased Laptop Pro", time: "2m ago", type: "purchase" },
  { id: 2, user: "bob@mail.com", action: "signed up", time: "5m ago", type: "signup" },
  { id: 3, user: "carol@org.net", action: "requested refund", time: "12m ago", type: "refund" },
  { id: 4, user: "dave@web.dev", action: "logged in", time: "18m ago", type: "login" },
  { id: 5, user: "eve@startup.io", action: "purchased Headphones", time: "25m ago", type: "purchase" },
  { id: 6, user: "frank@corp.co", action: "signed up", time: "31m ago", type: "signup" },
  { id: 7, user: "grace@lab.org", action: "purchased Keyboard", time: "44m ago", type: "purchase" },
  { id: 8, user: "heidi@io.dev", action: "logged in", time: "1h ago", type: "login" },
];

const ACTIVITY_ICONS: Record<ActivityItem["type"], string> = {
  purchase: "💳",
  signup: "✨",
  refund: "↩️",
  login: "🔑",
};

const ACTIVITY_COLORS: Record<ActivityItem["type"], string> = {
  purchase: AMBER,
  signup: "#10b981",
  refund: "#ef4444",
  login: "#3b82f6",
};

// Controller hook
function useActivityController(all: ActivityItem[]) {
  const [visibleCount, setVisibleCount] = useState(4);

  const visibleItems = all.slice(0, visibleCount);
  const hasMore = visibleCount < all.length;

  const loadMore = useCallback(() => {
    setVisibleCount((n) => Math.min(n + 2, all.length));
  }, [all.length]);

  return { visibleItems, hasMore, loadMore };
}

// View
function ActivityWidgetView() {
  const ctrl = useActivityController(ALL_ACTIVITIES);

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

// ═══════════════════════════════════════════════════════════════════
// DASHBOARD MVC (parent module)
// ═══════════════════════════════════════════════════════════════════

// Dashboard Model
interface DashboardModel {
  visibleWidgets: string[];
  layout: "2x2" | "list";
}

const WIDGET_REGISTRY = [
  { id: "sales", label: "Sales Overview" },
  { id: "users", label: "User Metrics" },
  { id: "revenue", label: "Revenue" },
  { id: "activity", label: "Activity Feed" },
];

// Dashboard Controller hook
function useDashboardController() {
  const [model, setModel] = useState<DashboardModel>({
    visibleWidgets: ["sales", "users", "revenue", "activity"],
    layout: "2x2",
  });

  const toggleWidget = useCallback((id: string) => {
    setModel((prev) => ({
      ...prev,
      visibleWidgets: prev.visibleWidgets.includes(id)
        ? prev.visibleWidgets.filter((w) => w !== id)
        : [...prev.visibleWidgets, id],
    }));
  }, []);

  const toggleLayout = useCallback(() => {
    setModel((prev) => ({
      ...prev,
      layout: prev.layout === "2x2" ? "list" : "2x2",
    }));
  }, []);

  return { model, toggleWidget, toggleLayout };
}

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
      <div style={{ paddingLeft: "0.875rem", borderLeft: `1px solid #252535`, marginLeft: "0.75rem" }}>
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
          <span style={{ color: AMBER }}>self-contained MVC</span> module.
          The Dashboard is{" "}
          <span style={{ color: AMBER }}>also an MVC</span> module that
          orchestrates child modules — no shared state, no prop drilling
          between siblings.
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
        {["Dashboard → SalesWidget", "Dashboard → UsersWidget", "Dashboard → RevenueWidget", "Dashboard → ActivityWidget"].map((flow) => (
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
// PAGE — Dashboard View (orchestrates child MVC modules)
// ═══════════════════════════════════════════════════════════════════

const WIDGET_COMPONENTS: Record<string, () => React.ReactElement> = {
  sales: SalesWidgetView,
  users: UsersWidgetView,
  revenue: RevenueWidgetView,
  activity: ActivityWidgetView,
};

export default function HMVCPage() {
  // Dashboard Controller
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
          <div>
            {model.visibleWidgets.length === 0 ? (
              <div
                style={{
                  background: "#13131f",
                  border: "1px dashed #252535",
                  borderRadius: "10px",
                  padding: "3rem",
                  textAlign: "center",
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.8rem",
                  color: "#4b5563",
                }}
              >
                No widgets visible. Toggle some above.
              </div>
            ) : (
              <div
                style={
                  model.layout === "2x2"
                    ? {
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: "1rem",
                      }
                    : {
                        display: "flex",
                        flexDirection: "column",
                        gap: "1rem",
                      }
                }
              >
                {model.visibleWidgets.map((id) => {
                  const Widget = WIDGET_COMPONENTS[id];
                  return Widget ? <Widget key={id} /> : null;
                })}
              </div>
            )}
          </div>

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
