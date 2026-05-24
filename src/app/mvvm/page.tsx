"use client";

import { useState } from "react";
import DemoNav from "@/components/DemoNav";
import { PRODUCTS } from "./model/Product";
import { useShoppingCartViewModel } from "./viewmodel/useShoppingCartViewModel";
import { ProductListView } from "./view/ProductListView";
import { CartView } from "./view/CartView";
import { CartSummaryView } from "./view/CartSummaryView";

// ─────────────────────────────────────────────
// MVVM DIAGRAM
// ─────────────────────────────────────────────

function MVVMDiagram() {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "0.75rem",
        height: "100%",
      }}
    >
      <h3
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "0.7rem",
          letterSpacing: "0.12em",
          color: "#6b7280",
          textTransform: "uppercase",
          margin: 0,
        }}
      >
        MVVM Data Flow
      </h3>

      {/* Model */}
      <div
        style={{
          background: "rgba(16,185,129,0.08)",
          border: "1px solid rgba(16,185,129,0.35)",
          borderRadius: "8px",
          padding: "0.75rem 1rem",
        }}
      >
        <div
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.68rem",
            color: "#10b981",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            marginBottom: "0.3rem",
          }}
        >
          Model
        </div>
        <div
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.75rem",
            color: "#9ca3af",
          }}
        >
          PRODUCTS[] · CartItem[]
        </div>
        <div
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.68rem",
            color: "#4b5563",
            marginTop: "0.2rem",
          }}
        >
          Pure data shapes — no UI, no logic
        </div>
      </div>

      {/* Arrow Model → ViewModel */}
      <div
        style={{
          textAlign: "center",
          fontFamily: "var(--font-mono)",
          fontSize: "0.7rem",
          color: "#4b5563",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "1px",
        }}
      >
        <span style={{ color: "#10b981", fontSize: "0.65rem" }}>reads data</span>
        <span style={{ fontSize: "1rem" }}>↓</span>
      </div>

      {/* ViewModel */}
      <div
        style={{
          background: "rgba(59,130,246,0.08)",
          border: "2px solid rgba(59,130,246,0.4)",
          borderRadius: "8px",
          padding: "0.75rem 1rem",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "-0.55rem",
            right: "0.75rem",
            background: "#13131f",
            padding: "0 0.3rem",
            fontFamily: "var(--font-mono)",
            fontSize: "0.6rem",
            color: "#3b82f6",
            border: "1px solid rgba(59,130,246,0.3)",
            borderRadius: "3px",
          }}
        >
          CORE
        </div>
        <div
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.68rem",
            color: "#3b82f6",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            marginBottom: "0.4rem",
          }}
        >
          ViewModel
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "0.3rem",
          }}
        >
          {[
            { label: "reactive state", value: "cart[]", color: "#60a5fa" },
            { label: "computed", value: "totalItems, totalPrice, isEmpty", color: "#93c5fd" },
            { label: "commands", value: "addToCart, removeFromCart…", color: "#bfdbfe" },
          ].map(({ label, value, color }) => (
            <div key={label} style={{ display: "flex", gap: "0.5rem", alignItems: "baseline" }}>
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.62rem",
                  color: "#4b5563",
                  minWidth: "80px",
                  textTransform: "uppercase",
                  letterSpacing: "0.06em",
                }}
              >
                {label}
              </span>
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.7rem",
                  color,
                }}
              >
                {value}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Two-way binding arrow */}
      <div
        style={{
          textAlign: "center",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "1px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
            fontFamily: "var(--font-mono)",
            fontSize: "0.65rem",
          }}
        >
          <span style={{ color: "#3b82f6" }}>binds state ↓</span>
          <span
            style={{
              background: "rgba(59,130,246,0.15)",
              border: "1px solid rgba(59,130,246,0.3)",
              borderRadius: "3px",
              padding: "0.1rem 0.35rem",
              color: "#60a5fa",
              fontSize: "0.6rem",
              letterSpacing: "0.05em",
            }}
          >
            2-WAY BINDING
          </span>
          <span style={{ color: "#3b82f6" }}>↑ triggers commands</span>
        </div>
        <div style={{ fontSize: "1rem", color: "#3b82f6" }}>↕</div>
      </div>

      {/* View */}
      <div
        style={{
          background: "rgba(168,85,247,0.08)",
          border: "1px solid rgba(168,85,247,0.35)",
          borderRadius: "8px",
          padding: "0.75rem 1rem",
        }}
      >
        <div
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.68rem",
            color: "#a855f7",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            marginBottom: "0.3rem",
          }}
        >
          View
        </div>
        <div
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.72rem",
            color: "#9ca3af",
          }}
        >
          ProductListView · CartView · CartSummaryView
        </div>
        <div
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.65rem",
            color: "#4b5563",
            marginTop: "0.2rem",
          }}
        >
          Reads ViewModel state · Fires ViewModel commands
        </div>
      </div>

      {/* Key Insight */}
      <div
        style={{
          background: "rgba(59,130,246,0.06)",
          border: "1px solid rgba(59,130,246,0.2)",
          borderRadius: "8px",
          padding: "0.7rem",
          marginTop: "auto",
        }}
      >
        <div
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.65rem",
            color: "#3b82f6",
            letterSpacing: "0.08em",
            marginBottom: "0.35rem",
          }}
        >
          KEY INSIGHT
        </div>
        <div
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.72rem",
            color: "#9ca3af",
            lineHeight: 1.6,
          }}
        >
          Unlike MVC, the <span style={{ color: "#3b82f6" }}>ViewModel</span> has
          no reference to the View. The View{" "}
          <em style={{ color: "#a855f7" }}>observes</em> the ViewModel via
          bindings (React: props / Vue: reactivity).
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// CODE COMPARISON (Vue vs React)
// ─────────────────────────────────────────────

const VUE_CODE = `<!-- Vue 3 Composition API — MVVM -->
<script setup lang="ts">
import { ref, computed } from 'vue'

// ViewModel (reactive state)
const cart = ref<CartItem[]>([])

// computed — auto-updates when cart changes
const totalItems = computed(() =>
  cart.value.reduce((s, i) => s + i.quantity, 0)
)
const totalPrice = computed(() =>
  cart.value.reduce((s, i) => s + i.product.price * i.quantity, 0)
)
const isEmpty = computed(() => cart.value.length === 0)

// commands
function addToCart(product: Product) {
  const existing = cart.value.find(i => i.product.id === product.id)
  if (existing) existing.quantity++
  else cart.value.push({ product, quantity: 1 })
}
</script>

<template>
  <!-- v-model = two-way binding (View ↔ ViewModel) -->
  <ProductList :products="PRODUCTS" @add="addToCart" />
  <CartView :cart="cart" :total="totalPrice" />
  <span>{{ totalItems }} items — \${{ totalPrice }}</span>
</template>`;

const REACT_CODE = `// React MVVM — same pattern, different syntax
"use client"
import { useState, useMemo } from "react"

// ViewModel hook (replaces Vue's <script setup>)
function useShoppingCartViewModel() {
  // useState = Vue's ref()
  const [cart, setCart] = useState<CartItem[]>([])

  // useMemo = Vue's computed()
  const totalItems = useMemo(
    () => cart.reduce((s, i) => s + i.quantity, 0),
    [cart]  // dependency array = Vue's auto-tracking
  )
  const totalPrice = useMemo(
    () => cart.reduce((s, i) => s + i.product.price * i.quantity, 0),
    [cart]
  )
  const isEmpty = useMemo(() => cart.length === 0, [cart])

  // commands = Vue's methods
  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(i => i.product.id === product.id)
      if (existing)
        return prev.map(i => i.product.id === product.id
          ? { ...i, quantity: i.quantity + 1 } : i)
      return [...prev, { product, quantity: 1 }]
    })
  }

  return { cart, totalItems, totalPrice, isEmpty, addToCart }
}

// View — binds to ViewModel (React props = Vue template bindings)
export default function Page() {
  const vm = useShoppingCartViewModel()
  return (
    <>
      <ProductListView products={PRODUCTS} onAdd={vm.addToCart} />
      <CartView cart={vm.cart} total={vm.totalPrice} />
    </>
  )
}`;

function CodeComparison() {
  const [active, setActive] = useState<"vue" | "react">("vue");
  const code = active === "vue" ? VUE_CODE : REACT_CODE;
  const color = "#3b82f6";

  return (
    <div>
      {/* Toggle */}
      <div style={{ display: "flex", gap: "0.5rem", marginBottom: "0" }}>
        {(["vue", "react"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActive(tab)}
            style={{
              background: active === tab ? "#13131f" : "transparent",
              border: `1px solid ${active === tab ? color : "#252535"}`,
              borderBottom: active === tab ? "1px solid #13131f" : "1px solid #252535",
              borderRadius: "6px 6px 0 0",
              padding: "0.4rem 1.2rem",
              color: active === tab ? color : "#4b5563",
              cursor: "pointer",
              fontFamily: "var(--font-mono)",
              fontSize: "0.78rem",
              fontWeight: active === tab ? 600 : 400,
              transition: "all 0.15s",
              position: "relative",
              zIndex: active === tab ? 1 : 0,
              marginBottom: "-1px",
            }}
          >
            {tab === "vue" ? "Vue 3 (native MVVM)" : "React MVVM (this page)"}
          </button>
        ))}
      </div>

      <div
        style={{
          background: "#13131f",
          border: "1px solid #252535",
          borderRadius: "0 6px 6px 6px",
          padding: "1.25rem",
          overflowX: "auto",
        }}
      >
        <pre
          style={{
            margin: 0,
            fontFamily: "var(--font-mono)",
            fontSize: "0.76rem",
            lineHeight: 1.65,
            color: "#e2e8f0",
            whiteSpace: "pre",
          }}
        >
          {code.split("\n").map((line, i) => {
            if (line.trimStart().startsWith("//") || line.trimStart().startsWith("<!--")) {
              return (
                <span key={i} style={{ color: "#4b5563" }}>
                  {line}
                  {"\n"}
                </span>
              );
            }
            const colored = line
              .replace(
                /\b(const|let|function|import|from|return|if|else|ref|computed|export|default)\b/g,
                (m) => `\x00kw:${m}\x00`
              )
              .replace(
                /\b(useState|useMemo|useCallback)\b/g,
                (m) => `\x00hook:${m}\x00`
              )
              .replace(
                /\b(CartItem|Product|ProductList|CartView|ProductListView)\b/g,
                (m) => `\x00type:${m}\x00`
              );
            const parts = colored.split("\x00");
            return (
              <span key={i}>
                {parts.map((part, j) => {
                  if (part.startsWith("kw:"))
                    return <span key={j} style={{ color: "#a78bfa" }}>{part.slice(3)}</span>;
                  if (part.startsWith("hook:"))
                    return <span key={j} style={{ color: "#38bdf8" }}>{part.slice(5)}</span>;
                  if (part.startsWith("type:"))
                    return <span key={j} style={{ color: "#10b981" }}>{part.slice(5)}</span>;
                  return <span key={j}>{part}</span>;
                })}
                {"\n"}
              </span>
            );
          })}
        </pre>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// PAGE
// ─────────────────────────────────────────────

export default function MVVMPage() {
  const vm = useShoppingCartViewModel();

  return (
    <div style={{ minHeight: "100vh", background: "#0d0d16", color: "#e2e8f0" }}>
      <DemoNav title="MVVM" subtitle="Model-View-ViewModel — Shopping Cart" />

      <main style={{ maxWidth: "1280px", margin: "0 auto", padding: "2rem 1.5rem" }}>

        {/* Top split: Interactive demo (60%) + Diagram (40%) */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "3fr 2fr",
            gap: "1.5rem",
            marginBottom: "2rem",
            alignItems: "start",
          }}
        >
          {/* LEFT — Product grid + cart panel */}
          <div
            style={{
              background: "#13131f",
              border: "1px solid #252535",
              borderRadius: "12px",
              padding: "1.5rem",
            }}
          >
            {/* Header */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: "1.25rem",
              }}
            >
              <h2
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.95rem",
                  fontWeight: 600,
                  color: "#e2e8f0",
                  margin: 0,
                }}
              >
                Shopping Cart
              </h2>
              <div style={{ display: "flex", gap: "0.4rem", alignItems: "center" }}>
                {[
                  { label: "Model", color: "#10b981" },
                  { label: "ViewModel", color: "#3b82f6" },
                  { label: "View", color: "#a855f7" },
                ].map(({ label, color }) => (
                  <span
                    key={label}
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.62rem",
                      color,
                      background: `${color}14`,
                      border: `1px solid ${color}44`,
                      borderRadius: "4px",
                      padding: "0.15rem 0.45rem",
                    }}
                  >
                    {label}
                  </span>
                ))}
              </div>
            </div>

            {/* Split: products + cart side-by-side */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
              {/* Products — VIEW: ProductListView */}
              <div>
                <div
                  style={{
                    border: "1px dashed rgba(168,85,247,0.3)",
                    borderRadius: "8px",
                    padding: "0.75rem",
                    position: "relative",
                  }}
                >
                  <span
                    style={{
                      position: "absolute",
                      top: "-0.55rem",
                      left: "0.75rem",
                      background: "#13131f",
                      padding: "0 0.3rem",
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.6rem",
                      color: "#a855f7",
                      letterSpacing: "0.06em",
                    }}
                  >
                    VIEW: ProductListView
                  </span>
                  <ProductListView
                    products={PRODUCTS}
                    isInCart={vm.isInCart}
                    getQuantity={vm.getQuantity}
                    onAdd={vm.addToCart}
                  />
                </div>
              </div>

              {/* Cart + Summary — VIEW: CartView + CartSummaryView */}
              <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
                <div
                  style={{
                    border: "1px dashed rgba(168,85,247,0.3)",
                    borderRadius: "8px 8px 0 0",
                    borderBottom: "none",
                    padding: "0.75rem",
                    position: "relative",
                    flex: 1,
                  }}
                >
                  <span
                    style={{
                      position: "absolute",
                      top: "-0.55rem",
                      left: "0.75rem",
                      background: "#13131f",
                      padding: "0 0.3rem",
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.6rem",
                      color: "#a855f7",
                      letterSpacing: "0.06em",
                    }}
                  >
                    VIEW: CartView
                  </span>
                  <CartView
                    cart={vm.cart}
                    onRemove={vm.removeFromCart}
                    onUpdateQty={vm.updateQuantity}
                    onClear={vm.clearCart}
                    isEmpty={vm.isEmpty}
                  />
                </div>
                <div
                  style={{
                    border: "1px dashed rgba(168,85,247,0.3)",
                    borderTop: "1px solid #252535",
                    borderRadius: "0 0 8px 8px",
                    padding: "0.75rem",
                    position: "relative",
                  }}
                >
                  <span
                    style={{
                      position: "absolute",
                      top: "-0.55rem",
                      left: "0.75rem",
                      background: "#13131f",
                      padding: "0 0.3rem",
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.6rem",
                      color: "#a855f7",
                      letterSpacing: "0.06em",
                    }}
                  >
                    VIEW: CartSummaryView
                  </span>
                  <CartSummaryView
                    totalItems={vm.totalItems}
                    totalPrice={vm.totalPrice}
                    isEmpty={vm.isEmpty}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT — MVVM Diagram */}
          <div
            style={{
              background: "#13131f",
              border: "1px solid #252535",
              borderRadius: "12px",
              padding: "1.5rem",
            }}
          >
            <MVVMDiagram />
          </div>
        </div>

        {/* Bottom — Code comparison */}
        <div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.75rem",
              marginBottom: "1rem",
            }}
          >
            <h3
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.7rem",
                letterSpacing: "0.12em",
                color: "#6b7280",
                textTransform: "uppercase",
                margin: 0,
              }}
            >
              Vue vs React MVVM
            </h3>
            <div style={{ height: "1px", flex: 1, background: "#252535" }} />
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.65rem",
                color: "#3b82f6",
                background: "rgba(59,130,246,0.1)",
                border: "1px solid rgba(59,130,246,0.3)",
                borderRadius: "4px",
                padding: "0.15rem 0.5rem",
              }}
            >
              same pattern · different syntax
            </span>
          </div>
          <CodeComparison />
        </div>
      </main>
    </div>
  );
}
