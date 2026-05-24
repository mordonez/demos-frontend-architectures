// APPLICATION LAYER — Use Cases
// Depends only on Domain. No React, no HTTP, no DB.

import { Category, Product } from "../../domain/entities/Product";
import { IProductRepository } from "../../domain/repositories/IProductRepository";

export class GetAllProductsUseCase {
  constructor(private repo: IProductRepository) {}

  async execute(filter?: {
    category?: Category;
    sortBy?: "price" | "rating";
  }): Promise<Product[]> {
    let products = filter?.category
      ? await this.repo.findByCategory(filter.category)
      : await this.repo.findAll();

    if (filter?.sortBy === "price") {
      products = [...products].sort((a, b) => a.price - b.price);
    } else if (filter?.sortBy === "rating") {
      products = [...products].sort((a, b) => b.rating - a.rating);
    }

    return products;
  }
}
