"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import DemoNav from "@/components/DemoNav";

// ─────────────────────────────────────────────────────────────────────────────
// EVENT BUS  (simulated cross-MFE communication)
// ─────────────────────────────────────────────────────────────────────────────

const eventBus = typeof window !== "undefined" ? new EventTarget() : null;

interface BusEvent {
  id: string;
  source: string;
  type: string;
  payload: string;
  ts: Date;
}

function emitBusEvent(source: string, type: string, payload: string) {
  if (!eventBus) return;
  const detail: BusEvent = {
    id: Math.random().toString(36).slice(2),
    source,
    type,
    payload,
    ts: new Date(),
  };
  eventBus.dispatchEvent(new CustomEvent("mfe-event", { detail }));
}

// ─────────────────────────────────────────────────────────────────────────────
// MICRO-FRONTEND: UserProfileMFE  (Team Alpha · v2.1.0 · blue tint)
// ─────────────────────────────────────────────────────────────────────────────

function UserProfileMFE() {
  const [user, setUser] = useState({
    name: "Jordan Kim",
    bio: "Senior frontend engineer. Loves architecture patterns and good coffee.",
    role: "Engineering Lead",
    joined: "March 2022",
    avatar: "JK",
  });
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState({ name: user.name, bio: user.bio });

  const save = () => {
    setUser((u) => ({ ...u, name: draft.name, bio: draft.bio }));
    setEditing(false);
    emitBusEvent("UserProfileMFE", "PROFILE_UPDATED", `name="${draft.name}"`);
  };

  return (
    <div
      style={{
        minHeight: 420,
        background: "linear-gradient(135deg, rgba(37,99,235,0.08) 0%, rgba(13,13,22,0) 60%)",
        border: "1px solid rgba(37,99,235,0.2)",
        borderRadius: 12,
        padding: "1.75rem",
      }}
    >
      {/* MFE header */}
      <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1.5rem" }}>
        <div
          style={{
            width: 8,
            height: 8,
            borderRadius: "50%",
            background: "#3b82f6",
            boxShadow: "0 0 8px rgba(59,130,246,0.7)",
          }}
        />
        <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: "#3b82f6", letterSpacing: "0.1em", textTransform: "uppercase" }}>
          UserProfile MFE · Team Alpha
        </span>
      </div>

      {/* Avatar + info */}
      <div style={{ display: "flex", gap: "1.5rem", alignItems: "flex-start", flexWrap: "wrap" }}>
        <div
          style={{
            width: 80,
            height: 80,
            borderRadius: "50%",
            background: "linear-gradient(135deg, #1d4ed8, #3b82f6)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "1.4rem",
            fontWeight: 700,
            color: "#fff",
            flexShrink: 0,
            boxShadow: "0 0 20px rgba(59,130,246,0.3)",
          }}
        >
          {user.avatar}
        </div>

        <div style={{ flex: 1, minWidth: 200 }}>
          {editing ? (
            <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
              <input
                value={draft.name}
                onChange={(e) => setDraft((d) => ({ ...d, name: e.target.value }))}
                style={{
                  background: "rgba(37,99,235,0.1)",
                  border: "1px solid rgba(59,130,246,0.4)",
                  borderRadius: 6,
                  padding: "0.4rem 0.75rem",
                  color: "#e2e8f0",
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.9rem",
                  outline: "none",
                }}
              />
              <textarea
                value={draft.bio}
                onChange={(e) => setDraft((d) => ({ ...d, bio: e.target.value }))}
                rows={3}
                style={{
                  background: "rgba(37,99,235,0.1)",
                  border: "1px solid rgba(59,130,246,0.4)",
                  borderRadius: 6,
                  padding: "0.4rem 0.75rem",
                  color: "#e2e8f0",
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.8rem",
                  outline: "none",
                  resize: "vertical",
                }}
              />
              <div style={{ display: "flex", gap: "0.5rem" }}>
                <button
                  onClick={save}
                  style={{ background: "#3b82f6", border: "none", borderRadius: 6, padding: "0.35rem 0.9rem", color: "#fff", cursor: "pointer", fontFamily: "var(--font-mono)", fontSize: "0.78rem", fontWeight: 600 }}
                >
                  Save
                </button>
                <button
                  onClick={() => setEditing(false)}
                  style={{ background: "transparent", border: "1px solid #252535", borderRadius: 6, padding: "0.35rem 0.9rem", color: "#9ca3af", cursor: "pointer", fontFamily: "var(--font-mono)", fontSize: "0.78rem" }}
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <>
              <h2 style={{ margin: 0, fontSize: "1.3rem", fontWeight: 700, color: "#e2e8f0", marginBottom: "0.25rem" }}>{user.name}</h2>
              <span style={{ display: "inline-block", background: "rgba(59,130,246,0.15)", color: "#60a5fa", fontSize: "0.72rem", borderRadius: 4, padding: "0.15rem 0.5rem", fontFamily: "var(--font-mono)", marginBottom: "0.75rem" }}>
                {user.role}
              </span>
              <p style={{ margin: 0, color: "#94a3b8", fontSize: "0.88rem", lineHeight: 1.65, marginBottom: "1rem" }}>{user.bio}</p>
              <div style={{ display: "flex", gap: "1.5rem", flexWrap: "wrap", marginBottom: "1rem" }}>
                {[{ label: "Joined", val: user.joined }, { label: "Projects", val: "14" }, { label: "Stars", val: "328" }].map(({ label, val }) => (
                  <div key={label}>
                    <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", color: "#4b5563", textTransform: "uppercase", letterSpacing: "0.08em" }}>{label}</div>
                    <div style={{ fontFamily: "var(--font-mono)", fontSize: "1rem", fontWeight: 700, color: "#93c5fd" }}>{val}</div>
                  </div>
                ))}
              </div>
              <button
                onClick={() => { setDraft({ name: user.name, bio: user.bio }); setEditing(true); emitBusEvent("UserProfileMFE", "EDIT_STARTED", "user opened edit mode"); }}
                style={{ background: "rgba(59,130,246,0.12)", border: "1px solid rgba(59,130,246,0.35)", borderRadius: 6, padding: "0.35rem 0.9rem", color: "#60a5fa", cursor: "pointer", fontFamily: "var(--font-mono)", fontSize: "0.78rem" }}
              >
                ✏ Edit Profile
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// MICRO-FRONTEND: NotificationsMFE  (Team Beta · v1.5.2 · orange tint)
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

function NotificationsMFE() {
  const [notifs, setNotifs] = useState<Notif[]>(INITIAL_NOTIFS);

  const unread = notifs.filter((n) => !n.read).length;

  const markRead = (id: string) => {
    setNotifs((ns) => ns.map((n) => (n.id === id ? { ...n, read: true } : n)));
    emitBusEvent("NotificationsMFE", "NOTIFICATION_READ", `id=${id}`);
  };

  const markAllRead = () => {
    setNotifs((ns) => ns.map((n) => ({ ...n, read: true })));
    emitBusEvent("NotificationsMFE", "ALL_NOTIFICATIONS_READ", `count=${unread}`);
  };

  const clearAll = () => {
    setNotifs([]);
    emitBusEvent("NotificationsMFE", "NOTIFICATIONS_CLEARED", "all cleared");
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

// ─────────────────────────────────────────────────────────────────────────────
// MICRO-FRONTEND: AnalyticsMFE  (Team Gamma · v3.0.1 · green tint)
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

function AnalyticsMFE() {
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
    emitBusEvent("AnalyticsMFE", "METRIC_CHANGED", `metric=${m} range=${r}`);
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

// ─────────────────────────────────────────────────────────────────────────────
// MICRO-FRONTEND: ChatMFE  (Team Delta · v1.0.8 · purple tint)
// ─────────────────────────────────────────────────────────────────────────────

interface ChatMessage {
  id: string;
  sender: string;
  text: string;
  ts: Date;
  self: boolean;
}

const INITIAL_MESSAGES: ChatMessage[] = [
  { id: "m1", sender: "Alex", text: "Hey team, just deployed the new analytics dashboard 🎉", ts: new Date(Date.now() - 1000 * 60 * 12), self: false },
  { id: "m2", sender: "You", text: "Looks great! The new bar charts are much clearer.", ts: new Date(Date.now() - 1000 * 60 * 10), self: true },
  { id: "m3", sender: "Sam", text: "Has anyone tested the MFE loading times? They seem faster now.", ts: new Date(Date.now() - 1000 * 60 * 7), self: false },
  { id: "m4", sender: "You", text: "Yeah, we got the load time down to ~800ms with lazy loading.", ts: new Date(Date.now() - 1000 * 60 * 5), self: true },
];

function fmtTime(d: Date): string {
  return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function ChatMFE() {
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState("");
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const send = () => {
    const text = input.trim();
    if (!text) return;
    const msg: ChatMessage = { id: Date.now().toString(), sender: "You", text, ts: new Date(), self: true };
    setMessages((ms) => [...ms, msg]);
    setInput("");
    emitBusEvent("ChatMFE", "MESSAGE_SENT", `"${text.slice(0, 30)}${text.length > 30 ? "…" : ""}"`);
  };

  return (
    <div
      style={{
        minHeight: 420,
        background: "linear-gradient(135deg, rgba(109,40,217,0.08) 0%, rgba(13,13,22,0) 60%)",
        border: "1px solid rgba(109,40,217,0.25)",
        borderRadius: 12,
        padding: "1.75rem",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1.25rem" }}>
        <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#a855f7", boxShadow: "0 0 8px rgba(168,85,247,0.7)" }} />
        <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: "#a855f7", letterSpacing: "0.1em", textTransform: "uppercase" }}>
          Chat MFE · Team Delta
        </span>
        <span style={{ marginLeft: "auto", fontFamily: "var(--font-mono)", fontSize: "0.65rem", color: "#4ade80" }}>● 3 online</span>
      </div>

      {/* Message list */}
      <div
        style={{
          flex: 1,
          overflowY: "auto",
          display: "flex",
          flexDirection: "column",
          gap: "0.6rem",
          marginBottom: "1rem",
          maxHeight: 280,
          paddingRight: "0.25rem",
        }}
      >
        {messages.map((msg) => (
          <div key={msg.id} style={{ display: "flex", flexDirection: msg.self ? "row-reverse" : "row", gap: "0.5rem", alignItems: "flex-end" }}>
            {!msg.self && (
              <div
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: "50%",
                  background: "linear-gradient(135deg, #6d28d9, #a855f7)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "0.6rem",
                  fontWeight: 700,
                  color: "#fff",
                  flexShrink: 0,
                }}
              >
                {msg.sender[0]}
              </div>
            )}
            <div style={{ maxWidth: "70%" }}>
              {!msg.self && (
                <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", color: "#6b7280", marginBottom: "0.2rem", marginLeft: "0.25rem" }}>
                  {msg.sender}
                </div>
              )}
              <div
                style={{
                  background: msg.self ? "linear-gradient(135deg, #6d28d9, #7c3aed)" : "rgba(109,40,217,0.12)",
                  border: msg.self ? "none" : "1px solid rgba(109,40,217,0.25)",
                  borderRadius: msg.self ? "12px 12px 4px 12px" : "12px 12px 12px 4px",
                  padding: "0.5rem 0.8rem",
                  color: msg.self ? "#e9d5ff" : "#c4b5fd",
                  fontSize: "0.82rem",
                  fontFamily: "var(--font-mono)",
                  lineHeight: 1.5,
                }}
              >
                {msg.text}
              </div>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.6rem", color: "#374151", marginTop: "0.2rem", textAlign: msg.self ? "right" : "left" }}>
                {fmtTime(msg.ts)}
              </div>
            </div>
          </div>
        ))}
        <div ref={endRef} />
      </div>

      {/* Input */}
      <div style={{ display: "flex", gap: "0.5rem" }}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && send()}
          placeholder="Message the team…"
          style={{
            flex: 1,
            background: "rgba(109,40,217,0.08)",
            border: "1px solid rgba(109,40,217,0.3)",
            borderRadius: 8,
            padding: "0.5rem 0.75rem",
            color: "#e2e8f0",
            fontFamily: "var(--font-mono)",
            fontSize: "0.82rem",
            outline: "none",
          }}
        />
        <button
          onClick={send}
          style={{
            background: "linear-gradient(135deg, #6d28d9, #7c3aed)",
            border: "none",
            borderRadius: 8,
            padding: "0.5rem 0.9rem",
            color: "#fff",
            cursor: "pointer",
            fontFamily: "var(--font-mono)",
            fontSize: "0.82rem",
            fontWeight: 600,
          }}
        >
          ↑
        </button>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// MFE REGISTRY + SHELL
// ─────────────────────────────────────────────────────────────────────────────

interface MFEMeta {
  id: string;
  name: string;
  team: string;
  version: string;
  color: string;
  dotColor: string;
  component: React.ComponentType;
}

const MFE_REGISTRY: MFEMeta[] = [
  { id: "user-profile",  name: "UserProfile",   team: "Team Alpha", version: "v2.1.0", color: "#3b82f6", dotColor: "#60a5fa", component: UserProfileMFE  },
  { id: "notifications", name: "Notifications", team: "Team Beta",  version: "v1.5.2", color: "#f97316", dotColor: "#fb923c", component: NotificationsMFE },
  { id: "analytics",     name: "Analytics",     team: "Team Gamma", version: "v3.0.1", color: "#22c55e", dotColor: "#4ade80", component: AnalyticsMFE    },
  { id: "chat",          name: "Chat",          team: "Team Delta", version: "v1.0.8", color: "#a855f7", dotColor: "#c084fc", component: ChatMFE         },
];

// ─────────────────────────────────────────────────────────────────────────────
// PAGE
// ─────────────────────────────────────────────────────────────────────────────

export default function MicroFrontendPage() {
  const [activeId, setActiveId] = useState<string>("user-profile");
  const [loadingIds, setLoadingIds] = useState<Set<string>>(new Set(["notifications", "analytics", "chat"]));
  const [loadedIds, setLoadedIds] = useState<Set<string>>(new Set(["user-profile"]));
  const [busLog, setBusLog] = useState<BusEvent[]>([]);
  const busLogRef = useRef<HTMLDivElement>(null);

  // Simulate loading each MFE on mount
  useEffect(() => {
    MFE_REGISTRY.filter((m) => m.id !== "user-profile").forEach((mfe) => {
      const delay = 800 + Math.random() * 600;
      setTimeout(() => {
        setLoadingIds((s) => { const n = new Set(s); n.delete(mfe.id); return n; });
        setLoadedIds((s) => new Set(s).add(mfe.id));
        emitBusEvent("Shell", "MFE_LOADED", `${mfe.name} @ ${mfe.version}`);
      }, delay);
    });
  }, []);

  // Subscribe to event bus
  useEffect(() => {
    if (!eventBus) return;
    const handler = (e: Event) => {
      const detail = (e as CustomEvent<BusEvent>).detail;
      setBusLog((log) => [detail, ...log].slice(0, 20));
    };
    eventBus.addEventListener("mfe-event", handler);
    return () => eventBus.removeEventListener("mfe-event", handler);
  }, []);

  // Auto-scroll bus log
  useEffect(() => {
    if (busLogRef.current) busLogRef.current.scrollTop = 0;
  }, [busLog]);

  const activeMeta = MFE_REGISTRY.find((m) => m.id === activeId)!;
  const ActiveComponent = activeMeta.component;

  const handleTabClick = useCallback((id: string) => {
    setActiveId(id);
    emitBusEvent("Shell", "NAVIGATION", `navigated to ${MFE_REGISTRY.find((m) => m.id === id)?.name}`);
  }, []);

  return (
    <div style={{ minHeight: "100vh", background: "#0d0d16", color: "#e2e8f0" }}>
      <DemoNav title="Micro-Frontend" subtitle="Composed Independent Mini-Apps — Dashboard Shell" />

      <main style={{ maxWidth: 1400, margin: "0 auto", padding: "1.5rem 1.25rem" }}>

        {/* ── Shell Nav Bar ── */}
        <div
          style={{
            background: "#13131f",
            border: "1px solid #252535",
            borderRadius: 12,
            padding: "0.6rem 0.75rem",
            marginBottom: "1.25rem",
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
            flexWrap: "wrap",
          }}
        >
          {/* Shell label */}
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.65rem",
              color: "#ec4899",
              background: "rgba(236,72,153,0.1)",
              border: "1px solid rgba(236,72,153,0.3)",
              borderRadius: 4,
              padding: "0.15rem 0.5rem",
              letterSpacing: "0.08em",
              marginRight: "0.5rem",
            }}
          >
            SHELL
          </span>

          {/* Tabs */}
          {MFE_REGISTRY.map((mfe) => {
            const isLoading = loadingIds.has(mfe.id);
            const isActive = activeId === mfe.id;
            return (
              <button
                key={mfe.id}
                onClick={() => !isLoading && handleTabClick(mfe.id)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.4rem",
                  background: isActive ? `rgba(${mfe.color === "#3b82f6" ? "59,130,246" : mfe.color === "#f97316" ? "249,115,22" : mfe.color === "#22c55e" ? "34,197,94" : "168,85,247"},0.12)` : "transparent",
                  border: `1px solid ${isActive ? mfe.color + "55" : "#252535"}`,
                  borderRadius: 7,
                  padding: "0.35rem 0.75rem",
                  color: isActive ? mfe.dotColor : "#6b7280",
                  cursor: isLoading ? "wait" : "pointer",
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.78rem",
                  fontWeight: isActive ? 600 : 400,
                  transition: "all 0.15s",
                  opacity: isLoading ? 0.6 : 1,
                }}
              >
                {/* Health dot */}
                <span
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: "50%",
                    background: isLoading ? "#eab308" : mfe.dotColor,
                    boxShadow: isLoading ? "0 0 6px rgba(234,179,8,0.6)" : `0 0 6px ${mfe.dotColor}88`,
                    flexShrink: 0,
                    animation: isLoading ? "pulse 1s ease-in-out infinite" : "none",
                  }}
                />
                {mfe.name}
                {isLoading && (
                  <span style={{ fontSize: "0.62rem", color: "#eab308" }}>loading…</span>
                )}
                {!isLoading && (
                  <span
                    style={{
                      fontSize: "0.6rem",
                      background: "rgba(255,255,255,0.05)",
                      border: "1px solid #252535",
                      borderRadius: 3,
                      padding: "0.05rem 0.3rem",
                      color: "#4b5563",
                    }}
                  >
                    {mfe.version}
                  </span>
                )}
              </button>
            );
          })}
        </div>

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
            <ActiveComponent />
          </div>

          {/* Sidebar: MFE Registry */}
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
              {MFE_REGISTRY.map((mfe) => {
                const isLoading = loadingIds.has(mfe.id);
                const isLoaded = loadedIds.has(mfe.id);
                const status = isLoading ? "loading" : isLoaded ? "loaded" : "error";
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
                const mfe = MFE_REGISTRY.find((m) => ev.source.toLowerCase().includes(m.id.replace("-","").toLowerCase())) || MFE_REGISTRY.find((m) => ev.source === "Shell");
                const color = mfe?.dotColor ?? "#ec4899";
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
              {MFE_REGISTRY.map((mfe) => (
                <div
                  key={mfe.id}
                  style={{
                    background: `rgba(${mfe.color === "#3b82f6" ? "59,130,246" : mfe.color === "#f97316" ? "249,115,22" : mfe.color === "#22c55e" ? "34,197,94" : "168,85,247"},0.07)`,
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
              ))}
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
              <span style={{ color: "#f0abfc" }}>compose</span> them — it doesn't know their internals.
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
