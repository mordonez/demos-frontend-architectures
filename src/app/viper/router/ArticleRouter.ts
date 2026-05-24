// ── ROUTER ────────────────────────────────────────────────────────────────────
// Handles navigation only. Called by Presenter — the View never calls it directly.

export type Route = "list" | "detail";

export class ArticleRouter {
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
