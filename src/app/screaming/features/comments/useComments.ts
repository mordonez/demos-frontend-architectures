"use client";

import { useState } from "react";
import { Comment } from "./types";
import { SEED_COMMENTS, createComment } from "./commentsService";

export function useComments() {
  const [comments, setComments] = useState<Comment[]>(SEED_COMMENTS);

  function addComment(postId: number, authorName: string, content: string) {
    const newComment = createComment(postId, authorName, content);
    setComments((prev) => [...prev, newComment]);
  }

  function getCommentsForPost(postId: number): Comment[] {
    return comments.filter((c) => c.postId === postId);
  }

  return { comments, addComment, getCommentsForPost };
}
