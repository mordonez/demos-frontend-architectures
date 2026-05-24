// APPLICATION LAYER — Use Cases
// Depends only on Domain. No React, no HTTP, no DB.

import { Product } from "../../domain/entities/Product";
import { IProductRepository } from "../../domain/repositories/IProductRepository";

export class GetProductDetailsUseCase {
  constructor(private repo: IProductRepository) {}

  async execute(id: string): Promise<Product | null> {
    return this.repo.findById(id);
  }
}
