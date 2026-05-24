"use client";
// src/app/mvc/view/TodoInputView.tsx
// Dumb view — accepts props, fires callbacks, no business logic

import { useState } from "react";

export interface TodoInputViewProps {
  onAdd: (text: string) => void;
}

export function TodoInputView({ onAdd }: TodoInputViewProps) {
  const [text, setText] = useState("");

  const submit = () => {
    const trimmed = text.trim();
    if (!trimmed) return;
    onAdd(trimmed);
    setText("");
  };

  return (
    <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1rem" }}>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && submit()}
        placeholder="Add a new todo…"
        style={{
          flex: 1,
          background: "#0d0d16",
          border: "1px solid #252535",
          borderRadius: "6px",
          padding: "0.5rem 0.75rem",
          color: "#e2e8f0",
          fontFamily: "var(--font-mono)",
          fontSize: "0.85rem",
          outline: "none",
        }}
      />
      <button
        onClick={submit}
        style={{
          background: "#7c3aed",
          border: "none",
          borderRadius: "6px",
          padding: "0.5rem 1rem",
          color: "#fff",
          cursor: "pointer",
          fontFamily: "var(--font-mono)",
          fontSize: "0.85rem",
          fontWeight: 600,
          transition: "background 0.2s",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.background = "#6d28d9")}
        onMouseLeave={(e) => (e.currentTarget.style.background = "#7c3aed")}
      >
        Add
      </button>
    </div>
  );
}
