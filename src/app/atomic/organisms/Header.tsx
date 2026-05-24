"use client";

import { Button } from "../atoms/Button";
import { Icon } from "../atoms/Icon";
import { SearchBar } from "../molecules/SearchBar";
import { UserInfo } from "../molecules/UserInfo";

export interface HeaderOrganismProps {
  user: { name: string; role: string; avatarColor: string };
  notificationCount: number;
}

export function Header({ user, notificationCount }: HeaderOrganismProps) {
  return (
    <header
      style={{
        background: "#13131f",
        border: "1px solid #252535",
        borderRadius: 10,
        padding: "0.75rem 1.25rem",
        display: "flex",
        alignItems: "center",
        gap: "1rem",
        flexWrap: "wrap",
      }}
    >
      {/* Logo */}
      <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginRight: "1rem" }}>
        <div
          style={{
            width: 28,
            height: 28,
            borderRadius: 6,
            background: "linear-gradient(135deg, #84cc16, #65a30d)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "0.75rem",
            fontWeight: 800,
            color: "#000",
          }}
        >
          A
        </div>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.85rem", fontWeight: 700, color: "#84cc16" }}>AtomicUI</span>
      </div>

      {/* Nav */}
      <nav style={{ display: "flex", gap: "0.25rem", flex: 1, flexWrap: "wrap" }}>
        {["Dashboard", "Projects", "Team", "Settings"].map((item, i) => (
          <button
            key={item}
            style={{
              background: i === 0 ? "rgba(132,204,22,0.1)" : "transparent",
              border: "none",
              borderRadius: 6,
              padding: "0.3rem 0.7rem",
              color: i === 0 ? "#84cc16" : "#6b7280",
              fontFamily: "var(--font-mono)",
              fontSize: "0.78rem",
              cursor: "pointer",
            }}
          >
            {item}
          </button>
        ))}
      </nav>

      {/* Right side */}
      <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
        <SearchBar />
        <div style={{ position: "relative" }}>
          <Button variant="ghost" size="sm">
            <Icon name="bell" size="sm" />
          </Button>
          {notificationCount > 0 && (
            <div
              style={{
                position: "absolute",
                top: -4,
                right: -4,
                background: "#ef4444",
                color: "#fff",
                fontSize: "0.55rem",
                fontWeight: 700,
                borderRadius: "50%",
                width: 14,
                height: 14,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: "var(--font-mono)",
              }}
            >
              {notificationCount}
            </div>
          )}
        </div>
        <UserInfo name={user.name} role={user.role} avatarColor={user.avatarColor} />
      </div>
    </header>
  );
}
