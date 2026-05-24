"use client";

import { CartItem } from "../model/Product";

// ─────────────────────────────────────────────
// VIEW — CartView (pure display, no business logic)
// ─────────────────────────────────────────────

export interface CartViewProps {
  cart: CartItem[];
  onRemove: (id: number) => void;
  onUpdateQty: (id: number, qty: number) => void;
  onClear: () => void;
  isEmpty: boolean;
}

export function CartView({ cart, onRemove, onUpdateQty, onClear, isEmpty }: CartViewProps) {
  if (isEmpty) {
    return (
      <div
        style={{
          textAlign: "center",
          padding: "2rem 1rem",
          color: "#4b5563",
          fontFamily: "var(--font-mono)",
          fontSize: "0.8rem",
        }}
      >
        <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>🛒</div>
        Cart is empty
      </div>
    );
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
      {cart.map((item) => (
        <div
          key={item.product.id}
          style={{
            background: "#0d0d16",
            border: "1px solid #252535",
            borderRadius: "6px",
            padding: "0.6rem 0.75rem",
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
          }}
        >
          <span style={{ fontSize: "1.1rem", flexShrink: 0 }}>{item.product.emoji}</span>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.75rem",
                color: "#e2e8f0",
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              {item.product.name}
            </div>
            <div
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.68rem",
                color: "#3b82f6",
              }}
            >
              ${(item.product.price * item.quantity).toLocaleString()}
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "0.3rem" }}>
            <button
              onClick={() => onUpdateQty(item.product.id, item.quantity - 1)}
              style={{
                background: "#252535",
                border: "none",
                borderRadius: "3px",
                width: "20px",
                height: "20px",
                color: "#9ca3af",
                cursor: "pointer",
                fontSize: "0.8rem",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              −
            </button>
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.78rem",
                color: "#e2e8f0",
                minWidth: "16px",
                textAlign: "center",
              }}
            >
              {item.quantity}
            </span>
            <button
              onClick={() => onUpdateQty(item.product.id, item.quantity + 1)}
              style={{
                background: "#252535",
                border: "none",
                borderRadius: "3px",
                width: "20px",
                height: "20px",
                color: "#9ca3af",
                cursor: "pointer",
                fontSize: "0.8rem",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              +
            </button>
          </div>
          <button
            onClick={() => onRemove(item.product.id)}
            style={{
              background: "transparent",
              border: "none",
              color: "#4b5563",
              cursor: "pointer",
              fontSize: "0.78rem",
              padding: "0 0.1rem",
              flexShrink: 0,
              transition: "color 0.15s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#ef4444")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#4b5563")}
          >
            ✕
          </button>
        </div>
      ))}
      <button
        onClick={onClear}
        style={{
          marginTop: "0.25rem",
          background: "transparent",
          border: "1px solid #252535",
          borderRadius: "5px",
          padding: "0.35rem",
          color: "#4b5563",
          cursor: "pointer",
          fontFamily: "var(--font-mono)",
          fontSize: "0.7rem",
          transition: "all 0.15s",
          width: "100%",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.borderColor = "#ef4444";
          e.currentTarget.style.color = "#ef4444";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.borderColor = "#252535";
          e.currentTarget.style.color = "#4b5563";
        }}
      >
        Clear Cart
      </button>
    </div>
  );
}
