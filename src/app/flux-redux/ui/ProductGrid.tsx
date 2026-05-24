"use client";

import { store } from "../store/Store";
import { useStore } from "../store/useStore";
import { addToCart, updateQuantity } from "../store/actionCreators";

const PRODUCTS = [
  { id: "p1", name: "Mechanical Keyboard", price: 149, emoji: "⌨️", category: "Hardware" },
  { id: "p2", name: "4K Webcam", price: 89, emoji: "📷", category: "Hardware" },
  { id: "p3", name: "TypeScript Pro Course", price: 49, emoji: "📘", category: "Courses" },
  { id: "p4", name: "Ergonomic Mouse", price: 69, emoji: "🖱️", category: "Hardware" },
  { id: "p5", name: "System Design Book", price: 35, emoji: "📗", category: "Books" },
  { id: "p6", name: "USB-C Hub (7-port)", price: 55, emoji: "🔌", category: "Hardware" },
  { id: "p7", name: "React Patterns Course", price: 39, emoji: "⚛️", category: "Courses" },
  { id: "p8", name: "Laptop Stand", price: 42, emoji: "💻", category: "Accessories" },
];

export function ProductGrid() {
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
                          store.dispatch(updateQuantity(product.id, qty - 1))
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
                          store.dispatch(updateQuantity(product.id, qty + 1))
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
                      onClick={() => store.dispatch(addToCart(product))}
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
