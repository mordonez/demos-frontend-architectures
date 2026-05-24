"use client";

import { useState, useEffect, useRef } from "react";

// ─────────────────────────────────────────────────────────────────────────────
// Chat MFE  (Team Delta · v1.0.8 · purple tint)
// Isolation rule: imports ONLY from React — no cross-MFE dependencies.
// Cross-app communication is done by the shell via the shared event bus.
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

interface ChatMFEProps {
  onEvent?: (type: string, payload: string) => void;
}

export default function ChatMFE({ onEvent }: ChatMFEProps) {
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
    onEvent?.("MESSAGE_SENT", `"${text.slice(0, 30)}${text.length > 30 ? "…" : ""}"`);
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
