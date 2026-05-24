"use client";
// src/app/mvc/view/TodoListView.tsx
// Dumb view — renders the list of todos

import { Todo } from "../model/TodoModel";
import { TodoItemView } from "./TodoItemView";

export interface TodoListViewProps {
  todos: Todo[];
  onToggle: (id: string) => void;
  onRemove: (id: string) => void;
}

export function TodoListView({ todos, onToggle, onRemove }: TodoListViewProps) {
  if (todos.length === 0) {
    return (
      <div
        style={{
          textAlign: "center",
          color: "#4b5563",
          fontFamily: "var(--font-mono)",
          fontSize: "0.85rem",
          padding: "2rem 0",
        }}
      >
        No todos yet. Add one above!
      </div>
    );
  }

  return (
    <div>
      {todos.map((todo) => (
        <TodoItemView
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onRemove={onRemove}
        />
      ))}
      <div
        style={{
          marginTop: "0.75rem",
          fontFamily: "var(--font-mono)",
          fontSize: "0.75rem",
          color: "#4b5563",
          textAlign: "right",
        }}
      >
        {todos.filter((t) => t.completed).length}/{todos.length} completed
      </div>
    </div>
  );
}
