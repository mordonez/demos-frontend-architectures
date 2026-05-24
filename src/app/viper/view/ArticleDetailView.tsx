"use client";

import { type ArticleViewModel } from "../presenter/ArticleViewModel";

const ACCENT = "#f43f5e";
const ACCENT_DIM = "rgba(244,63,94,0.1)";
const ACCENT_BORDER = "rgba(244,63,94,0.3)";

const CATEGORY_COLORS: Record<string, { bg: string; text: string }> = {
  Tech: { bg: "rgba(6,182,212,0.12)", text: "#06b6d4" },
  React: { bg: "rgba(59,130,246,0.12)", text: "#60a5fa" },
  Design: { bg: "rgba(167,139,250,0.12)", text: "#a78bfa" },
  All: { bg: "rgba(107,114,128,0.12)", text: "#9ca3af" },
};

function CategoryBadge({ category }: { category: string }) {
  const c = CATEGORY_COLORS[category] ?? { bg: ACCENT_DIM, text: ACCENT };
  return (
    <span
      style={{
        fontFamily: "var(--font-mono)",
        fontSize: "0.65rem",
        padding: "0.15rem 0.5rem",
        borderRadius: "4px",
        background: c.bg,
        color: c.text,
        fontWeight: 600,
        letterSpacing: "0.05em",
        textTransform: "uppercase" as const,
        flexShrink: 0,
      }}
    >
      {category}
    </span>
  );
}

export interface ArticleDetailViewProps {
  article: ArticleViewModel;
  onBack: () => void;
}

export function ArticleDetailView({ article, onBack }: ArticleDetailViewProps) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
      {/* Back */}
      <button
        onClick={onBack}
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "0.4rem",
          background: "transparent",
          border: "none",
          color: "#6b7280",
          fontFamily: "var(--font-mono)",
          fontSize: "0.78rem",
          cursor: "pointer",
          padding: 0,
          transition: "color 0.15s",
          alignSelf: "flex-start",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.color = ACCENT)}
        onMouseLeave={(e) => (e.currentTarget.style.color = "#6b7280")}
      >
        ← Back to feed
      </button>

      {/* Article header */}
      <div
        style={{
          background: "#0d0d16",
          border: "1px solid #252535",
          borderRadius: "10px",
          padding: "1.25rem",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.75rem",
            marginBottom: "0.75rem",
            flexWrap: "wrap",
          }}
        >
          <span style={{ fontSize: "2rem" }}>{article.emoji}</span>
          <CategoryBadge category={article.category} />
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.68rem",
              color: "#4b5563",
            }}
          >
            {article.timeAgo} · {article.readMinutes}
          </span>
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.65rem",
              color: "#10b981",
              background: "rgba(16,185,129,0.1)",
              border: "1px solid rgba(16,185,129,0.2)",
              borderRadius: "4px",
              padding: "0.1rem 0.4rem",
            }}
          >
            ✓ Read
          </span>
        </div>
        <h2
          style={{
            fontFamily: "var(--font-geist-sans, sans-serif)",
            fontSize: "1.1rem",
            fontWeight: 700,
            color: "#e2e8f0",
            margin: "0 0 0.5rem",
            lineHeight: 1.4,
          }}
        >
          {article.title}
        </h2>
        <div
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.72rem",
            color: "#6b7280",
            marginBottom: "1rem",
          }}
        >
          by {article.author}
        </div>
        <p
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.82rem",
            color: "#9ca3af",
            lineHeight: 1.7,
            margin: 0,
          }}
        >
          {article.summary}
        </p>
        <p
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.78rem",
            color: "#6b7280",
            lineHeight: 1.7,
            marginTop: "1rem",
            paddingTop: "1rem",
            borderTop: "1px solid #252535",
          }}
        >
          This is a demo article. In a real application, the full article content
          would be loaded here by the Interactor, formatted by the Presenter, and
          rendered by this View — all wired together without any layer knowing about
          the others.
        </p>
      </div>

      {/* VIPER trace */}
      <div
        style={{
          background: ACCENT_DIM,
          border: `1px solid ${ACCENT_BORDER}`,
          borderRadius: "8px",
          padding: "0.75rem 1rem",
        }}
      >
        <div
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.68rem",
            color: ACCENT,
            letterSpacing: "0.08em",
            marginBottom: "0.4rem",
          }}
        >
          VIPER TRACE — What just happened
        </div>
        <ol
          style={{
            margin: 0,
            paddingLeft: "1.2rem",
            display: "flex",
            flexDirection: "column",
            gap: "0.25rem",
          }}
        >
          {(
            [
              ["View", "User tapped article card → called onSelect(id)", "#3b82f6"],
              [
                "Presenter",
                "onArticleSelected(id) → interactor.markAsRead(id) → router.showDetail(id)",
                "#f97316",
              ],
              ["Interactor", "markAsRead() added id to read set", "#10b981"],
              [
                "Router",
                "showDetail() triggered → React state updated → detail view rendered",
                "#a78bfa",
              ],
              [
                "Presenter",
                "loadArticle(id) → fetches from Interactor → toViewModel() → isRead: true",
                "#f97316",
              ],
            ] as [string, string, string][]
          ).map(([layer, desc, color]) => (
            <li
              key={layer}
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.72rem",
                color: "#9ca3af",
                lineHeight: 1.55,
              }}
            >
              <span style={{ color }}>{layer}: </span>
              {desc}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
