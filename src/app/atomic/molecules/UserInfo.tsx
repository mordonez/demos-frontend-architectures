"use client";

import { Avatar } from "../atoms/Avatar";
import { Badge } from "../atoms/Badge";
import { Text } from "../atoms/Typography";

export interface UserInfoMoleculeProps {
  name: string;
  role: string;
  status?: "online" | "away" | "offline";
  avatarColor?: string;
}

export function UserInfo({ name, role, status = "online", avatarColor = "#84cc16" }: UserInfoMoleculeProps) {
  const statusColors = { online: "#4ade80", away: "#fbbf24", offline: "#6b7280" };
  const initials = name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
      <div style={{ position: "relative" }}>
        <Avatar initials={initials} size="md" color={avatarColor} />
        <div
          style={{
            position: "absolute",
            bottom: 1,
            right: 1,
            width: 8,
            height: 8,
            borderRadius: "50%",
            background: statusColors[status],
            border: "2px solid #13131f",
          }}
        />
      </div>
      <div>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.85rem", fontWeight: 600, color: "#e2e8f0" }}>{name}</div>
        <div style={{ display: "flex", alignItems: "center", gap: "0.35rem", marginTop: "0.1rem" }}>
          <Text variant="caption">{role}</Text>
          <Badge label={status} color={status === "online" ? "green" : status === "away" ? "yellow" : "gray"} />
        </div>
      </div>
    </div>
  );
}
