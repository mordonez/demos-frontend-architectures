"use client";

import { Icon } from "../atoms/Icon";
import { Heading, Text } from "../atoms/Typography";

export interface StatCardMoleculeProps {
  icon: string;
  value: string;
  label: string;
  trend?: string;
  trendUp?: boolean;
}

export function StatCard({ icon, value, label, trend, trendUp }: StatCardMoleculeProps) {
  return (
    <div
      style={{
        background: "rgba(132,204,22,0.04)",
        border: "1px solid rgba(132,204,22,0.15)",
        borderRadius: 10,
        padding: "1rem 1.25rem",
        display: "flex",
        flexDirection: "column",
        gap: "0.3rem",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <Icon name={icon} size="md" />
        {trend && (
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.7rem",
              color: trendUp ? "#4ade80" : "#f87171",
            }}
          >
            {trendUp ? "↑" : "↓"} {trend}
          </span>
        )}
      </div>
      <Heading level={2}>{value}</Heading>
      <Text variant="caption">{label}</Text>
    </div>
  );
}
