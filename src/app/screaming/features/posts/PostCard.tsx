"use client";

import { Post } from "./types";
import { Author } from "../authors/types";
import { TAG_COLORS } from "../tags/types";

export function PostCard({
  post,
  author,
  isActive,
  onClick,
}: {
  post: Post;
  author: Author | undefined;
  isActive: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      style={{
        background: isActive ? "#1a1a2e" : "#13131f",
        border: `1px solid ${isActive ? "#ef4444" : "#252535"}`,
        borderRadius: 10,
        padding: "16px",
        textAlign: "left",
        cursor: "pointer",
        transition: "all 0.15s",
        width: "100%",
      }}
    >
      <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
        <span style={{ fontSize: 28, lineHeight: 1 }}>{post.emoji}</span>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div
            style={{
              fontWeight: 700,
              color: isActive ? "#ef4444" : "#e2e8f0",
              fontSize: 14,
              marginBottom: 6,
              lineHeight: 1.4,
            }}
          >
            {post.title}
          </div>
          <div
            style={{
              color: "#94a3b8",
              fontSize: 12,
              lineHeight: 1.5,
              marginBottom: 8,
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
            }}
          >
            {post.excerpt}
          </div>
          <div
            style={{ display: "flex", flexWrap: "wrap", gap: 4, marginBottom: 8 }}
          >
            {post.tags.map((tag) => {
              const c = TAG_COLORS[tag] ?? {
                bg: "#1e2535",
                text: "#94a3b8",
                border: "#334155",
              };
              return (
                <span
                  key={tag}
                  style={{
                    background: c.bg,
                    color: c.text,
                    border: `1px solid ${c.border}`,
                    borderRadius: 4,
                    padding: "1px 6px",
                    fontSize: 10,
                    fontWeight: 600,
                  }}
                >
                  {tag}
                </span>
              );
            })}
          </div>
          <div
            style={{
              display: "flex",
              gap: 12,
              color: "#64748b",
              fontSize: 11,
              alignItems: "center",
            }}
          >
            <span>
              {author?.avatar}{" "}
              <span style={{ color: "#94a3b8" }}>{author?.name}</span>
            </span>
            <span>·</span>
            <span>{post.publishedAt}</span>
            <span>·</span>
            <span>{post.readTime} min read</span>
          </div>
        </div>
      </div>
    </button>
  );
}
