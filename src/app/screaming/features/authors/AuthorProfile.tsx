"use client";

import { Author } from "./types";

export function AuthorProfile({ author }: { author: Author }) {
  return (
    <div
      style={{
        background: "#13131f",
        border: "1px solid #252535",
        borderRadius: 10,
        padding: "14px 16px",
        marginBottom: 20,
        display: "flex",
        gap: 14,
        alignItems: "center",
      }}
    >
      <div
        style={{
          width: 44,
          height: 44,
          borderRadius: "50%",
          background: "#1a1a2e",
          border: "2px solid #ef4444",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#ef4444",
          fontWeight: 800,
          fontSize: 13,
          flexShrink: 0,
        }}
      >
        {author.avatar}
      </div>
      <div>
        <div
          style={{
            color: "#e2e8f0",
            fontWeight: 700,
            fontSize: 13,
            marginBottom: 3,
          }}
        >
          {author.name}
          <span
            style={{
              color: "#64748b",
              fontWeight: 400,
              fontSize: 11,
              marginLeft: 8,
            }}
          >
            {author.postCount} posts
          </span>
        </div>
        <div style={{ color: "#94a3b8", fontSize: 12, lineHeight: 1.5 }}>
          {author.bio}
        </div>
      </div>
    </div>
  );
}
