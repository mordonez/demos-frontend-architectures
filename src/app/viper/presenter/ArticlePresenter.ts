// ── PRESENTER ─────────────────────────────────────────────────────────────────
// Translates Interactor output into View-ready data.
// Formats dates, labels, flags — no raw entities passed to Views.

import { type Article } from "../entity/Article";
import { ArticleInteractor } from "../interactor/ArticleInteractor";
import { ArticleRouter } from "../router/ArticleRouter";
import { type ArticleViewModel } from "./ArticleViewModel";

export class ArticlePresenter {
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
    return new Date(dateStr).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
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
