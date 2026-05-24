"use client";

import { useState } from "react";
import { Icon } from "../atoms/Icon";
import { Button } from "../atoms/Button";

export interface SearchBarMoleculeProps {
  onSearch?: (q: string) => void;
}

export function SearchBar({ onSearch }: SearchBarMoleculeProps) {
  const [q, setQ] = useState("");
  return (
    <div style={{ display: "flex", gap: "0.4rem", alignItems: "center" }}>
      <div style={{ position: "relative", flex: 1 }}>
        <span style={{ position: "absolute", left: "0.6rem", top: "50%", transform: "translateY(-50%)", fontSize: "0.8rem" }}>
          <Icon name="search" size="sm" />
        </span>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && onSearch?.(q)}
          placeholder="Search…"
          style={{
            background: "#0d0d16",
            border: "1px solid #252535",
            borderRadius: 7,
            padding: "0.4rem 0.75rem 0.4rem 2rem",
            color: "#e2e8f0",
            fontFamily: "var(--font-mono)",
            fontSize: "0.82rem",
            outline: "none",
            width: "100%",
            boxSizing: "border-box" as const,
          }}
        />
      </div>
      <Button size="sm" onClick={() => onSearch?.(q)}>Search</Button>
    </div>
  );
}
