import { AppState, Action } from "./types";

export const COUPONS: Record<string, { type: "percent" | "free_ship"; value: number; label: string }> = {
  SAVE10: { type: "percent", value: 0.10, label: "10% off" },
  SAVE20: { type: "percent", value: 0.20, label: "20% off" },
  FREESHIP: { type: "free_ship", value: 0, label: "Free shipping" },
};

export function cartReducer(state: AppState, action: Action): AppState {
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
      const order = {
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
