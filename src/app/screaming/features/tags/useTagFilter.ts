"use client";

import { useState } from "react";
import { Post } from "../posts/types";

export function useTagFilter() {
  const [activeTag, setActiveTag] = useState<string | null>(null);

  function selectTag(tag: string | null) {
    setActiveTag(tag);
  }

  function filterPosts(posts: Post[]): Post[] {
    if (!activeTag) return posts;
    return posts.filter((p) => p.tags.includes(activeTag));
  }

  return { activeTag, selectTag, filterPosts };
}
