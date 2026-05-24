"use client";

import { useState } from "react";

// ─────────────────────────────────────────────────────────────────────────────
// Notifications MFE  (Team Beta · v1.5.2 · orange tint)
// Isolation rule: imports ONLY from React — no cross-MFE dependencies.
// Cross-app communication is done by the shell via the shared event bus.
// ─────────────────────────────────────────────────────────────────────────────

interface Notif {
  id: string;
  icon: string;
  title: string;
  body: string;
  time: string;
  read: boolean;
}

const INITIAL_NOTIFS: Notif[] = [
  { id: "n1", icon: "🔔", title: "New deployment", body: "analytics-mfe@3.0.1 deployed to production", time: "2m ago", read: false },
  { id: "n2", icon: "💬", title: "Comment on PR #482", body: "Team Delta left a review on your pull request", time: "15m ago", read: false },
  { id: "n3", icon: "✅", title: "Build passed", body: "user-profile-mfe CI pipeline succeeded", time: "1h ago", read: false },
  { id: "n4", icon: "⚠️", title: "Health warning", body: "chat-mfe response time elevated (p99 > 2s)", time: "2h ago", read: true },
  { id: "n5", icon: "🚀", title: "Release tagged", body: "notifications-mfe v1.5.2 ready for review", time: "3h ago", read: true },
];

interface NotificationsMFEProps {
  onEvent?: (type: string, payload: string) => void;
}

export default function NotificationsMFE({ onEvent }: NotificationsMFEProps) {
  const [notifs, setNotifs] = useState<Notif[]>(INITIAL_NOTIFS);

  const unread = notifs.filter((n) => !n.read).length;

  const markRead = (id: string) => {
    setNotifs((ns) => ns.map((n) => (n.id === id ? { ...n, read: true } : n)));
    onEvent?.("NOTIFICATION_READ", `id=${id}`);
  };

  const markAllRead = () => {
    setNotifs((ns) => ns.map((n) => ({ ...n, read: true })));
    onEvent?.("ALL_NOTIFICATIONS_READ", `count=${unread}`);
  };

  const clearAll = () => {
    setNotifs([]);
    onEvent?.("NOTIFICATIONS_CLEARED", "all cleared");
  };

  return (
    <div
      style={{
        minHeight: 420,
        background: "linear-gradient(135deg, rgba(234,88,12,0.08) 0%, rgba(13,13,22,0) 60%)",
        border: "1px solid rgba(234,88,12,0.2)",
        borderRadius: 12,
        padding: "1.75rem",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1.25rem" }}>
        <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#f97316", boxShadow: "0 0 8px rgba(249,115,22,0.7)" }} />
        <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: "#f97316", letterSpacing: "0.1em", textTransform: "uppercase" }}>
          Notifications MFE · Team Beta
        </span>
        <div style={{ marginLeft: "auto", display: "flex", gap: "0.5rem", alignItems: "center" }}>
          {unread > 0 && (
            <span style={{ background: "#ea580c", color: "#fff", borderRadius: 10, padding: "0.1rem 0.45rem", fontSize: "0.72rem", fontFamily: "var(--font-mono)", fontWeight: 700 }}>
              {unread}
            </span>
          )}
        </div>
      </div>

      {/* Toolbar */}
      <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1rem" }}>
        <button
          onClick={markAllRead}
          style={{ background: "rgba(249,115,22,0.1)", border: "1px solid rgba(249,115,22,0.3)", borderRadius: 6, padding: "0.3rem 0.75rem", color: "#fb923c", cursor: "pointer", fontFamily: "var(--font-mono)", fontSize: "0.72rem" }}
        >
          Mark all read
        </button>
        <button
          onClick={clearAll}
          style={{ background: "transparent", border: "1px solid #252535", borderRadius: 6, padding: "0.3rem 0.75rem", color: "#6b7280", cursor: "pointer", fontFamily: "var(--font-mono)", fontSize: "0.72rem" }}
        >
          Clear all
        </button>
      </div>

      {/* List */}
      <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
        {notifs.length === 0 ? (
          <div style={{ textAlign: "center", color: "#4b5563", fontFamily: "var(--font-mono)", fontSize: "0.85rem", padding: "2rem 0" }}>
            No notifications
          </div>
        ) : notifs.map((n) => (
          <div
            key={n.id}
            onClick={() => !n.read && markRead(n.id)}
            style={{
              display: "flex",
              gap: "0.75rem",
              alignItems: "flex-start",
              padding: "0.7rem 0.9rem",
              background: n.read ? "rgba(255,255,255,0.02)" : "rgba(249,115,22,0.06)",
              border: `1px solid ${n.read ? "#1e1e30" : "rgba(249,115,22,0.2)"}`,
              borderRadius: 8,
              cursor: n.read ? "default" : "pointer",
              transition: "all 0.15s",
            }}
          >
            <span style={{ fontSize: "1.1rem", lineHeight: 1.2, marginTop: 2 }}>{n.icon}</span>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.5rem" }}>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.82rem", fontWeight: 600, color: n.read ? "#6b7280" : "#e2e8f0" }}>{n.title}</span>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: "#4b5563", whiteSpace: "nowrap" }}>{n.time}</span>
              </div>
              <p style={{ margin: 0, fontFamily: "var(--font-mono)", fontSize: "0.75rem", color: "#6b7280", marginTop: "0.2rem" }}>{n.body}</p>
            </div>
            {!n.read && <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#f97316", marginTop: 6, flexShrink: 0 }} />}
          </div>
        ))}
      </div>
    </div>
  );
}
