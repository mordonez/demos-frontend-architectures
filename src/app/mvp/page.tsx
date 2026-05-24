"use client";

import { useState, useRef, useCallback } from "react";
import DemoNav from "@/components/DemoNav";
import { USERS } from "./model/UserModel";
import type { ViewState } from "./view/types";
import { UserProfileView } from "./view/UserProfileView";
import { UserPresenter } from "./presenter/UserPresenter";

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
        gap: "1rem",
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
          marginBottom: "0.25rem",
        }}
      >
        Architecture Flow
      </h3>

      <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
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
            UserProfileView (100% controlled)
          </div>
          <div
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.72rem",
              color: "#4b5563",
              marginTop: "0.25rem",
            }}
          >
            No logic — just renders props from Presenter
          </div>
        </div>

        {/* Bidirectional arrow */}
        <div
          style={{
            textAlign: "center",
            fontFamily: "var(--font-mono)",
            fontSize: "0.75rem",
            color: "#4b5563",
          }}
        >
          ↕ Presenter drives View · View fires events
        </div>

        {/* Presenter */}
        <div
          style={{
            background: "rgba(245,158,11,0.08)",
            border: "1px solid rgba(245,158,11,0.4)",
            borderRadius: "8px",
            padding: "0.75rem 1rem",
          }}
        >
          <div
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.7rem",
              color: "#f59e0b",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              marginBottom: "0.3rem",
            }}
          >
            Presenter
          </div>
          <div
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.78rem",
              color: "#9ca3af",
            }}
          >
            UserPresenter class
          </div>
          <div
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.72rem",
              color: "#4b5563",
              marginTop: "0.25rem",
            }}
          >
            Orchestrates fetch · formats data · calls view methods
          </div>
        </div>

        {/* Presenter ↔ Model */}
        <div
          style={{
            textAlign: "center",
            fontFamily: "var(--font-mono)",
            fontSize: "0.75rem",
            color: "#4b5563",
          }}
        >
          ↕ Presenter fetches from Model
        </div>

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
            fetchUser() · UserModel data
          </div>
          <div
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.72rem",
              color: "#4b5563",
              marginTop: "0.25rem",
            }}
          >
            Async data · business entities · no UI refs
          </div>
        </div>
      </div>

      {/* MVC vs MVP callout */}
      <div
        style={{
          background: "rgba(16,185,129,0.06)",
          border: "1px solid rgba(16,185,129,0.2)",
          borderRadius: "8px",
          padding: "0.75rem",
          marginTop: "0.5rem",
        }}
      >
        <div
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.7rem",
            color: "#10b981",
            letterSpacing: "0.08em",
            marginBottom: "0.4rem",
          }}
        >
          MVP vs MVC
        </div>
        <div
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.73rem",
            color: "#9ca3af",
            lineHeight: 1.65,
          }}
        >
          In MVC, the <span style={{ color: "#3b82f6" }}>View</span> can
          reference the Model directly.
          <br />
          In MVP, the <span style={{ color: "#3b82f6" }}>View</span> knows{" "}
          <em>nothing</em> — only the{" "}
          <span style={{ color: "#f59e0b" }}>Presenter</span> connects them,
          making it far easier to unit-test.
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// CODE TABS
// ─────────────────────────────────────────────

const MODEL_CODE = `// ── MODEL ──────────────────────────────────
// Pure data + async fetch. Zero UI knowledge.

interface UserModel {
  id: number
  name: string
  email: string
  role: string
  avatar: string
  stats: { posts: number; followers: number; following: number }
}

const USERS: UserModel[] = [
  { id: 1, name: "Alex Rivera", role: "Senior Engineer",
    stats: { posts: 142, followers: 3840, following: 211 }, ... },
  // ...
]

async function fetchUser(id: number): Promise<UserModel> {
  // Simulate network latency
  await new Promise(res => setTimeout(res, 800))
  const user = USERS.find(u => u.id === id)
  if (!user) throw new Error(\`User \${id} not found\`)
  return user
}`;

const VIEW_CODE = `// ── VIEW ────────────────────────────────────
// 100% controlled — no business logic.
// Implements IUserView interface via React state.

interface IUserView {
  showLoading(): void
  showUser(user: UserModel): void
  showError(msg: string): void
}

// State shape — all view states in one union
type ViewState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "user"; user: UserModel; followed: boolean }
  | { status: "error"; message: string }

// Dumb component — renders state, fires callbacks
function UserProfileView({
  state,
  onFollowClick,
}: {
  state: ViewState
  onFollowClick: () => void
}) {
  if (state.status === "loading") return <Spinner />
  if (state.status === "error")   return <ErrorMsg msg={state.message} />
  if (state.status === "user")    return <ProfileCard user={state.user} />
  return <EmptyState />
}`;

const PRESENTER_CODE = `// ── PRESENTER ───────────────────────────────
// Orchestrates Model + View. Testable in isolation.

class UserPresenter {
  // Holds a reference to React's setState
  constructor(
    private setViewState: (state: ViewState) => void
  ) {}

  // Implements IUserView — drives the view
  showLoading() { this.setViewState({ status: "loading" }) }
  showUser(user: UserModel) {
    this.setViewState({ status: "user", user, followed: false })
  }
  showError(msg: string) {
    this.setViewState({ status: "error", message: msg })
  }

  // Called when user picks a profile
  async loadUser(id: number) {
    this.showLoading()              // update View: loading
    try {
      const user = await fetchUser(id)  // call Model
      this.showUser(user)               // update View: data
    } catch (err) {
      this.showError(err.message)       // update View: error
    }
  }

  onFollowClicked(current: ViewState) {
    if (current.status !== "user") return
    this.setViewState({ ...current, followed: !current.followed })
  }
}

// In React: presenter holds ref to setState, view is passive
const [viewState, setViewState] = useState<ViewState>({ status: "idle" })
const presenterRef = useRef(new UserPresenter(setViewState))`;

const TABS = [
  { label: "Model", code: MODEL_CODE, color: "#10b981" },
  { label: "View", code: VIEW_CODE, color: "#3b82f6" },
  { label: "Presenter", code: PRESENTER_CODE, color: "#f59e0b" },
];

function CodeTabs() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div>
      <div style={{ display: "flex", gap: "0.25rem", marginBottom: "0" }}>
        {TABS.map((tab, i) => (
          <button
            key={tab.label}
            onClick={() => setActiveTab(i)}
            style={{
              background: activeTab === i ? "#13131f" : "transparent",
              border: `1px solid ${activeTab === i ? tab.color : "#252535"}`,
              borderBottom:
                activeTab === i ? "1px solid #13131f" : "1px solid #252535",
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
            if (line.trimStart().startsWith("//")) {
              return (
                <span key={i} style={{ color: "#4b5563" }}>
                  {line}
                  {"\n"}
                </span>
              );
            }
            const colored = line
              .replace(
                /\b(class|function|const|let|type|interface|return|if|async|await|new|private|void|string|boolean|number|try|catch|throw)\b/g,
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

export default function MVPPage() {
  const [viewState, setViewState] = useState<ViewState>({ status: "idle" });
  const presenterRef = useRef<UserPresenter | null>(null);

  // Stable setter ref so presenter always calls the latest setState
  const setViewStateRef = useRef(setViewState);
  setViewStateRef.current = setViewState;

  if (!presenterRef.current) {
    presenterRef.current = new UserPresenter((s) =>
      setViewStateRef.current(s)
    );
  }

  const presenter = presenterRef.current;

  const handleLoadUser = useCallback(
    (id: number) => {
      presenter.loadUser(id);
    },
    [presenter]
  );

  const handleFollowClick = useCallback(() => {
    presenter.onFollowClicked(viewState);
  }, [presenter, viewState]);

  return (
    <div style={{ minHeight: "100vh", background: "#0d0d16", color: "#e2e8f0" }}>
      <DemoNav title="MVP" subtitle="Model-View-Presenter — User Profile" />

      <main style={{ maxWidth: "1280px", margin: "0 auto", padding: "2rem 1.5rem" }}>

        {/* Top split: Demo + Diagram */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "11fr 9fr",
            gap: "1.5rem",
            marginBottom: "2rem",
          }}
        >
          {/* Left — Live Demo (55%) */}
          <div
            style={{
              background: "#13131f",
              border: "1px solid #252535",
              borderRadius: "12px",
              padding: "1.5rem",
            }}
          >
            {/* Header row */}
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
                User Profile
              </h2>
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.65rem",
                  letterSpacing: "0.1em",
                  color: "#10b981",
                  background: "rgba(16,185,129,0.1)",
                  border: "1px solid rgba(16,185,129,0.3)",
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
                marginBottom: "1.25rem",
                flexWrap: "wrap",
              }}
            >
              {[
                { label: "Model", color: "#10b981", bg: "rgba(16,185,129,0.08)" },
                { label: "View", color: "#3b82f6", bg: "rgba(59,130,246,0.08)" },
                { label: "Presenter", color: "#f59e0b", bg: "rgba(245,158,11,0.08)" },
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

            {/* Presenter-labeled button row */}
            <div
              style={{
                border: "1px dashed rgba(245,158,11,0.3)",
                borderRadius: "8px",
                padding: "0.75rem",
                marginBottom: "1rem",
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
                  color: "#f59e0b",
                  letterSpacing: "0.08em",
                }}
              >
                PRESENTER: loadUser(id)
              </span>
              <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                {USERS.map((u) => (
                  <button
                    key={u.id}
                    onClick={() => handleLoadUser(u.id)}
                    disabled={viewState.status === "loading"}
                    style={{
                      background:
                        viewState.status === "user" &&
                        viewState.user.id === u.id
                          ? "rgba(16,185,129,0.15)"
                          : "#0d0d16",
                      border:
                        viewState.status === "user" &&
                        viewState.user.id === u.id
                          ? "1px solid #10b981"
                          : "1px solid #252535",
                      borderRadius: "6px",
                      padding: "0.45rem 0.9rem",
                      color:
                        viewState.status === "user" &&
                        viewState.user.id === u.id
                          ? "#10b981"
                          : "#9ca3af",
                      cursor:
                        viewState.status === "loading"
                          ? "not-allowed"
                          : "pointer",
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.8rem",
                      transition: "all 0.2s",
                      opacity: viewState.status === "loading" ? 0.5 : 1,
                    }}
                  >
                    User {u.id}
                  </button>
                ))}
              </div>
            </div>

            {/* View-labeled profile display */}
            <div
              style={{
                border: "1px dashed rgba(59,130,246,0.3)",
                borderRadius: "8px",
                padding: "0.75rem",
                position: "relative",
                minHeight: "140px",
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
                VIEW: UserProfileView
              </span>
              <UserProfileView
                state={viewState}
                onFollowClick={handleFollowClick}
              />
            </div>
          </div>

          {/* Right — Diagram (45%) */}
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
        <div style={{ background: "#0d0d16", borderRadius: "12px" }}>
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
            <div style={{ height: "1px", flex: 1, background: "#252535" }} />
          </div>
          <CodeTabs />
        </div>
      </main>
    </div>
  );
}
