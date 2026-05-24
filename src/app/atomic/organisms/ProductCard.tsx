"use client";

import { Avatar } from "../atoms/Avatar";
import { Badge, BadgeColor } from "../atoms/Badge";
import { Button } from "../atoms/Button";
import { Heading, Text } from "../atoms/Typography";
import { StatCard } from "../molecules/StatCard";

export interface Product {
  id: string;
  name: string;
  description: string;
  category: string;
  rating: string;
  users: string;
  status: "active" | "beta" | "deprecated";
}

export function ProductCard({ product }: { product: Product }) {
  const statusColor: Record<string, BadgeColor> = { active: "green", beta: "yellow", deprecated: "red" };
  const initials = product.name.split(" ").map((w: string) => w[0]).join("").slice(0, 2).toUpperCase();
  return (
    <div
      style={{
        background: "#0d0d16",
        border: "1px solid #252535",
        borderRadius: 10,
        padding: "1.25rem",
        display: "flex",
        flexDirection: "column",
        gap: "0.75rem",
      }}
    >
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "0.5rem" }}>
        <Avatar initials={initials} size="md" color="#84cc16" />
        <Badge label={product.status} color={statusColor[product.status]} />
      </div>
      <div>
        <Heading level={3}>{product.name}</Heading>
        <div style={{ marginTop: "0.25rem" }}>
          <Text variant="body">{product.description}</Text>
        </div>
      </div>
      <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
        <Badge label={product.category} color="lime" />
      </div>
      <div style={{ display: "flex", gap: "1rem" }}>
        <StatCard icon="star" value={product.rating} label="Rating" trendUp />
        <StatCard icon="user" value={product.users} label="Users" trendUp trend="12%" />
      </div>
      <div style={{ display: "flex", gap: "0.5rem" }}>
        <Button size="sm">View Details</Button>
        <Button variant="ghost" size="sm">Share</Button>
      </div>
    </div>
  );
}
