"use client";

import { useState } from "react";
import { type ArticleViewModel } from "../presenter/ArticleViewModel";

// ── CONSTANTS (display only) ──────────────────────────────────────────────────

const ACCENT = "#f43f5e";
const ACCENT_DIM = "rgba(244,63,94,0.1)";
const ACCENT_BORDER = "rgba(244,63,94,0.3)";

const CATEGORY_COLORS: Record<string, { bg: string; text: string }> = {
  Tech: { bg: "rgba(6,182,212,0.12)", text: "#06b6d4" },
  React: { bg: "rgba(59,130,246,0.12)", text: "#60a5fa" },
  Design: { bg: "rgba(167,139,250,0.12)", text: "#a78bfa" },
  All: { bg: "rgba(107,114,128,0.12)", text: "#9ca3af" },
};

// ── CATEGORY BADGE ────────────────────────────────────────────────────────────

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

// ── ARTICLE CARD ──────────────────────────────────────────────────────────────

function ArticleCard({
  article,
  onSelect,
}: {
  article: ArticleViewModel;
  onSelect: (id: number) => void;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onClick={() => onSelect(article.id)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered ? "#1a1a2e" : "#0d0d16",
        border: `1px solid ${hovered ? "#3a3a50" : "#252535"}`,
        borderRadius: "10px",
        padding: "1rem 1.1rem",
        cursor: "pointer",
        transition: "all 0.15s",
        position: "relative",
      }}
    >
      {article.isRead && (
        <div
          style={{
            position: "absolute",
            top: "0.75rem",
            right: "0.75rem",
            fontFamily: "var(--font-mono)",
            fontSize: "0.6rem",
            color: "#4b5563",
            letterSpacing: "0.06em",
          }}
        >
          READ
        </div>
      )}
      <div style={{ display: "flex", alignItems: "flex-start", gap: "0.85rem" }}>
        <span style={{ fontSize: "1.5rem", flexShrink: 0, lineHeight: 1.2 }}>
          {article.emoji}
        </span>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
              marginBottom: "0.3rem",
              flexWrap: "wrap",
            }}
          >
            <CategoryBadge category={article.category} />
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.65rem",
                color: "#4b5563",
              }}
            >
              {article.timeAgo} · {article.readMinutes}
            </span>
          </div>
          <h3
            style={{
              fontFamily: "var(--font-geist-sans, sans-serif)",
              fontSize: "0.9rem",
              fontWeight: 600,
              color: article.isRead ? "#6b7280" : "#e2e8f0",
              margin: "0 0 0.35rem",
              lineHeight: 1.4,
              transition: "color 0.15s",
            }}
          >
            {article.title}
          </h3>
          <p
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.75rem",
              color: "#6b7280",
              margin: 0,
              lineHeight: 1.55,
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical" as const,
              overflow: "hidden",
            }}
          >
            {article.summary}
          </p>
          <div
            style={{
              marginTop: "0.5rem",
              fontFamily: "var(--font-mono)",
              fontSize: "0.68rem",
              color: "#4b5563",
            }}
          >
            by {article.author}
          </div>
        </div>
      </div>
    </div>
  );
}

// ── ARTICLE LIST VIEW ─────────────────────────────────────────────────────────

export interface ArticleListViewProps {
  articles: ArticleViewModel[];
  onSelect: (id: number) => void;
  onCategoryChange: (category: string) => void;
  onSearch: (query: string) => void;
  categories: string[];
  activeCategory: string;
  searchQuery: string;
  loading: boolean;
}

export function ArticleListView({
  articles,
  onSelect,
  onCategoryChange,
  onSearch,
  categories,
  activeCategory,
  searchQuery,
  loading,
}: ArticleListViewProps) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1rem", height: "100%" }}>
      {/* Search bar */}
      <div style={{ position: "relative" }}>
        <span
          style={{
            position: "absolute",
            left: "0.75rem",
            top: "50%",
            transform: "translateY(-50%)",
            color: "#4b5563",
            fontSize: "0.85rem",
            pointerEvents: "none",
          }}
        >
          🔍
        </span>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearch(e.target.value)}
          placeholder="Search articles…"
          style={{
            width: "100%",
            background: "#0d0d16",
            border: "1px solid #252535",
            borderRadius: "8px",
            padding: "0.55rem 0.75rem 0.55rem 2.25rem",
            color: "#e2e8f0",
            fontFamily: "var(--font-mono)",
            fontSize: "0.82rem",
            outline: "none",
            boxSizing: "border-box",
            transition: "border-color 0.2s",
          }}
          onFocus={(e) => (e.currentTarget.style.borderColor = ACCENT)}
          onBlur={(e) => (e.currentTarget.style.borderColor = "#252535")}
        />
      </div>

      {/* Category tabs */}
      <div style={{ display: "flex", gap: "0.35rem", flexWrap: "wrap" }}>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => onCategoryChange(cat)}
            style={{
              background: activeCategory === cat ? ACCENT_DIM : "transparent",
              border: `1px solid ${activeCategory === cat ? ACCENT_BORDER : "#252535"}`,
              borderRadius: "6px",
              padding: "0.3rem 0.75rem",
              color: activeCategory === cat ? ACCENT : "#6b7280",
              fontFamily: "var(--font-mono)",
              fontSize: "0.75rem",
              fontWeight: activeCategory === cat ? 600 : 400,
              cursor: "pointer",
              transition: "all 0.15s",
            }}
            onMouseEnter={(e) => {
              if (activeCategory !== cat)
                e.currentTarget.style.borderColor = "#4b5563";
            }}
            onMouseLeave={(e) => {
              if (activeCategory !== cat)
                e.currentTarget.style.borderColor = "#252535";
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Article list */}
      <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem", flex: 1 }}>
        {loading ? (
          <div
            style={{
              textAlign: "center",
              padding: "3rem 0",
              fontFamily: "var(--font-mono)",
              fontSize: "0.82rem",
              color: "#4b5563",
            }}
          >
            Loading articles…
          </div>
        ) : articles.length === 0 ? (
          <div
            style={{
              textAlign: "center",
              padding: "3rem 0",
              fontFamily: "var(--font-mono)",
              fontSize: "0.82rem",
              color: "#4b5563",
            }}
          >
            No articles found
          </div>
        ) : (
          articles.map((article) => (
            <ArticleCard key={article.id} article={article} onSelect={onSelect} />
          ))
        )}
      </div>
    </div>
  );
}
