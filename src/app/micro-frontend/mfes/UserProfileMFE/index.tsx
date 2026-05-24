"use client";

import { useState } from "react";

// ─────────────────────────────────────────────────────────────────────────────
// UserProfile MFE  (Team Alpha · v2.1.0 · blue tint)
// Isolation rule: imports ONLY from React — no cross-MFE dependencies.
// Cross-app communication is done by the shell via the shared event bus.
// ─────────────────────────────────────────────────────────────────────────────

interface UserProfileMFEProps {
  onEvent?: (type: string, payload: string) => void;
}

export default function UserProfileMFE({ onEvent }: UserProfileMFEProps) {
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
    onEvent?.("PROFILE_UPDATED", `name="${draft.name}"`);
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
                onClick={() => {
                  setDraft({ name: user.name, bio: user.bio });
                  setEditing(true);
                  onEvent?.("EDIT_STARTED", "user opened edit mode");
                }}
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
