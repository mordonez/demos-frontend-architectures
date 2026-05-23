"use client";

import { useState } from "react";
import DemoNav from "@/components/DemoNav";

// ═══════════════════════════════════════════════════════════════
//  DOMAIN: posts/types.ts
// ═══════════════════════════════════════════════════════════════

interface Post {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  authorId: number;
  tags: string[];
  publishedAt: string;
  readTime: number;
  emoji: string;
}

// ═══════════════════════════════════════════════════════════════
//  DOMAIN: posts/postsService.ts  (data / "API layer")
// ═══════════════════════════════════════════════════════════════

const POSTS: Post[] = [
  {
    id: 1,
    title: "Why TypeScript Generics Will Change How You Think",
    excerpt:
      "Generics are TypeScript's most misunderstood feature. Once it clicks, you'll never write duplicated type boilerplate again.",
    content: `Generics let you write functions and data structures that work with any type while still preserving type safety. Think of them as "type variables" — placeholders that get filled in when you actually use the code.\n\nThe classic example is an identity function: without generics you'd have to either use \`any\` (throwing away safety) or duplicate the function for every type you need.\n\n\`\`\`ts\nfunction identity<T>(value: T): T {\n  return value;\n}\n\`\`\`\n\nThis single function works for strings, numbers, arrays, objects — anything — without losing the exact type information. The compiler infers \`T\` at call-site.\n\nWhere generics become truly powerful is in utility types like \`Partial<T>\`, \`Pick<T, K>\`, and \`Record<K, V>\`. These are just generic types in the standard library, and you can build your own with the same tools.\n\nThe mental model to internalize: generics are functions at the type level. Just as a value-level function transforms values, a generic type transforms types.`,
    authorId: 1,
    tags: ["TypeScript", "Architecture"],
    publishedAt: "2026-05-10",
    readTime: 6,
    emoji: "🧬",
  },
  {
    id: 2,
    title: "CSS Container Queries Are Here and They're Brilliant",
    excerpt:
      "Media queries respond to the viewport. Container queries respond to the parent element. This changes everything about component design.",
    content: `For years we hacked around the fundamental mismatch between media queries and component reuse. A card component should look different at 300 px wide vs 600 px wide — but the viewport might be 1400 px in both cases.\n\nContainer queries solve this at the source:\n\n\`\`\`css\n.card-wrapper {\n  container-type: inline-size;\n}\n\n@container (min-width: 400px) {\n  .card { flex-direction: row; }\n}\n\`\`\`\n\nNow the card adapts to *its container*, not the screen. You can drop this card anywhere in your layout — sidebar, main content, modal — and it will self-organise correctly.\n\nBrowser support is now excellent (Chrome 105+, Firefox 110+, Safari 16+), which means container queries are production-ready for most projects.\n\nThe deeper implication: components become truly portable. Your design system components no longer need a dozen external breakpoint overrides — they carry their own responsive logic.`,
    authorId: 2,
    tags: ["CSS", "Performance"],
    publishedAt: "2026-05-08",
    readTime: 4,
    emoji: "📦",
  },
  {
    id: 3,
    title: "Screaming Architecture: Let Your Folders Tell the Story",
    excerpt:
      "Robert C. Martin's idea: your top-level folder structure should scream your business domain, not your framework.",
    content: `When you clone a new codebase and run \`ls\`, what do you see? If the answer is \`components/\`, \`hooks/\`, \`services/\`, \`utils/\` — you've learned nothing about the business.\n\nScreaming Architecture flips this. The folder structure is documentation. It tells every new engineer, at a glance, what this system is *for*.\n\nA blog platform should scream:\n\`\`\`\nfeatures/\n  posts/\n  authors/\n  comments/\n  tags/\n\`\`\`\n\nAn e-commerce platform should scream:\n\`\`\`\nfeatures/\n  catalog/\n  cart/\n  checkout/\n  orders/\n\`\`\`\n\nThe technical concerns (hooks, services, types) live *inside* each domain folder. They're subordinate to the domain, not peers of it.\n\nThis has a powerful team-scaling effect: you can assign domain ownership. The "posts team" owns \`features/posts/\`. They can refactor, test, and deploy independently. Cross-cutting concerns become visible — if something touches five domain folders, that's a signal it deserves its own domain.`,
    authorId: 3,
    tags: ["Architecture"],
    publishedAt: "2026-05-06",
    readTime: 5,
    emoji: "🏛️",
  },
  {
    id: 4,
    title: "React Server Components: A Mental Model That Actually Sticks",
    excerpt:
      "Most explanations focus on the syntax. This one focuses on the boundary — the line between server and client.",
    content: `The single most important concept in React Server Components (RSC) is the server/client boundary. Every component lives on one side or the other, and \`'use client'\` is the boundary marker.\n\nServer components:\n- Run only on the server (during build or request)\n- Can \`await\` directly — no \`useEffect\` needed\n- Have zero JavaScript bundle impact\n- Cannot use hooks or event handlers\n\nClient components:\n- Hydrate in the browser\n- Can use \`useState\`, \`useEffect\`, event handlers\n- Add to the JS bundle\n- Marked with \`'use client'\`\n\nThe key insight most guides miss: \`'use client'\` creates a *boundary*, not a type. All components *below* a client boundary are also client components by default, even without the directive.\n\nOptimal architecture: push \`'use client'\` as far down the tree as possible. Keep data-fetching and layout in server components. Only the interactive leaves need to be client components. This maximises streaming, reduces bundle size, and keeps your data-fetching simple.`,
    authorId: 1,
    tags: ["React", "Architecture", "Performance"],
    publishedAt: "2026-05-04",
    readTime: 7,
    emoji: "⚡",
  },
  {
    id: 5,
    title: "The Testing Trophy: What to Test and How Much",
    excerpt:
      "Kent C. Dodds' testing trophy model argues integration tests give you the best ROI. Here's why, and how to apply it.",
    content: `The classic "testing pyramid" says: lots of unit tests, some integration tests, few E2E tests. The testing trophy refines this based on actual maintenance experience.\n\nThe trophy shape:\n- **E2E** (top, few): Playwright/Cypress for critical user journeys\n- **Integration** (wide middle, most): Testing components with real dependencies\n- **Unit** (narrower): Pure logic, utilities, reducers\n- **Static** (base, always): TypeScript + ESLint\n\nWhy integration tests are the sweet spot:\n1. They test behaviour, not implementation — so refactors don't break them\n2. They catch the bugs that unit tests miss (component wiring, context, side-effects)\n3. They're faster and cheaper than E2E\n\nThe guiding principle: *"The more your tests resemble the way your software is used, the more confidence they give you."*\n\nFor a React app: test a full page with \`render()\`, fire real user events with \`@testing-library/user-event\`, assert on visible DOM. Your tests should be oblivious to implementation details like state shape or component hierarchy.`,
    authorId: 2,
    tags: ["Testing", "Architecture"],
    publishedAt: "2026-05-02",
    readTime: 6,
    emoji: "🏆",
  },
  {
    id: 6,
    title: "Optimistic UI: Making Your App Feel Instant",
    excerpt:
      "Don't wait for the server. Update the UI immediately, then confirm — or roll back. Users love the speed.",
    content: `Optimistic UI is the pattern of updating the interface *before* the server responds, based on the assumption the operation will succeed. When it does, you confirm. When it doesn't, you roll back with an error.\n\nThe classic example: hitting "Like" on a social post. The heart fills immediately — no spinner, no latency. If the request fails (rare), you un-fill it and show a toast.\n\nImplementing optimistic updates in React:\n\n\`\`\`ts\nasync function likePost(postId: string) {\n  // 1. Optimistically update local state\n  setPosts(p => p.map(post =>\n    post.id === postId ? { ...post, liked: true } : post\n  ));\n\n  try {\n    await api.likePost(postId);\n    // 2. Confirm (or refetch for ground truth)\n  } catch {\n    // 3. Roll back\n    setPosts(p => p.map(post =>\n      post.id === postId ? { ...post, liked: false } : post\n    ));\n    toast.error('Failed to like post');\n  }\n}\n\`\`\`\n\nReact 19's \`useOptimistic\` hook formalises this pattern with built-in rollback support. The pattern is especially impactful on mobile or high-latency connections where every round-trip is felt.`,
    authorId: 3,
    tags: ["React", "Performance", "CSS"],
    publishedAt: "2026-04-30",
    readTime: 5,
    emoji: "🚀",
  },
];

// ═══════════════════════════════════════════════════════════════
//  DOMAIN: authors/types.ts  +  authors/authorsService.ts
// ═══════════════════════════════════════════════════════════════

interface Author {
  id: number;
  name: string;
  bio: string;
  avatar: string;
  postCount: number;
}

const AUTHORS: Author[] = [
  {
    id: 1,
    name: "Mia Caldwell",
    bio: "Senior frontend engineer. Writes about TypeScript, React, and the architectures that make large apps maintainable.",
    avatar: "MC",
    postCount: 24,
  },
  {
    id: 2,
    name: "Jordan Park",
    bio: "CSS enthusiast and performance nerd. Believes good styling is an engineering discipline, not an afterthought.",
    avatar: "JP",
    postCount: 18,
  },
  {
    id: 3,
    name: "Ravi Sharma",
    bio: "Software architect. Passionate about domain-driven design, clean code, and systems that scale without drama.",
    avatar: "RS",
    postCount: 31,
  },
];

// ═══════════════════════════════════════════════════════════════
//  DOMAIN: comments/types.ts
// ═══════════════════════════════════════════════════════════════

interface Comment {
  id: number;
  postId: number;
  authorName: string;
  content: string;
  createdAt: string;
}

// ═══════════════════════════════════════════════════════════════
//  DOMAIN: tags/types.ts  +  tags/useTagFilter.ts
// ═══════════════════════════════════════════════════════════════

const ALL_TAGS = [
  "React",
  "TypeScript",
  "Architecture",
  "CSS",
  "Performance",
  "Testing",
];

const TAG_COLORS: Record<string, { bg: string; text: string; border: string }> =
  {
    React: { bg: "#1e3a5f", text: "#60a5fa", border: "#1d4ed8" },
    TypeScript: { bg: "#1e3a5f", text: "#818cf8", border: "#4338ca" },
    Architecture: { bg: "#3b1f2b", text: "#f87171", border: "#ef4444" },
    CSS: { bg: "#1a3a2a", text: "#4ade80", border: "#16a34a" },
    Performance: { bg: "#2d2210", text: "#fb923c", border: "#ea580c" },
    Testing: { bg: "#1e2d3d", text: "#38bdf8", border: "#0284c7" },
  };

const DOMAIN_COLORS: Record<string, { accent: string; label: string }> = {
  posts: { accent: "#ef4444", label: "Posts Domain" },
  authors: { accent: "#f97316", label: "Authors Domain" },
  comments: { accent: "#eab308", label: "Comments Domain" },
  tags: { accent: "#22c55e", label: "Tags Domain" },
};

// ═══════════════════════════════════════════════════════════════
//  DOMAIN: posts/PostCard.tsx  (UI component)
// ═══════════════════════════════════════════════════════════════

function PostCard({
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
              const c = TAG_COLORS[tag] || {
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

// ═══════════════════════════════════════════════════════════════
//  DOMAIN: posts/PostDetail.tsx
// ═══════════════════════════════════════════════════════════════

function PostDetail({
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
  const [name, setName] = useState("");
  const [content, setContent] = useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !content.trim()) return;
    onAddComment(name.trim(), content.trim());
    setName("");
    setContent("");
  }

  const inputStyle = {
    background: "#0d0d16",
    border: "1px solid #252535",
    borderRadius: 6,
    color: "#e2e8f0",
    fontSize: 13,
    padding: "8px 10px",
    outline: "none",
    width: "100%",
  };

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
            const c = TAG_COLORS[tag] || {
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
      {author && (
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
      )}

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
      <div
        style={{
          borderTop: "1px solid #252535",
          paddingTop: 20,
          marginBottom: 20,
        }}
      >
        <div
          style={{
            color: "#e2e8f0",
            fontWeight: 700,
            fontSize: 14,
            marginBottom: 14,
          }}
        >
          Comments ({comments.length})
        </div>
        {comments.length === 0 && (
          <div style={{ color: "#475569", fontSize: 13, marginBottom: 16 }}>
            No comments yet. Be the first!
          </div>
        )}
        {comments.map((c) => (
          <div
            key={c.id}
            style={{
              background: "#13131f",
              border: "1px solid #252535",
              borderRadius: 8,
              padding: "12px 14px",
              marginBottom: 10,
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: 6,
              }}
            >
              <span
                style={{ color: "#e2e8f0", fontWeight: 600, fontSize: 13 }}
              >
                {c.authorName}
              </span>
              <span style={{ color: "#475569", fontSize: 11 }}>
                {c.createdAt}
              </span>
            </div>
            <div style={{ color: "#94a3b8", fontSize: 13, lineHeight: 1.6 }}>
              {c.content}
            </div>
          </div>
        ))}

        {/* Comment form */}
        <form onSubmit={submit} style={{ marginTop: 16 }}>
          <div
            style={{ color: "#94a3b8", fontWeight: 600, fontSize: 12, marginBottom: 10 }}
          >
            Add a comment
          </div>
          <input
            style={{ ...inputStyle, marginBottom: 8 }}
            placeholder="Your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <textarea
            style={{
              ...inputStyle,
              minHeight: 72,
              resize: "vertical",
              marginBottom: 10,
            }}
            placeholder="Share your thoughts..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
          <button
            type="submit"
            style={{
              background: "#ef4444",
              color: "#fff",
              border: "none",
              borderRadius: 6,
              padding: "8px 18px",
              fontSize: 13,
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Post Comment
          </button>
        </form>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
//  DOMAIN: tags/TagCloud.tsx
// ═══════════════════════════════════════════════════════════════

function TagCloud({
  activeTag,
  onSelect,
}: {
  activeTag: string | null;
  onSelect: (tag: string | null) => void;
}) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
      <button
        onClick={() => onSelect(null)}
        style={{
          background: activeTag === null ? "#ef4444" : "#1a1a2e",
          color: activeTag === null ? "#fff" : "#94a3b8",
          border: `1px solid ${activeTag === null ? "#ef4444" : "#252535"}`,
          borderRadius: 6,
          padding: "5px 12px",
          fontSize: 12,
          fontWeight: 600,
          cursor: "pointer",
          transition: "all 0.15s",
        }}
      >
        All
      </button>
      {ALL_TAGS.map((tag) => {
        const c = TAG_COLORS[tag] || {
          bg: "#1e2535",
          text: "#94a3b8",
          border: "#334155",
        };
        const isActive = activeTag === tag;
        return (
          <button
            key={tag}
            onClick={() => onSelect(isActive ? null : tag)}
            style={{
              background: isActive ? c.border : c.bg,
              color: isActive ? "#fff" : c.text,
              border: `1px solid ${c.border}`,
              borderRadius: 6,
              padding: "5px 12px",
              fontSize: 12,
              fontWeight: 600,
              cursor: "pointer",
              transition: "all 0.15s",
            }}
          >
            {tag}
          </button>
        );
      })}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
//  FOLDER TREE VISUALISER (right panel)
// ═══════════════════════════════════════════════════════════════

function FolderTree() {
  const screamingTree = [
    {
      domain: "posts",
      files: [
        "PostList.tsx",
        "PostCard.tsx",
        "PostDetail.tsx",
        "usePostsData.ts",
        "postsService.ts",
        "types.ts",
      ],
    },
    {
      domain: "authors",
      files: [
        "AuthorProfile.tsx",
        "AuthorCard.tsx",
        "useAuthorData.ts",
        "authorsService.ts",
        "types.ts",
      ],
    },
    {
      domain: "comments",
      files: [
        "CommentThread.tsx",
        "CommentForm.tsx",
        "useComments.ts",
        "commentsService.ts",
        "types.ts",
      ],
    },
    {
      domain: "tags",
      files: ["TagCloud.tsx", "useTagFilter.ts", "types.ts"],
    },
  ];

  const traditionalTree = [
    { folder: "components", files: ["PostCard.tsx", "AuthorProfile.tsx", "CommentThread.tsx", "TagCloud.tsx"] },
    { folder: "hooks", files: ["usePostsData.ts", "useAuthorData.ts", "useComments.ts", "useTagFilter.ts"] },
    { folder: "services", files: ["postsService.ts", "authorsService.ts", "commentsService.ts"] },
    { folder: "types", files: ["posts.ts", "authors.ts", "comments.ts", "tags.ts"] },
  ];

  return (
    <div>
      {/* Screaming structure */}
      <div
        style={{
          background: "#0d0d16",
          border: "1px solid #252535",
          borderRadius: 10,
          padding: "16px",
          marginBottom: 16,
          fontFamily: "monospace",
          fontSize: 12,
        }}
      >
        <div
          style={{
            color: "#22c55e",
            fontWeight: 700,
            fontSize: 11,
            marginBottom: 10,
            textTransform: "uppercase",
            letterSpacing: "0.1em",
          }}
        >
          Screaming Architecture
        </div>
        <div style={{ color: "#94a3b8", marginBottom: 6 }}>
          <span style={{ color: "#64748b" }}>src/</span>
          <span style={{ color: "#e2e8f0" }}>features/</span>
        </div>
        {screamingTree.map(({ domain, files }) => {
          const dc = DOMAIN_COLORS[domain];
          return (
            <div key={domain} style={{ marginBottom: 8, paddingLeft: 12 }}>
              <div
                style={{
                  color: dc.accent,
                  fontWeight: 700,
                  marginBottom: 3,
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                }}
              >
                <span>📁</span>
                <span>{domain}/</span>
                <span
                  style={{
                    background: dc.accent + "22",
                    color: dc.accent,
                    border: `1px solid ${dc.accent}44`,
                    borderRadius: 3,
                    padding: "0px 5px",
                    fontSize: 9,
                    fontWeight: 600,
                    textTransform: "uppercase",
                  }}
                >
                  domain
                </span>
              </div>
              {files.map((f) => {
                const isComponent = f.endsWith(".tsx");
                const isHook = f.startsWith("use");
                const isService = f.endsWith("Service.ts");
                const isType = f === "types.ts";
                const fileColor = isComponent
                  ? "#7dd3fc"
                  : isHook
                  ? "#c084fc"
                  : isService
                  ? "#fb923c"
                  : isType
                  ? "#4ade80"
                  : "#94a3b8";
                return (
                  <div
                    key={f}
                    style={{
                      paddingLeft: 16,
                      color: fileColor,
                      marginBottom: 1,
                    }}
                  >
                    └ {f}
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>

      {/* Traditional structure */}
      <div
        style={{
          background: "#0d0d16",
          border: "1px solid #3b1f2b",
          borderRadius: 10,
          padding: "16px",
          marginBottom: 16,
          fontFamily: "monospace",
          fontSize: 12,
          opacity: 0.8,
        }}
      >
        <div
          style={{
            color: "#f87171",
            fontWeight: 700,
            fontSize: 11,
            marginBottom: 10,
            textTransform: "uppercase",
            letterSpacing: "0.1em",
            display: "flex",
            alignItems: "center",
            gap: 6,
          }}
        >
          <span>✗</span> Anti-pattern (Technical)
        </div>
        <div style={{ color: "#94a3b8", marginBottom: 6 }}>
          <span style={{ color: "#64748b" }}>src/</span>
        </div>
        {traditionalTree.map(({ folder, files }) => (
          <div key={folder} style={{ marginBottom: 8, paddingLeft: 12 }}>
            <div style={{ color: "#64748b", fontWeight: 600, marginBottom: 3 }}>
              📁 {folder}/
            </div>
            {files.map((f) => (
              <div
                key={f}
                style={{ paddingLeft: 16, color: "#475569", marginBottom: 1 }}
              >
                └ {f}
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* Legend */}
      <div
        style={{
          background: "#13131f",
          border: "1px solid #252535",
          borderRadius: 8,
          padding: "12px",
        }}
      >
        <div
          style={{
            color: "#64748b",
            fontSize: 10,
            fontWeight: 700,
            textTransform: "uppercase",
            letterSpacing: "0.1em",
            marginBottom: 8,
          }}
        >
          File type legend
        </div>
        {[
          { color: "#7dd3fc", label: "UI Component (.tsx)" },
          { color: "#c084fc", label: "Custom Hook (use*.ts)" },
          { color: "#fb923c", label: "Service / API" },
          { color: "#4ade80", label: "Types" },
        ].map(({ color, label }) => (
          <div
            key={label}
            style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}
          >
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: 2,
                background: color,
                flexShrink: 0,
              }}
            />
            <span style={{ color: "#94a3b8", fontSize: 11 }}>{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
//  PAGE
// ═══════════════════════════════════════════════════════════════

export default function ScreamingArchitecturePage() {
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const [selectedPostId, setSelectedPostId] = useState<number>(1);
  const [comments, setComments] = useState<Comment[]>([
    {
      id: 1,
      postId: 3,
      authorName: "Dev_Enthusiast",
      content:
        "This is exactly the insight I was missing. I've been organizing by technical layers for years and always felt something was off.",
      createdAt: "2026-05-07",
    },
    {
      id: 2,
      postId: 3,
      authorName: "arch_nerd",
      content:
        "The team ownership point is huge. We adopted this at work and on-boarding new engineers became so much faster.",
      createdAt: "2026-05-07",
    },
  ]);

  const filteredPosts = activeTag
    ? POSTS.filter((p) => p.tags.includes(activeTag))
    : POSTS;

  const selectedPost = POSTS.find((p) => p.id === selectedPostId) ?? POSTS[0];
  const selectedAuthor = AUTHORS.find((a) => a.id === selectedPost.authorId);
  const postComments = comments.filter((c) => c.postId === selectedPost.id);

  function addComment(name: string, content: string) {
    setComments((prev) => [
      ...prev,
      {
        id: Date.now(),
        postId: selectedPost.id,
        authorName: name,
        content,
        createdAt: new Date().toISOString().slice(0, 10),
      },
    ]);
  }

  // If selected post is filtered out, reset
  const isSelectedVisible = filteredPosts.some((p) => p.id === selectedPostId);

  return (
    <div style={{ background: "#0d0d16", minHeight: "100vh" }}>
      <DemoNav
        title="Screaming Architecture"
        subtitle="Domain-First Folder Structure — Blog Platform"
      />

      <div style={{ maxWidth: 1400, margin: "0 auto", padding: "28px 24px" }}>
        {/* Two-column layout */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 380px",
            gap: 24,
            marginBottom: 32,
          }}
        >
          {/* LEFT — Blog Platform UI */}
          <div>
            <div
              style={{
                background: "#13131f",
                border: "1px solid #252535",
                borderRadius: 12,
                padding: "20px",
                marginBottom: 20,
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: 14,
                  flexWrap: "wrap",
                  gap: 10,
                }}
              >
                <div>
                  <div
                    style={{
                      color: "#e2e8f0",
                      fontWeight: 800,
                      fontSize: 18,
                    }}
                  >
                    Blog Platform
                  </div>
                  <div style={{ color: "#64748b", fontSize: 12 }}>
                    {filteredPosts.length} post
                    {filteredPosts.length !== 1 ? "s" : ""}
                    {activeTag ? ` tagged "${activeTag}"` : ""}
                  </div>
                </div>
                <TagCloud activeTag={activeTag} onSelect={setActiveTag} />
              </div>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: isSelectedVisible ? "1fr 1fr" : "1fr",
                gap: 16,
                alignItems: "start",
              }}
            >
              {/* Post list */}
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {filteredPosts.length === 0 ? (
                  <div
                    style={{
                      background: "#13131f",
                      border: "1px solid #252535",
                      borderRadius: 10,
                      padding: "24px",
                      color: "#475569",
                      textAlign: "center",
                      fontSize: 13,
                    }}
                  >
                    No posts match "{activeTag}". Try another tag.
                  </div>
                ) : (
                  filteredPosts.map((post) => (
                    <PostCard
                      key={post.id}
                      post={post}
                      author={AUTHORS.find((a) => a.id === post.authorId)}
                      isActive={post.id === selectedPostId && isSelectedVisible}
                      onClick={() => setSelectedPostId(post.id)}
                    />
                  ))
                )}
              </div>

              {/* Post detail */}
              {isSelectedVisible && (
                <div
                  style={{
                    background: "#13131f",
                    border: "1px solid #ef444444",
                    borderRadius: 12,
                    padding: "20px",
                    position: "sticky",
                    top: 80,
                    maxHeight: "calc(100vh - 120px)",
                    overflowY: "auto",
                  }}
                >
                  <PostDetail
                    post={selectedPost}
                    author={selectedAuthor}
                    comments={postComments}
                    onAddComment={addComment}
                  />
                </div>
              )}
            </div>
          </div>

          {/* RIGHT — Folder tree */}
          <div style={{ position: "sticky", top: 80, height: "fit-content" }}>
            <div
              style={{
                color: "#e2e8f0",
                fontWeight: 700,
                fontSize: 14,
                marginBottom: 14,
              }}
            >
              Folder Structure Comparison
            </div>
            <FolderTree />
          </div>
        </div>

        {/* Bottom explanation */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 16,
            marginBottom: 24,
          }}
        >
          {[
            {
              icon: "🧪",
              title: "Testability",
              color: "#22c55e",
              body: "Each domain folder is independently testable. The posts/ domain has its own service, hooks, and types — you can test the entire posts domain in isolation without touching authors, comments, or tags. Test files live next to the code they test.",
            },
            {
              icon: "👥",
              title: "Team Ownership",
              color: "#3b82f6",
              body: "Assign teams to domains, not layers. The 'posts team' owns features/posts/ end to end — UI, logic, API calls, types. No hand-offs between a 'hooks team' and a 'components team'. Cross-cutting concerns become visible when changes touch multiple domains.",
            },
            {
              icon: "🔍",
              title: "Navigability",
              color: "#ef4444",
              body: "New engineers understand the system before opening a single file. \"Where does the comment form live?\" → features/comments/CommentForm.tsx. No mental overhead mapping technical layers to business concepts. The architecture is self-documenting.",
            },
          ].map(({ icon, title, color, body }) => (
            <div
              key={title}
              style={{
                background: "#13131f",
                border: `1px solid ${color}33`,
                borderRadius: 10,
                padding: "18px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  marginBottom: 10,
                }}
              >
                <span style={{ fontSize: 20 }}>{icon}</span>
                <span
                  style={{ color, fontWeight: 700, fontSize: 14 }}
                >
                  {title}
                </span>
              </div>
              <p style={{ color: "#94a3b8", fontSize: 13, lineHeight: 1.7, margin: 0 }}>
                {body}
              </p>
            </div>
          ))}
        </div>

        {/* Principle callout */}
        <div
          style={{
            background: "#1a0f0f",
            border: "1px solid #ef444444",
            borderRadius: 12,
            padding: "20px 24px",
            display: "flex",
            gap: 16,
            alignItems: "flex-start",
          }}
        >
          <span style={{ fontSize: 28, flexShrink: 0 }}>📣</span>
          <div>
            <div
              style={{
                color: "#ef4444",
                fontWeight: 700,
                fontSize: 14,
                marginBottom: 6,
              }}
            >
              The Principle (Robert C. Martin, "Clean Architecture")
            </div>
            <p
              style={{
                color: "#cbd5e1",
                fontSize: 13,
                lineHeight: 1.7,
                margin: 0,
              }}
            >
              "The top-level folder structure of your source code should scream the purpose of the system. A new engineer should be able to look at the top-level directory and immediately understand what the application does — not what framework it uses, not how it is structured technically, but what business problem it solves. If it looks like a 'React App', you've failed. It should look like a 'Blog Platform', a 'Billing System', or an 'Inventory Manager'."
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
