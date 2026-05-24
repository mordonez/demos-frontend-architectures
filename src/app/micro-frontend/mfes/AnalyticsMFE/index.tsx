"use client";

import { useState } from "react";

// ─────────────────────────────────────────────────────────────────────────────
// Analytics MFE  (Team Gamma · v3.0.1 · green tint)
// Isolation rule: imports ONLY from React — no cross-MFE dependencies.
// Cross-app communication is done by the shell via the shared event bus.
// ─────────────────────────────────────────────────────────────────────────────

type Metric = "requests" | "errors" | "latency" | "users";
type Range = "1h" | "6h" | "24h" | "7d";

const ANALYTICS_DATA: Record<Metric, Record<Range, number[]>> = {
  requests: {
    "1h":  [42, 58, 61, 77, 55, 90, 83, 71],
    "6h":  [120, 145, 98, 210, 187, 230, 175, 190],
    "24h": [800, 950, 1100, 870, 990, 1250, 1180, 1050],
    "7d":  [6500, 7200, 6800, 8100, 7900, 8500, 9200, 8800],
  },
  errors: {
    "1h":  [2, 0, 1, 3, 0, 5, 2, 1],
    "6h":  [8, 3, 12, 5, 7, 2, 9, 4],
    "24h": [34, 28, 41, 19, 38, 22, 31, 27],
    "7d":  [180, 145, 210, 160, 195, 140, 175, 155],
  },
  latency: {
    "1h":  [45, 52, 48, 61, 55, 79, 63, 58],
    "6h":  [55, 48, 72, 61, 58, 82, 65, 70],
    "24h": [62, 71, 58, 85, 69, 77, 63, 72],
    "7d":  [58, 65, 70, 63, 75, 68, 72, 66],
  },
  users: {
    "1h":  [12, 18, 22, 19, 31, 28, 35, 29],
    "6h":  [85, 97, 78, 112, 104, 120, 95, 108],
    "24h": [450, 520, 480, 610, 575, 640, 590, 555],
    "7d":  [2800, 3100, 2950, 3400, 3250, 3600, 3900, 3700],
  },
};

const METRIC_META: Record<Metric, { label: string; unit: string; color: string }> = {
  requests: { label: "Requests", unit: "req", color: "#22c55e" },
  errors:   { label: "Errors",   unit: "err", color: "#ef4444" },
  latency:  { label: "Latency",  unit: "ms",  color: "#eab308" },
  users:    { label: "Users",    unit: "usr", color: "#22d3ee" },
};

function BarChart({ data, color }: { data: number[]; color: string }) {
  const max = Math.max(...data);
  return (
    <div style={{ display: "flex", alignItems: "flex-end", gap: 4, height: 80 }}>
      {data.map((v, i) => (
        <div
          key={i}
          title={String(v)}
          style={{
            flex: 1,
            height: `${(v / max) * 100}%`,
            minHeight: 4,
            background: `linear-gradient(to top, ${color}, ${color}88)`,
            borderRadius: "3px 3px 0 0",
            transition: "height 0.35s ease",
            cursor: "default",
          }}
        />
      ))}
    </div>
  );
}

interface AnalyticsMFEProps {
  onEvent?: (type: string, payload: string) => void;
}

export default function AnalyticsMFE({ onEvent }: AnalyticsMFEProps) {
  const [metric, setMetric] = useState<Metric>("requests");
  const [range, setRange] = useState<Range>("24h");

  const data = ANALYTICS_DATA[metric][range];
  const meta = METRIC_META[metric];
  const total = data.reduce((a, b) => a + b, 0);
  const avg = Math.round(total / data.length);
  const peak = Math.max(...data);

  const onChange = (m: Metric, r: Range) => {
    setMetric(m);
    setRange(r);
    onEvent?.("METRIC_CHANGED", `metric=${m} range=${r}`);
  };

  return (
    <div
      style={{
        minHeight: 420,
        background: "linear-gradient(135deg, rgba(22,163,74,0.08) 0%, rgba(13,13,22,0) 60%)",
        border: "1px solid rgba(22,163,74,0.2)",
        borderRadius: 12,
        padding: "1.75rem",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1.25rem" }}>
        <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#22c55e", boxShadow: "0 0 8px rgba(34,197,94,0.7)" }} />
        <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: "#22c55e", letterSpacing: "0.1em", textTransform: "uppercase" }}>
          Analytics MFE · Team Gamma
        </span>
      </div>

      {/* Metric selector */}
      <div style={{ display: "flex", gap: "0.4rem", marginBottom: "0.75rem", flexWrap: "wrap" }}>
        {(Object.keys(METRIC_META) as Metric[]).map((m) => (
          <button
            key={m}
            onClick={() => onChange(m, range)}
            style={{
              background: metric === m ? "rgba(34,197,94,0.15)" : "transparent",
              border: `1px solid ${metric === m ? "rgba(34,197,94,0.5)" : "#252535"}`,
              borderRadius: 6,
              padding: "0.25rem 0.6rem",
              color: metric === m ? "#4ade80" : "#6b7280",
              cursor: "pointer",
              fontFamily: "var(--font-mono)",
              fontSize: "0.72rem",
              fontWeight: metric === m ? 600 : 400,
            }}
          >
            {METRIC_META[m].label}
          </button>
        ))}
        <div style={{ marginLeft: "auto", display: "flex", gap: "0.3rem" }}>
          {(["1h", "6h", "24h", "7d"] as Range[]).map((r) => (
            <button
              key={r}
              onClick={() => onChange(metric, r)}
              style={{
                background: range === r ? "rgba(34,197,94,0.15)" : "transparent",
                border: `1px solid ${range === r ? "rgba(34,197,94,0.5)" : "#252535"}`,
                borderRadius: 6,
                padding: "0.25rem 0.5rem",
                color: range === r ? "#4ade80" : "#6b7280",
                cursor: "pointer",
                fontFamily: "var(--font-mono)",
                fontSize: "0.68rem",
              }}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      {/* Stats row */}
      <div style={{ display: "flex", gap: "1rem", marginBottom: "1rem", flexWrap: "wrap" }}>
        {[{ label: "Total", val: total.toLocaleString() }, { label: "Avg", val: avg.toLocaleString() }, { label: "Peak", val: peak.toLocaleString() }].map(({ label, val }) => (
          <div key={label} style={{ background: "rgba(34,197,94,0.06)", border: "1px solid rgba(34,197,94,0.15)", borderRadius: 8, padding: "0.6rem 1rem" }}>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.62rem", color: "#4b5563", textTransform: "uppercase", letterSpacing: "0.08em" }}>{label}</div>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: "1.1rem", fontWeight: 700, color: meta.color }}>{val}</div>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", color: "#4b5563" }}>{meta.unit}</div>
          </div>
        ))}
      </div>

      {/* Chart */}
      <div style={{ background: "rgba(0,0,0,0.2)", borderRadius: 8, padding: "1rem", marginBottom: "0.5rem" }}>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "#4b5563", marginBottom: "0.5rem" }}>
          {meta.label} over {range}
        </div>
        <BarChart data={data} color={meta.color} />
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: "0.4rem" }}>
          {["T-7", "T-6", "T-5", "T-4", "T-3", "T-2", "T-1", "Now"].map((t) => (
            <span key={t} style={{ fontFamily: "var(--font-mono)", fontSize: "0.6rem", color: "#374151" }}>{t}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
