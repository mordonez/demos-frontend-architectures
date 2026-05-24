import { Action, Product } from "./types";

export const addToCart = (product: Product, quantity = 1): Action => ({
  type: "ADD_TO_CART",
  payload: { product, quantity },
});

export const removeFromCart = (productId: string): Action => ({
  type: "REMOVE_FROM_CART",
  payload: { productId },
});

export const updateQuantity = (productId: string, quantity: number): Action => ({
  type: "UPDATE_QUANTITY",
  payload: { productId, quantity },
});

export const applyCoupon = (code: string): Action => ({
  type: "APPLY_COUPON",
  payload: { code },
});

export const removeCoupon = (): Action => ({ type: "REMOVE_COUPON" });

export const checkout = (): Action => ({ type: "CHECKOUT" });

export const clearCheckout = (): Action => ({ type: "CLEAR_CHECKOUT" });
