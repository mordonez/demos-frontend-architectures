// DOMAIN LAYER — Port (dependency inversion)
// The domain defines the contract; Infrastructure fulfills it.
// Zero dependencies on outer layers.

import { Category, Product } from "../entities/Product";

export interface IProductRepository {
  findAll(): Promise<Product[]>;
  findById(id: string): Promise<Product | null>;
  findByCategory(category: Category): Promise<Product[]>;
  search(query: string): Promise<Product[]>;
}
