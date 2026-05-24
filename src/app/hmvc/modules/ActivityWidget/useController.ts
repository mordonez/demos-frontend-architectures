import { useState, useCallback } from "react";
import { ActivityItem, ALL_ACTIVITIES } from "./model";

export function useActivityController(all: ActivityItem[] = ALL_ACTIVITIES) {
  const [visibleCount, setVisibleCount] = useState(4);

  const visibleItems = all.slice(0, visibleCount);
  const hasMore = visibleCount < all.length;

  const loadMore = useCallback(() => {
    setVisibleCount((n) => Math.min(n + 2, all.length));
  }, [all.length]);

  return { visibleItems, hasMore, loadMore };
}
