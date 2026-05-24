"use client";

import { useState, useCallback } from "react";
import DemoNav from "@/components/DemoNav";
import { type Step, STEPS } from "./coordinator/types";
import { useCoordinator } from "./coordinator/useCoordinator";
import { usePersonalViewModel } from "./viewmodels/usePersonalViewModel";
import { useAccountViewModel } from "./viewmodels/useAccountViewModel";
import { usePreferencesViewModel } from "./viewmodels/usePreferencesViewModel";
import {
  WelcomeView, PersonalView, AccountView,
  PreferencesView, ConfirmView, DoneView,
  type FormData,
} from "./views/index";

const ACCENT = "#06b6d4";
const ACCENT_DIM = "rgba(6,182,212,0.12)";
const ACCENT_BORDER = "rgba(6,182,212,0.35)";

// ─────────────────────────────────────────────
// STEP INDICATOR
// ─────────────────────────────────────────────
const STEP_LABELS: Record<Step, string> = {
  welcome: "Welcome", personal: "Personal", account: "Account",
  preferences: "Prefs", confirm: "Confirm", done: "Done",
};

function StepIndicator({ currentStep }: { currentStep: Step }) {
  const currentIdx = STEPS.indexOf(currentStep);
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "1.75rem" }}>
      {STEPS.filter((s) => s !== "done").map((step, i) => {
        const stepIdx = STEPS.indexOf(step);
        const isCompleted = stepIdx < currentIdx;
        const isActive = step === currentStep;
        const isLast = i === STEPS.filter((s) => s !== "done").length - 1;
        return (
          <div key={step} style={{ display: "flex", alignItems: "center" }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.3rem" }}>
              <div style={{ width: 28, height: 28, borderRadius: "50%", border: `2px solid ${isActive || isCompleted ? ACCENT : "#252535"}`, background: isCompleted ? ACCENT : isActive ? ACCENT_DIM : "#13131f", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.72rem", color: isCompleted ? "#0d0d16" : isActive ? ACCENT : "#4b5563", fontFamily: "var(--font-mono)", fontWeight: 700, transition: "all 0.2s", flexShrink: 0 }}>
                {isCompleted ? "✓" : i + 1}
              </div>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.6rem", color: isActive ? ACCENT : isCompleted ? "#9ca3af" : "#4b5563", letterSpacing: "0.04em", whiteSpace: "nowrap" }}>
                {STEP_LABELS[step]}
              </span>
            </div>
            {!isLast && <div style={{ width: 28, height: 2, background: stepIdx < currentIdx ? ACCENT : "#252535", marginBottom: "1.1rem", flexShrink: 0, transition: "background 0.2s" }} />}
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
  const viewActive = currentStep !== "done";
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1rem", height: "100%" }}>
      <h3 style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", letterSpacing: "0.12em", color: "#6b7280", textTransform: "uppercase", marginBottom: "0.25rem" }}>Architecture Flow</h3>

      <div style={{ background: "rgba(6,182,212,0.1)", border: "1px solid rgba(6,182,212,0.5)", borderRadius: "8px", padding: "0.75rem 1rem" }}>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: ACCENT, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "0.2rem" }}>Coordinator</div>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem", color: "#9ca3af" }}>coordinator/useCoordinator.ts</div>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: "#4b5563", marginTop: "0.2rem" }}>Owns step flow · validates before nav · decides what to show</div>
        <div style={{ marginTop: "0.5rem", display: "flex", gap: "0.3rem", flexWrap: "wrap" }}>
          {STEPS.map((s) => (
            <span key={s} style={{ fontFamily: "var(--font-mono)", fontSize: "0.6rem", padding: "0.1rem 0.35rem", borderRadius: "3px", background: s === currentStep ? ACCENT : "rgba(6,182,212,0.08)", color: s === currentStep ? "#0d0d16" : "#4b5563", fontWeight: s === currentStep ? 700 : 400, transition: "all 0.2s" }}>{s}</span>
          ))}
        </div>
      </div>

      <div style={{ textAlign: "center", fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "#4b5563" }}>↓ routes to / owns navigation</div>

      <div style={{ border: "1px dashed #252535", borderRadius: "8px", padding: "0.75rem", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.6rem", color: "#4b5563", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "0.15rem" }}>MVVM Stack (per step)</div>

        <div style={{ background: viewActive ? "rgba(59,130,246,0.08)" : "transparent", border: `1px solid ${viewActive ? "rgba(59,130,246,0.35)" : "#252535"}`, borderRadius: "6px", padding: "0.55rem 0.75rem", transition: "all 0.3s" }}>
          <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: "#3b82f6", letterSpacing: "0.08em", textTransform: "uppercase" }}>View</div>
          <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "#9ca3af", marginTop: "0.15rem" }}>
            {currentStep === "welcome" && "views/WelcomeView"}
            {currentStep === "personal" && "views/PersonalView"}
            {currentStep === "account" && "views/AccountView"}
            {currentStep === "preferences" && "views/PreferencesView"}
            {currentStep === "confirm" && "views/ConfirmView"}
            {currentStep === "done" && "views/DoneView"}
          </div>
          <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", color: "#4b5563", marginTop: "0.1rem" }}>Dumb — renders VM state</div>
        </div>

        <div style={{ textAlign: "center", fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: "#4b5563" }}>↕ binds to</div>

        <div style={{ background: vmActive ? "rgba(167,139,250,0.08)" : "transparent", border: `1px solid ${vmActive ? "rgba(167,139,250,0.35)" : "#252535"}`, borderRadius: "6px", padding: "0.55rem 0.75rem", transition: "all 0.3s" }}>
          <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: "#a78bfa", letterSpacing: "0.08em", textTransform: "uppercase" }}>ViewModel</div>
          <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "#9ca3af", marginTop: "0.15rem" }}>
            {currentStep === "personal" && "viewmodels/usePersonalViewModel"}
            {currentStep === "account" && "viewmodels/useAccountViewModel"}
            {currentStep === "preferences" && "viewmodels/usePreferencesViewModel"}
            {!["personal", "account", "preferences"].includes(currentStep) && "— (no VM for this step)"}
          </div>
          <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", color: "#4b5563", marginTop: "0.1rem" }}>Validation · field state · isValid</div>
        </div>

        <div style={{ textAlign: "center", fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: "#4b5563" }}>↕ reads</div>

        <div style={{ background: "rgba(16,185,129,0.06)", border: "1px solid rgba(16,185,129,0.2)", borderRadius: "6px", padding: "0.55rem 0.75rem" }}>
          <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: "#10b981", letterSpacing: "0.08em", textTransform: "uppercase" }}>Model</div>
          <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "#9ca3af", marginTop: "0.15rem" }}>FormData (shared state)</div>
          <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", color: "#4b5563", marginTop: "0.1rem" }}>name · age · email · password · theme · notifications</div>
        </div>
      </div>

      <div style={{ background: "rgba(6,182,212,0.06)", border: `1px solid ${ACCENT_BORDER}`, borderRadius: "8px", padding: "0.75rem", marginTop: "auto" }}>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: ACCENT, letterSpacing: "0.08em", marginBottom: "0.3rem" }}>KEY INSIGHT</div>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "#9ca3af", lineHeight: 1.6 }}>
          The <span style={{ color: ACCENT }}>Coordinator</span> sits above the MVVM stack. It owns navigation, asks ViewModels if they&apos;re valid, and transitions screens — so ViewModels never know about each other.
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// CODE TABS
// ─────────────────────────────────────────────
const TABS = [
  { label: "coordinator/types.ts", color: ACCENT, code: `// coordinator/types.ts
export type Step = 'welcome' | 'personal' | 'account'
                 | 'preferences' | 'confirm' | 'done'
export const STEPS: Step[] = [
  'welcome','personal','account',
  'preferences','confirm','done'
]
export interface FormData {
  name: string; age: string; email: string
  password: string; theme: 'light'|'dark'; notifications: boolean
}
export interface Coordinator {
  currentStep: Step
  goNext(): void; goBack(): void
  goToStep(step: Step): void
  canGoNext: boolean; canGoBack: boolean
}` },
  { label: "coordinator/useCoordinator.ts", color: "#a78bfa", code: `// coordinator/useCoordinator.ts
import { useState, useCallback } from 'react'
import { type Step, type Coordinator, STEPS } from './types'

export function useCoordinator(
  isCurrentStepValid: boolean
): Coordinator & { setStep: (s: Step) => void } {
  const [currentStep, setCurrentStep] = useState<Step>('welcome')
  const idx = STEPS.indexOf(currentStep)

  const goNext = useCallback(() => {
    // Coordinator validates BEFORE allowing navigation
    if (!isCurrentStepValid) return
    if (idx + 1 < STEPS.length) setCurrentStep(STEPS[idx + 1])
  }, [idx, isCurrentStepValid])

  const goBack = useCallback(() => {
    if (idx > 0) setCurrentStep(STEPS[idx - 1])
  }, [idx])

  return {
    currentStep, goNext, goBack,
    goToStep: setCurrentStep, setStep: setCurrentStep,
    canGoNext: isCurrentStepValid && idx < STEPS.length - 1,
    canGoBack: idx > 0 && currentStep !== 'done',
  }
}` },
  { label: "viewmodels/usePersonalViewModel.ts", color: "#3b82f6", code: `// viewmodels/usePersonalViewModel.ts
import { useMemo } from 'react'

export function usePersonalViewModel(
  data: { name: string; age: string },
  setData: (k: 'name'|'age', v: string) => void
) {
  const isValid = useMemo(
    () => data.name.trim().length > 0 && Number(data.age) > 0,
    [data.name, data.age]
  )
  return {
    name: data.name,
    setName: (v: string) => setData('name', v),
    age: data.age,
    setAge: (v: string) => setData('age', v),
    isValid,
  }
}
// useAccountViewModel.ts and usePreferencesViewModel.ts
// follow the same pattern — each VM only knows its own screen` },
  { label: "views/index.tsx", color: "#10b981", code: `// views/index.tsx  — pure display components
'use client'
import { useState } from 'react'

export interface PersonalViewProps {
  name: string; age: string
  setName: (v: string) => void
  setAge: (v: string) => void
  isValid: boolean
}
export function PersonalView({ name, age, setName, setAge, isValid }: PersonalViewProps) {
  return (
    <div>
      <input value={name}
        onChange={e => setName(e.target.value)} />
      <input type="number" value={age}
        onChange={e => setAge(e.target.value)} />
      {!isValid && <p>Fill in both fields to continue</p>}
    </div>
  )
}
// Next button goes through Coordinator — not View:
// <button onClick={coordinator.goNext}
//   disabled={!coordinator.canGoNext}>Next →</button>` },
];

function CodeTabs() {
  const [activeTab, setActiveTab] = useState(0);
  return (
    <div>
      <div style={{ display: "flex", gap: "0.25rem", marginBottom: 0, flexWrap: "wrap" }}>
        {TABS.map((tab, i) => (
          <button key={tab.label} onClick={() => setActiveTab(i)} style={{ background: activeTab === i ? "#13131f" : "transparent", border: `1px solid ${activeTab === i ? tab.color : "#252535"}`, borderBottom: activeTab === i ? "1px solid #13131f" : "1px solid #252535", borderRadius: "6px 6px 0 0", padding: "0.4rem 0.85rem", color: activeTab === i ? tab.color : "#4b5563", cursor: "pointer", fontFamily: "var(--font-mono)", fontSize: "0.72rem", fontWeight: activeTab === i ? 600 : 400, marginBottom: "-1px" }}>
            {tab.label}
          </button>
        ))}
      </div>
      <div style={{ background: "#13131f", border: "1px solid #252535", borderRadius: "0 6px 6px 6px", padding: "1.25rem", overflowX: "auto" }}>
        <pre style={{ margin: 0, fontFamily: "var(--font-mono)", fontSize: "0.78rem", lineHeight: 1.65, color: "#e2e8f0", whiteSpace: "pre" }}>
          {TABS[activeTab].code.split("\n").map((line, i) => (
            <span key={i} style={{ color: line.trimStart().startsWith("//") ? "#4b5563" : line.match(/\b(export|import|function|const|type|interface|return|from)\b/) ? undefined : undefined }}>
              {line.trimStart().startsWith("//")
                ? <span style={{ color: "#4b5563" }}>{line}{"\n"}</span>
                : <span>{line.replace(/\b(export|import|function|const|type|interface|return|from|useState|useMemo|useCallback)\b/g, (m) => `§${m}§`).split("§").map((p, j) =>
                    /^(export|import|function|const|type|interface|return|from)$/.test(p)
                      ? <span key={j} style={{ color: "#a78bfa" }}>{p}</span>
                      : /^(useState|useMemo|useCallback)$/.test(p)
                      ? <span key={j} style={{ color: "#38bdf8" }}>{p}</span>
                      : <span key={j}>{p}</span>
                  )}{"\n"}</span>
              }
            </span>
          ))}
        </pre>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// PAGE
// ─────────────────────────────────────────────
export default function MVVMCPage() {
  const [formData, setFormData] = useState<FormData>({
    name: "", age: "", email: "", password: "", theme: "dark", notifications: true,
  });

  const updateFormData = useCallback(<K extends keyof FormData>(key: K, value: FormData[K]) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  }, []);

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

  const [currentStepForValidity, setCurrentStepForValidity] = useState<Step>("welcome");

  const getStepValid = (step: Step): boolean => {
    if (step === "personal") return personalVM.isValid;
    if (step === "account") return accountVM.isValid;
    return true;
  };

  const coordinator = useCoordinator(getStepValid(currentStepForValidity), STEPS.indexOf(currentStepForValidity));
  const currentStep = coordinator.currentStep;
  if (currentStepForValidity !== currentStep) setCurrentStepForValidity(currentStep);

  const handleReset = useCallback(() => {
    setFormData({ name: "", age: "", email: "", password: "", theme: "dark", notifications: true });
    coordinator.goToStep("welcome");
  }, [coordinator]);

  const renderStep = () => {
    switch (currentStep) {
      case "welcome":     return <WelcomeView onStart={() => coordinator.goNext()} />;
      case "personal":    return <PersonalView {...personalVM} />;
      case "account":     return <AccountView {...accountVM} />;
      case "preferences": return <PreferencesView theme={prefsVM.theme} notifications={prefsVM.notifications} setTheme={prefsVM.setTheme} setNotifications={prefsVM.setNotifications} />;
      case "confirm":     return <ConfirmView data={formData} />;
      case "done":        return <DoneView name={formData.name} onReset={handleReset} />;
    }
  };

  const stepTitles: Record<Step, string> = {
    welcome: "Welcome", personal: "Personal Info", account: "Account Details",
    preferences: "Preferences", confirm: "Confirm Details", done: "All Done!",
  };

  return (
    <div style={{ minHeight: "100vh", background: "#0d0d16", color: "#e2e8f0" }}>
      <DemoNav title="MVVM-C" subtitle="MVVM + Coordinator — Registration Wizard" />
      <main style={{ maxWidth: "1280px", margin: "0 auto", padding: "2rem 1.5rem" }}>
        <div style={{ display: "grid", gridTemplateColumns: "3fr 2fr", gap: "1.5rem", marginBottom: "2rem" }}>
          {/* Left — Wizard */}
          <div style={{ background: "#13131f", border: "1px solid #252535", borderRadius: "12px", padding: "1.75rem" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1.5rem" }}>
              <h2 style={{ fontFamily: "var(--font-mono)", fontSize: "0.95rem", fontWeight: 600, color: "#e2e8f0", margin: 0 }}>{stepTitles[currentStep]}</h2>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", letterSpacing: "0.1em", color: ACCENT, background: ACCENT_DIM, border: `1px solid ${ACCENT_BORDER}`, borderRadius: "4px", padding: "0.2rem 0.5rem" }}>LIVE DEMO</span>
            </div>
            {currentStep !== "done" && <StepIndicator currentStep={currentStep} />}
            <div style={{ minHeight: "200px" }}>{renderStep()}</div>
            {currentStep !== "welcome" && currentStep !== "done" && (
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: "1.5rem", paddingTop: "1rem", borderTop: "1px solid #252535", gap: "0.75rem" }}>
                <button onClick={coordinator.goBack} disabled={!coordinator.canGoBack} style={{ background: "transparent", border: "1px solid #252535", borderRadius: "8px", padding: "0.55rem 1.25rem", color: coordinator.canGoBack ? "#9ca3af" : "#4b5563", fontFamily: "var(--font-mono)", fontSize: "0.82rem", cursor: coordinator.canGoBack ? "pointer" : "not-allowed" }}>← Back</button>
                <button onClick={coordinator.goNext} disabled={!coordinator.canGoNext} style={{ background: coordinator.canGoNext ? ACCENT : "#1a1a2e", border: `1px solid ${coordinator.canGoNext ? ACCENT : "#252535"}`, borderRadius: "8px", padding: "0.55rem 1.5rem", color: coordinator.canGoNext ? "#0d0d16" : "#4b5563", fontFamily: "var(--font-mono)", fontSize: "0.82rem", fontWeight: 600, cursor: coordinator.canGoNext ? "pointer" : "not-allowed" }}>
                  {currentStep === "confirm" ? "Submit ✓" : "Next →"}
                </button>
              </div>
            )}
            <div style={{ marginTop: "1rem", display: "flex", justifyContent: "center" }}>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", color: "#4b5563" }}>
                Navigation managed by <span style={{ color: ACCENT }}>Coordinator</span> · Step {STEPS.indexOf(currentStep) + 1}/{STEPS.length}
              </div>
            </div>
          </div>
          {/* Right — Diagram */}
          <div style={{ background: "#13131f", border: "1px solid #252535", borderRadius: "12px", padding: "1.5rem" }}>
            <ArchDiagram currentStep={currentStep} />
          </div>
        </div>
        <div style={{ background: "#0d0d16", borderRadius: "12px" }}>
          <div style={{ marginBottom: "1rem", display: "flex", alignItems: "center", gap: "0.75rem" }}>
            <h3 style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", letterSpacing: "0.12em", color: "#6b7280", textTransform: "uppercase", margin: 0 }}>Source Code</h3>
            <div style={{ height: "1px", flex: 1, background: "#252535" }} />
          </div>
          <CodeTabs />
        </div>
      </main>
    </div>
  );
}
