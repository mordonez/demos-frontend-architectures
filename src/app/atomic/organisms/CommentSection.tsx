"use client";

import { useState } from "react";
import { Avatar } from "../atoms/Avatar";
import { Badge } from "../atoms/Badge";
import { Button } from "../atoms/Button";
import { Heading, Text } from "../atoms/Typography";
import { FormField } from "../molecules/FormField";

export interface Comment {
  id: string;
  author: string;
  role: string;
  avatarColor: string;
  text: string;
  time: string;
}

export function CommentSection({ comments: initial }: { comments: Comment[] }) {
  const [comments, setComments] = useState<Comment[]>(initial);
  const [text, setText] = useState("");

  const submit = () => {
    if (!text.trim()) return;
    setComments((cs) => [
      ...cs,
      { id: Date.now().toString(), author: "You", role: "Viewer", avatarColor: "#84cc16", text: text.trim(), time: "just now" },
    ]);
    setText("");
  };

  return (
    <div>
      <div style={{ marginBottom: "0.75rem" }}>
        <Heading level={3}>Discussion</Heading>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", marginBottom: "1rem" }}>
        {comments.map((c) => (
          <div key={c.id} style={{ display: "flex", gap: "0.75rem" }}>
            <Avatar
              initials={c.author.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase()}
              size="sm"
              color={c.avatarColor}
            />
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.3rem" }}>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.78rem", fontWeight: 600, color: "#e2e8f0" }}>{c.author}</span>
                <Badge label={c.role} color="gray" />
                <Text variant="caption">{c.time}</Text>
              </div>
              <div
                style={{
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid #1e1e30",
                  borderRadius: 8,
                  padding: "0.6rem 0.85rem",
                }}
              >
                <Text variant="body">{c.text}</Text>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
        <FormField
          label="Add a comment"
          placeholder="Write something…"
          value={text}
          onChange={setText}
        />
        <div>
          <Button onClick={submit} disabled={!text.trim()}>Post Comment</Button>
        </div>
      </div>
    </div>
  );
}
