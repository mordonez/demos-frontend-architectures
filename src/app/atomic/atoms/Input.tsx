"use client";

export interface InputAtomProps {
  type?: string;
  placeholder?: string;
  value?: string;
  onChange?: (v: string) => void;
  error?: string;
}

export function Input({ type = "text", placeholder, value = "", onChange, error }: InputAtomProps) {
  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange?.(e.target.value)}
      style={{
        background: "#0d0d16",
        border: `1px solid ${error ? "rgba(239,68,68,0.6)" : "#252535"}`,
        borderRadius: 7,
        padding: "0.45rem 0.75rem",
        color: "#e2e8f0",
        fontFamily: "var(--font-mono)",
        fontSize: "0.82rem",
        outline: "none",
        width: "100%",
        boxSizing: "border-box" as const,
        transition: "border-color 0.15s",
      }}
    />
  );
}
