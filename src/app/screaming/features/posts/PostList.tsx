"use client";

import { Post } from "./types";
import { Author } from "../authors/types";
import { PostCard } from "./PostCard";

export function PostList({
  posts,
  authors,
  selectedPostId,
  activeTag,
  onSelect,
}: {
  posts: Post[];
  authors: Author[];
  selectedPostId: number;
  activeTag: string | null;
  onSelect: (id: number) => void;
}) {
  if (posts.length === 0) {
    return (
      <div
        style={{
          background: "#13131f",
          border: "1px solid #252535",
          borderRadius: 10,
          padding: "24px",
          color: "#475569",
          textAlign: "center",
          fontSize: 13,
        }}
      >
        No posts match &quot;{activeTag}&quot;. Try another tag.
      </div>
    );
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      {posts.map((post) => (
        <PostCard
          key={post.id}
          post={post}
          author={authors.find((a) => a.id === post.authorId)}
          isActive={post.id === selectedPostId}
          onClick={() => onSelect(post.id)}
        />
      ))}
    </div>
  );
}
