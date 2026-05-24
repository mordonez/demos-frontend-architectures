import { Comment } from "./types";

export const SEED_COMMENTS: Comment[] = [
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
];

export function getCommentsForPost(
  comments: Comment[],
  postId: number
): Comment[] {
  return comments.filter((c) => c.postId === postId);
}

export function createComment(
  postId: number,
  authorName: string,
  content: string
): Comment {
  return {
    id: Date.now(),
    postId,
    authorName,
    content,
    createdAt: new Date().toISOString().slice(0, 10),
  };
}
