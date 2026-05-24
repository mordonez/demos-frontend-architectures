"use client";

import { useState } from "react";
import DemoNav from "@/components/DemoNav";
import { ProductGrid } from "./ui/ProductGrid";
import { CartPanel } from "./ui/CartPanel";
import { ActionLog } from "./ui/ActionLog";

// ═══════════════════════════════════════════════════════════════
//  DATA FLOW DIAGRAM
// ═══════════════════════════════════════════════════════════════

function DataFlowDiagram() {
  const nodes = [
    {
      label: "View",
      sublabel: "React Components",
      color: "#60a5fa",
      icon: "🖥️",
    },
    {
      label: "Action Creator",
      sublabel: "addToCart(), checkout()…",
      color: "#4ade80",
      icon: "⚡",
    },
    {
      label: "Dispatcher",
      sublabel: "store.dispatch(action)",
      color: "#fbbf24",
      icon: "📡",
    },
    {
      label: "Reducer",
      sublabel: "(state, action) => state",
      color: "#f87171",
      icon: "⚙️",
    },
    {
      label: "Store",
      sublabel: "Single source of truth",
      color: "#c084fc",
      icon: "🗄️",
    },
  ];

  return (
    <div
      style={{
        background: "#13131f",
        border: "1px solid #252535",
        borderRadius: 12,
        padding: "24px",
      }}
    >
      <div
        style={{
          color: "#e2e8f0",
          fontWeight: 700,
          fontSize: 14,
          marginBottom: 20,
          textAlign: "center",
        }}
      >
        Unidirectional Data Flow
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexWrap: "wrap",
          gap: 0,
        }}
      >
        {nodes.map((node, i) => (
          <div
            key={node.label}
            style={{
              display: "flex",
              alignItems: "center",
            }}
          >
            <div
              style={{
                background: node.color + "15",
                border: `1px solid ${node.color}55`,
                borderRadius: 10,
                padding: "12px 16px",
                textAlign: "center",
                minWidth: 120,
              }}
            >
              <div style={{ fontSize: 22, marginBottom: 4 }}>{node.icon}</div>
              <div
                style={{
                  color: node.color,
                  fontWeight: 700,
                  fontSize: 12,
                  marginBottom: 3,
                }}
              >
                {node.label}
              </div>
              <div
                style={{
                  color: "#64748b",
                  fontSize: 10,
                  fontFamily: "monospace",
                }}
              >
                {node.sublabel}
              </div>
            </div>
            {i < nodes.length - 1 && (
              <div
                style={{
                  color: "#334155",
                  fontSize: 18,
                  padding: "0 4px",
                  fontWeight: 700,
                }}
              >
                →
              </div>
            )}
          </div>
        ))}
        {/* Loop arrow back */}
        <div
          style={{
            color: "#334155",
            fontSize: 18,
            padding: "0 4px",
            fontWeight: 700,
          }}
        >
          ↩
        </div>
      </div>
      <div
        style={{
          textAlign: "center",
          color: "#475569",
          fontSize: 12,
          marginTop: 14,
          fontStyle: "italic",
        }}
      >
        Data flows in one direction only — no two-way bindings, no shared mutable state
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
//  ZUSTAND EQUIVALENT TAB
// ═══════════════════════════════════════════════════════════════

const ZUSTAND_CODE = `import { create } from 'zustand';

interface CartStore {
  cart: CartItem[];
  couponCode: string | null;
  discount: number;

  addToCart: (product: Product, qty?: number) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, qty: number) => void;
  applyCoupon: (code: string) => void;
  checkout: () => void;
}

const COUPONS = {
  SAVE10: 0.10,
  SAVE20: 0.20,
};

export const useCartStore = create<CartStore>((set, get) => ({
  cart: [],
  couponCode: null,
  discount: 0,

  addToCart: (product, qty = 1) =>
    set(state => {
      const existing = state.cart.find(i => i.product.id === product.id);
      if (existing) {
        return {
          cart: state.cart.map(i =>
            i.product.id === product.id
              ? { ...i, quantity: i.quantity + qty }
              : i
          )
        };
      }
      return { cart: [...state.cart, { product, quantity: qty }] };
    }),

  removeFromCart: (id) =>
    set(state => ({
      cart: state.cart.filter(i => i.product.id !== id)
    })),

  updateQuantity: (id, qty) =>
    set(state => ({
      cart: qty <= 0
        ? state.cart.filter(i => i.product.id !== id)
        : state.cart.map(i =>
            i.product.id === id ? { ...i, quantity: qty } : i
          )
    })),

  applyCoupon: (code) => {
    const discount = COUPONS[code.toUpperCase()] ?? 0;
    if (discount) set({ couponCode: code, discount });
  },

  checkout: () => {
    const { cart } = get();
    if (cart.length === 0) return;
    // ... process order
    set({ cart: [], couponCode: null, discount: 0 });
  },
}));

// Usage in component — no Provider needed:
function AddToCartButton({ product }) {
  const addToCart = useCartStore(s => s.addToCart);
  return (
    <button onClick={() => addToCart(product)}>
      Add to Cart
    </button>
  );
}`;

function ZustandTab() {
  return (
    <div>
      <div
        style={{
          background: "#13131f",
          border: "1px solid #252535",
          borderRadius: 12,
          padding: "20px",
          marginBottom: 16,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            marginBottom: 14,
            flexWrap: "wrap",
            gap: 10,
          }}
        >
          <div>
            <div
              style={{
                color: "#e2e8f0",
                fontWeight: 700,
                fontSize: 14,
                marginBottom: 4,
              }}
            >
              Equivalent Zustand Implementation
            </div>
            <div style={{ color: "#64748b", fontSize: 12 }}>
              Same pattern, less ceremony — Zustand collapses the boilerplate
            </div>
          </div>
          <span
            style={{
              background: "#8b5cf622",
              color: "#a78bfa",
              border: "1px solid #8b5cf644",
              borderRadius: 6,
              padding: "4px 10px",
              fontSize: 11,
              fontWeight: 700,
            }}
          >
            npm install zustand
          </span>
        </div>
        <pre
          style={{
            background: "#0a0a12",
            border: "1px solid #1e2535",
            borderRadius: 8,
            padding: "16px",
            fontSize: 11,
            color: "#7dd3fc",
            overflowX: "auto",
            margin: 0,
            fontFamily: "monospace",
            lineHeight: 1.6,
            maxHeight: 400,
            overflowY: "auto",
          }}
        >
          {ZUSTAND_CODE}
        </pre>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 12,
        }}
      >
        {[
          {
            title: "Redux / Flux (from scratch)",
            pros: [
              "Explicit action types as documentation",
              "Time-travel debugging possible",
              "Predictable via pure reducer",
              "No library dependency",
            ],
            cons: [
              "Lots of boilerplate",
              "Store, reducer, actions, creators",
              "useSyncExternalStore wiring",
            ],
            color: "#c084fc",
          },
          {
            title: "Zustand",
            pros: [
              "Minimal boilerplate",
              "No Provider needed",
              "Built-in selector memoization",
              "Still uses unidirectional flow",
            ],
            cons: [
              "Less explicit about actions",
              "Mutations can be scattered",
              "Smaller community vs Redux",
            ],
            color: "#4ade80",
          },
        ].map(({ title, pros, cons, color }) => (
          <div
            key={title}
            style={{
              background: "#13131f",
              border: `1px solid ${color}33`,
              borderRadius: 10,
              padding: "14px",
            }}
          >
            <div
              style={{
                color,
                fontWeight: 700,
                fontSize: 12,
                marginBottom: 10,
              }}
            >
              {title}
            </div>
            <div style={{ marginBottom: 8 }}>
              <div
                style={{
                  color: "#4ade80",
                  fontSize: 10,
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                  marginBottom: 5,
                }}
              >
                Pros
              </div>
              {pros.map((p) => (
                <div
                  key={p}
                  style={{
                    color: "#94a3b8",
                    fontSize: 11,
                    marginBottom: 3,
                    display: "flex",
                    gap: 6,
                    alignItems: "flex-start",
                  }}
                >
                  <span style={{ color: "#4ade80", flexShrink: 0 }}>✓</span>
                  {p}
                </div>
              ))}
            </div>
            <div>
              <div
                style={{
                  color: "#f87171",
                  fontSize: 10,
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                  marginBottom: 5,
                }}
              >
                Trade-offs
              </div>
              {cons.map((c) => (
                <div
                  key={c}
                  style={{
                    color: "#94a3b8",
                    fontSize: 11,
                    marginBottom: 3,
                    display: "flex",
                    gap: 6,
                    alignItems: "flex-start",
                  }}
                >
                  <span style={{ color: "#f87171", flexShrink: 0 }}>−</span>
                  {c}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
//  PAGE
// ═══════════════════════════════════════════════════════════════

export default function FluxReduxPage() {
  const [bottomTab, setBottomTab] = useState<"diagram" | "zustand">("diagram");

  return (
    <div style={{ background: "#0d0d16", minHeight: "100vh" }}>
      <DemoNav
        title="Flux / Redux"
        subtitle="Unidirectional Data Flow — E-commerce Cart"
      />

      <div style={{ maxWidth: 1400, margin: "0 auto", padding: "28px 24px" }}>
        {/* Three-column main layout */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 300px 340px",
            gap: 20,
            marginBottom: 28,
            alignItems: "start",
          }}
        >
          {/* LEFT — Product grid */}
          <div>
            <div
              style={{
                color: "#e2e8f0",
                fontWeight: 800,
                fontSize: 18,
                marginBottom: 6,
              }}
            >
              Dev Store
            </div>
            <div
              style={{
                color: "#64748b",
                fontSize: 12,
                marginBottom: 20,
              }}
            >
              8 products · Actions dispatched to store via action creators
            </div>
            <ProductGrid />
          </div>

          {/* MIDDLE — Cart */}
          <div style={{ position: "sticky", top: 80 }}>
            <CartPanel />
          </div>

          {/* RIGHT — Action log */}
          <div
            style={{
              position: "sticky",
              top: 80,
              height: "calc(100vh - 120px)",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <div
              style={{
                color: "#e2e8f0",
                fontWeight: 700,
                fontSize: 13,
                marginBottom: 10,
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              <span
                style={{
                  background: "#4ade8022",
                  border: "1px solid #4ade8044",
                  borderRadius: 5,
                  padding: "2px 8px",
                  color: "#4ade80",
                  fontSize: 10,
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                }}
              >
                Live
              </span>
              Redux DevTools
            </div>
            <div style={{ flex: 1, minHeight: 0 }}>
              <ActionLog />
            </div>
          </div>
        </div>

        {/* Bottom section: tabs */}
        <div>
          <div
            style={{
              display: "flex",
              gap: 4,
              marginBottom: 16,
            }}
          >
            {(
              [
                { key: "diagram", label: "Data Flow Diagram" },
                { key: "zustand", label: "Zustand Equivalent" },
              ] as const
            ).map(({ key, label }) => (
              <button
                key={key}
                onClick={() => setBottomTab(key)}
                style={{
                  background:
                    bottomTab === key ? "#8b5cf6" : "#13131f",
                  border: `1px solid ${
                    bottomTab === key ? "#8b5cf6" : "#252535"
                  }`,
                  borderRadius: 7,
                  color: bottomTab === key ? "#fff" : "#94a3b8",
                  padding: "8px 16px",
                  fontSize: 13,
                  fontWeight: 600,
                  cursor: "pointer",
                  transition: "all 0.15s",
                }}
              >
                {label}
              </button>
            ))}
          </div>

          {bottomTab === "diagram" ? <DataFlowDiagram /> : <ZustandTab />}
        </div>

        {/* Key insight */}
        <div
          style={{
            marginTop: 20,
            background: "#0f0a1e",
            border: "1px solid #8b5cf644",
            borderRadius: 12,
            padding: "20px 24px",
            display: "flex",
            gap: 16,
            alignItems: "flex-start",
          }}
        >
          <span style={{ fontSize: 28, flexShrink: 0 }}>🔄</span>
          <div>
            <div
              style={{
                color: "#8b5cf6",
                fontWeight: 700,
                fontSize: 14,
                marginBottom: 6,
              }}
            >
              Why Unidirectional Flow?
            </div>
            <p
              style={{
                color: "#cbd5e1",
                fontSize: 13,
                lineHeight: 1.7,
                margin: 0,
              }}
            >
              Facebook introduced Flux in 2014 to solve a specific MVC scaling problem: in complex apps, models update views which update other models which update other views — creating unpredictable cascades. Flux enforces that data flows in one direction only: Action → Dispatcher → Store → View. Any interaction triggers an action, which flows through the system predictably. Redux refined this with a single store and pure reducer functions, making state transitions completely deterministic and testable. The tradeoff is verbosity — but that verbosity becomes documentation in large teams.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
