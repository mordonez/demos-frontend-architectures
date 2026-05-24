"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import DemoNav from "@/components/DemoNav";

import type { MicroFrontend, MFEEvent } from "./shell/types";
import { eventBus } from "./shell/EventBus";
import MFERegistry from "./shell/MFERegistry";
import ShellNav from "./shell/ShellNav";

import UserProfileMFE from "./mfes/UserProfileMFE";
import NotificationsMFE from "./mfes/NotificationsMFE";
import AnalyticsMFE from "./mfes/AnalyticsMFE";
import ChatMFE from "./mfes/ChatMFE";

// ─────────────────────────────────────────────────────────────────────────────
// MFE REGISTRY  (shell-level metadata + component mapping)
// ─────────────────────────────────────────────────────────────────────────────

const MFE_REGISTRY: MicroFrontend[] = [
  { id: "user-profile",  name: "UserProfile",   team: "Team Alpha", version: "v2.1.0", color: "#3b82f6", dotColor: "#60a5fa", component: UserProfileMFE  },
  { id: "notifications", name: "Notifications", team: "Team Beta",  version: "v1.5.2", color: "#f97316", dotColor: "#fb923c", component: NotificationsMFE },
  { id: "analytics",     name: "Analytics",     team: "Team Gamma", version: "v3.0.1", color: "#22c55e", dotColor: "#4ade80", component: AnalyticsMFE    },
  { id: "chat",          name: "Chat",          team: "Team Delta", version: "v1.0.8", color: "#a855f7", dotColor: "#c084fc", component: ChatMFE         },
];

// Helper: map MFE id → source name used in event bus log colouring
function colorForSource(source: string): string {
  const mfe = MFE_REGISTRY.find(
    (m) => source.toLowerCase().includes(m.id.replace("-", "").toLowerCase()) || source === "Shell"
  );
  return mfe?.dotColor ?? "#ec4899";
}

// ─────────────────────────────────────────────────────────────────────────────
// SHELL PAGE
// ─────────────────────────────────────────────────────────────────────────────

export default function MicroFrontendPage() {
  const [activeId, setActiveId] = useState<string>("user-profile");
  const [loadingIds, setLoadingIds] = useState<Set<string>>(new Set(["notifications", "analytics", "chat"]));
  const [loadedIds, setLoadedIds] = useState<Set<string>>(new Set(["user-profile"]));
  const [busLog, setBusLog] = useState<MFEEvent[]>([]);
  const busLogRef = useRef<HTMLDivElement>(null);

  // Simulate async loading of each MFE on mount
  useEffect(() => {
    MFE_REGISTRY.filter((m) => m.id !== "user-profile").forEach((mfe) => {
      const delay = 800 + Math.random() * 600;
      setTimeout(() => {
        setLoadingIds((s) => { const n = new Set(s); n.delete(mfe.id); return n; });
        setLoadedIds((s) => new Set(s).add(mfe.id));
        eventBus.publish("Shell", "MFE_LOADED", `${mfe.name} @ ${mfe.version}`);
      }, delay);
    });
  }, []);

  // Subscribe to the shared event bus
  useEffect(() => {
    return eventBus.subscribe((ev) => {
      setBusLog((log) => [ev, ...log].slice(0, 20));
    });
  }, []);

  // Auto-scroll bus log to top on new events
  useEffect(() => {
    if (busLogRef.current) busLogRef.current.scrollTop = 0;
  }, [busLog]);

  const activeMeta = MFE_REGISTRY.find((m) => m.id === activeId)!;

  const handleTabClick = useCallback((id: string) => {
    setActiveId(id);
    eventBus.publish("Shell", "NAVIGATION", `navigated to ${MFE_REGISTRY.find((m) => m.id === id)?.name}`);
  }, []);

  // Per-MFE event bridge: MFE calls onEvent → shell publishes to event bus
  const makeMFEHandler = (sourceName: string) =>
    (type: string, payload: string) => eventBus.publish(sourceName, type, payload);

  // Render the active MFE with its onEvent bridge
  function renderActiveMFE() {
    switch (activeId) {
      case "user-profile":
        return <UserProfileMFE onEvent={makeMFEHandler("UserProfileMFE")} />;
      case "notifications":
        return <NotificationsMFE onEvent={makeMFEHandler("NotificationsMFE")} />;
      case "analytics":
        return <AnalyticsMFE onEvent={makeMFEHandler("AnalyticsMFE")} />;
      case "chat":
        return <ChatMFE onEvent={makeMFEHandler("ChatMFE")} />;
      default:
        return null;
    }
  }

  return (
    <div style={{ minHeight: "100vh", background: "#0d0d16", color: "#e2e8f0" }}>
      <DemoNav title="Micro-Frontend" subtitle="Composed Independent Mini-Apps — Dashboard Shell" />

      <main style={{ maxWidth: 1400, margin: "0 auto", padding: "1.5rem 1.25rem" }}>

        {/* ── Shell Nav Bar ── */}
        <ShellNav
          mfes={MFE_REGISTRY}
          activeId={activeId}
          loadingIds={loadingIds}
          onTabClick={handleTabClick}
        />

        {/* ── Main + Sidebar ── */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 280px", gap: "1.25rem", marginBottom: "1.25rem" }}>

          {/* Active MFE area */}
          <div>
            {/* Team tag */}
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.75rem" }}>
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.65rem",
                  color: "#7c3aed",
                  background: "rgba(124,58,237,0.1)",
                  border: "1px solid rgba(124,58,237,0.25)",
                  borderRadius: 4,
                  padding: "0.15rem 0.5rem",
                  letterSpacing: "0.06em",
                }}
              >
                SHELL → ACTIVE MFE
              </span>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "#4b5563" }}>
                {activeMeta.name} · {activeMeta.team} · {activeMeta.version}
              </span>
            </div>
            {renderActiveMFE()}
          </div>

          {/* Sidebar: MFE Registry */}
          <MFERegistry
            mfes={MFE_REGISTRY}
            activeId={activeId}
            loadingIds={loadingIds}
            loadedIds={loadedIds}
          />
        </div>

        {/* ── Event Bus Log ── */}
        <div
          style={{
            background: "#13131f",
            border: "1px solid #252535",
            borderRadius: 12,
            padding: "1.25rem",
            marginBottom: "2rem",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.75rem" }}>
            <h3
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.65rem",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "#6b7280",
                margin: 0,
              }}
            >
              Event Bus
            </h3>
            <div style={{ flex: 1, height: 1, background: "#1e1e30" }} />
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.62rem",
                color: "#ec4899",
                background: "rgba(236,72,153,0.08)",
                border: "1px solid rgba(236,72,153,0.2)",
                borderRadius: 4,
                padding: "0.1rem 0.45rem",
              }}
            >
              {busLog.length} events
            </span>
          </div>

          <div
            ref={busLogRef}
            style={{
              background: "#0d0d16",
              borderRadius: 8,
              padding: "0.75rem",
              maxHeight: 140,
              overflowY: "auto",
              fontFamily: "var(--font-mono)",
              fontSize: "0.73rem",
            }}
          >
            {busLog.length === 0 ? (
              <span style={{ color: "#374151" }}>Interact with any MFE to see cross-app events…</span>
            ) : (
              busLog.map((ev) => {
                const color = colorForSource(ev.source);
                return (
                  <div key={ev.id} style={{ display: "flex", gap: "0.75rem", alignItems: "baseline", marginBottom: "0.3rem" }}>
                    <span style={{ color: "#374151", whiteSpace: "nowrap" }}>
                      {ev.ts.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" })}
                    </span>
                    <span style={{ color, whiteSpace: "nowrap", minWidth: 120 }}>[{ev.source}]</span>
                    <span style={{ color: "#7c3aed", whiteSpace: "nowrap" }}>{ev.type}</span>
                    <span style={{ color: "#9ca3af" }}>{ev.payload}</span>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* ── Architecture Diagram ── */}
        <div
          style={{
            background: "#13131f",
            border: "1px solid #252535",
            borderRadius: 12,
            padding: "2rem",
          }}
        >
          <h3
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.65rem",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "#6b7280",
              margin: "0 0 2rem",
            }}
          >
            Architecture Diagram
          </h3>

          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "1rem" }}>

            {/* Shell box */}
            <div
              style={{
                background: "linear-gradient(135deg, rgba(236,72,153,0.12), rgba(124,58,237,0.12))",
                border: "1px solid rgba(236,72,153,0.4)",
                borderRadius: 10,
                padding: "0.75rem 2rem",
                textAlign: "center",
              }}
            >
              <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "#ec4899", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "0.2rem" }}>Shell Application</div>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem", color: "#9ca3af" }}>Routing · Composition · Navigation</div>
            </div>

            {/* Arrow down */}
            <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.85rem", color: "#4b5563" }}>↓ loads & composes</div>

            {/* MFE row */}
            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", justifyContent: "center" }}>
              {MFE_REGISTRY.map((mfe) => {
                const rgbMap: Record<string, string> = {
                  "#3b82f6": "59,130,246",
                  "#f97316": "249,115,22",
                  "#22c55e": "34,197,94",
                  "#a855f7": "168,85,247",
                };
                const rgb = rgbMap[mfe.color] ?? "168,85,247";
                return (
                  <div
                    key={mfe.id}
                    style={{
                      background: `rgba(${rgb},0.07)`,
                      border: `1px solid ${mfe.color}44`,
                      borderRadius: 10,
                      padding: "0.9rem 1.25rem",
                      minWidth: 160,
                      textAlign: "center",
                    }}
                  >
                    <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: mfe.dotColor, fontWeight: 700, marginBottom: "0.2rem" }}>{mfe.name} MFE</div>
                    <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", color: "#6b7280", marginBottom: "0.15rem" }}>{mfe.team}</div>
                    <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.62rem", color: "#374151" }}>{mfe.version}</div>
                    <div
                      style={{
                        marginTop: "0.5rem",
                        fontFamily: "var(--font-mono)",
                        fontSize: "0.6rem",
                        color: "#4b5563",
                        background: "rgba(0,0,0,0.2)",
                        borderRadius: 4,
                        padding: "0.15rem 0.4rem",
                      }}
                    >
                      own state · own styles
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Arrow down */}
            <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.85rem", color: "#4b5563" }}>↕ cross-MFE events</div>

            {/* Event bus */}
            <div
              style={{
                background: "rgba(124,58,237,0.07)",
                border: "1px solid rgba(124,58,237,0.25)",
                borderRadius: 10,
                padding: "0.6rem 2rem",
                textAlign: "center",
              }}
            >
              <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "#a78bfa", letterSpacing: "0.1em", textTransform: "uppercase" }}>Shared Event Bus</div>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "#6b7280", marginTop: "0.2rem" }}>EventTarget · publish / subscribe</div>
            </div>
          </div>

          {/* Key insight */}
          <div
            style={{
              marginTop: "2rem",
              background: "rgba(236,72,153,0.05)",
              border: "1px solid rgba(236,72,153,0.15)",
              borderRadius: 8,
              padding: "1rem 1.25rem",
            }}
          >
            <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", color: "#ec4899", letterSpacing: "0.1em", marginBottom: "0.5rem" }}>KEY INSIGHT</div>
            <p style={{ margin: 0, fontFamily: "var(--font-mono)", fontSize: "0.78rem", color: "#9ca3af", lineHeight: 1.7 }}>
              Each MFE is{" "}
              <span style={{ color: "#f0abfc" }}>independently deployed</span> by its own team, with its own release cycle and tech stack.
              The <span style={{ color: "#ec4899" }}>Shell</span> only knows how to{" "}
              <span style={{ color: "#f0abfc" }}>load</span> and{" "}
              <span style={{ color: "#f0abfc" }}>compose</span> them — it doesn{"'"}t know their internals.
              Cross-MFE communication happens through the{" "}
              <span style={{ color: "#a78bfa" }}>shared Event Bus</span>, keeping teams decoupled.
            </p>
          </div>
        </div>

      </main>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
      `}</style>
    </div>
  );
}
