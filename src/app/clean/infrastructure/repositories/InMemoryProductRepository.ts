// INFRASTRUCTURE LAYER — implements domain port with in-memory data
// Adapter pattern: fulfills IProductRepository contract with static data.

import { Category, Product } from "../../domain/entities/Product";
import { IProductRepository } from "../../domain/repositories/IProductRepository";

const PRODUCTS: Product[] = [
  {
    id: "1",
    name: "Wireless Headphones",
    category: "electronics",
    price: 79.99,
    rating: 4.5,
    inStock: true,
    description: "Premium sound with 30-hour battery life and active noise cancellation.",
    emoji: "🎧",
  },
  {
    id: "2",
    name: "Mechanical Keyboard",
    category: "electronics",
    price: 129.0,
    rating: 4.8,
    inStock: true,
    description: "Tactile switches, RGB backlight, full-size layout with media controls.",
    emoji: "⌨️",
  },
  {
    id: "3",
    name: "Cotton Hoodie",
    category: "clothing",
    price: 44.99,
    rating: 4.2,
    inStock: true,
    description: "Heavyweight 400gsm fleece, relaxed fit, unisex sizing XS–3XL.",
    emoji: "👕",
  },
  {
    id: "4",
    name: "Running Sneakers",
    category: "clothing",
    price: 89.0,
    rating: 4.6,
    inStock: false,
    description: "Lightweight mesh upper, responsive foam sole, reflective details.",
    emoji: "👟",
  },
  {
    id: "5",
    name: "Clean Code",
    category: "books",
    price: 34.99,
    rating: 4.9,
    inStock: true,
    description: "Robert C. Martin's timeless guide to writing readable, maintainable code.",
    emoji: "📗",
  },
  {
    id: "6",
    name: "System Design Interview",
    category: "books",
    price: 28.5,
    rating: 4.7,
    inStock: true,
    description: "Alex Xu's practical walkthrough of large-scale distributed systems.",
    emoji: "📘",
  },
  {
    id: "7",
    name: "Desk Lamp",
    category: "home",
    price: 39.0,
    rating: 4.3,
    inStock: true,
    description: "Adjustable arm, warm/cool/daylight modes, USB-A charging port.",
    emoji: "💡",
  },
  {
    id: "8",
    name: "Bamboo Cutting Board",
    category: "home",
    price: 22.99,
    rating: 4.1,
    inStock: false,
    description: "Eco-friendly bamboo, juice groove, non-slip feet, dishwasher safe.",
    emoji: "🪵",
  },
];

export class InMemoryProductRepository implements IProductRepository {
  private products: Product[] = PRODUCTS;

  async findAll(): Promise<Product[]> {
    return [...this.products];
  }

  async findById(id: string): Promise<Product | null> {
    return this.products.find((p) => p.id === id) ?? null;
  }

  async findByCategory(category: Category): Promise<Product[]> {
    return this.products.filter((p) => p.category === category);
  }

  async search(query: string): Promise<Product[]> {
    const q = query.toLowerCase();
    return this.products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    );
  }
}
