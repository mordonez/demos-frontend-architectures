"use client";

import { useState, useMemo } from "react";
import DemoNav from "@/components/DemoNav";

// ─────────────────────────────────────────────
// MODEL
// ─────────────────────────────────────────────

interface Product {
  id: number;
  name: string;
  price: number;
  emoji: string;
  category: string;
}

interface CartItem {
  product: Product;
  quantity: number;
}

const PRODUCTS: Product[] = [
  { id: 1, name: "Laptop Pro", price: 1299, emoji: "💻", category: "Tech" },
  { id: 2, name: "Smartphone X", price: 799, emoji: "📱", category: "Tech" },
  { id: 3, name: "Coffee Beans", price: 24, emoji: "☕", category: "Food" },
  { id: 4, name: "Mechanical Keyboard", price: 149, emoji: "⌨️", category: "Tech" },
  { id: 5, name: "Noise Cancelling Headphones", price: 349, emoji: "🎧", category: "Tech" },
  { id: 6, name: "Desk Lamp", price: 59, emoji: "🪔", category: "Home" },
];

// ─────────────────────────────────────────────
// VIEWMODEL — All reactive state + computed + commands
// ─────────────────────────────────────────────

function useShoppingCartViewModel() {
  // reactive state
  const [cart, setCart] = useState<CartItem[]>([]);

  // computed (mirrors Vue computed)
  const totalItems = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const totalPrice = useMemo(
    () => cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    [cart]
  );

  const isEmpty = useMemo(() => cart.length === 0, [cart]);

  const isInCart = useMemo(
    () => (id: number) => cart.some((item) => item.product.id === id),
    [cart]
  );

  const getQuantity = useMemo(
    () => (id: number) => cart.find((item) => item.product.id === id)?.quantity ?? 0,
    [cart]
  );

  // commands (mirrors Vue methods)
  const addToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const removeFromCart = (id: number) => {
    setCart((prev) => prev.filter((item) => item.product.id !== id));
  };

  const updateQuantity = (id: number, qty: number) => {
    if (qty <= 0) {
      removeFromCart(id);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === id ? { ...item, quantity: qty } : item
      )
    );
  };

  const clearCart = () => setCart([]);

  return {
    // state
    cart,
    // computed
    totalItems,
    totalPrice,
    isEmpty,
    isInCart,
    getQuantity,
    // commands
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
  };
}

// ─────────────────────────────────────────────
// VIEW COMPONENTS — Pure rendering via ViewModel bindings
// ─────────────────────────────────────────────

interface ProductListViewProps {
  products: Product[];
  isInCart: (id: number) => boolean;
  getQuantity: (id: number) => number;
  onAdd: (product: Product) => void;
}

function ProductListView({ products, isInCart, getQuantity, onAdd }: ProductListViewProps) {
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

interface CartViewProps {
  cart: CartItem[];
  onRemove: (id: number) => void;
  onUpdateQty: (id: number, qty: number) => void;
  onClear: () => void;
  isEmpty: boolean;
}

function CartView({ cart, onRemove, onUpdateQty, onClear, isEmpty }: CartViewProps) {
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

interface CartSummaryViewProps {
  totalItems: number;
  totalPrice: number;
  isEmpty: boolean;
}

function CartSummaryView({ totalItems, totalPrice, isEmpty }: CartSummaryViewProps) {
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
