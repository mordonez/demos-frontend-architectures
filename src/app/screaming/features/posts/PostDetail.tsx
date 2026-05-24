"use client";

import { Post } from "./types";
import { Author } from "../authors/types";
import { Comment } from "../comments/types";
import { TAG_COLORS } from "../tags/types";
import { AuthorProfile } from "../authors/AuthorProfile";
import { CommentThread } from "../comments/CommentThread";
import { CommentForm } from "../comments/CommentForm";

export function PostDetail({
  post,
  author,
  comments,
  onAddComment,
}: {
  post: Post;
  author: Author | undefined;
  comments: Comment[];
  onAddComment: (name: string, content: string) => void;
}) {
  const paragraphs = post.content.split("\n\n");

  return (
    <div>
      {/* Post header */}
      <div style={{ marginBottom: 24 }}>
        <div style={{ fontSize: 40, marginBottom: 12 }}>{post.emoji}</div>
        <h2
          style={{
            color: "#e2e8f0",
            fontSize: 22,
            fontWeight: 800,
            lineHeight: 1.3,
            marginBottom: 12,
          }}
        >
          {post.title}
        </h2>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 6,
            marginBottom: 16,
          }}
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
                  padding: "2px 8px",
                  fontSize: 11,
                  fontWeight: 600,
                }}
              >
                {tag}
              </span>
            );
          })}
        </div>
      </div>

      {/* Author card — authors domain component */}
      {author && <AuthorProfile author={author} />}

      {/* Post body */}
      <div
        style={{
          color: "#cbd5e1",
          fontSize: 14,
          lineHeight: 1.8,
          marginBottom: 28,
        }}
      >
        {paragraphs.map((para, i) => {
          if (para.startsWith("```")) {
            const code = para.replace(/```[a-z]*\n?/, "").replace(/```$/, "");
            return (
              <pre
                key={i}
                style={{
                  background: "#0a0a12",
                  border: "1px solid #1e2535",
                  borderRadius: 8,
                  padding: "14px 16px",
                  fontSize: 12,
                  color: "#7dd3fc",
                  overflowX: "auto",
                  margin: "16px 0",
                  fontFamily: "monospace",
                  lineHeight: 1.6,
                }}
              >
                {code}
              </pre>
            );
          }
          return (
            <p key={i} style={{ marginBottom: 14 }}>
              {para.split("**").map((segment, si) =>
                si % 2 === 1 ? (
                  <strong key={si} style={{ color: "#e2e8f0" }}>
                    {segment}
                  </strong>
                ) : (
                  segment
                )
              )}
            </p>
          );
        })}
      </div>

      {/* Comments — comments domain */}
      <CommentThread comments={comments} />
      <CommentForm onSubmit={onAddComment} />
    </div>
  );
}
