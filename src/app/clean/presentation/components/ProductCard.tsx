"use client";

// PRESENTATION LAYER — Component
// Pure display component. Receives ProductCardVM only.
// Knows nothing about domain entities or use cases.

import { ProductCardVM } from "../viewmodels/ProductCardVM";

export function ProductCard({
  vm,
  selected,
  onClick,
}: {
  vm: ProductCardVM;
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      style={{
        width: "100%",
        textAlign: "left",
        background: selected ? "rgba(234,179,8,0.08)" : "#0d0d16",
        border: `1px solid ${selected ? "#eab308" : "#252535"}`,
        borderRadius: "8px",
        padding: "0.75rem",
        cursor: "pointer",
        transition: "all 0.15s",
        display: "flex",
        gap: "0.75rem",
        alignItems: "flex-start",
      }}
      onMouseEnter={(e) => {
        if (!selected) e.currentTarget.style.borderColor = "#3a3a52";
      }}
      onMouseLeave={(e) => {
        if (!selected) e.currentTarget.style.borderColor = "#252535";
      }}
    >
      <span style={{ fontSize: "1.6rem", lineHeight: 1, flexShrink: 0 }}>{vm.emoji}</span>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            gap: "0.5rem",
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.82rem",
              fontWeight: 600,
              color: "#e2e8f0",
              display: "block",
            }}
          >
            {vm.displayName}
          </span>
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.85rem",
              fontWeight: 700,
              color: "#eab308",
              whiteSpace: "nowrap",
              flexShrink: 0,
            }}
          >
            {vm.displayPrice}
          </span>
        </div>
        <div
          style={{
            display: "flex",
            gap: "0.4rem",
            alignItems: "center",
            marginTop: "0.3rem",
            flexWrap: "wrap",
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.65rem",
              color: vm.categoryColor,
              background: `${vm.categoryColor}18`,
              border: `1px solid ${vm.categoryColor}44`,
              borderRadius: "3px",
              padding: "0.1rem 0.4rem",
            }}
          >
            {vm.categoryBadge}
          </span>
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.65rem",
              color: vm.inStock ? "#22c55e" : "#6b7280",
            }}
          >
            {vm.stockLabel}
          </span>
        </div>
        <div
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.7rem",
            color: "#eab30888",
            marginTop: "0.25rem",
          }}
        >
          {vm.ratingStars}{" "}
          <span style={{ color: "#6b7280" }}>{vm.ratingNum}</span>
        </div>
      </div>
    </button>
  );
}
