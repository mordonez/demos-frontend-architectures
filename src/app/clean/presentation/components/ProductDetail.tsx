"use client";

// PRESENTATION LAYER — Component
// Detail panel. Receives ProductDetailVM and an onBack callback.
// Knows nothing about domain entities or use cases.

import { ProductDetailVM } from "../viewmodels/ProductCardVM";

export function ProductDetail({
  vm,
  onBack,
}: {
  vm: ProductDetailVM | null;
  onBack?: () => void;
}) {
  if (!vm) {
    return (
      <div
        style={{
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#4b5563",
          fontFamily: "var(--font-mono)",
          fontSize: "0.8rem",
          flexDirection: "column",
          gap: "0.5rem",
        }}
      >
        <span style={{ fontSize: "2rem" }}>👈</span>
        <span>Select a product to see details</span>
      </div>
    );
  }

  return (
    <div style={{ padding: "0.25rem 0" }}>
      {onBack && (
        <button
          onClick={onBack}
          style={{
            background: "transparent",
            border: "none",
            color: "#6b7280",
            fontFamily: "var(--font-mono)",
            fontSize: "0.72rem",
            cursor: "pointer",
            padding: "0 0 0.75rem 0",
            display: "block",
          }}
        >
          ← Back
        </button>
      )}
      <div style={{ fontSize: "3rem", marginBottom: "0.75rem" }}>{vm.emoji}</div>
      <h3
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "1rem",
          fontWeight: 700,
          color: "#e2e8f0",
          margin: "0 0 0.25rem 0",
        }}
      >
        {vm.displayName}
      </h3>
      <div
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "1.4rem",
          fontWeight: 700,
          color: "#eab308",
          marginBottom: "0.75rem",
        }}
      >
        {vm.displayPrice}
      </div>
      <div style={{ display: "flex", gap: "0.5rem", marginBottom: "0.75rem", flexWrap: "wrap" }}>
        <span
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.68rem",
            color: vm.categoryColor,
            background: `${vm.categoryColor}18`,
            border: `1px solid ${vm.categoryColor}44`,
            borderRadius: "4px",
            padding: "0.2rem 0.5rem",
          }}
        >
          {vm.categoryBadge}
        </span>
        <span
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.68rem",
            color: vm.inStock ? "#22c55e" : "#ef4444",
            background: vm.inStock ? "rgba(34,197,94,0.08)" : "rgba(239,68,68,0.08)",
            border: `1px solid ${vm.inStock ? "#22c55e44" : "#ef444444"}`,
            borderRadius: "4px",
            padding: "0.2rem 0.5rem",
          }}
        >
          {vm.stockLabel}
        </span>
      </div>
      <div
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "0.78rem",
          color: "#eab308",
          marginBottom: "0.75rem",
        }}
      >
        {vm.ratingStars}{" "}
        <span style={{ color: "#9ca3af" }}>{vm.ratingNum} / 5.0</span>
      </div>
      <p
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "0.78rem",
          color: "#94a3b8",
          lineHeight: 1.65,
          margin: 0,
        }}
      >
        {vm.fullDescription}
      </p>

      {/* Layer trace — shows how this data flowed through the layers */}
      <div
        style={{
          marginTop: "1.25rem",
          padding: "0.75rem",
          background: "rgba(234,179,8,0.05)",
          border: "1px solid rgba(234,179,8,0.15)",
          borderRadius: "6px",
        }}
      >
        <div
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.62rem",
            color: "#eab308",
            letterSpacing: "0.1em",
            marginBottom: "0.5rem",
          }}
        >
          DATA FLOW TRACE
        </div>
        {[
          { layer: "Domain", detail: `Product entity (id: ${vm.id})`, color: "#eab308" },
          { layer: "Use Case", detail: "GetProductDetailsUseCase.execute()", color: "#22c55e" },
          { layer: "Presenter", detail: "ProductPresenter.toDetailVM()", color: "#3b82f6" },
          { layer: "View", detail: "ProductDetail({ vm })", color: "#9ca3af" },
        ].map((step, i) => (
          <div
            key={i}
            style={{ display: "flex", gap: "0.5rem", marginBottom: "0.25rem", alignItems: "flex-start" }}
          >
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.65rem",
                color: step.color,
                minWidth: "70px",
                flexShrink: 0,
              }}
            >
              {step.layer}
            </span>
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.65rem",
                color: "#4b5563",
              }}
            >
              → {step.detail}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
