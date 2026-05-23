"use client";

import { useState, useCallback } from "react";
import DemoNav from "@/components/DemoNav";

// ─────────────────────────────────────────────
// MODEL
// ─────────────────────────────────────────────

type Todo = { id: string; text: string; completed: boolean };

class TodoModel {
  private todos: Todo[] = [
    { id: "1", text: "Read about MVC pattern", completed: true },
    { id: "2", text: "Build a demo app", completed: false },
  ];

  addTodo(text: string): void {
    this.todos.push({
      id: Date.now().toString(),
      text,
      completed: false,
    });
  }

  toggleTodo(id: string): void {
    const todo = this.todos.find((t) => t.id === id);
    if (todo) todo.completed = !todo.completed;
  }

  removeTodo(id: string): void {
    this.todos = this.todos.filter((t) => t.id !== id);
  }

  getTodos(): Todo[] {
    return [...this.todos];
  }
}

// Singleton model instance (shared across renders)
const model = new TodoModel();

// ─────────────────────────────────────────────
// CONTROLLER (React Hook)
// ─────────────────────────────────────────────

function useTodoController(todoModel: TodoModel) {
  const [todos, setTodos] = useState<Todo[]>(() => todoModel.getTodos());

  const sync = useCallback(() => {
    setTodos(todoModel.getTodos());
  }, [todoModel]);

  const handleAdd = useCallback(
    (text: string) => {
      todoModel.addTodo(text);
      sync();
    },
    [todoModel, sync]
  );

  const handleToggle = useCallback(
    (id: string) => {
      todoModel.toggleTodo(id);
      sync();
    },
    [todoModel, sync]
  );

  const handleRemove = useCallback(
    (id: string) => {
      todoModel.removeTodo(id);
      sync();
    },
    [todoModel, sync]
  );

  return { todos, handleAdd, handleToggle, handleRemove };
}

// ─────────────────────────────────────────────
// VIEW COMPONENTS (dumb — props only)
// ─────────────────────────────────────────────

interface TodoInputViewProps {
  onAdd: (text: string) => void;
}

function TodoInputView({ onAdd }: TodoInputViewProps) {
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
        onMouseEnter={(e) =>
          (e.currentTarget.style.background = "#6d28d9")
        }
        onMouseLeave={(e) =>
          (e.currentTarget.style.background = "#7c3aed")
        }
      >
        Add
      </button>
    </div>
  );
}

interface TodoItemViewProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onRemove: (id: string) => void;
}

function TodoItemView({ todo, onToggle, onRemove }: TodoItemViewProps) {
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

interface TodoListViewProps {
  todos: Todo[];
  onToggle: (id: string) => void;
  onRemove: (id: string) => void;
}

function TodoListView({ todos, onToggle, onRemove }: TodoListViewProps) {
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

// ─────────────────────────────────────────────
// ARCHITECTURE DIAGRAM
// ─────────────────────────────────────────────

function ArchDiagram() {
  return (
    <div
      style={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        gap: "1.5rem",
        justifyContent: "center",
      }}
    >
      <h3
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "0.7rem",
          letterSpacing: "0.12em",
          color: "#6b7280",
          textTransform: "uppercase",
          marginBottom: "0.5rem",
        }}
      >
        Architecture Flow
      </h3>

      {/* Diagram boxes */}
      <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>

        {/* Model */}
        <div
          style={{
            background: "rgba(16,185,129,0.08)",
            border: "1px solid rgba(16,185,129,0.4)",
            borderRadius: "8px",
            padding: "0.75rem 1rem",
          }}
        >
          <div
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.7rem",
              color: "#10b981",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              marginBottom: "0.3rem",
            }}
          >
            Model
          </div>
          <div
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.78rem",
              color: "#9ca3af",
            }}
          >
            TodoModel class
          </div>
          <div
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.72rem",
              color: "#4b5563",
              marginTop: "0.25rem",
            }}
          >
            State · Business logic · Data mutations
          </div>
        </div>

        {/* Arrow M→C */}
        <div
          style={{
            textAlign: "center",
            fontFamily: "var(--font-mono)",
            fontSize: "0.75rem",
            color: "#4b5563",
          }}
        >
          ↓ observes / reads
        </div>

        {/* Controller */}
        <div
          style={{
            background: "rgba(249,115,22,0.08)",
            border: "1px solid rgba(249,115,22,0.4)",
            borderRadius: "8px",
            padding: "0.75rem 1rem",
          }}
        >
          <div
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.7rem",
              color: "#f97316",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              marginBottom: "0.3rem",
            }}
          >
            Controller
          </div>
          <div
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.78rem",
              color: "#9ca3af",
            }}
          >
            useTodoController hook
          </div>
          <div
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.72rem",
              color: "#4b5563",
              marginTop: "0.25rem",
            }}
          >
            Bridges user events → model mutations
          </div>
        </div>

        {/* Arrow C→V */}
        <div
          style={{
            textAlign: "center",
            fontFamily: "var(--font-mono)",
            fontSize: "0.75rem",
            color: "#4b5563",
          }}
        >
          ↓ passes props + callbacks
        </div>

        {/* View */}
        <div
          style={{
            background: "rgba(59,130,246,0.08)",
            border: "1px solid rgba(59,130,246,0.4)",
            borderRadius: "8px",
            padding: "0.75rem 1rem",
          }}
        >
          <div
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.7rem",
              color: "#3b82f6",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              marginBottom: "0.3rem",
            }}
          >
            View
          </div>
          <div
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.78rem",
              color: "#9ca3af",
            }}
          >
            TodoListView · TodoItemView · TodoInputView
          </div>
          <div
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.72rem",
              color: "#4b5563",
              marginTop: "0.25rem",
            }}
          >
            Dumb components — render props, fire callbacks
          </div>
        </div>

        {/* User events arrow */}
        <div
          style={{
            textAlign: "center",
            fontFamily: "var(--font-mono)",
            fontSize: "0.75rem",
            color: "#4b5563",
          }}
        >
          ↑ user events bubble up
        </div>
      </div>

      {/* Key insight */}
      <div
        style={{
          background: "rgba(124,58,237,0.07)",
          border: "1px solid rgba(124,58,237,0.2)",
          borderRadius: "8px",
          padding: "0.75rem",
          marginTop: "0.5rem",
        }}
      >
        <div
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.7rem",
            color: "#a78bfa",
            letterSpacing: "0.08em",
            marginBottom: "0.4rem",
          }}
        >
          KEY INSIGHT
        </div>
        <div
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.75rem",
            color: "#9ca3af",
            lineHeight: 1.6,
          }}
        >
          The <span style={{ color: "#f97316" }}>Controller</span> mediates
          between <span style={{ color: "#10b981" }}>Model</span> and{" "}
          <span style={{ color: "#3b82f6" }}>View</span>. The View may
          also reference the Model directly (dashed line), but never mutates it.
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// CODE TABS
// ─────────────────────────────────────────────

const MODEL_CODE = `// ── MODEL ──────────────────────────────────
type Todo = {
  id: string
  text: string
  completed: boolean
}

class TodoModel {
  private todos: Todo[] = []

  addTodo(text: string): void {
    this.todos.push({
      id: Date.now().toString(),
      text,
      completed: false,
    })
  }

  toggleTodo(id: string): void {
    const todo = this.todos.find(t => t.id === id)
    if (todo) todo.completed = !todo.completed
  }

  removeTodo(id: string): void {
    this.todos = this.todos.filter(t => t.id !== id)
  }

  getTodos(): Todo[] {
    return [...this.todos]  // return copy
  }
}

// No React, no UI — pure data & logic
const model = new TodoModel()`;

const CONTROLLER_CODE = `// ── CONTROLLER ──────────────────────────────
// React hook bridges actions → model → state

function useTodoController(todoModel: TodoModel) {
  const [todos, setTodos] = useState<Todo[]>(
    () => todoModel.getTodos()
  )

  // Sync React state from model
  const sync = useCallback(() => {
    setTodos(todoModel.getTodos())
  }, [todoModel])

  const handleAdd = useCallback((text: string) => {
    todoModel.addTodo(text)   // mutate model
    sync()                     // re-render view
  }, [todoModel, sync])

  const handleToggle = useCallback((id: string) => {
    todoModel.toggleTodo(id)
    sync()
  }, [todoModel, sync])

  const handleRemove = useCallback((id: string) => {
    todoModel.removeTodo(id)
    sync()
  }, [todoModel, sync])

  return { todos, handleAdd, handleToggle, handleRemove }
}`;

const VIEW_CODE = `// ── VIEW ────────────────────────────────────
// Dumb components — only render props + call callbacks.
// Zero business logic. Zero model knowledge.

function TodoInputView({ onAdd }: { onAdd: (t: string) => void }) {
  const [text, setText] = useState("")
  return (
    <div>
      <input value={text} onChange={e => setText(e.target.value)} />
      <button onClick={() => { onAdd(text); setText("") }}>
        Add
      </button>
    </div>
  )
}

function TodoItemView({ todo, onToggle, onRemove }) {
  return (
    <div>
      <input type="checkbox" checked={todo.completed}
        onChange={() => onToggle(todo.id)} />
      <span>{todo.text}</span>
      <button onClick={() => onRemove(todo.id)}>✕</button>
    </div>
  )
}

function TodoListView({ todos, onToggle, onRemove }) {
  return (
    <div>
      {todos.map(todo => (
        <TodoItemView key={todo.id} todo={todo}
          onToggle={onToggle} onRemove={onRemove} />
      ))}
    </div>
  )
}`;

const TABS = [
  { label: "Model", code: MODEL_CODE, color: "#10b981" },
  { label: "Controller", code: CONTROLLER_CODE, color: "#f97316" },
  { label: "View", code: VIEW_CODE, color: "#3b82f6" },
];

function CodeTabs() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div>
      {/* Tab headers */}
      <div style={{ display: "flex", gap: "0.25rem", marginBottom: "0" }}>
        {TABS.map((tab, i) => (
          <button
            key={tab.label}
            onClick={() => setActiveTab(i)}
            style={{
              background:
                activeTab === i ? "#13131f" : "transparent",
              border: `1px solid ${activeTab === i ? tab.color : "#252535"}`,
              borderBottom: activeTab === i ? `1px solid #13131f` : "1px solid #252535",
              borderRadius: "6px 6px 0 0",
              padding: "0.4rem 1rem",
              color: activeTab === i ? tab.color : "#4b5563",
              cursor: "pointer",
              fontFamily: "var(--font-mono)",
              fontSize: "0.78rem",
              fontWeight: activeTab === i ? 600 : 400,
              transition: "all 0.15s",
              position: "relative",
              zIndex: activeTab === i ? 1 : 0,
              marginBottom: "-1px",
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Code block */}
      <div
        style={{
          background: "#13131f",
          border: "1px solid #252535",
          borderRadius: "0 6px 6px 6px",
          padding: "1.25rem",
          overflowX: "auto",
        }}
      >
        <pre
          style={{
            margin: 0,
            fontFamily: "var(--font-mono)",
            fontSize: "0.78rem",
            lineHeight: 1.65,
            color: "#e2e8f0",
            whiteSpace: "pre",
          }}
        >
          {TABS[activeTab].code.split("\n").map((line, i) => {
            // Color comments
            if (line.trimStart().startsWith("//")) {
              return (
                <span key={i} style={{ color: "#4b5563" }}>
                  {line}
                  {"\n"}
                </span>
              );
            }
            // Highlight keywords
            const colored = line
              .replace(
                /\b(class|function|const|let|type|interface|return|if|async|await|new|private|void|string|boolean|number)\b/g,
                (m) => `\x00kw:${m}\x00`
              )
              .replace(
                /\b(useState|useCallback|useRef)\b/g,
                (m) => `\x00hook:${m}\x00`
              );

            const parts = colored.split("\x00");
            return (
              <span key={i}>
                {parts.map((part, j) => {
                  if (part.startsWith("kw:"))
                    return (
                      <span key={j} style={{ color: "#a78bfa" }}>
                        {part.slice(3)}
                      </span>
                    );
                  if (part.startsWith("hook:"))
                    return (
                      <span key={j} style={{ color: "#38bdf8" }}>
                        {part.slice(5)}
                      </span>
                    );
                  return <span key={j}>{part}</span>;
                })}
                {"\n"}
              </span>
            );
          })}
        </pre>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// PAGE
// ─────────────────────────────────────────────

export default function MVCPage() {
  const { todos, handleAdd, handleToggle, handleRemove } =
    useTodoController(model);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0d0d16",
        color: "#e2e8f0",
      }}
    >
      <DemoNav title="MVC" subtitle="Model-View-Controller — Todo App" />

      <main style={{ maxWidth: "1280px", margin: "0 auto", padding: "2rem 1.5rem" }}>

        {/* Top split: Live Demo + Diagram */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "3fr 2fr",
            gap: "1.5rem",
            marginBottom: "2rem",
          }}
        >
          {/* Left — Live Demo */}
          <div
            style={{
              background: "#13131f",
              border: "1px solid #252535",
              borderRadius: "12px",
              padding: "1.5rem",
            }}
          >
            {/* Header */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: "1.25rem",
              }}
            >
              <h2
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.95rem",
                  fontWeight: 600,
                  color: "#e2e8f0",
                  margin: 0,
                }}
              >
                Todo App
              </h2>
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.65rem",
                  letterSpacing: "0.1em",
                  color: "#7c3aed",
                  background: "rgba(124,58,237,0.1)",
                  border: "1px solid rgba(124,58,237,0.3)",
                  borderRadius: "4px",
                  padding: "0.2rem 0.5rem",
                }}
              >
                LIVE DEMO
              </span>
            </div>

            {/* Layer labels */}
            <div
              style={{
                display: "flex",
                gap: "0.5rem",
                marginBottom: "1rem",
                flexWrap: "wrap",
              }}
            >
              {[
                { label: "Model", color: "#10b981", bg: "rgba(16,185,129,0.08)" },
                { label: "Controller", color: "#f97316", bg: "rgba(249,115,22,0.08)" },
                { label: "View", color: "#3b82f6", bg: "rgba(59,130,246,0.08)" },
              ].map(({ label, color, bg }) => (
                <span
                  key={label}
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.68rem",
                    color,
                    background: bg,
                    border: `1px solid ${color}44`,
                    borderRadius: "4px",
                    padding: "0.15rem 0.5rem",
                  }}
                >
                  {label}
                </span>
              ))}
            </div>

            {/* Input — View component, wired by Controller */}
            <div
              style={{
                border: "1px dashed rgba(59,130,246,0.3)",
                borderRadius: "8px",
                padding: "0.75rem",
                marginBottom: "0.75rem",
                position: "relative",
              }}
            >
              <span
                style={{
                  position: "absolute",
                  top: "-0.6rem",
                  left: "0.75rem",
                  background: "#13131f",
                  padding: "0 0.3rem",
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.62rem",
                  color: "#3b82f6",
                  letterSpacing: "0.08em",
                }}
              >
                VIEW: TodoInputView
              </span>
              <TodoInputView onAdd={handleAdd} />
            </div>

            {/* List — View component */}
            <div
              style={{
                border: "1px dashed rgba(59,130,246,0.3)",
                borderRadius: "8px",
                padding: "0.75rem",
                position: "relative",
              }}
            >
              <span
                style={{
                  position: "absolute",
                  top: "-0.6rem",
                  left: "0.75rem",
                  background: "#13131f",
                  padding: "0 0.3rem",
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.62rem",
                  color: "#3b82f6",
                  letterSpacing: "0.08em",
                }}
              >
                VIEW: TodoListView
              </span>
              <TodoListView
                todos={todos}
                onToggle={handleToggle}
                onRemove={handleRemove}
              />
            </div>
          </div>

          {/* Right — Diagram */}
          <div
            style={{
              background: "#13131f",
              border: "1px solid #252535",
              borderRadius: "12px",
              padding: "1.5rem",
            }}
          >
            <ArchDiagram />
          </div>
        </div>

        {/* Bottom — Code Tabs */}
        <div
          style={{
            background: "#0d0d16",
            borderRadius: "12px",
          }}
        >
          <div
            style={{
              marginBottom: "1rem",
              display: "flex",
              alignItems: "center",
              gap: "0.75rem",
            }}
          >
            <h3
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.7rem",
                letterSpacing: "0.12em",
                color: "#6b7280",
                textTransform: "uppercase",
                margin: 0,
              }}
            >
              Source Code
            </h3>
            <div
              style={{
                height: "1px",
                flex: 1,
                background: "#252535",
              }}
            />
          </div>
          <CodeTabs />
        </div>
      </main>
    </div>
  );
}
