// ── ARTICLE VIEW MODEL ────────────────────────────────────────────────────────
// The shape of data the Presenter produces for Views to render.
// Formatted for display — no raw ISO dates, no raw numbers.

export interface ArticleViewModel {
  id: number;
  title: string;
  category: string;
  author: string;
  timeAgo: string;       // "2 hours ago" (not raw ISO date)
  readMinutes: string;   // "6 min read"
  summary: string;
  emoji: string;
  isRead: boolean;       // formatted for display
}
