// PRESENTATION LAYER — View Models
// Pure data shapes describing what the UI needs to render.
// No domain types, no React, no infrastructure.

export interface ProductCardVM {
  id: string;
  displayName: string;
  displayPrice: string;
  ratingStars: string;
  ratingNum: string;
  categoryBadge: string;
  categoryColor: string;
  inStock: boolean;
  stockLabel: string;
  emoji: string;
  description: string;
}

export interface ProductDetailVM extends ProductCardVM {
  fullDescription: string;
}
