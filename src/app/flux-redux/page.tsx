"use client";

import { useState, useSyncExternalStore, useRef, useEffect } from "react";
import DemoNav from "@/components/DemoNav";

// ═══════════════════════════════════════════════════════════════
//  TYPES
// ═══════════════════════════════════════════════════════════════

interface Product {
  id: string;
  name: string;
  price: number;
  emoji: string;
  category: string;
}

interface CartItem {
  product: Product;
  quantity: number;
}

interface Order {
  id: string;
  items: CartItem[];
  total: number;
  discount: number;
  couponCode: string | null;
  completedAt: string;
}

interface AppState {
  products: Product[];
  cart: CartItem[];
  couponCode: string | null;
  discount: number;
  isCheckingOut: boolean;
  orderHistory: Order[];
}

// ═══════════════════════════════════════════════════════════════
//  ACTIONS
// ═══════════════════════════════════════════════════════════════

type Action =
  | { type: "ADD_TO_CART"; payload: { product: Product; quantity: number } }
  | { type: "REMOVE_FROM_CART"; payload: { productId: string } }
  | {
      type: "UPDATE_QUANTITY";
      payload: { productId: string; quantity: number };
    }
  | { type: "APPLY_COUPON"; payload: { code: string } }
  | { type: "REMOVE_COUPON" }
  | { type: "CHECKOUT" }
  | { type: "CLEAR_CHECKOUT" };

// ═══════════════════════════════════════════════════════════════
//  PRODUCTS (seed data)
// ═══════════════════════════════════════════════════════════════

const PRODUCTS: Product[] = [
  { id: "p1", name: "Mechanical Keyboard", price: 149, emoji: "⌨️", category: "Hardware" },
  { id: "p2", name: "4K Webcam", price: 89, emoji: "📷", category: "Hardware" },
  { id: "p3", name: "TypeScript Pro Course", price: 49, emoji: "📘", category: "Courses" },
  { id: "p4", name: "Ergonomic Mouse", price: 69, emoji: "🖱️", category: "Hardware" },
  { id: "p5", name: "System Design Book", price: 35, emoji: "📗", category: "Books" },
  { id: "p6", name: "USB-C Hub (7-port)", price: 55, emoji: "🔌", category: "Hardware" },
  { id: "p7", name: "React Patterns Course", price: 39, emoji: "⚛️", category: "Courses" },
  { id: "p8", name: "Laptop Stand", price: 42, emoji: "💻", category: "Accessories" },
];

const COUPONS: Record<string, { type: "percent" | "free_ship"; value: number; label: string }> = {
  SAVE10: { type: "percent", value: 0.10, label: "10% off" },
  SAVE20: { type: "percent", value: 0.20, label: "20% off" },
  FREESHIP: { type: "free_ship", value: 0, label: "Free shipping" },
};

// ═══════════════════════════════════════════════════════════════
//  REDUCER (pure function — the heart of Flux/Redux)
// ═══════════════════════════════════════════════════════════════

const INITIAL_STATE: AppState = {
  products: PRODUCTS,
  cart: [],
  couponCode: null,
  discount: 0,
  isCheckingOut: false,
  orderHistory: [],
};

function cartReducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case "ADD_TO_CART": {
      const { product, quantity } = action.payload;
      const existing = state.cart.find((i) => i.product.id === product.id);
      if (existing) {
        return {
          ...state,
          cart: state.cart.map((i) =>
            i.product.id === product.id
              ? { ...i, quantity: i.quantity + quantity }
              : i
          ),
        };
      }
      return { ...state, cart: [...state.cart, { product, quantity }] };
    }

    case "REMOVE_FROM_CART": {
      return {
        ...state,
        cart: state.cart.filter((i) => i.product.id !== action.payload.productId),
      };
    }

    case "UPDATE_QUANTITY": {
      const { productId, quantity } = action.payload;
      if (quantity <= 0) {
        return {
          ...state,
          cart: state.cart.filter((i) => i.product.id !== productId),
        };
      }
      return {
        ...state,
        cart: state.cart.map((i) =>
          i.product.id === productId ? { ...i, quantity } : i
        ),
      };
    }

    case "APPLY_COUPON": {
      const coupon = COUPONS[action.payload.code.toUpperCase()];
      if (!coupon) return state;
      return {
        ...state,
        couponCode: action.payload.code.toUpperCase(),
        discount: coupon.type === "percent" ? coupon.value : 0,
      };
    }

    case "REMOVE_COUPON": {
      return { ...state, couponCode: null, discount: 0 };
    }

    case "CHECKOUT": {
      if (state.cart.length === 0) return state;
      const subtotal = state.cart.reduce(
        (sum, i) => sum + i.product.price * i.quantity,
        0
      );
      const discountAmount = subtotal * state.discount;
      const order: Order = {
        id: `ORD-${Date.now().toString(36).toUpperCase()}`,
        items: state.cart,
        total: subtotal - discountAmount,
        discount: discountAmount,
        couponCode: state.couponCode,
        completedAt: new Date().toISOString(),
      };
      return {
        ...state,
        cart: [],
        couponCode: null,
        discount: 0,
        isCheckingOut: true,
        orderHistory: [...state.orderHistory, order],
      };
    }

    case "CLEAR_CHECKOUT": {
      return { ...state, isCheckingOut: false };
    }

    default:
      return state;
  }
}

// ═══════════════════════════════════════════════════════════════
//  STORE (simplified Flux/Redux store — no external library)
// ═══════════════════════════════════════════════════════════════

interface ActionLogEntry {
  id: number;
  timestamp: string;
  action: Action;
  prevState: AppState;
  nextState: AppState;
}

class Store {
  private state: AppState;
  private listeners: Array<() => void> = [];
  public actionLog: ActionLogEntry[] = [];
  private actionCounter = 0;

  constructor(initialState: AppState) {
    this.state = initialState;
  }

  dispatch(action: Action): void {
    const prevState = this.state;
    this.state = cartReducer(this.state, action);
    this.actionLog = [
      {
        id: ++this.actionCounter,
        timestamp: new Date().toLocaleTimeString("en-US", { hour12: false }),
        action,
        prevState,
        nextState: this.state,
      },
      ...this.actionLog.slice(0, 49), // keep last 50
    ];
    this.notify();
  }

  getState(): AppState {
    return this.state;
  }

  subscribe(listener: () => void): () => void {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter((l) => l !== listener);
    };
  }

  private notify(): void {
    this.listeners.forEach((l) => l());
  }
}

// Singleton store
const store = new Store(INITIAL_STATE);

// ═══════════════════════════════════════════════════════════════
//  ACTION CREATORS
// ═══════════════════════════════════════════════════════════════

const addToCart = (product: Product, quantity = 1): Action => ({
  type: "ADD_TO_CART",
  payload: { product, quantity },
});
const removeFromCart = (productId: string): Action => ({
  type: "REMOVE_FROM_CART",
  payload: { productId },
});
const updateQuantity = (productId: string, quantity: number): Action => ({
  type: "UPDATE_QUANTITY",
  payload: { productId, quantity },
});
const applyCoupon = (code: string): Action => ({
  type: "APPLY_COUPON",
  payload: { code },
});
const removeCoupon = (): Action => ({ type: "REMOVE_COUPON" });
const checkout = (): Action => ({ type: "CHECKOUT" });
const clearCheckout = (): Action => ({ type: "CLEAR_CHECKOUT" });

// ═══════════════════════════════════════════════════════════════
//  useStore — wire Store to React via useSyncExternalStore
// ═══════════════════════════════════════════════════════════════

function useStore<T>(
  storeInstance: Store,
  selector: (state: AppState) => T
): T {
  return useSyncExternalStore(
    storeInstance.subscribe.bind(storeInstance),
    () => selector(storeInstance.getState()),
    () => selector(storeInstance.getState())
  );
}

function useActionLog(): ActionLogEntry[] {
  return useSyncExternalStore(
    store.subscribe.bind(store),
    () => store.actionLog,
    () => store.actionLog
  );
}

// ═══════════════════════════════════════════════════════════════
//  UI: ProductGrid
// ═══════════════════════════════════════════════════════════════

function ProductGrid() {
  const cart = useStore(store, (s) => s.cart);

  function getCartQty(productId: string): number {
    return cart.find((i) => i.product.id === productId)?.quantity ?? 0;
  }

  const categories = [...new Set(PRODUCTS.map((p) => p.category))];

  return (
    <div>
      {categories.map((cat) => (
        <div key={cat} style={{ marginBottom: 20 }}>
          <div
            style={{
              color: "#8b5cf6",
              fontSize: 11,
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.1em",
              marginBottom: 10,
            }}
          >
            {cat}
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gap: 10,
            }}
          >
            {PRODUCTS.filter((p) => p.category === cat).map((product) => {
              const qty = getCartQty(product.id);
              return (
                <div
                  key={product.id}
                  style={{
                    background: "#13131f",
                    border: `1px solid ${qty > 0 ? "#8b5cf6" : "#252535"}`,
                    borderRadius: 10,
                    padding: "14px",
                    transition: "border-color 0.15s",
                  }}
                >
                  <div
                    style={{
                      fontSize: 28,
                      marginBottom: 6,
                      lineHeight: 1,
                    }}
                  >
                    {product.emoji}
                  </div>
                  <div
                    style={{
                      color: "#e2e8f0",
                      fontWeight: 600,
                      fontSize: 13,
                      marginBottom: 4,
                      lineHeight: 1.3,
                    }}
                  >
                    {product.name}
                  </div>
                  <div
                    style={{
                      color: "#8b5cf6",
                      fontWeight: 700,
                      fontSize: 15,
                      marginBottom: 10,
                    }}
                  >
                    ${product.price}
                  </div>
                  {qty > 0 ? (
                    <div
                      style={{ display: "flex", gap: 6, alignItems: "center" }}
                    >
                      <button
                        onClick={() =>
                          store.dispatch(
                            updateQuantity(product.id, qty - 1)
                          )
                        }
                        style={{
                          background: "#1e1e35",
                          border: "1px solid #8b5cf6",
                          borderRadius: 5,
                          color: "#8b5cf6",
                          width: 26,
                          height: 26,
                          cursor: "pointer",
                          fontSize: 14,
                          fontWeight: 700,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        −
                      </button>
                      <span
                        style={{
                          color: "#e2e8f0",
                          fontWeight: 700,
                          fontSize: 14,
                          minWidth: 20,
                          textAlign: "center",
                        }}
                      >
                        {qty}
                      </span>
                      <button
                        onClick={() =>
                          store.dispatch(
                            updateQuantity(product.id, qty + 1)
                          )
                        }
                        style={{
                          background: "#1e1e35",
                          border: "1px solid #8b5cf6",
                          borderRadius: 5,
                          color: "#8b5cf6",
                          width: 26,
                          height: 26,
                          cursor: "pointer",
                          fontSize: 14,
                          fontWeight: 700,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        +
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() =>
                        store.dispatch(addToCart(product))
                      }
                      style={{
                        background: "#8b5cf6",
                        border: "none",
                        borderRadius: 6,
                        color: "#fff",
                        padding: "6px 12px",
                        fontSize: 12,
                        fontWeight: 600,
                        cursor: "pointer",
                        width: "100%",
                      }}
                    >
                      Add to Cart
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
//  UI: CartPanel
// ═══════════════════════════════════════════════════════════════

function CartPanel() {
  const cart = useStore(store, (s) => s.cart);
  const couponCode = useStore(store, (s) => s.couponCode);
  const discount = useStore(store, (s) => s.discount);
  const isCheckingOut = useStore(store, (s) => s.isCheckingOut);
  const orderHistory = useStore(store, (s) => s.orderHistory);
  const [couponInput, setCouponInput] = useState("");
  const [couponError, setCouponError] = useState("");

  const subtotal = cart.reduce(
    (sum, i) => sum + i.product.price * i.quantity,
    0
  );
  const discountAmount = subtotal * discount;
  const shipping = couponCode === "FREESHIP" ? 0 : cart.length > 0 ? 9.99 : 0;
  const total = subtotal - discountAmount + shipping;

  function applyCode() {
    const code = couponInput.trim().toUpperCase();
    if (!COUPONS[code]) {
      setCouponError("Invalid code. Try SAVE10, SAVE20, or FREESHIP");
      return;
    }
    setCouponError("");
    store.dispatch(applyCoupon(code));
    setCouponInput("");
  }

  if (isCheckingOut) {
    const lastOrder = orderHistory[orderHistory.length - 1];
    return (
      <div
        style={{
          background: "#13131f",
          border: "1px solid #8b5cf6",
          borderRadius: 12,
          padding: "24px",
          textAlign: "center",
        }}
      >
        <div style={{ fontSize: 48, marginBottom: 12 }}>✅</div>
        <div
          style={{
            color: "#8b5cf6",
            fontWeight: 800,
            fontSize: 18,
            marginBottom: 6,
          }}
        >
          Order Placed!
        </div>
        <div
          style={{
            color: "#94a3b8",
            fontSize: 13,
            marginBottom: 4,
          }}
        >
          Order ID: {lastOrder?.id}
        </div>
        <div
          style={{
            color: "#e2e8f0",
            fontWeight: 700,
            fontSize: 16,
            marginBottom: 16,
          }}
        >
          Total: ${lastOrder?.total.toFixed(2)}
        </div>
        <button
          onClick={() => store.dispatch(clearCheckout())}
          style={{
            background: "#8b5cf6",
            border: "none",
            borderRadius: 8,
            color: "#fff",
            padding: "10px 24px",
            fontSize: 14,
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div
      style={{
        background: "#13131f",
        border: "1px solid #252535",
        borderRadius: 12,
        padding: "16px",
      }}
    >
      <div
        style={{
          color: "#e2e8f0",
          fontWeight: 700,
          fontSize: 15,
          marginBottom: 14,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <span>
          Cart{" "}
          {cart.length > 0 && (
            <span
              style={{
                background: "#8b5cf6",
                color: "#fff",
                borderRadius: 10,
                padding: "1px 7px",
                fontSize: 11,
                fontWeight: 700,
              }}
            >
              {cart.reduce((s, i) => s + i.quantity, 0)}
            </span>
          )}
        </span>
      </div>

      {cart.length === 0 ? (
        <div
          style={{
            color: "#475569",
            fontSize: 13,
            textAlign: "center",
            padding: "24px 0",
          }}
        >
          Your cart is empty
        </div>
      ) : (
        <>
          <div style={{ marginBottom: 16 }}>
            {cart.map((item) => (
              <div
                key={item.product.id}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "10px 0",
                  borderBottom: "1px solid #1e2535",
                }}
              >
                <span style={{ fontSize: 20 }}>{item.product.emoji}</span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div
                    style={{
                      color: "#e2e8f0",
                      fontSize: 12,
                      fontWeight: 600,
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {item.product.name}
                  </div>
                  <div style={{ color: "#94a3b8", fontSize: 11 }}>
                    ${item.product.price} × {item.quantity}
                  </div>
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 4,
                  }}
                >
                  <button
                    onClick={() =>
                      store.dispatch(
                        updateQuantity(item.product.id, item.quantity - 1)
                      )
                    }
                    style={{
                      background: "#1e1e35",
                      border: "1px solid #334155",
                      borderRadius: 4,
                      color: "#94a3b8",
                      width: 22,
                      height: 22,
                      cursor: "pointer",
                      fontSize: 12,
                      fontWeight: 700,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    −
                  </button>
                  <span
                    style={{
                      color: "#e2e8f0",
                      fontSize: 12,
                      fontWeight: 700,
                      minWidth: 16,
                      textAlign: "center",
                    }}
                  >
                    {item.quantity}
                  </span>
                  <button
                    onClick={() =>
                      store.dispatch(
                        updateQuantity(item.product.id, item.quantity + 1)
                      )
                    }
                    style={{
                      background: "#1e1e35",
                      border: "1px solid #334155",
                      borderRadius: 4,
                      color: "#94a3b8",
                      width: 22,
                      height: 22,
                      cursor: "pointer",
                      fontSize: 12,
                      fontWeight: 700,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    +
                  </button>
                  <button
                    onClick={() =>
                      store.dispatch(removeFromCart(item.product.id))
                    }
                    style={{
                      background: "none",
                      border: "none",
                      color: "#475569",
                      cursor: "pointer",
                      fontSize: 14,
                      padding: "0 2px",
                      marginLeft: 2,
                    }}
                  >
                    ✕
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Coupon */}
          <div style={{ marginBottom: 14 }}>
            {couponCode ? (
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  background: "#1a1a2e",
                  border: "1px solid #8b5cf6",
                  borderRadius: 6,
                  padding: "8px 12px",
                }}
              >
                <span style={{ color: "#a78bfa", fontSize: 12, fontWeight: 700 }}>
                  🎟 {couponCode} applied — {COUPONS[couponCode]?.label}
                </span>
                <button
                  onClick={() => store.dispatch(removeCoupon())}
                  style={{
                    background: "none",
                    border: "none",
                    color: "#475569",
                    cursor: "pointer",
                    fontSize: 13,
                  }}
                >
                  ✕
                </button>
              </div>
            ) : (
              <div>
                <div style={{ display: "flex", gap: 6 }}>
                  <input
                    style={{
                      flex: 1,
                      background: "#0d0d16",
                      border: `1px solid ${couponError ? "#ef4444" : "#252535"}`,
                      borderRadius: 6,
                      color: "#e2e8f0",
                      fontSize: 12,
                      padding: "7px 10px",
                      outline: "none",
                    }}
                    placeholder="Coupon code"
                    value={couponInput}
                    onChange={(e) => {
                      setCouponInput(e.target.value);
                      setCouponError("");
                    }}
                    onKeyDown={(e) => e.key === "Enter" && applyCode()}
                  />
                  <button
                    onClick={applyCode}
                    style={{
                      background: "#1e1e35",
                      border: "1px solid #8b5cf6",
                      borderRadius: 6,
                      color: "#8b5cf6",
                      padding: "7px 12px",
                      fontSize: 12,
                      fontWeight: 600,
                      cursor: "pointer",
                    }}
                  >
                    Apply
                  </button>
                </div>
                {couponError && (
                  <div
                    style={{
                      color: "#f87171",
                      fontSize: 11,
                      marginTop: 4,
                    }}
                  >
                    {couponError}
                  </div>
                )}
                <div style={{ color: "#475569", fontSize: 10, marginTop: 4 }}>
                  Try: SAVE10, SAVE20, FREESHIP
                </div>
              </div>
            )}
          </div>

          {/* Totals */}
          <div
            style={{
              background: "#0d0d16",
              borderRadius: 8,
              padding: "12px",
              marginBottom: 12,
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: 6,
              }}
            >
              <span style={{ color: "#94a3b8", fontSize: 12 }}>Subtotal</span>
              <span style={{ color: "#e2e8f0", fontSize: 12 }}>
                ${subtotal.toFixed(2)}
              </span>
            </div>
            {discountAmount > 0 && (
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: 6,
                }}
              >
                <span style={{ color: "#4ade80", fontSize: 12 }}>
                  Discount ({(discount * 100).toFixed(0)}%)
                </span>
                <span style={{ color: "#4ade80", fontSize: 12 }}>
                  −${discountAmount.toFixed(2)}
                </span>
              </div>
            )}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: 8,
              }}
            >
              <span style={{ color: "#94a3b8", fontSize: 12 }}>
                Shipping{couponCode === "FREESHIP" ? " (free!)" : ""}
              </span>
              <span
                style={{
                  color: couponCode === "FREESHIP" ? "#4ade80" : "#e2e8f0",
                  fontSize: 12,
                }}
              >
                {shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}
              </span>
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                borderTop: "1px solid #1e2535",
                paddingTop: 8,
              }}
            >
              <span
                style={{ color: "#e2e8f0", fontSize: 14, fontWeight: 700 }}
              >
                Total
              </span>
              <span
                style={{ color: "#8b5cf6", fontSize: 16, fontWeight: 800 }}
              >
                ${total.toFixed(2)}
              </span>
            </div>
          </div>

          <button
            onClick={() => store.dispatch(checkout())}
            style={{
              background: "linear-gradient(135deg, #8b5cf6, #7c3aed)",
              border: "none",
              borderRadius: 8,
              color: "#fff",
              padding: "12px",
              fontSize: 14,
              fontWeight: 700,
              cursor: "pointer",
              width: "100%",
              letterSpacing: "0.02em",
            }}
          >
            Checkout — ${total.toFixed(2)}
          </button>
        </>
      )}

      {/* Order history */}
      {orderHistory.length > 0 && !isCheckingOut && (
        <div style={{ marginTop: 16, borderTop: "1px solid #1e2535", paddingTop: 14 }}>
          <div style={{ color: "#64748b", fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 8 }}>
            Order History
          </div>
          {orderHistory.map((order) => (
            <div key={order.id} style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
              <span style={{ color: "#64748b", fontSize: 11, fontFamily: "monospace" }}>{order.id}</span>
              <span style={{ color: "#8b5cf6", fontSize: 11, fontWeight: 700 }}>${order.total.toFixed(2)}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
//  UI: Action Log (like Redux DevTools)
// ═══════════════════════════════════════════════════════════════

const ACTION_COLORS: Record<string, string> = {
  ADD_TO_CART: "#4ade80",
  REMOVE_FROM_CART: "#f87171",
  UPDATE_QUANTITY: "#60a5fa",
  APPLY_COUPON: "#fbbf24",
  REMOVE_COUPON: "#fb923c",
  CHECKOUT: "#c084fc",
  CLEAR_CHECKOUT: "#94a3b8",
};

function ActionLog() {
  const log = useActionLog();
  const logRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (logRef.current) {
      logRef.current.scrollTop = 0;
    }
  }, [log.length]);

  return (
    <div
      style={{
        background: "#0a0a12",
        border: "1px solid #1e2535",
        borderRadius: 10,
        height: "100%",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div
        style={{
          padding: "12px 14px",
          borderBottom: "1px solid #1e2535",
          display: "flex",
          alignItems: "center",
          gap: 8,
          flexShrink: 0,
        }}
      >
        <div
          style={{
            width: 8,
            height: 8,
            borderRadius: "50%",
            background: "#4ade80",
            boxShadow: "0 0 6px #4ade80",
            animation: log.length > 0 ? "pulse 1s ease-out" : undefined,
          }}
        />
        <span
          style={{
            color: "#e2e8f0",
            fontWeight: 700,
            fontSize: 12,
            fontFamily: "monospace",
          }}
        >
          Action Log
        </span>
        <span
          style={{
            color: "#475569",
            fontSize: 11,
            fontFamily: "monospace",
          }}
        >
          ({log.length} dispatched)
        </span>
      </div>

      {log.length === 0 ? (
        <div
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#334155",
            fontSize: 12,
            fontFamily: "monospace",
          }}
        >
          Waiting for actions...
        </div>
      ) : (
        <div
          ref={logRef}
          style={{
            flex: 1,
            overflowY: "auto",
            padding: "10px",
          }}
        >
          {log.map((entry, idx) => {
            const color = ACTION_COLORS[entry.action.type] || "#94a3b8";
            const isLatest = idx === 0;
            const payload =
              "payload" in entry.action ? entry.action.payload : null;

            return (
              <div
                key={entry.id}
                style={{
                  background: isLatest ? "#13131f" : "transparent",
                  border: `1px solid ${isLatest ? "#1e2535" : "transparent"}`,
                  borderRadius: 6,
                  padding: "8px 10px",
                  marginBottom: 6,
                  fontFamily: "monospace",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    marginBottom: payload ? 6 : 0,
                    flexWrap: "wrap",
                  }}
                >
                  <span
                    style={{
                      color: "#475569",
                      fontSize: 10,
                    }}
                  >
                    {entry.timestamp}
                  </span>
                  <span
                    style={{
                      background: color + "22",
                      color,
                      border: `1px solid ${color}44`,
                      borderRadius: 4,
                      padding: "1px 7px",
                      fontSize: 10,
                      fontWeight: 700,
                      letterSpacing: "0.05em",
                    }}
                  >
                    {entry.action.type}
                  </span>
                  {isLatest && (
                    <span
                      style={{
                        background: "#4ade8022",
                        color: "#4ade80",
                        border: "1px solid #4ade8044",
                        borderRadius: 3,
                        padding: "0px 5px",
                        fontSize: 9,
                        fontWeight: 700,
                        textTransform: "uppercase",
                      }}
                    >
                      latest
                    </span>
                  )}
                </div>
                {payload && (
                  <pre
                    style={{
                      color: "#64748b",
                      fontSize: 10,
                      margin: 0,
                      padding: "4px 8px",
                      background: "#0d0d16",
                      borderRadius: 4,
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "pre-wrap",
                      wordBreak: "break-all",
                    }}
                  >
                    {JSON.stringify(payload, null, 1).slice(0, 200)}
                    {JSON.stringify(payload).length > 200 ? "…" : ""}
                  </pre>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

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
