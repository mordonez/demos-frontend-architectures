"use client";

import React from "react";

export interface HeadingAtomProps {
  level?: 1 | 2 | 3 | 4;
  children: React.ReactNode;
}

const HEADING_STYLES: Record<number, { fontSize: string; fontWeight: number; color: string }> = {
  1: { fontSize: "1.8rem", fontWeight: 800, color: "#e2e8f0" },
  2: { fontSize: "1.3rem", fontWeight: 700, color: "#e2e8f0" },
  3: { fontSize: "1rem",   fontWeight: 600, color: "#cbd5e1" },
  4: { fontSize: "0.85rem",fontWeight: 600, color: "#94a3b8" },
};

export function Heading({ level = 2, children }: HeadingAtomProps) {
  const s = HEADING_STYLES[level];
  const style: React.CSSProperties = { margin: 0, ...s, fontFamily: "var(--font-mono)" };
  if (level === 1) return <h1 style={style}>{children}</h1>;
  if (level === 3) return <h3 style={style}>{children}</h3>;
  if (level === 4) return <h4 style={style}>{children}</h4>;
  return <h2 style={style}>{children}</h2>;
}

export interface TextAtomProps {
  variant?: "body" | "caption" | "label" | "error";
  children: React.ReactNode;
}

const TEXT_STYLES = {
  body:    { fontSize: "0.88rem", color: "#94a3b8", lineHeight: 1.65 },
  caption: { fontSize: "0.72rem", color: "#6b7280", lineHeight: 1.5  },
  label:   { fontSize: "0.72rem", color: "#9ca3af", fontWeight: 600, textTransform: "uppercase" as const, letterSpacing: "0.08em" },
  error:   { fontSize: "0.72rem", color: "#f87171", lineHeight: 1.5  },
};

export function Text({ variant = "body", children }: TextAtomProps) {
  const s = TEXT_STYLES[variant];
  return <p style={{ margin: 0, fontFamily: "var(--font-mono)", ...s }}>{children}</p>;
}
