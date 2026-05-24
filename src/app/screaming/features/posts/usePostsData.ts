"use client";

import { useState } from "react";
import { Post } from "./types";
import { POSTS } from "./postsService";

export function usePostsData() {
  const [selectedPostId, setSelectedPostId] = useState<number>(POSTS[0]?.id ?? 1);

  function selectPost(id: number) {
    setSelectedPostId(id);
  }

  function getFilteredPosts(activeTag: string | null): Post[] {
    if (!activeTag) return POSTS;
    return POSTS.filter((p) => p.tags.includes(activeTag));
  }

  function getSelectedPost(activeTag: string | null): Post {
    const filtered = getFilteredPosts(activeTag);
    const found = filtered.find((p) => p.id === selectedPostId);
    return found ?? filtered[0] ?? POSTS[0];
  }

  function isSelectedVisible(activeTag: string | null): boolean {
    return getFilteredPosts(activeTag).some((p) => p.id === selectedPostId);
  }

  return {
    selectedPostId,
    selectPost,
    getFilteredPosts,
    getSelectedPost,
    isSelectedVisible,
  };
}
