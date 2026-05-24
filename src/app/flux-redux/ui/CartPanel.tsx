"use client";

import { useState } from "react";
import { store } from "../store/Store";
import { useStore } from "../store/useStore";
import {
  updateQuantity,
  removeFromCart,
  applyCoupon,
  removeCoupon,
  checkout,
  clearCheckout,
} from "../store/actionCreators";
import { COUPONS } from "../store/reducer";

export function CartPanel() {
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
