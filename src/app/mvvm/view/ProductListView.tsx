"use client";

import { Product } from "../model/Product";

// ─────────────────────────────────────────────
// VIEW — ProductListView (pure display, no business logic)
// ─────────────────────────────────────────────

export interface ProductListViewProps {
  products: Product[];
  isInCart: (id: number) => boolean;
  getQuantity: (id: number) => number;
  onAdd: (product: Product) => void;
}

export function ProductListView({ products, isInCart, getQuantity, onAdd }: ProductListViewProps) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(2, 1fr)",
        gap: "0.75rem",
      }}
    >
      {products.map((product) => {
        const inCart = isInCart(product.id);
        const qty = getQuantity(product.id);
        return (
          <div
            key={product.id}
            style={{
              background: "#0d0d16",
              border: `1px solid ${inCart ? "rgba(59,130,246,0.5)" : "#252535"}`,
              borderRadius: "8px",
              padding: "0.875rem",
              display: "flex",
              flexDirection: "column",
              gap: "0.5rem",
              transition: "border-color 0.2s",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <span style={{ fontSize: "1.5rem" }}>{product.emoji}</span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.8rem",
                    fontWeight: 600,
                    color: "#e2e8f0",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  {product.name}
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.68rem",
                    color: "#4b5563",
                  }}
                >
                  {product.category}
                </div>
              </div>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.9rem",
                  fontWeight: 700,
                  color: "#3b82f6",
                }}
              >
                ${product.price.toLocaleString()}
              </span>
              <button
                onClick={() => onAdd(product)}
                style={{
                  background: inCart ? "rgba(59,130,246,0.15)" : "rgba(59,130,246,0.9)",
                  border: `1px solid ${inCart ? "rgba(59,130,246,0.4)" : "transparent"}`,
                  borderRadius: "5px",
                  padding: "0.25rem 0.6rem",
                  color: inCart ? "#3b82f6" : "#fff",
                  cursor: "pointer",
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.72rem",
                  fontWeight: 600,
                  transition: "all 0.15s",
                }}
              >
                {inCart ? `+1 (${qty})` : "Add"}
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
