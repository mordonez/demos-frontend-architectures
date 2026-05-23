"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import DemoNav from "@/components/DemoNav";

// ─────────────────────────────────────────────
// ENTITY
// ─────────────────────────────────────────────

interface Article {
  id: number;
  title: string;
  category: string;
  author: string;
  publishedAt: string;
  readTime: number;
  summary: string;
  emoji: string;
}

const ARTICLES: Article[] = [
  {
    id: 1,
    title: "The Future of WebAssembly in Frontend Development",
    category: "Tech",
    author: "Sarah Chen",
    publishedAt: "2026-05-23T08:30:00Z",
    readTime: 6,
    summary:
      "WebAssembly is rapidly reshaping what's possible in the browser. From game engines to video editors running entirely client-side, WASM opens doors that JavaScript alone couldn't.",
    emoji: "⚙️",
  },
  {
    id: 2,
    title: "Why React Server Components Change Everything",
    category: "React",
    author: "James Park",
    publishedAt: "2026-05-22T14:00:00Z",
    readTime: 8,
    summary:
      "Server Components let you render React on the server without sending any JavaScript to the client. This fundamentally changes the trade-off between interactivity and performance.",
    emoji: "⚛️",
  },
  {
    id: 3,
    title: "Designing for Cognitive Load: A Practical Guide",
    category: "Design",
    author: "Maya Torres",
    publishedAt: "2026-05-21T10:15:00Z",
    readTime: 5,
    summary:
      "Every element on screen competes for attention. Learn how to ruthlessly reduce friction, group related controls, and guide users through complex flows without overwhelming them.",
    emoji: "🎨",
  },
  {
    id: 4,
    title: "TypeScript 6.0: What's New and Why It Matters",
    category: "Tech",
    author: "Alex Novak",
    publishedAt: "2026-05-20T09:00:00Z",
    readTime: 7,
    summary:
      "TypeScript 6.0 ships with inferred type predicates, improved narrowing for destructuring, and a long-awaited overhaul of the module resolution algorithm. Here's what changes for your codebase.",
    emoji: "🔷",
  },
  {
    id: 5,
    title: "State Management in 2026: Beyond Redux",
    category: "React",
    author: "Priya Sharma",
    publishedAt: "2026-05-19T16:45:00Z",
    readTime: 9,
    summary:
      "With Signals, Zustand, Jotai, and RSC all competing for mindshare, the state management landscape has never been richer — or more confusing. Here's a decision framework.",
    emoji: "🔄",
  },
  {
    id: 6,
    title: "Accessibility Isn't Extra Credit",
    category: "Design",
    author: "Lena Fischer",
    publishedAt: "2026-05-18T11:30:00Z",
    readTime: 4,
    summary:
      "Millions of users rely on screen readers, keyboard navigation, and high-contrast modes daily. Accessibility built-in from the start is cheaper, faster, and more robust than retrofitting.",
    emoji: "♿",
  },
];

const CATEGORIES = ["All", "Tech", "React", "Design"];

// ─────────────────────────────────────────────
// INTERACTOR — business logic, no UI awareness
// ─────────────────────────────────────────────

class ArticleInteractor {
  private articles: Article[] = ARTICLES;
  private readIds: Set<number> = new Set();

  async fetchArticles(category?: string): Promise<Article[]> {
    // Simulate async fetch
    await new Promise((r) => setTimeout(r, 0));
    if (!category || category === "All") return [...this.articles];
    return this.articles.filter((a) => a.category === category);
  }

  async fetchArticleById(id: number): Promise<Article | null> {
    await new Promise((r) => setTimeout(r, 0));
    return this.articles.find((a) => a.id === id) ?? null;
  }

  markAsRead(id: number): void {
    this.readIds.add(id);
  }

  getReadArticleIds(): number[] {
    return Array.from(this.readIds);
  }

  async searchArticles(query: string): Promise<Article[]> {
    await new Promise((r) => setTimeout(r, 0));
    const q = query.toLowerCase();
    return this.articles.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        a.summary.toLowerCase().includes(q) ||
        a.author.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q)
    );
  }
}

// ─────────────────────────────────────────────
// ROUTER — handles navigation
// ─────────────────────────────────────────────

type Route = "list" | "detail";

class ArticleRouter {
  currentRoute: Route = "list";
  currentArticleId: number | null = null;
  private onNavigate: (route: Route, id: number | null) => void;

  constructor(onNavigate: (route: Route, id: number | null) => void) {
    this.onNavigate = onNavigate;
  }

  showList(): void {
    this.currentRoute = "list";
    this.currentArticleId = null;
    this.onNavigate("list", null);
  }

  showDetail(articleId: number): void {
    this.currentRoute = "detail";
    this.currentArticleId = articleId;
    this.onNavigate("detail", articleId);
  }
}

// ─────────────────────────────────────────────
// PRESENTER — formats Interactor output for View
// ─────────────────────────────────────────────

interface ArticleViewModel {
  id: number;
  title: string;
  category: string;
  author: string;
  timeAgo: string;
  readMinutes: string;
  summary: string;
  emoji: string;
  isRead: boolean;
}

class ArticlePresenter {
  constructor(
    private interactor: ArticleInteractor,
    private router: ArticleRouter
  ) {}

  formatTimeAgo(dateStr: string): string {
    const diff = Date.now() - new Date(dateStr).getTime();
    const hours = Math.floor(diff / 3_600_000);
    const days = Math.floor(diff / 86_400_000);
    if (hours < 1) return "Just now";
    if (hours < 24) return `${hours} hour${hours === 1 ? "" : "s"} ago`;
    if (days === 1) return "Yesterday";
    if (days < 7) return `${days} days ago`;
    return new Date(dateStr).toLocaleDateString("en-US", { month: "short", day: "numeric" });
  }

  private toViewModel(article: Article): ArticleViewModel {
    return {
      id: article.id,
      title: article.title,
      category: article.category,
      author: article.author,
      timeAgo: this.formatTimeAgo(article.publishedAt),
      readMinutes: `${article.readTime} min read`,
      summary: article.summary,
      emoji: article.emoji,
      isRead: this.interactor.getReadArticleIds().includes(article.id),
    };
  }

  async loadArticles(category?: string): Promise<ArticleViewModel[]> {
    const articles = await this.interactor.fetchArticles(category);
    return articles.map((a) => this.toViewModel(a));
  }

  async loadArticle(id: number): Promise<ArticleViewModel | null> {
    const article = await this.interactor.fetchArticleById(id);
    return article ? this.toViewModel(article) : null;
  }

  onArticleSelected(id: number): void {
    this.interactor.markAsRead(id);
    this.router.showDetail(id);
  }

  onCategoryChanged(_category: string): void {
    this.router.showList();
  }
}

// ─────────────────────────────────────────────
// VIEWS — purely reactive
// ─────────────────────────────────────────────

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

interface ArticleListViewProps {
  articles: ArticleViewModel[];
  onSelect: (id: number) => void;
  onCategoryChange: (category: string) => void;
  onSearch: (query: string) => void;
  categories: string[];
  activeCategory: string;
  searchQuery: string;
  loading: boolean;
}

function ArticleListView({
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
              if (activeCategory !== cat) e.currentTarget.style.borderColor = "#4b5563";
            }}
            onMouseLeave={(e) => {
              if (activeCategory !== cat) e.currentTarget.style.borderColor = "#252535";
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
        <span style={{ fontSize: "1.5rem", flexShrink: 0, lineHeight: 1.2 }}>{article.emoji}</span>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.3rem", flexWrap: "wrap" }}>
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

interface ArticleDetailViewProps {
  article: ArticleViewModel;
  onBack: () => void;
}

function ArticleDetailView({ article, onBack }: ArticleDetailViewProps) {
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
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.75rem", flexWrap: "wrap" }}>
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
          {[
            ["View", "User tapped article card → called onSelect(id)", "#3b82f6"],
            ["Presenter", "onArticleSelected(id) → interactor.markAsRead(id) → router.showDetail(id)", "#f97316"],
            ["Interactor", "markAsRead() added id to read set", "#10b981"],
            ["Router", "showDetail() triggered → React state updated → detail view rendered", "#a78bfa"],
            ["Presenter", "loadArticle(id) → fetches from Interactor → toViewModel() → isRead: true", "#f97316"],
          ].map(([layer, desc, color]) => (
            <li
              key={layer as string}
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.72rem",
                color: "#9ca3af",
                lineHeight: 1.55,
              }}
            >
              <span style={{ color: color as string }}>{layer as string}: </span>
              {desc as string}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// ARCHITECTURE DIAGRAM
// ─────────────────────────────────────────────

function ArchDiagram({ activeLayer }: { activeLayer: string | null }) {
  const layers = [
    {
      key: "V",
      label: "View",
      name: "ArticleListView / ArticleDetailView",
      desc: "Renders VM data · fires user events · zero logic",
      color: "#3b82f6",
      bg: "rgba(59,130,246,0.08)",
      border: "rgba(59,130,246,0.35)",
    },
    {
      key: "P",
      label: "Presenter",
      name: "ArticlePresenter",
      desc: "Formats data · calls Interactor · delegates to Router",
      color: "#f97316",
      bg: "rgba(249,115,22,0.08)",
      border: "rgba(249,115,22,0.35)",
    },
    {
      key: "I",
      label: "Interactor",
      name: "ArticleInteractor",
      desc: "Business logic · fetch · search · markAsRead",
      color: "#10b981",
      bg: "rgba(16,185,129,0.08)",
      border: "rgba(16,185,129,0.35)",
    },
    {
      key: "E",
      label: "Entity",
      name: "Article interface",
      desc: "Plain data model — no methods, no dependencies",
      color: "#fbbf24",
      bg: "rgba(251,191,36,0.08)",
      border: "rgba(251,191,36,0.35)",
    },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem", height: "100%" }}>
      <h3
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "0.7rem",
          letterSpacing: "0.12em",
          color: "#6b7280",
          textTransform: "uppercase",
          marginBottom: "0.1rem",
        }}
      >
        Architecture Layers
      </h3>

      {/* VIPER stack */}
      {layers.map((layer, i) => (
        <div key={layer.key}>
          <div
            style={{
              background: layer.bg,
              border: `1px solid ${layer.border}`,
              borderRadius: "8px",
              padding: "0.65rem 0.85rem",
              transition: "all 0.2s",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.2rem" }}>
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.75rem",
                  fontWeight: 700,
                  color: layer.color,
                  width: 18,
                }}
              >
                {layer.key}
              </span>
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.7rem",
                  color: layer.color,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase" as const,
                }}
              >
                {layer.label}
              </span>
            </div>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "#9ca3af", marginLeft: "1.6rem" }}>
              {layer.name}
            </div>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", color: "#4b5563", marginLeft: "1.6rem", marginTop: "0.1rem" }}>
              {layer.desc}
            </div>
          </div>
          {i < layers.length - 1 && (
            <div
              style={{
                textAlign: "center",
                fontFamily: "var(--font-mono)",
                fontSize: "0.68rem",
                color: "#4b5563",
                margin: "0.1rem 0",
              }}
            >
              ↓
            </div>
          )}
        </div>
      ))}

      {/* Router — side element */}
      <div
        style={{
          background: "rgba(167,139,250,0.08)",
          border: "1px solid rgba(167,139,250,0.3)",
          borderRadius: "8px",
          padding: "0.65rem 0.85rem",
          marginTop: "0.25rem",
          borderStyle: "dashed",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.2rem" }}>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem", fontWeight: 700, color: "#a78bfa", width: 18 }}>R</span>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "#a78bfa", letterSpacing: "0.08em", textTransform: "uppercase" as const }}>
            Router
          </span>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.62rem", color: "#4b5563" }}>(side channel)</span>
        </div>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "#9ca3af", marginLeft: "1.6rem" }}>ArticleRouter</div>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", color: "#4b5563", marginLeft: "1.6rem", marginTop: "0.1rem" }}>
          list ↔ detail · called by Presenter only
        </div>
      </div>

      {/* Key insight */}
      <div
        style={{
          background: ACCENT_DIM,
          border: `1px solid ${ACCENT_BORDER}`,
          borderRadius: "8px",
          padding: "0.75rem",
          marginTop: "auto",
        }}
      >
        <div
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.68rem",
            color: ACCENT,
            letterSpacing: "0.08em",
            marginBottom: "0.3rem",
          }}
        >
          KEY INSIGHT
        </div>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "#9ca3af", lineHeight: 1.6 }}>
          Each layer has exactly <span style={{ color: ACCENT }}>one responsibility</span>.
          The <span style={{ color: "#3b82f6" }}>View</span> never touches data.
          The <span style={{ color: "#10b981" }}>Interactor</span> never knows about screens.
          The <span style={{ color: "#a78bfa" }}>Router</span> only navigates.
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// CODE TABS
// ─────────────────────────────────────────────

const ENTITY_CODE = `// ── ENTITY ───────────────────────────────────
// Pure data models — no methods, no dependencies.
// The "E" in VIPER. Framework-agnostic.

interface Article {
  id: number
  title: string
  category: string
  author: string
  publishedAt: string
  readTime: number
  summary: string
  emoji: string
}

// Entities are the innermost layer — nothing
// depends on them except Interactor and Presenter.
// They can be serialized, cached, or tested in
// complete isolation from React.

const ARTICLES: Article[] = [
  {
    id: 1,
    title: "The Future of WebAssembly...",
    category: "Tech",
    author: "Sarah Chen",
    publishedAt: "2026-05-23T08:30:00Z",
    readTime: 6,
    summary: "WebAssembly is rapidly reshaping...",
    emoji: "⚙️",
  },
  // ... 5 more articles
]`;

const INTERACTOR_CODE = `// ── INTERACTOR ───────────────────────────────
// Business logic only — zero UI awareness.
// Never imports React. Never touches the DOM.

class ArticleInteractor {
  private articles: Article[] = ARTICLES
  private readIds: Set<number> = new Set()

  async fetchArticles(category?: string): Promise<Article[]> {
    if (!category || category === 'All')
      return [...this.articles]
    return this.articles.filter(a => a.category === category)
  }

  async fetchArticleById(id: number): Promise<Article | null> {
    return this.articles.find(a => a.id === id) ?? null
  }

  markAsRead(id: number): void {
    this.readIds.add(id)
  }

  getReadArticleIds(): number[] {
    return Array.from(this.readIds)
  }

  async searchArticles(query: string): Promise<Article[]> {
    const q = query.toLowerCase()
    return this.articles.filter(a =>
      a.title.toLowerCase().includes(q) ||
      a.author.toLowerCase().includes(q) ||
      a.category.toLowerCase().includes(q)
    )
  }
}

// Testable without any React test utilities — just plain JS.`;

const PRESENTER_CODE = `// ── PRESENTER ────────────────────────────────
// Translates Interactor output into View-ready data.
// Formats dates, labels, flags — no raw entities in Views.

interface ArticleViewModel {
  id: number
  title: string; category: string; author: string
  timeAgo: string    // "2 hours ago" (not raw ISO date)
  readMinutes: string // "6 min read"
  summary: string; emoji: string
  isRead: boolean    // formatted for display
}

class ArticlePresenter {
  constructor(
    private interactor: ArticleInteractor,
    private router: ArticleRouter
  ) {}

  formatTimeAgo(dateStr: string): string {
    const hours = Math.floor(
      (Date.now() - new Date(dateStr).getTime()) / 3_600_000
    )
    if (hours < 1) return 'Just now'
    if (hours < 24) return \`\${hours} hours ago\`
    return \`\${Math.floor(hours / 24)} days ago\`
  }

  private toViewModel(article: Article): ArticleViewModel {
    return {
      ...article,
      timeAgo: this.formatTimeAgo(article.publishedAt),
      readMinutes: \`\${article.readTime} min read\`,
      isRead: this.interactor.getReadArticleIds().includes(article.id),
    }
  }

  async loadArticles(category?: string): Promise<ArticleViewModel[]> {
    const articles = await this.interactor.fetchArticles(category)
    return articles.map(a => this.toViewModel(a))
  }

  onArticleSelected(id: number): void {
    this.interactor.markAsRead(id)  // business logic
    this.router.showDetail(id)       // navigation
  }
}`;

const ROUTER_CODE = `// ── ROUTER ───────────────────────────────────
// Handles navigation only. Called by Presenter.
// The View never calls the Router directly.

class ArticleRouter {
  currentRoute: 'list' | 'detail' = 'list'
  currentArticleId: number | null = null
  private onNavigate: (route: 'list' | 'detail',
                        id: number | null) => void

  constructor(onNavigate: (...) => void) {
    this.onNavigate = onNavigate
  }

  showList(): void {
    this.currentRoute = 'list'
    this.currentArticleId = null
    this.onNavigate('list', null)
  }

  showDetail(articleId: number): void {
    this.currentRoute = 'detail'
    this.currentArticleId = articleId
    this.onNavigate('detail', articleId)
  }
}

// Wired in React:
const router = new ArticleRouter((route, id) => {
  setCurrentRoute(route)
  setCurrentArticleId(id)
})

// VIPER data flow (uni-directional):
// View → Presenter → Interactor → Entity
//                  ↘ Router ↗`;

const VIEW_CODE = `// ── VIEW ─────────────────────────────────────
// Purely reactive — renders ArticleViewModel[].
// Never touches Interactor or Router directly.
// Never formats data — that's Presenter's job.

function ArticleListView({
  articles,       // ArticleViewModel[] from Presenter
  onSelect,       // → presenter.onArticleSelected(id)
  onCategoryChange, // → presenter.onCategoryChanged(cat)
  onSearch,       // → triggers interactor.searchArticles
  ...
}) {
  return (
    <div>
      {articles.map(article => (
        <ArticleCard
          key={article.id}
          article={article}
          onSelect={onSelect}
        />
      ))}
    </div>
  )
}

// Note: article.timeAgo is already "2 hours ago"
// Note: article.isRead is already a boolean flag
// The View renders what Presenter already prepared.
// Zero formatting, zero business logic in the View.`;

const VIPER_TABS = [
  { label: "Entity", code: ENTITY_CODE, color: "#fbbf24" },
  { label: "Interactor", code: INTERACTOR_CODE, color: "#10b981" },
  { label: "Presenter", code: PRESENTER_CODE, color: "#f97316" },
  { label: "Router", code: ROUTER_CODE, color: "#a78bfa" },
  { label: "View", code: VIEW_CODE, color: "#3b82f6" },
];

function CodeTabs() {
  const [activeTab, setActiveTab] = useState(0);

  const coloredCode = (code: string) => {
    return code.split("\n").map((line, i) => {
      if (line.trimStart().startsWith("//")) {
        return (
          <span key={i} style={{ color: "#4b5563" }}>
            {line}{"\n"}
          </span>
        );
      }
      const colored = line
        .replace(
          /\b(class|function|const|let|type|interface|return|if|switch|case|async|await|new|private|void|string|boolean|number|true|false|null)\b/g,
          (m) => `\x00kw:${m}\x00`
        )
        .replace(/\b(useState|useCallback|useMemo|useRef|useEffect)\b/g, (m) => `\x00hook:${m}\x00`);

      const parts = colored.split("\x00");
      return (
        <span key={i}>
          {parts.map((part, j) => {
            if (part.startsWith("kw:"))
              return <span key={j} style={{ color: "#a78bfa" }}>{part.slice(3)}</span>;
            if (part.startsWith("hook:"))
              return <span key={j} style={{ color: "#38bdf8" }}>{part.slice(5)}</span>;
            return <span key={j}>{part}</span>;
          })}
          {"\n"}
        </span>
      );
    });
  };

  return (
    <div>
      <div style={{ display: "flex", gap: "0.25rem", marginBottom: 0, flexWrap: "wrap" }}>
        {VIPER_TABS.map((tab, i) => (
          <button
            key={tab.label}
            onClick={() => setActiveTab(i)}
            style={{
              background: activeTab === i ? "#13131f" : "transparent",
              border: `1px solid ${activeTab === i ? tab.color : "#252535"}`,
              borderBottom: activeTab === i ? "1px solid #13131f" : "1px solid #252535",
              borderRadius: "6px 6px 0 0",
              padding: "0.4rem 1rem",
              color: activeTab === i ? tab.color : "#4b5563",
              cursor: "pointer",
              fontFamily: "var(--font-mono)",
              fontSize: "0.78rem",
              fontWeight: activeTab === i ? 600 : 400,
              transition: "all 0.15s",
              position: "relative",
              zIndex: activeTab === i ? 1 : 0,
              marginBottom: "-1px",
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div
        style={{
          background: "#13131f",
          border: "1px solid #252535",
          borderRadius: "0 6px 6px 6px",
          padding: "1.25rem",
          overflowX: "auto",
        }}
      >
        <pre
          style={{
            margin: 0,
            fontFamily: "var(--font-mono)",
            fontSize: "0.78rem",
            lineHeight: 1.65,
            color: "#e2e8f0",
            whiteSpace: "pre",
          }}
        >
          {coloredCode(VIPER_TABS[activeTab].code)}
        </pre>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// PAGE — wire everything together
// ─────────────────────────────────────────────

export default function VIPERPage() {
  const [articles, setArticles] = useState<ArticleViewModel[]>([]);
  const [detailArticle, setDetailArticle] = useState<ArticleViewModel | null>(null);
  const [currentRoute, setCurrentRoute] = useState<Route>("list");
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [activeLayer, setActiveLayer] = useState<string | null>(null);

  // Instantiate VIPER layers (kept stable with refs)
  const interactorRef = useRef(new ArticleInteractor());
  const routerRef = useRef<ArticleRouter | null>(null);
  const presenterRef = useRef<ArticlePresenter | null>(null);

  if (!routerRef.current) {
    routerRef.current = new ArticleRouter((route, id) => {
      setCurrentRoute(route);
      if (route === "list") {
        setDetailArticle(null);
      }
    });
  }

  if (!presenterRef.current) {
    presenterRef.current = new ArticlePresenter(
      interactorRef.current,
      routerRef.current
    );
  }

  const presenter = presenterRef.current;

  // Load articles when category or search changes
  const loadArticles = useCallback(
    async (category: string, query: string) => {
      setLoading(true);
      let result: ArticleViewModel[];
      if (query.trim().length > 0) {
        result = await presenter.loadArticles().then(async () => {
          const raw = await interactorRef.current.searchArticles(query);
          return raw.map((a) => ({
            id: a.id,
            title: a.title,
            category: a.category,
            author: a.author,
            timeAgo: presenter.formatTimeAgo(a.publishedAt),
            readMinutes: `${a.readTime} min read`,
            summary: a.summary,
            emoji: a.emoji,
            isRead: interactorRef.current.getReadArticleIds().includes(a.id),
          }));
        });
      } else {
        result = await presenter.loadArticles(category === "All" ? undefined : category);
      }
      setArticles(result);
      setLoading(false);
    },
    [presenter]
  );

  useEffect(() => {
    loadArticles(activeCategory, searchQuery);
  }, [activeCategory, searchQuery, loadArticles]);

  const handleArticleSelect = useCallback(
    async (id: number) => {
      setActiveLayer("P");
      presenter.onArticleSelected(id); // Presenter → Interactor.markAsRead + Router.showDetail
      const vm = await presenter.loadArticle(id);
      if (vm) setDetailArticle(vm);
      // Refresh list to show read state
      await loadArticles(activeCategory, searchQuery);
      setActiveLayer(null);
    },
    [presenter, activeCategory, searchQuery, loadArticles]
  );

  const handleCategoryChange = useCallback(
    (category: string) => {
      setActiveCategory(category);
      setSearchQuery("");
      presenter.onCategoryChanged(category);
    },
    [presenter]
  );

  const handleSearch = useCallback((query: string) => {
    setSearchQuery(query);
    if (query.length > 0) setActiveCategory("All");
  }, []);

  const handleBack = useCallback(() => {
    routerRef.current!.showList();
    setDetailArticle(null);
  }, []);

  return (
    <div style={{ minHeight: "100vh", background: "#0d0d16", color: "#e2e8f0" }}>
      <DemoNav title="VIPER" subtitle="View-Interactor-Presenter-Entity-Router — News Feed" />

      <main style={{ maxWidth: "1280px", margin: "0 auto", padding: "2rem 1.5rem" }}>
        {/* Top split: Feed (65%) + Diagram (35%) */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "65fr 35fr",
            gap: "1.5rem",
            marginBottom: "2rem",
          }}
        >
          {/* Left — Feed */}
          <div
            style={{
              background: "#13131f",
              border: "1px solid #252535",
              borderRadius: "12px",
              padding: "1.5rem",
            }}
          >
            {/* Header */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: "1.25rem",
              }}
            >
              <h2
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.95rem",
                  fontWeight: 600,
                  color: "#e2e8f0",
                  margin: 0,
                }}
              >
                {currentRoute === "list" ? "News Feed" : "Article Detail"}
              </h2>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                {/* Layer badges */}
                {[
                  { key: "V", label: "View", color: "#3b82f6" },
                  { key: "P", label: "Presenter", color: "#f97316" },
                  { key: "I", label: "Interactor", color: "#10b981" },
                  { key: "R", label: "Router", color: "#a78bfa" },
                ].map(({ key, label, color }) => (
                  <span
                    key={key}
                    title={label}
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.65rem",
                      fontWeight: 700,
                      color,
                      background: `${color}18`,
                      border: `1px solid ${color}40`,
                      borderRadius: "4px",
                      padding: "0.1rem 0.35rem",
                    }}
                  >
                    {key}
                  </span>
                ))}
                <span
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.65rem",
                    letterSpacing: "0.1em",
                    color: ACCENT,
                    background: ACCENT_DIM,
                    border: `1px solid ${ACCENT_BORDER}`,
                    borderRadius: "4px",
                    padding: "0.2rem 0.5rem",
                  }}
                >
                  LIVE DEMO
                </span>
              </div>
            </div>

            {/* Route-based view */}
            {currentRoute === "list" ? (
              <ArticleListView
                articles={articles}
                onSelect={handleArticleSelect}
                onCategoryChange={handleCategoryChange}
                onSearch={handleSearch}
                categories={CATEGORIES}
                activeCategory={activeCategory}
                searchQuery={searchQuery}
                loading={loading}
              />
            ) : detailArticle ? (
              <ArticleDetailView article={detailArticle} onBack={handleBack} />
            ) : null}
          </div>

          {/* Right — Diagram */}
          <div
            style={{
              background: "#13131f",
              border: "1px solid #252535",
              borderRadius: "12px",
              padding: "1.5rem",
            }}
          >
            <ArchDiagram activeLayer={activeLayer} />
          </div>
        </div>

        {/* Bottom — Code Tabs */}
        <div style={{ background: "#0d0d16", borderRadius: "12px" }}>
          <div
            style={{
              marginBottom: "1rem",
              display: "flex",
              alignItems: "center",
              gap: "0.75rem",
            }}
          >
            <h3
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.7rem",
                letterSpacing: "0.12em",
                color: "#6b7280",
                textTransform: "uppercase",
                margin: 0,
              }}
            >
              Source Code
            </h3>
            <div style={{ height: "1px", flex: 1, background: "#252535" }} />
          </div>
          <CodeTabs />
        </div>
      </main>
    </div>
  );
}
