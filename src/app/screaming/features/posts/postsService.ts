import { Post } from "./types";

export const POSTS: Post[] = [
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

export function getPosts(): Post[] {
  return POSTS;
}

export function getPostById(id: number): Post | undefined {
  return POSTS.find((p) => p.id === id);
}

export function getPostsByTag(tag: string): Post[] {
  return POSTS.filter((p) => p.tags.includes(tag));
}
