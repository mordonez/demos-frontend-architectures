// DOMAIN LAYER — innermost, zero dependencies on other layers
// No React, no infrastructure, no application layer imports.

export type Category = "electronics" | "clothing" | "books" | "home";

export interface Product {
  id: string;
  name: string;
  category: Category;
  price: number;
  rating: number;
  inStock: boolean;
  description: string;
  emoji: string;
}
