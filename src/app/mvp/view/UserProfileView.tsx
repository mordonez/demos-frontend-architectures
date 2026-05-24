"use client";

import type { ViewState } from "./types";

interface UserProfileViewProps {
  state: ViewState;
  onFollowClick: () => void;
}

export function UserProfileView({ state, onFollowClick }: UserProfileViewProps) {
  if (state.status === "idle") {
    return (
      <div
        style={{
          textAlign: "center",
          padding: "3rem 1rem",
          fontFamily: "var(--font-mono)",
          fontSize: "0.85rem",
          color: "#4b5563",
        }}
      >
        Select a user to load their profile.
      </div>
    );
  }

  if (state.status === "loading") {
    return (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "3rem 1rem",
          gap: "1rem",
        }}
      >
        {/* Spinner */}
        <div
          style={{
            width: "36px",
            height: "36px",
            border: "3px solid #252535",
            borderTopColor: "#10b981",
            borderRadius: "50%",
            animation: "mvp-spin 0.75s linear infinite",
          }}
        />
        <style>{`@keyframes mvp-spin { to { transform: rotate(360deg); } }`}</style>
        <span
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.8rem",
            color: "#6b7280",
          }}
        >
          Presenter → fetchUser() → Model…
        </span>
      </div>
    );
  }

  if (state.status === "error") {
    return (
      <div
        style={{
          textAlign: "center",
          padding: "2rem 1rem",
          fontFamily: "var(--font-mono)",
          fontSize: "0.85rem",
          color: "#ef4444",
          background: "rgba(239,68,68,0.05)",
          border: "1px solid rgba(239,68,68,0.2)",
          borderRadius: "8px",
          margin: "1rem 0",
        }}
      >
        Error: {state.message}
      </div>
    );
  }

  // status === "user"
  const { user, followed } = state;
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
      {/* Avatar + name row */}
      <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
        <div
          style={{
            width: "56px",
            height: "56px",
            borderRadius: "50%",
            background: "linear-gradient(135deg, #10b981, #059669)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: "var(--font-mono)",
            fontSize: "1rem",
            fontWeight: 700,
            color: "#fff",
            flexShrink: 0,
          }}
        >
          {user.avatar}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "1rem",
              fontWeight: 700,
              color: "#e2e8f0",
              marginBottom: "0.2rem",
            }}
          >
            {user.name}
          </div>
          <div
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.75rem",
              color: "#6b7280",
            }}
          >
            {user.role}
          </div>
        </div>
        <button
          onClick={onFollowClick}
          style={{
            background: followed ? "transparent" : "#10b981",
            border: followed ? "1px solid #10b981" : "1px solid #10b981",
            borderRadius: "6px",
            padding: "0.4rem 1rem",
            color: followed ? "#10b981" : "#fff",
            cursor: "pointer",
            fontFamily: "var(--font-mono)",
            fontSize: "0.78rem",
            fontWeight: 600,
            transition: "all 0.2s",
            flexShrink: 0,
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = followed
              ? "rgba(16,185,129,0.1)"
              : "#059669";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = followed
              ? "transparent"
              : "#10b981";
          }}
        >
          {followed ? "Following" : "Follow"}
        </button>
      </div>

      {/* Email */}
      <div
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "0.78rem",
          color: "#6b7280",
          background: "#0d0d16",
          border: "1px solid #252535",
          borderRadius: "6px",
          padding: "0.5rem 0.75rem",
        }}
      >
        {user.email}
      </div>

      {/* Stats */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          gap: "0.5rem",
        }}
      >
        {[
          { label: "Posts", value: user.stats.posts },
          { label: "Followers", value: user.stats.followers.toLocaleString() },
          { label: "Following", value: user.stats.following },
        ].map(({ label, value }) => (
          <div
            key={label}
            style={{
              background: "#0d0d16",
              border: "1px solid #252535",
              borderRadius: "8px",
              padding: "0.75rem 0.5rem",
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "1.1rem",
                fontWeight: 700,
                color: "#10b981",
                marginBottom: "0.2rem",
              }}
            >
              {value}
            </div>
            <div
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.68rem",
                color: "#6b7280",
                letterSpacing: "0.06em",
                textTransform: "uppercase",
              }}
            >
              {label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
