// PRESENTATION LAYER — Presenter
// Maps domain entities → view models.
// Imports domain entities and presentation view models only.

import { Category, Product } from "../../domain/entities/Product";
import { ProductCardVM, ProductDetailVM } from "../viewmodels/ProductCardVM";

export class ProductPresenter {
  private categoryLabels: Record<Category, string> = {
    electronics: "Electronics",
    clothing: "Clothing",
    books: "Books",
    home: "Home & Kitchen",
  };

  private categoryColors: Record<Category, string> = {
    electronics: "#3b82f6",
    clothing: "#ec4899",
    books: "#8b5cf6",
    home: "#f97316",
  };

  toCardVM(product: Product): ProductCardVM {
    const stars = Math.round(product.rating);
    return {
      id: product.id,
      displayName: product.name,
      displayPrice: `$${product.price.toFixed(2)}`,
      ratingStars: "★".repeat(stars) + "☆".repeat(5 - stars),
      ratingNum: product.rating.toFixed(1),
      categoryBadge: this.categoryLabels[product.category],
      categoryColor: this.categoryColors[product.category],
      inStock: product.inStock,
      stockLabel: product.inStock ? "In Stock" : "Out of Stock",
      emoji: product.emoji,
      description: product.description,
    };
  }

  toDetailVM(product: Product): ProductDetailVM {
    return {
      ...this.toCardVM(product),
      fullDescription: product.description,
    };
  }
}
