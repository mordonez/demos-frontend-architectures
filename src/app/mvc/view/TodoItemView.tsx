"use client";
// src/app/mvc/view/TodoItemView.tsx
// Dumb view — renders a single todo item

import { Todo } from "../model/TodoModel";

export interface TodoItemViewProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onRemove: (id: string) => void;
}

export function TodoItemView({ todo, onToggle, onRemove }: TodoItemViewProps) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "0.75rem",
        padding: "0.6rem 0.75rem",
        background: "#0d0d16",
        borderRadius: "6px",
        marginBottom: "0.4rem",
        border: "1px solid #252535",
        transition: "border-color 0.2s",
      }}
    >
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
        style={{ accentColor: "#7c3aed", width: "14px", height: "14px", cursor: "pointer" }}
      />
      <span
        style={{
          flex: 1,
          fontFamily: "var(--font-mono)",
          fontSize: "0.85rem",
          color: todo.completed ? "#4b5563" : "#e2e8f0",
          textDecoration: todo.completed ? "line-through" : "none",
          transition: "color 0.2s",
        }}
      >
        {todo.text}
      </span>
      <button
        onClick={() => onRemove(todo.id)}
        style={{
          background: "transparent",
          border: "none",
          color: "#4b5563",
          cursor: "pointer",
          fontSize: "0.85rem",
          padding: "0 0.2rem",
          transition: "color 0.2s",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.color = "#ef4444")}
        onMouseLeave={(e) => (e.currentTarget.style.color = "#4b5563")}
        aria-label="Remove todo"
      >
        ✕
      </button>
    </div>
  );
}
