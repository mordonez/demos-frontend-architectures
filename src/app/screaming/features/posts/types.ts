export interface Post {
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
