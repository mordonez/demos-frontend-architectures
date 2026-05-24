export interface Product {
  id: string;
  name: string;
  price: number;
  emoji: string;
  category: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  discount: number;
  couponCode: string | null;
  completedAt: string;
}

export interface AppState {
  products: Product[];
  cart: CartItem[];
  couponCode: string | null;
  discount: number;
  isCheckingOut: boolean;
  orderHistory: Order[];
}

export type Action =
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

export interface ActionLogEntry {
  id: number;
  timestamp: string;
  action: Action;
  prevState: AppState;
  nextState: AppState;
}
