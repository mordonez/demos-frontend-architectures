"use client";

import { Comment } from "./types";

export function CommentThread({ comments }: { comments: Comment[] }) {
  if (comments.length === 0) {
    return <div style={{ color: "#4b5563", fontFamily: "var(--font-mono)", fontSize: 13, padding: "12px 0", marginBottom: 16 }}>No comments yet. Be the first!</div>;
  }
  return (
    <div style={{ marginBottom: 20 }}>
      <h3 style={{ color: "#9ca3af", fontFamily: "var(--font-mono)", fontSize: 12, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 12 }}>
        {comments.length} Comment{comments.length !== 1 ? "s" : ""}
      </h3>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {comments.map((c) => (
          <div key={c.id} style={{ background: "#0d0d16", border: "1px solid #252535", borderRadius: 8, padding: "10px 14px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
              <span style={{ color: "#e2e8f0", fontFamily: "var(--font-mono)", fontSize: 13, fontWeight: 600 }}>{c.authorName}</span>
              <span style={{ color: "#4b5563", fontFamily: "var(--font-mono)", fontSize: 11 }}>{c.createdAt}</span>
            </div>
            <p style={{ color: "#9ca3af", fontSize: 13, lineHeight: 1.6, margin: 0 }}>{c.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
