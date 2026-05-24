import { useState, useMemo } from "react";
import { Product, CartItem } from "../model/Product";

// ─────────────────────────────────────────────
// VIEWMODEL — All reactive state + computed + commands
// ─────────────────────────────────────────────

export function useShoppingCartViewModel() {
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
