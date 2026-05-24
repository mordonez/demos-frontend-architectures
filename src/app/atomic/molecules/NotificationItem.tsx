"use client";

import { Icon } from "../atoms/Icon";
import { Badge } from "../atoms/Badge";
import { Text } from "../atoms/Typography";

export interface NotificationMoleculeProps {
  icon: string;
  message: string;
  time: string;
  unread?: boolean;
  onDismiss?: () => void;
}

export function NotificationItem({ icon, message, time, unread = false, onDismiss }: NotificationMoleculeProps) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "0.6rem",
        padding: "0.6rem 0.8rem",
        background: unread ? "rgba(132,204,22,0.05)" : "transparent",
        border: `1px solid ${unread ? "rgba(132,204,22,0.2)" : "#1e1e30"}`,
        borderRadius: 8,
      }}
    >
      <Icon name={icon} size="sm" />
      <div style={{ flex: 1, minWidth: 0 }}>
        <Text variant="body">{message}</Text>
        <Text variant="caption">{time}</Text>
      </div>
      {unread && <Badge label="new" color="lime" />}
      {onDismiss && (
        <button
          onClick={onDismiss}
          style={{ background: "none", border: "none", color: "#4b5563", cursor: "pointer", padding: "0.1rem", fontSize: "0.75rem" }}
        >
          ✕
        </button>
      )}
    </div>
  );
}
