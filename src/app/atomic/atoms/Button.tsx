"use client";

import React from "react";

export interface ButtonAtomProps {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
  onClick?: () => void;
  children: React.ReactNode;
}

const BUTTON_STYLES = {
  base: {
    border: "none",
    borderRadius: 7,
    cursor: "pointer",
    fontFamily: "var(--font-mono)",
    fontWeight: 600,
    transition: "all 0.15s",
    display: "inline-flex",
    alignItems: "center",
    gap: "0.35rem",
  },
  variant: {
    primary:   { background: "linear-gradient(135deg, #84cc16, #65a30d)", color: "#0a0a0a" },
    secondary: { background: "rgba(132,204,22,0.1)", color: "#84cc16", border: "1px solid rgba(132,204,22,0.35)" },
    ghost:     { background: "transparent", color: "#9ca3af", border: "1px solid #252535" },
    danger:    { background: "rgba(239,68,68,0.12)", color: "#f87171", border: "1px solid rgba(239,68,68,0.3)" },
  },
  size: {
    sm: { padding: "0.25rem 0.65rem", fontSize: "0.72rem" },
    md: { padding: "0.4rem 0.9rem",  fontSize: "0.82rem" },
    lg: { padding: "0.6rem 1.25rem", fontSize: "0.95rem" },
  },
};

export function Button({ variant = "primary", size = "md", disabled = false, onClick, children }: ButtonAtomProps) {
  return (
    <button
      onClick={disabled ? undefined : onClick}
      style={{
        ...BUTTON_STYLES.base,
        ...BUTTON_STYLES.variant[variant],
        ...BUTTON_STYLES.size[size],
        opacity: disabled ? 0.45 : 1,
        cursor: disabled ? "not-allowed" : "pointer",
      } as React.CSSProperties}
    >
      {children}
    </button>
  );
}
