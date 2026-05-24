"use client";

// ─────────────────────────────────────────────
// VIEW — CartSummaryView (pure display, no business logic)
// ─────────────────────────────────────────────

export interface CartSummaryViewProps {
  totalItems: number;
  totalPrice: number;
  isEmpty: boolean;
}

export function CartSummaryView({ totalItems, totalPrice, isEmpty }: CartSummaryViewProps) {
  return (
    <div
      style={{
        borderTop: "1px solid #252535",
        paddingTop: "0.875rem",
        marginTop: "0.5rem",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "0.5rem",
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.75rem",
            color: "#6b7280",
          }}
        >
          {totalItems} item{totalItems !== 1 ? "s" : ""}
        </span>
        <span
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "1rem",
            fontWeight: 700,
            color: "#e2e8f0",
          }}
        >
          ${totalPrice.toLocaleString()}
        </span>
      </div>
      <button
        disabled={isEmpty}
        style={{
          width: "100%",
          background: isEmpty ? "#252535" : "#3b82f6",
          border: "none",
          borderRadius: "6px",
          padding: "0.6rem",
          color: isEmpty ? "#4b5563" : "#fff",
          cursor: isEmpty ? "not-allowed" : "pointer",
          fontFamily: "var(--font-mono)",
          fontSize: "0.8rem",
          fontWeight: 600,
          transition: "background 0.15s",
        }}
        onMouseEnter={(e) => {
          if (!isEmpty) e.currentTarget.style.background = "#2563eb";
        }}
        onMouseLeave={(e) => {
          if (!isEmpty) e.currentTarget.style.background = "#3b82f6";
        }}
      >
        {isEmpty ? "Cart is Empty" : "Checkout →"}
      </button>
    </div>
  );
}
