"use client";

import { useState } from "react";

export function CommentForm({ onSubmit }: { onSubmit: (name: string, content: string) => void }) {
  const [name, setName] = useState("");
  const [content, setContent] = useState("");
  const handleSubmit = () => {
    if (!name.trim() || !content.trim()) return;
    onSubmit(name.trim(), content.trim());
    setName(""); setContent("");
  };
  const base: React.CSSProperties = { width: "100%", background: "#0d0d16", border: "1px solid #252535", borderRadius: 6, padding: "8px 12px", color: "#e2e8f0", fontFamily: "var(--font-mono)", fontSize: 13, outline: "none", boxSizing: "border-box" };
  const ok = name.trim() && content.trim();
  return (
    <div style={{ background: "#13131f", border: "1px solid #252535", borderRadius: 8, padding: "14px 16px" }}>
      <h3 style={{ color: "#9ca3af", fontFamily: "var(--font-mono)", fontSize: 12, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 12 }}>Add a Comment</h3>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <input placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} style={base} />
        <textarea placeholder="Write a comment..." value={content} onChange={(e) => setContent(e.target.value)} rows={3} style={{ ...base, resize: "vertical" }} />
        <button onClick={handleSubmit} disabled={!ok} style={{ background: ok ? "#ef4444" : "#1a1a2e", border: "none", borderRadius: 6, padding: "8px 16px", color: ok ? "#fff" : "#4b5563", fontFamily: "var(--font-mono)", fontSize: 13, fontWeight: 600, cursor: ok ? "pointer" : "not-allowed", alignSelf: "flex-end" }}>
          Post Comment
        </button>
      </div>
    </div>
  );
}
