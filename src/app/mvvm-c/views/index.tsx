"use client";

import { useState } from "react";

const ACCENT = "#06b6d4";
const ACCENT_DIM = "rgba(6,182,212,0.12)";
const ACCENT_BORDER = "rgba(6,182,212,0.35)";

export function inputStyle(focused?: boolean): React.CSSProperties {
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
    boxSizing: "border-box",
    transition: "border-color 0.2s",
  };
}

export function labelStyle(): React.CSSProperties {
  return {
    display: "block",
    fontFamily: "var(--font-mono)",
    fontSize: "0.72rem",
    color: "#6b7280",
    letterSpacing: "0.08em",
    textTransform: "uppercase",
    marginBottom: "0.4rem",
  };
}

export function WelcomeView({ onStart }: { onStart: () => void }) {
  return (
    <div style={{ textAlign: "center", padding: "2rem 1rem" }}>
      <div style={{ width: 72, height: 72, borderRadius: "50%", background: ACCENT_DIM, border: `2px solid ${ACCENT_BORDER}`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 1.5rem", fontSize: "2rem" }}>
        🧭
      </div>
      <h2 style={{ fontFamily: "var(--font-mono)", fontSize: "1.2rem", fontWeight: 700, color: "#e2e8f0", marginBottom: "0.75rem" }}>
        Welcome to MVVM-C
      </h2>
      <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.82rem", color: "#6b7280", lineHeight: 1.7, maxWidth: "320px", margin: "0 auto 2rem" }}>
        This wizard demonstrates the <span style={{ color: ACCENT }}>Coordinator pattern</span> managing
        navigation between steps, with a separate <span style={{ color: "#a78bfa" }}>ViewModel</span> per screen.
      </p>
      <button
        onClick={onStart}
        style={{ background: ACCENT, border: "none", borderRadius: "8px", padding: "0.65rem 2rem", color: "#0d0d16", fontFamily: "var(--font-mono)", fontSize: "0.88rem", fontWeight: 700, cursor: "pointer" }}
        onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.85")}
        onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
      >
        Start Registration →
      </button>
    </div>
  );
}

export interface PersonalViewProps {
  name: string; age: string;
  setName: (v: string) => void; setAge: (v: string) => void;
  isValid: boolean;
}
export function PersonalView({ name, age, setName, setAge, isValid }: PersonalViewProps) {
  const [nameFocus, setNameFocus] = useState(false);
  const [ageFocus, setAgeFocus] = useState(false);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.1rem" }}>
      <div>
        <span style={labelStyle()}>Your Name</span>
        <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Alex Johnson" style={inputStyle(nameFocus)} onFocus={() => setNameFocus(true)} onBlur={() => setNameFocus(false)} />
        {name.length > 0 && name.trim().length === 0 && (
          <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "#ef4444", marginTop: "0.3rem" }}>Name cannot be empty</p>
        )}
      </div>
      <div>
        <span style={labelStyle()}>Age</span>
        <input type="number" value={age} onChange={(e) => setAge(e.target.value)} placeholder="e.g. 28" min="1" max="120" style={inputStyle(ageFocus)} onFocus={() => setAgeFocus(true)} onBlur={() => setAgeFocus(false)} />
        {age.length > 0 && Number(age) <= 0 && (
          <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "#ef4444", marginTop: "0.3rem" }}>Please enter a valid age</p>
        )}
      </div>
      {!isValid && (name.length > 0 || age.length > 0) && (
        <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem", color: "#6b7280", textAlign: "center" }}>Fill in both fields to continue</p>
      )}
    </div>
  );
}

export interface AccountViewProps {
  email: string; password: string;
  setEmail: (v: string) => void; setPassword: (v: string) => void;
}
export function AccountView({ email, password, setEmail, setPassword }: AccountViewProps) {
  const [emailFocus, setEmailFocus] = useState(false);
  const [pwFocus, setPwFocus] = useState(false);
  const [showPw, setShowPw] = useState(false);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.1rem" }}>
      <div>
        <span style={labelStyle()}>Email Address</span>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" style={inputStyle(emailFocus)} onFocus={() => setEmailFocus(true)} onBlur={() => setEmailFocus(false)} />
        {email.length > 0 && !email.includes("@") && (
          <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "#ef4444", marginTop: "0.3rem" }}>Enter a valid email address</p>
        )}
      </div>
      <div>
        <span style={labelStyle()}>Password</span>
        <div style={{ position: "relative" }}>
          <input type={showPw ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Min. 6 characters" style={{ ...inputStyle(pwFocus), paddingRight: "3rem" }} onFocus={() => setPwFocus(true)} onBlur={() => setPwFocus(false)} />
          <button type="button" onClick={() => setShowPw((v) => !v)} style={{ position: "absolute", right: "0.6rem", top: "50%", transform: "translateY(-50%)", background: "transparent", border: "none", color: "#6b7280", cursor: "pointer", fontFamily: "var(--font-mono)", fontSize: "0.7rem", padding: "0.2rem 0.3rem" }}>
            {showPw ? "hide" : "show"}
          </button>
        </div>
        {password.length > 0 && password.length < 6 && (
          <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "#ef4444", marginTop: "0.3rem" }}>Password must be at least 6 characters</p>
        )}
      </div>
    </div>
  );
}

export interface PreferencesViewProps {
  theme: "light" | "dark"; notifications: boolean;
  setTheme: (v: "light" | "dark") => void; setNotifications: (v: boolean) => void;
}
export function PreferencesView({ theme, notifications, setTheme, setNotifications }: PreferencesViewProps) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
      <div>
        <span style={labelStyle()}>Theme</span>
        <div style={{ display: "flex", gap: "0.5rem" }}>
          {(["light", "dark"] as const).map((t) => (
            <button key={t} onClick={() => setTheme(t)} style={{ flex: 1, padding: "0.6rem", borderRadius: "8px", border: `1px solid ${theme === t ? ACCENT : "#252535"}`, background: theme === t ? ACCENT_DIM : "transparent", color: theme === t ? ACCENT : "#6b7280", fontFamily: "var(--font-mono)", fontSize: "0.82rem", fontWeight: theme === t ? 600 : 400, cursor: "pointer" }}>
              {t === "light" ? "☀️ Light" : "🌙 Dark"}
            </button>
          ))}
        </div>
      </div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0.75rem 1rem", background: "#0d0d16", border: "1px solid #252535", borderRadius: "8px" }}>
        <div>
          <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.85rem", color: "#e2e8f0", marginBottom: "0.2rem" }}>Email Notifications</div>
          <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "#6b7280" }}>Receive product updates and news</div>
        </div>
        <button onClick={() => setNotifications(!notifications)} style={{ width: 44, height: 24, borderRadius: "12px", border: "none", background: notifications ? ACCENT : "#252535", cursor: "pointer", position: "relative", transition: "background 0.2s", flexShrink: 0 }} aria-label="Toggle notifications">
          <span style={{ position: "absolute", top: "3px", left: notifications ? "23px" : "3px", width: 18, height: 18, borderRadius: "50%", background: "#fff", transition: "left 0.2s" }} />
        </button>
      </div>
    </div>
  );
}

export interface FormData {
  name: string; age: string; email: string; password: string;
  theme: "light" | "dark"; notifications: boolean;
}
export function ConfirmView({ data }: { data: FormData }) {
  const rows = [
    { label: "Name", value: data.name },
    { label: "Age", value: data.age },
    { label: "Email", value: data.email },
    { label: "Password", value: "•".repeat(data.password.length) },
    { label: "Theme", value: data.theme === "dark" ? "🌙 Dark" : "☀️ Light" },
    { label: "Notifications", value: data.notifications ? "✓ Enabled" : "✕ Disabled" },
  ];
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
      <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.8rem", color: "#6b7280", marginBottom: "0.5rem", lineHeight: 1.6 }}>Review your details before submitting:</p>
      {rows.map(({ label, value }) => (
        <div key={label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0.55rem 0.75rem", background: "#0d0d16", border: "1px solid #252535", borderRadius: "6px" }}>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "#6b7280", letterSpacing: "0.06em", textTransform: "uppercase" }}>{label}</span>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.82rem", color: "#e2e8f0" }}>{value}</span>
        </div>
      ))}
    </div>
  );
}

export function DoneView({ name, onReset }: { name: string; onReset: () => void }) {
  return (
    <div style={{ textAlign: "center", padding: "1.5rem 1rem" }}>
      <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>🎉</div>
      <h2 style={{ fontFamily: "var(--font-mono)", fontSize: "1.15rem", fontWeight: 700, color: "#e2e8f0", marginBottom: "0.5rem" }}>Registration Complete!</h2>
      <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.82rem", color: "#6b7280", marginBottom: "1.5rem", lineHeight: 1.7 }}>
        Welcome aboard, <span style={{ color: ACCENT }}>{name || "there"}</span>! The Coordinator successfully orchestrated all 6 wizard steps.
      </p>
      <div style={{ background: ACCENT_DIM, border: `1px solid ${ACCENT_BORDER}`, borderRadius: "8px", padding: "0.75rem 1rem", marginBottom: "1.5rem" }}>
        <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem", color: ACCENT, margin: 0, lineHeight: 1.6 }}>
          The Coordinator owned the navigation flow — each ViewModel was unaware of other steps.
        </p>
      </div>
      <button onClick={onReset} style={{ background: "transparent", border: `1px solid ${ACCENT_BORDER}`, borderRadius: "8px", padding: "0.55rem 1.5rem", color: ACCENT, fontFamily: "var(--font-mono)", fontSize: "0.82rem", cursor: "pointer" }} onMouseEnter={(e) => (e.currentTarget.style.background = ACCENT_DIM)} onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}>
        Start Over
      </button>
    </div>
  );
}
