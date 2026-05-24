// APPLICATION LAYER — Use Cases
// Depends only on Domain. No React, no HTTP, no DB.

import { Product } from "../../domain/entities/Product";
import { IProductRepository } from "../../domain/repositories/IProductRepository";

export class SearchProductsUseCase {
  constructor(private repo: IProductRepository) {}

  async execute(query: string): Promise<Product[]> {
    if (!query.trim()) return this.repo.findAll();
    return this.repo.search(query);
  }
}
