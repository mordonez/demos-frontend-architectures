"use client";

import { useState, useMemo, useCallback } from "react";
import DemoNav from "@/components/DemoNav";

// ─────────────────────────────────────────────
// COORDINATOR
// ─────────────────────────────────────────────

type Step = "welcome" | "personal" | "account" | "preferences" | "confirm" | "done";
const STEPS: Step[] = ["welcome", "personal", "account", "preferences", "confirm", "done"];

interface Coordinator {
  currentStep: Step;
  goToStep(step: Step): void;
  goNext(): void;
  goBack(): void;
  canGoNext: boolean;
  canGoBack: boolean;
}

// Shared form data held at coordinator level
interface FormData {
  name: string;
  age: string;
  email: string;
  password: string;
  theme: "light" | "dark";
  notifications: boolean;
}

function useCoordinator(
  isCurrentStepValid: boolean,
  currentStepIndex: number
): Coordinator & { setStep: (s: Step) => void } {
  const [currentStep, setCurrentStep] = useState<Step>("welcome");

  const idx = STEPS.indexOf(currentStep);

  const goNext = useCallback(() => {
    if (!isCurrentStepValid) return;
    const nextIdx = idx + 1;
    if (nextIdx < STEPS.length) setCurrentStep(STEPS[nextIdx]);
  }, [idx, isCurrentStepValid]);

  const goBack = useCallback(() => {
    const prevIdx = idx - 1;
    if (prevIdx >= 0) setCurrentStep(STEPS[prevIdx]);
  }, [idx]);

  const goToStep = useCallback((step: Step) => {
    setCurrentStep(step);
  }, []);

  return {
    currentStep,
    goToStep,
    goNext,
    goBack,
    canGoNext: isCurrentStepValid && idx < STEPS.length - 1,
    canGoBack: idx > 0 && currentStep !== "done",
    setStep: setCurrentStep,
  };
}

// ─────────────────────────────────────────────
// VIEW MODELS
// ─────────────────────────────────────────────

function usePersonalViewModel(data: { name: string; age: string }, setData: (k: "name" | "age", v: string) => void) {
  const isValid = useMemo(
    () => data.name.trim().length > 0 && Number(data.age) > 0,
    [data.name, data.age]
  );
  return {
    name: data.name,
    setName: (v: string) => setData("name", v),
    age: data.age,
    setAge: (v: string) => setData("age", v),
    isValid,
  };
}

function useAccountViewModel(data: { email: string; password: string }, setData: (k: "email" | "password", v: string) => void) {
  const isValid = useMemo(
    () => data.email.includes("@") && data.password.length >= 6,
    [data.email, data.password]
  );
  return {
    email: data.email,
    setEmail: (v: string) => setData("email", v),
    password: data.password,
    setPassword: (v: string) => setData("password", v),
    isValid,
  };
}

function usePreferencesViewModel(
  data: { theme: "light" | "dark"; notifications: boolean },
  setData: (k: "theme" | "notifications", v: "light" | "dark" | boolean) => void
) {
  return {
    theme: data.theme,
    setTheme: (v: "light" | "dark") => setData("theme", v),
    notifications: data.notifications,
    setNotifications: (v: boolean) => setData("notifications", v),
    isValid: true as const,
  };
}

// ─────────────────────────────────────────────
// VIEWS (one per step)
// ─────────────────────────────────────────────

const ACCENT = "#06b6d4";
const ACCENT_DIM = "rgba(6,182,212,0.12)";
const ACCENT_BORDER = "rgba(6,182,212,0.35)";

function inputStyle(focused?: boolean): React.CSSProperties {
  return {
    width: "100%",
    background: "#0d0d16",
    border: `1px solid ${focused ? ACCENT : "#252535"}`,
    borderRadius: "8px",
    padding: "0.6rem 0.75rem",
    color: "#e2e8f0",
    fontFamily: "var(--font-mono)",
    fontSize: "0.85rem",
    outline: "none",
    boxSizing: "border-box" as const,
    transition: "border-color 0.2s",
  };
}

function labelStyle(): React.CSSProperties {
  return {
    display: "block",
    fontFamily: "var(--font-mono)",
    fontSize: "0.72rem",
    color: "#6b7280",
    letterSpacing: "0.08em",
    textTransform: "uppercase" as const,
    marginBottom: "0.4rem",
  };
}

function WelcomeView({ onStart }: { onStart: () => void }) {
  return (
    <div style={{ textAlign: "center", padding: "2rem 1rem" }}>
      <div
        style={{
          width: 72,
          height: 72,
          borderRadius: "50%",
          background: ACCENT_DIM,
          border: `2px solid ${ACCENT_BORDER}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          margin: "0 auto 1.5rem",
          fontSize: "2rem",
        }}
      >
        🧭
      </div>
      <h2
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "1.2rem",
          fontWeight: 700,
          color: "#e2e8f0",
          marginBottom: "0.75rem",
        }}
      >
        Welcome to MVVM-C
      </h2>
      <p
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "0.82rem",
          color: "#6b7280",
          lineHeight: 1.7,
          maxWidth: "320px",
          margin: "0 auto 2rem",
        }}
      >
        This wizard demonstrates the <span style={{ color: ACCENT }}>Coordinator pattern</span> managing
        navigation between steps, with a separate <span style={{ color: "#a78bfa" }}>ViewModel</span> per
        screen handling form logic.
      </p>
      <button
        onClick={onStart}
        style={{
          background: ACCENT,
          border: "none",
          borderRadius: "8px",
          padding: "0.65rem 2rem",
          color: "#0d0d16",
          fontFamily: "var(--font-mono)",
          fontSize: "0.88rem",
          fontWeight: 700,
          cursor: "pointer",
          transition: "opacity 0.2s",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.85")}
        onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
      >
        Start Registration →
      </button>
    </div>
  );
}

function PersonalView({
  vm,
}: {
  vm: ReturnType<typeof usePersonalViewModel>;
}) {
  const [nameFocus, setNameFocus] = useState(false);
  const [ageFocus, setAgeFocus] = useState(false);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.1rem" }}>
      <div>
        <span style={labelStyle()}>Your Name</span>
        <input
          type="text"
          value={vm.name}
          onChange={(e) => vm.setName(e.target.value)}
          placeholder="e.g. Alex Johnson"
          style={inputStyle(nameFocus)}
          onFocus={() => setNameFocus(true)}
          onBlur={() => setNameFocus(false)}
        />
        {vm.name.length > 0 && vm.name.trim().length === 0 && (
          <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "#ef4444", marginTop: "0.3rem" }}>
            Name cannot be empty
          </p>
        )}
      </div>
      <div>
        <span style={labelStyle()}>Age</span>
        <input
          type="number"
          value={vm.age}
          onChange={(e) => vm.setAge(e.target.value)}
          placeholder="e.g. 28"
          min="1"
          max="120"
          style={inputStyle(ageFocus)}
          onFocus={() => setAgeFocus(true)}
          onBlur={() => setAgeFocus(false)}
        />
        {vm.age.length > 0 && Number(vm.age) <= 0 && (
          <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "#ef4444", marginTop: "0.3rem" }}>
            Please enter a valid age
          </p>
        )}
      </div>
      {!vm.isValid && (vm.name.length > 0 || vm.age.length > 0) && (
        <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem", color: "#6b7280", textAlign: "center" }}>
          Fill in both fields to continue
        </p>
      )}
    </div>
  );
}

function AccountView({ vm }: { vm: ReturnType<typeof useAccountViewModel> }) {
  const [emailFocus, setEmailFocus] = useState(false);
  const [pwFocus, setPwFocus] = useState(false);
  const [showPw, setShowPw] = useState(false);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.1rem" }}>
      <div>
        <span style={labelStyle()}>Email Address</span>
        <input
          type="email"
          value={vm.email}
          onChange={(e) => vm.setEmail(e.target.value)}
          placeholder="you@example.com"
          style={inputStyle(emailFocus)}
          onFocus={() => setEmailFocus(true)}
          onBlur={() => setEmailFocus(false)}
        />
        {vm.email.length > 0 && !vm.email.includes("@") && (
          <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "#ef4444", marginTop: "0.3rem" }}>
            Enter a valid email address
          </p>
        )}
      </div>
      <div>
        <span style={labelStyle()}>Password</span>
        <div style={{ position: "relative" }}>
          <input
            type={showPw ? "text" : "password"}
            value={vm.password}
            onChange={(e) => vm.setPassword(e.target.value)}
            placeholder="Min. 6 characters"
            style={{ ...inputStyle(pwFocus), paddingRight: "3rem" }}
            onFocus={() => setPwFocus(true)}
            onBlur={() => setPwFocus(false)}
          />
          <button
            type="button"
            onClick={() => setShowPw((v) => !v)}
            style={{
              position: "absolute",
              right: "0.6rem",
              top: "50%",
              transform: "translateY(-50%)",
              background: "transparent",
              border: "none",
              color: "#6b7280",
              cursor: "pointer",
              fontFamily: "var(--font-mono)",
              fontSize: "0.7rem",
              padding: "0.2rem 0.3rem",
            }}
          >
            {showPw ? "hide" : "show"}
          </button>
        </div>
        {vm.password.length > 0 && vm.password.length < 6 && (
          <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "#ef4444", marginTop: "0.3rem" }}>
            Password must be at least 6 characters
          </p>
        )}
      </div>
    </div>
  );
}

function PreferencesView({ vm }: { vm: ReturnType<typeof usePreferencesViewModel> }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
      {/* Theme toggle */}
      <div>
        <span style={labelStyle()}>Theme</span>
        <div style={{ display: "flex", gap: "0.5rem" }}>
          {(["light", "dark"] as const).map((t) => (
            <button
              key={t}
              onClick={() => vm.setTheme(t)}
              style={{
                flex: 1,
                padding: "0.6rem",
                borderRadius: "8px",
                border: `1px solid ${vm.theme === t ? ACCENT : "#252535"}`,
                background: vm.theme === t ? ACCENT_DIM : "transparent",
                color: vm.theme === t ? ACCENT : "#6b7280",
                fontFamily: "var(--font-mono)",
                fontSize: "0.82rem",
                fontWeight: vm.theme === t ? 600 : 400,
                cursor: "pointer",
                transition: "all 0.15s",
              }}
            >
              {t === "light" ? "☀️ Light" : "🌙 Dark"}
            </button>
          ))}
        </div>
      </div>

      {/* Notifications toggle */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0.75rem 1rem",
          background: "#0d0d16",
          border: "1px solid #252535",
          borderRadius: "8px",
        }}
      >
        <div>
          <div
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.85rem",
              color: "#e2e8f0",
              marginBottom: "0.2rem",
            }}
          >
            Email Notifications
          </div>
          <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "#6b7280" }}>
            Receive product updates and news
          </div>
        </div>
        <button
          onClick={() => vm.setNotifications(!vm.notifications)}
          style={{
            width: 44,
            height: 24,
            borderRadius: "12px",
            border: "none",
            background: vm.notifications ? ACCENT : "#252535",
            cursor: "pointer",
            position: "relative",
            transition: "background 0.2s",
            flexShrink: 0,
          }}
          aria-label="Toggle notifications"
        >
          <span
            style={{
              position: "absolute",
              top: "3px",
              left: vm.notifications ? "23px" : "3px",
              width: 18,
              height: 18,
              borderRadius: "50%",
              background: "#fff",
              transition: "left 0.2s",
            }}
          />
        </button>
      </div>
    </div>
  );
}

function ConfirmView({ data }: { data: FormData }) {
  const rows: { label: string; value: string; color?: string }[] = [
    { label: "Name", value: data.name },
    { label: "Age", value: data.age },
    { label: "Email", value: data.email },
    { label: "Password", value: "•".repeat(data.password.length) },
    { label: "Theme", value: data.theme === "dark" ? "🌙 Dark" : "☀️ Light" },
    { label: "Notifications", value: data.notifications ? "✓ Enabled" : "✕ Disabled" },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
      <p
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "0.8rem",
          color: "#6b7280",
          marginBottom: "0.5rem",
          lineHeight: 1.6,
        }}
      >
        Review your details before submitting:
      </p>
      {rows.map(({ label, value }) => (
        <div
          key={label}
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "0.55rem 0.75rem",
            background: "#0d0d16",
            border: "1px solid #252535",
            borderRadius: "6px",
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.72rem",
              color: "#6b7280",
              letterSpacing: "0.06em",
              textTransform: "uppercase",
            }}
          >
            {label}
          </span>
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.82rem",
              color: "#e2e8f0",
            }}
          >
            {value}
          </span>
        </div>
      ))}
    </div>
  );
}

function DoneView({ name, onReset }: { name: string; onReset: () => void }) {
  return (
    <div style={{ textAlign: "center", padding: "1.5rem 1rem" }}>
      <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>🎉</div>
      <h2
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "1.15rem",
          fontWeight: 700,
          color: "#e2e8f0",
          marginBottom: "0.5rem",
        }}
      >
        Registration Complete!
      </h2>
      <p
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "0.82rem",
          color: "#6b7280",
          marginBottom: "1.5rem",
          lineHeight: 1.7,
        }}
      >
        Welcome aboard, <span style={{ color: ACCENT }}>{name || "there"}</span>!{" "}
        The Coordinator successfully orchestrated all 6 wizard steps.
      </p>
      <div
        style={{
          background: ACCENT_DIM,
          border: `1px solid ${ACCENT_BORDER}`,
          borderRadius: "8px",
          padding: "0.75rem 1rem",
          marginBottom: "1.5rem",
        }}
      >
        <p
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.75rem",
            color: ACCENT,
            margin: 0,
            lineHeight: 1.6,
          }}
        >
          The Coordinator owned the navigation flow — each ViewModel was unaware
          of other steps. They only knew their own validation state.
        </p>
      </div>
      <button
        onClick={onReset}
        style={{
          background: "transparent",
          border: `1px solid ${ACCENT_BORDER}`,
          borderRadius: "8px",
          padding: "0.55rem 1.5rem",
          color: ACCENT,
          fontFamily: "var(--font-mono)",
          fontSize: "0.82rem",
          cursor: "pointer",
          transition: "background 0.2s",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.background = ACCENT_DIM)}
        onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
      >
        Start Over
      </button>
    </div>
  );
}

// ─────────────────────────────────────────────
// STEP INDICATOR
// ─────────────────────────────────────────────

const STEP_LABELS: Record<Step, string> = {
  welcome: "Welcome",
  personal: "Personal",
  account: "Account",
  preferences: "Prefs",
  confirm: "Confirm",
  done: "Done",
};

function StepIndicator({ currentStep }: { currentStep: Step }) {
  const currentIdx = STEPS.indexOf(currentStep);
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "0",
        marginBottom: "1.75rem",
      }}
    >
      {STEPS.filter((s) => s !== "done").map((step, i) => {
        const stepIdx = STEPS.indexOf(step);
        const isCompleted = stepIdx < currentIdx;
        const isActive = step === currentStep;
        const isLast = i === STEPS.filter((s) => s !== "done").length - 1;
        return (
          <div key={step} style={{ display: "flex", alignItems: "center" }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.3rem" }}>
              <div
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: "50%",
                  border: `2px solid ${isActive ? ACCENT : isCompleted ? ACCENT : "#252535"}`,
                  background: isCompleted ? ACCENT : isActive ? ACCENT_DIM : "#13131f",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "0.72rem",
                  color: isCompleted ? "#0d0d16" : isActive ? ACCENT : "#4b5563",
                  fontFamily: "var(--font-mono)",
                  fontWeight: 700,
                  transition: "all 0.2s",
                  flexShrink: 0,
                }}
              >
                {isCompleted ? "✓" : i + 1}
              </div>
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.6rem",
                  color: isActive ? ACCENT : isCompleted ? "#9ca3af" : "#4b5563",
                  letterSpacing: "0.04em",
                  whiteSpace: "nowrap",
                }}
              >
                {STEP_LABELS[step]}
              </span>
            </div>
            {!isLast && (
              <div
                style={{
                  width: 28,
                  height: 2,
                  background: stepIdx < currentIdx ? ACCENT : "#252535",
                  marginBottom: "1.1rem",
                  flexShrink: 0,
                  transition: "background 0.2s",
                }}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

// ─────────────────────────────────────────────
// ARCHITECTURE DIAGRAM
// ─────────────────────────────────────────────

function ArchDiagram({ currentStep }: { currentStep: Step }) {
  const vmActive = ["personal", "account", "preferences"].includes(currentStep);
  const viewActive = !["done"].includes(currentStep);
  const coordActive = true;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1rem", height: "100%" }}>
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

      {/* Coordinator — top level */}
      <div
        style={{
          background: coordActive ? "rgba(6,182,212,0.1)" : "rgba(6,182,212,0.04)",
          border: `1px solid ${coordActive ? "rgba(6,182,212,0.5)" : "rgba(6,182,212,0.2)"}`,
          borderRadius: "8px",
          padding: "0.75rem 1rem",
          transition: "all 0.3s",
        }}
      >
        <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: ACCENT, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "0.2rem" }}>
          Coordinator
        </div>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem", color: "#9ca3af" }}>
          useCoordinator()
        </div>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: "#4b5563", marginTop: "0.2rem" }}>
          Owns step flow · validates before nav · decides what to show
        </div>
        <div
          style={{
            marginTop: "0.5rem",
            display: "inline-flex",
            gap: "0.3rem",
            flexWrap: "wrap",
          }}
        >
          {STEPS.map((s) => (
            <span
              key={s}
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.6rem",
                padding: "0.1rem 0.35rem",
                borderRadius: "3px",
                background: s === currentStep ? ACCENT : "rgba(6,182,212,0.08)",
                color: s === currentStep ? "#0d0d16" : "#4b5563",
                fontWeight: s === currentStep ? 700 : 400,
                transition: "all 0.2s",
              }}
            >
              {s}
            </span>
          ))}
        </div>
      </div>

      <div style={{ textAlign: "center", fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "#4b5563" }}>
        ↓ routes to / owns navigation
      </div>

      {/* MVVM stack */}
      <div
        style={{
          border: "1px dashed #252535",
          borderRadius: "8px",
          padding: "0.75rem",
          display: "flex",
          flexDirection: "column",
          gap: "0.5rem",
        }}
      >
        <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.6rem", color: "#4b5563", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "0.15rem" }}>
          MVVM Stack (per step)
        </div>

        {/* View */}
        <div
          style={{
            background: viewActive ? "rgba(59,130,246,0.08)" : "transparent",
            border: `1px solid ${viewActive ? "rgba(59,130,246,0.35)" : "#252535"}`,
            borderRadius: "6px",
            padding: "0.55rem 0.75rem",
            transition: "all 0.3s",
          }}
        >
          <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: "#3b82f6", letterSpacing: "0.08em", textTransform: "uppercase" }}>View</div>
          <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "#9ca3af", marginTop: "0.15rem" }}>
            {currentStep === "welcome" && "WelcomeView"}
            {currentStep === "personal" && "PersonalView"}
            {currentStep === "account" && "AccountView"}
            {currentStep === "preferences" && "PreferencesView"}
            {currentStep === "confirm" && "ConfirmView"}
            {currentStep === "done" && "DoneView"}
          </div>
          <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", color: "#4b5563", marginTop: "0.1rem" }}>Dumb — renders VM state</div>
        </div>

        <div style={{ textAlign: "center", fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: "#4b5563" }}>↕ binds to</div>

        {/* ViewModel */}
        <div
          style={{
            background: vmActive ? "rgba(167,139,250,0.08)" : "transparent",
            border: `1px solid ${vmActive ? "rgba(167,139,250,0.35)" : "#252535"}`,
            borderRadius: "6px",
            padding: "0.55rem 0.75rem",
            transition: "all 0.3s",
          }}
        >
          <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: "#a78bfa", letterSpacing: "0.08em", textTransform: "uppercase" }}>ViewModel</div>
          <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "#9ca3af", marginTop: "0.15rem" }}>
            {currentStep === "personal" && "usePersonalViewModel()"}
            {currentStep === "account" && "useAccountViewModel()"}
            {currentStep === "preferences" && "usePreferencesViewModel()"}
            {!["personal", "account", "preferences"].includes(currentStep) && "— (no VM for this step)"}
          </div>
          <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", color: "#4b5563", marginTop: "0.1rem" }}>
            Validation · field state · isValid
          </div>
        </div>

        <div style={{ textAlign: "center", fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: "#4b5563" }}>↕ reads</div>

        {/* Model */}
        <div
          style={{
            background: "rgba(16,185,129,0.06)",
            border: "1px solid rgba(16,185,129,0.2)",
            borderRadius: "6px",
            padding: "0.55rem 0.75rem",
          }}
        >
          <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: "#10b981", letterSpacing: "0.08em", textTransform: "uppercase" }}>Model</div>
          <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "#9ca3af", marginTop: "0.15rem" }}>FormData (shared state)</div>
          <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", color: "#4b5563", marginTop: "0.1rem" }}>
            name · age · email · password · theme · notifications
          </div>
        </div>
      </div>

      {/* Key insight */}
      <div
        style={{
          background: "rgba(6,182,212,0.06)",
          border: `1px solid ${ACCENT_BORDER}`,
          borderRadius: "8px",
          padding: "0.75rem",
          marginTop: "auto",
        }}
      >
        <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: ACCENT, letterSpacing: "0.08em", marginBottom: "0.3rem" }}>
          KEY INSIGHT
        </div>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "#9ca3af", lineHeight: 1.6 }}>
          The <span style={{ color: ACCENT }}>Coordinator</span> sits above the MVVM stack.
          It owns navigation, asks ViewModels if they&apos;re valid, and transitions screens — so
          ViewModels never know about each other.
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// CODE TABS
// ─────────────────────────────────────────────

const COORDINATOR_CODE = `// ── COORDINATOR ─────────────────────────────
// Owns the navigation flow between all steps.
// ViewModels don't know about other steps.

type Step = 'welcome' | 'personal' | 'account'
          | 'preferences' | 'confirm' | 'done'
const STEPS: Step[] = [
  'welcome', 'personal', 'account',
  'preferences', 'confirm', 'done'
]

function useCoordinator(isCurrentStepValid: boolean): Coordinator {
  const [currentStep, setCurrentStep] = useState<Step>('welcome')
  const idx = STEPS.indexOf(currentStep)

  const goNext = useCallback(() => {
    // Coordinator validates before allowing navigation
    if (!isCurrentStepValid) return
    if (idx + 1 < STEPS.length) setCurrentStep(STEPS[idx + 1])
  }, [idx, isCurrentStepValid])

  const goBack = useCallback(() => {
    if (idx > 0) setCurrentStep(STEPS[idx - 1])
  }, [idx])

  return {
    currentStep, goNext, goBack,
    goToStep: setCurrentStep,
    canGoNext: isCurrentStepValid && idx < STEPS.length - 1,
    canGoBack: idx > 0 && currentStep !== 'done',
  }
}

// The page asks the Coordinator which step to show,
// then renders the corresponding View + ViewModel pair.
// Navigation control never leaks into ViewModels.`;

const VM_CODE = `// ── VIEW MODELS (one per step) ───────────────
// Each VM only knows about its own screen's data.

function usePersonalViewModel() {
  const [name, setName] = useState('')
  const [age, setAge] = useState('')
  const isValid = useMemo(
    () => name.length > 0 && Number(age) > 0,
    [name, age]
  )
  return { name, setName, age, setAge, isValid }
}

function useAccountViewModel() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const isValid = useMemo(
    () => email.includes('@') && password.length >= 6,
    [email, password]
  )
  return { email, setEmail, password, setPassword, isValid }
}

function usePreferencesViewModel() {
  const [theme, setTheme] = useState<'light'|'dark'>('dark')
  const [notifications, setNotifications] = useState(true)
  // Always valid — preferences are optional choices
  return { theme, setTheme, notifications, setNotifications, isValid: true }
}

// Key: no VM for 'welcome', 'confirm', or 'done' —
// those screens don't collect input, just display data.`;

const VIEW_CODE = `// ── VIEWS ────────────────────────────────────
// Pure render functions — no business logic.
// They receive VM state and fire VM setters.

function PersonalView({ vm }) {
  return (
    <div>
      <input value={vm.name}
        onChange={e => vm.setName(e.target.value)} />
      <input type="number" value={vm.age}
        onChange={e => vm.setAge(e.target.value)} />
      {!vm.isValid && <p>Fill in both fields</p>}
    </div>
  )
}

// The Coordinator decides which View to show:
function WizardScreen({ coordinator, vm }) {
  switch (coordinator.currentStep) {
    case 'welcome':     return <WelcomeView />
    case 'personal':    return <PersonalView vm={vm.personal} />
    case 'account':     return <AccountView vm={vm.account} />
    case 'preferences': return <PreferencesView vm={vm.prefs} />
    case 'confirm':     return <ConfirmView data={formData} />
    case 'done':        return <DoneView />
  }
}

// Next button goes through Coordinator — not View:
<button onClick={coordinator.goNext}
  disabled={!coordinator.canGoNext}>
  Next →
</button>`;

const COORD_VS_CODE = `// ── COORDINATOR vs ROUTER ────────────────────
// Regular Router: dumb navigation (URL-based)
//   push('/personal')  // anyone can call this
//
// Coordinator: owns the flow and validates it
//   coordinator.goNext()  // only advances if valid
//   coordinator.goToStep('confirm')  // controlled skip

// WITHOUT Coordinator (navigation in View):
function NextButton({ step }) {
  const router = useRouter()
  // Problem: validation logic scattered in Views
  if (step === 'personal' && name && age) {
    router.push('/account')
  }
}

// WITH Coordinator (navigation centralized):
function NextButton({ coordinator }) {
  // View has no knowledge of which step comes next
  // Coordinator handles validation + routing
  return (
    <button
      onClick={coordinator.goNext}
      disabled={!coordinator.canGoNext}
    >
      Next →
    </button>
  )
}`;

const TABS = [
  { label: "Coordinator", code: COORDINATOR_CODE, color: ACCENT },
  { label: "ViewModels", code: VM_CODE, color: "#a78bfa" },
  { label: "Views", code: VIEW_CODE, color: "#3b82f6" },
  { label: "Coord vs Router", code: COORD_VS_CODE, color: "#10b981" },
];

function CodeTabs() {
  const [activeTab, setActiveTab] = useState(0);

  const coloredCode = (code: string) => {
    return code.split("\n").map((line, i) => {
      if (line.trimStart().startsWith("//")) {
        return (
          <span key={i} style={{ color: "#4b5563" }}>
            {line}{"\n"}
          </span>
        );
      }
      const colored = line
        .replace(
          /\b(class|function|const|let|type|interface|return|if|switch|case|async|await|new|private|void|string|boolean|number|true|false|null)\b/g,
          (m) => `\x00kw:${m}\x00`
        )
        .replace(/\b(useState|useCallback|useMemo|useRef)\b/g, (m) => `\x00hook:${m}\x00`);

      const parts = colored.split("\x00");
      return (
        <span key={i}>
          {parts.map((part, j) => {
            if (part.startsWith("kw:"))
              return <span key={j} style={{ color: "#a78bfa" }}>{part.slice(3)}</span>;
            if (part.startsWith("hook:"))
              return <span key={j} style={{ color: "#38bdf8" }}>{part.slice(5)}</span>;
            return <span key={j}>{part}</span>;
          })}
          {"\n"}
        </span>
      );
    });
  };

  return (
    <div>
      <div style={{ display: "flex", gap: "0.25rem", marginBottom: 0, flexWrap: "wrap" }}>
        {TABS.map((tab, i) => (
          <button
            key={tab.label}
            onClick={() => setActiveTab(i)}
            style={{
              background: activeTab === i ? "#13131f" : "transparent",
              border: `1px solid ${activeTab === i ? tab.color : "#252535"}`,
              borderBottom: activeTab === i ? "1px solid #13131f" : "1px solid #252535",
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
          {coloredCode(TABS[activeTab].code)}
        </pre>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// PAGE
// ─────────────────────────────────────────────

export default function MVVMCPage() {
  // Shared form data (Model)
  const [formData, setFormData] = useState<FormData>({
    name: "",
    age: "",
    email: "",
    password: "",
    theme: "dark",
    notifications: true,
  });

  const updateFormData = useCallback(
    <K extends keyof FormData>(key: K, value: FormData[K]) => {
      setFormData((prev) => ({ ...prev, [key]: value }));
    },
    []
  );

  // ViewModels
  const personalVM = usePersonalViewModel(
    { name: formData.name, age: formData.age },
    (k, v) => updateFormData(k, v)
  );
  const accountVM = useAccountViewModel(
    { email: formData.email, password: formData.password },
    (k, v) => updateFormData(k, v)
  );
  const prefsVM = usePreferencesViewModel(
    { theme: formData.theme, notifications: formData.notifications },
    (k, v) => updateFormData(k as "theme" | "notifications", v as "light" | "dark" | boolean)
  );

  // Determine validity for current step (used by coordinator)
  const [stepValidMap, setStepValidMap] = useState<Partial<Record<Step, boolean>>>({});

  // Coordinator decides step validity before advancing
  const getStepValid = (step: Step): boolean => {
    switch (step) {
      case "welcome": return true;
      case "personal": return personalVM.isValid;
      case "account": return accountVM.isValid;
      case "preferences": return prefsVM.isValid;
      case "confirm": return true;
      case "done": return true;
      default: return false;
    }
  };

  // We pass a reactive validity to coordinator
  const [currentStepForValidity, setCurrentStepForValidity] = useState<Step>("welcome");
  const isCurrentStepValid = getStepValid(currentStepForValidity);

  const coordinator = useCoordinator(isCurrentStepValid, STEPS.indexOf(currentStepForValidity));

  // Keep currentStepForValidity in sync with coordinator
  const currentStep = coordinator.currentStep;
  if (currentStepForValidity !== currentStep) {
    setCurrentStepForValidity(currentStep);
  }

  const handleReset = useCallback(() => {
    setFormData({ name: "", age: "", email: "", password: "", theme: "dark", notifications: true });
    coordinator.goToStep("welcome");
  }, [coordinator]);

  const renderStep = () => {
    switch (currentStep) {
      case "welcome":
        return <WelcomeView onStart={() => coordinator.goNext()} />;
      case "personal":
        return <PersonalView vm={personalVM} />;
      case "account":
        return <AccountView vm={accountVM} />;
      case "preferences":
        return <PreferencesView vm={prefsVM} />;
      case "confirm":
        return <ConfirmView data={formData} />;
      case "done":
        return <DoneView name={formData.name} onReset={handleReset} />;
    }
  };

  const stepTitles: Record<Step, string> = {
    welcome: "Welcome",
    personal: "Personal Info",
    account: "Account Details",
    preferences: "Preferences",
    confirm: "Confirm Details",
    done: "All Done!",
  };

  return (
    <div style={{ minHeight: "100vh", background: "#0d0d16", color: "#e2e8f0" }}>
      <DemoNav title="MVVM-C" subtitle="MVVM + Coordinator — Registration Wizard" />

      <main style={{ maxWidth: "1280px", margin: "0 auto", padding: "2rem 1.5rem" }}>
        {/* Top split: Wizard + Diagram */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "3fr 2fr",
            gap: "1.5rem",
            marginBottom: "2rem",
          }}
        >
          {/* Left — Wizard */}
          <div
            style={{
              background: "#13131f",
              border: "1px solid #252535",
              borderRadius: "12px",
              padding: "1.75rem",
            }}
          >
            {/* Header */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: "1.5rem",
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
                {stepTitles[currentStep]}
              </h2>
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.65rem",
                  letterSpacing: "0.1em",
                  color: ACCENT,
                  background: ACCENT_DIM,
                  border: `1px solid ${ACCENT_BORDER}`,
                  borderRadius: "4px",
                  padding: "0.2rem 0.5rem",
                }}
              >
                LIVE DEMO
              </span>
            </div>

            {/* Step indicator */}
            {currentStep !== "done" && <StepIndicator currentStep={currentStep} />}

            {/* Step content */}
            <div style={{ minHeight: "200px" }}>{renderStep()}</div>

            {/* Navigation buttons (coordinator-driven) */}
            {currentStep !== "welcome" && currentStep !== "done" && (
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginTop: "1.5rem",
                  paddingTop: "1rem",
                  borderTop: "1px solid #252535",
                  gap: "0.75rem",
                }}
              >
                <button
                  onClick={coordinator.goBack}
                  disabled={!coordinator.canGoBack}
                  style={{
                    background: "transparent",
                    border: "1px solid #252535",
                    borderRadius: "8px",
                    padding: "0.55rem 1.25rem",
                    color: coordinator.canGoBack ? "#9ca3af" : "#4b5563",
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.82rem",
                    cursor: coordinator.canGoBack ? "pointer" : "not-allowed",
                    transition: "border-color 0.2s",
                  }}
                  onMouseEnter={(e) => {
                    if (coordinator.canGoBack) e.currentTarget.style.borderColor = "#4b5563";
                  }}
                  onMouseLeave={(e) => (e.currentTarget.style.borderColor = "#252535")}
                >
                  ← Back
                </button>
                <button
                  onClick={coordinator.goNext}
                  disabled={!coordinator.canGoNext}
                  style={{
                    background: coordinator.canGoNext ? ACCENT : "#1a1a2e",
                    border: `1px solid ${coordinator.canGoNext ? ACCENT : "#252535"}`,
                    borderRadius: "8px",
                    padding: "0.55rem 1.5rem",
                    color: coordinator.canGoNext ? "#0d0d16" : "#4b5563",
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.82rem",
                    fontWeight: 600,
                    cursor: coordinator.canGoNext ? "pointer" : "not-allowed",
                    transition: "all 0.2s",
                  }}
                  onMouseEnter={(e) => {
                    if (coordinator.canGoNext) e.currentTarget.style.opacity = "0.85";
                  }}
                  onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
                >
                  {currentStep === "confirm" ? "Submit ✓" : "Next →"}
                </button>
              </div>
            )}

            {/* Coordinator label */}
            <div
              style={{
                marginTop: "1rem",
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
                justifyContent: "center",
              }}
            >
              <div
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.65rem",
                  color: "#4b5563",
                  letterSpacing: "0.06em",
                }}
              >
                Navigation managed by{" "}
                <span style={{ color: ACCENT }}>Coordinator</span>
                {" · "}
                Step {STEPS.indexOf(currentStep) + 1}/{STEPS.length}
              </div>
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
            <ArchDiagram currentStep={currentStep} />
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
