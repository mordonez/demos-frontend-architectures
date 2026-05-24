// ── INTERACTOR ───────────────────────────────────────────────────────────────
// Business logic only — zero UI awareness.
// Never imports React. Never touches the DOM.

import { type Article, ARTICLES } from "../entity/Article";

export class ArticleInteractor {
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
