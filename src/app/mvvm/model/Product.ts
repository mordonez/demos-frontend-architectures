// ─────────────────────────────────────────────
// MODEL — Pure TypeScript, no React
// ─────────────────────────────────────────────

export interface Product {
  id: number;
  name: string;
  price: number;
  emoji: string;
  category: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export const PRODUCTS: Product[] = [
  { id: 1, name: "Laptop Pro", price: 1299, emoji: "💻", category: "Tech" },
  { id: 2, name: "Smartphone X", price: 799, emoji: "📱", category: "Tech" },
  { id: 3, name: "Coffee Beans", price: 24, emoji: "☕", category: "Food" },
  { id: 4, name: "Mechanical Keyboard", price: 149, emoji: "⌨️", category: "Tech" },
  { id: 5, name: "Noise Cancelling Headphones", price: 349, emoji: "🎧", category: "Tech" },
  { id: 6, name: "Desk Lamp", price: 59, emoji: "🪔", category: "Home" },
];
