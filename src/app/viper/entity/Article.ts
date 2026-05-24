// ── ENTITY ───────────────────────────────────────────────────────────────────
// Pure data models — no methods, no dependencies.
// The "E" in VIPER. Framework-agnostic.

export interface Article {
  id: number;
  title: string;
  category: string;
  author: string;
  publishedAt: string;
  readTime: number;
  summary: string;
  emoji: string;
}

export const ARTICLES: Article[] = [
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

export const CATEGORIES = ["All", "Tech", "React", "Design"];
