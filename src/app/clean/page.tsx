"use client";

import { useState, useEffect, useCallback } from "react";
import DemoNav from "@/components/DemoNav";

// ═══════════════════════════════════════════════════════════════
// DOMAIN LAYER — innermost, zero dependencies
// ═══════════════════════════════════════════════════════════════

type Category = "electronics" | "clothing" | "books" | "home";

interface Product {
  id: string;
  name: string;
  category: Category;
  price: number;
  rating: number;
  inStock: boolean;
  description: string;
  emoji: string;
}

// Domain Repository Interface (port) — no implementation here
interface IProductRepository {
  findAll(): Promise<Product[]>;
  findById(id: string): Promise<Product | null>;
  findByCategory(category: Category): Promise<Product[]>;
  search(query: string): Promise<Product[]>;
}

// ═══════════════════════════════════════════════════════════════
// APPLICATION LAYER — use cases, depends only on Domain
// ═══════════════════════════════════════════════════════════════

class GetAllProductsUseCase {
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

class SearchProductsUseCase {
  constructor(private repo: IProductRepository) {}

  async execute(query: string): Promise<Product[]> {
    if (!query.trim()) return this.repo.findAll();
    return this.repo.search(query);
  }
}

class GetProductDetailsUseCase {
  constructor(private repo: IProductRepository) {}

  async execute(id: string): Promise<Product | null> {
    return this.repo.findById(id);
  }
}

// ═══════════════════════════════════════════════════════════════
// INTERFACE ADAPTERS — Repository Implementation + Presenters
// ═══════════════════════════════════════════════════════════════

const SEED_PRODUCTS: Product[] = [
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

// In-memory repository — fake infrastructure (adapter implements domain port)
class InMemoryProductRepository implements IProductRepository {
  private products: Product[] = SEED_PRODUCTS;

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

// View Models (Presenter output)
interface ProductCardVM {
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

interface ProductDetailVM extends ProductCardVM {
  fullDescription: string;
}

// Presenter — transforms domain entities → view models
class ProductPresenter {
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

// Singleton instances (wired in the Frameworks layer below)
const repository = new InMemoryProductRepository();
const presenter = new ProductPresenter();
const getAllProducts = new GetAllProductsUseCase(repository);
const searchProducts = new SearchProductsUseCase(repository);
const getProductDetails = new GetProductDetailsUseCase(repository);

// ═══════════════════════════════════════════════════════════════
// FRAMEWORKS & DRIVERS — React UI (outermost layer)
// ═══════════════════════════════════════════════════════════════

// Pure display component — receives View Model only
function ProductCard({
  vm,
  selected,
  onClick,
}: {
  vm: ProductCardVM;
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      style={{
        width: "100%",
        textAlign: "left",
        background: selected ? "rgba(234,179,8,0.08)" : "#0d0d16",
        border: `1px solid ${selected ? "#eab308" : "#252535"}`,
        borderRadius: "8px",
        padding: "0.75rem",
        cursor: "pointer",
        transition: "all 0.15s",
        display: "flex",
        gap: "0.75rem",
        alignItems: "flex-start",
      }}
      onMouseEnter={(e) => {
        if (!selected) e.currentTarget.style.borderColor = "#3a3a52";
      }}
      onMouseLeave={(e) => {
        if (!selected) e.currentTarget.style.borderColor = "#252535";
      }}
    >
      <span style={{ fontSize: "1.6rem", lineHeight: 1, flexShrink: 0 }}>{vm.emoji}</span>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "0.5rem" }}>
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.82rem",
              fontWeight: 600,
              color: "#e2e8f0",
              display: "block",
            }}
          >
            {vm.displayName}
          </span>
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.85rem",
              fontWeight: 700,
              color: "#eab308",
              whiteSpace: "nowrap",
              flexShrink: 0,
            }}
          >
            {vm.displayPrice}
          </span>
        </div>
        <div style={{ display: "flex", gap: "0.4rem", alignItems: "center", marginTop: "0.3rem", flexWrap: "wrap" }}>
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.65rem",
              color: vm.categoryColor,
              background: `${vm.categoryColor}18`,
              border: `1px solid ${vm.categoryColor}44`,
              borderRadius: "3px",
              padding: "0.1rem 0.4rem",
            }}
          >
            {vm.categoryBadge}
          </span>
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.65rem",
              color: vm.inStock ? "#22c55e" : "#6b7280",
            }}
          >
            {vm.stockLabel}
          </span>
        </div>
        <div
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.7rem",
            color: "#eab30888",
            marginTop: "0.25rem",
          }}
        >
          {vm.ratingStars}{" "}
          <span style={{ color: "#6b7280" }}>{vm.ratingNum}</span>
        </div>
      </div>
    </button>
  );
}

function ProductFilter({
  category,
  sortBy,
  onFilterChange,
}: {
  category: Category | "all";
  sortBy: "price" | "rating" | "none";
  onFilterChange: (f: { category: Category | "all"; sortBy: "price" | "rating" | "none" }) => void;
}) {
  const categories: { value: Category | "all"; label: string }[] = [
    { value: "all", label: "All" },
    { value: "electronics", label: "Electronics" },
    { value: "clothing", label: "Clothing" },
    { value: "books", label: "Books" },
    { value: "home", label: "Home" },
  ];

  const btnStyle = (active: boolean, color = "#eab308") => ({
    fontFamily: "var(--font-mono)",
    fontSize: "0.72rem",
    padding: "0.25rem 0.6rem",
    borderRadius: "5px",
    border: `1px solid ${active ? color : "#252535"}`,
    background: active ? `${color}18` : "transparent",
    color: active ? color : "#6b7280",
    cursor: "pointer",
    transition: "all 0.15s",
  });

  return (
    <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", alignItems: "center" }}>
      <div style={{ display: "flex", gap: "0.3rem", flexWrap: "wrap" }}>
        {categories.map((c) => (
          <button
            key={c.value}
            style={btnStyle(category === c.value)}
            onClick={() => onFilterChange({ category: c.value, sortBy })}
          >
            {c.label}
          </button>
        ))}
      </div>
      <div
        style={{ width: "1px", height: "16px", background: "#252535", flexShrink: 0 }}
      />
      <div style={{ display: "flex", gap: "0.3rem" }}>
        {(["none", "price", "rating"] as const).map((s) => (
          <button
            key={s}
            style={btnStyle(sortBy === s, "#6366f1")}
            onClick={() => onFilterChange({ category, sortBy: s })}
          >
            {s === "none" ? "Default" : s === "price" ? "↑ Price" : "★ Rating"}
          </button>
        ))}
      </div>
    </div>
  );
}

// Detail panel — shown on the right when a product is selected
function ProductDetail({ vm }: { vm: ProductDetailVM | null }) {
  if (!vm) {
    return (
      <div
        style={{
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#4b5563",
          fontFamily: "var(--font-mono)",
          fontSize: "0.8rem",
          flexDirection: "column",
          gap: "0.5rem",
        }}
      >
        <span style={{ fontSize: "2rem" }}>👈</span>
        <span>Select a product to see details</span>
      </div>
    );
  }

  return (
    <div style={{ padding: "0.25rem 0" }}>
      <div style={{ fontSize: "3rem", marginBottom: "0.75rem" }}>{vm.emoji}</div>
      <h3
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "1rem",
          fontWeight: 700,
          color: "#e2e8f0",
          margin: "0 0 0.25rem 0",
        }}
      >
        {vm.displayName}
      </h3>
      <div
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "1.4rem",
          fontWeight: 700,
          color: "#eab308",
          marginBottom: "0.75rem",
        }}
      >
        {vm.displayPrice}
      </div>
      <div style={{ display: "flex", gap: "0.5rem", marginBottom: "0.75rem", flexWrap: "wrap" }}>
        <span
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.68rem",
            color: vm.categoryColor,
            background: `${vm.categoryColor}18`,
            border: `1px solid ${vm.categoryColor}44`,
            borderRadius: "4px",
            padding: "0.2rem 0.5rem",
          }}
        >
          {vm.categoryBadge}
        </span>
        <span
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.68rem",
            color: vm.inStock ? "#22c55e" : "#ef4444",
            background: vm.inStock ? "rgba(34,197,94,0.08)" : "rgba(239,68,68,0.08)",
            border: `1px solid ${vm.inStock ? "#22c55e44" : "#ef444444"}`,
            borderRadius: "4px",
            padding: "0.2rem 0.5rem",
          }}
        >
          {vm.stockLabel}
        </span>
      </div>
      <div
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "0.78rem",
          color: "#eab308",
          marginBottom: "0.75rem",
        }}
      >
        {vm.ratingStars}{" "}
        <span style={{ color: "#9ca3af" }}>{vm.ratingNum} / 5.0</span>
      </div>
      <p
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "0.78rem",
          color: "#94a3b8",
          lineHeight: 1.65,
          margin: 0,
        }}
      >
        {vm.fullDescription}
      </p>

      {/* Layer trace — shows how this data flowed through the layers */}
      <div
        style={{
          marginTop: "1.25rem",
          padding: "0.75rem",
          background: "rgba(234,179,8,0.05)",
          border: "1px solid rgba(234,179,8,0.15)",
          borderRadius: "6px",
        }}
      >
        <div
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.62rem",
            color: "#eab308",
            letterSpacing: "0.1em",
            marginBottom: "0.5rem",
          }}
        >
          DATA FLOW TRACE
        </div>
        {[
          { layer: "Domain", detail: `Product entity (id: ${vm.id})`, color: "#eab308" },
          { layer: "Use Case", detail: "GetProductDetailsUseCase.execute()", color: "#22c55e" },
          { layer: "Presenter", detail: "ProductPresenter.toDetailVM()", color: "#3b82f6" },
          { layer: "View", detail: "ProductDetail({ vm })", color: "#9ca3af" },
        ].map((step, i) => (
          <div key={i} style={{ display: "flex", gap: "0.5rem", marginBottom: "0.25rem", alignItems: "flex-start" }}>
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.65rem",
                color: step.color,
                minWidth: "70px",
                flexShrink: 0,
              }}
            >
              {step.layer}
            </span>
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.65rem",
                color: "#4b5563",
              }}
            >
              → {step.detail}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

// Concentric circle diagram
function CleanArchDiagram() {
  const layers = [
    {
      label: "Frameworks & Drivers",
      sublabel: "React UI, InMemoryRepo",
      color: "#6b7280",
      bg: "rgba(107,114,128,0.08)",
      border: "rgba(107,114,128,0.35)",
      r: 120,
    },
    {
      label: "Interface Adapters",
      sublabel: "Presenter, Repository",
      color: "#3b82f6",
      bg: "rgba(59,130,246,0.1)",
      border: "rgba(59,130,246,0.4)",
      r: 88,
    },
    {
      label: "Use Cases",
      sublabel: "GetAll, Search, Detail",
      color: "#22c55e",
      bg: "rgba(34,197,94,0.1)",
      border: "rgba(34,197,94,0.4)",
      r: 58,
    },
    {
      label: "Domain",
      sublabel: "Entities & Ports",
      color: "#eab308",
      bg: "rgba(234,179,8,0.15)",
      border: "rgba(234,179,8,0.55)",
      r: 30,
    },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", gap: "1.25rem" }}>
      <h3
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "0.7rem",
          letterSpacing: "0.12em",
          color: "#6b7280",
          textTransform: "uppercase",
          margin: 0,
        }}
      >
        Concentric Layers
      </h3>

      {/* SVG diagram */}
      <div style={{ display: "flex", justifyContent: "center" }}>
        <svg width="260" height="260" viewBox="0 0 260 260">
          {/* Render from outside in */}
          {[...layers].reverse().map((layer, i) => (
            <g key={i}>
              <circle
                cx="130"
                cy="130"
                r={layer.r}
                fill={layer.bg}
                stroke={layer.border}
                strokeWidth="1.5"
              />
            </g>
          ))}
          {/* Labels */}
          {layers.map((layer, i) => {
            const angle = (i * Math.PI) / 2 - Math.PI / 4;
            const innerR = i === 0 ? 88 : i === 1 ? 58 : i === 2 ? 30 : 0;
            const midR = (layer.r + innerR) / 2;
            // For text, place along radial direction
            const labelR = layer.r === 30 ? 0 : (layer.r + (i === 0 ? 0 : layers[i - 1]?.r ?? 0)) / 2;
            return null; // We'll do text differently below
          })}
          {/* Domain label (center) */}
          <text x="130" y="126" textAnchor="middle" fill="#eab308" fontSize="9" fontFamily="monospace" fontWeight="bold">
            Domain
          </text>
          <text x="130" y="138" textAnchor="middle" fill="#eab30899" fontSize="7" fontFamily="monospace">
            Entities
          </text>

          {/* Use Cases ring label */}
          <text x="130" y="83" textAnchor="middle" fill="#22c55e" fontSize="8" fontFamily="monospace" fontWeight="bold">
            Use Cases
          </text>

          {/* Interface Adapters ring label */}
          <text x="130" y="53" textAnchor="middle" fill="#3b82f6" fontSize="8" fontFamily="monospace" fontWeight="bold">
            Interface
          </text>
          <text x="130" y="63" textAnchor="middle" fill="#3b82f6" fontSize="8" fontFamily="monospace" fontWeight="bold">
            Adapters
          </text>

          {/* Frameworks ring label */}
          <text x="130" y="22" textAnchor="middle" fill="#9ca3af" fontSize="8" fontFamily="monospace" fontWeight="bold">
            Frameworks
          </text>
          <text x="130" y="32" textAnchor="middle" fill="#9ca3af" fontSize="7" fontFamily="monospace">
            &amp; Drivers
          </text>

          {/* Dependency arrows (pointing inward) */}
          {[
            { x1: 130, y1: 248, x2: 130, y2: 222, color: "#9ca3af" },
            { x1: 130, y1: 216, x2: 130, y2: 190, color: "#3b82f6" },
            { x1: 130, y1: 184, x2: 130, y2: 160, color: "#22c55e" },
          ].map((arrow, i) => (
            <g key={i}>
              <line
                x1={arrow.x1}
                y1={arrow.y1}
                x2={arrow.x2}
                y2={arrow.y2}
                stroke={arrow.color}
                strokeWidth="1.5"
                strokeDasharray="3,2"
                markerEnd={`url(#arr-${i})`}
              />
              <defs>
                <marker
                  id={`arr-${i}`}
                  markerWidth="6"
                  markerHeight="6"
                  refX="3"
                  refY="3"
                  orient="auto"
                >
                  <path d="M0,0 L0,6 L6,3 z" fill={arrow.color} />
                </marker>
              </defs>
            </g>
          ))}
          <text x="140" y="248" fill="#4b5563" fontSize="6.5" fontFamily="monospace">depends</text>
          <text x="140" y="256" fill="#4b5563" fontSize="6.5" fontFamily="monospace">inward</text>
        </svg>
      </div>

      {/* Legend */}
      <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
        {layers.map((layer) => (
          <div key={layer.label} style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
            <div
              style={{
                width: "10px",
                height: "10px",
                borderRadius: "50%",
                background: layer.bg,
                border: `1.5px solid ${layer.border}`,
                flexShrink: 0,
              }}
            />
            <div>
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.72rem",
                  color: layer.color,
                  fontWeight: 600,
                }}
              >
                {layer.label}
              </span>
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.65rem",
                  color: "#4b5563",
                  marginLeft: "0.4rem",
                }}
              >
                — {layer.sublabel}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Dependency Rule */}
      <div
        style={{
          background: "rgba(234,179,8,0.06)",
          border: "1px solid rgba(234,179,8,0.2)",
          borderRadius: "8px",
          padding: "0.75rem",
        }}
      >
        <div
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.62rem",
            color: "#eab308",
            letterSpacing: "0.1em",
            marginBottom: "0.35rem",
          }}
        >
          DEPENDENCY RULE
        </div>
        <div
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.73rem",
            color: "#9ca3af",
            lineHeight: 1.6,
          }}
        >
          Source code dependencies must point{" "}
          <span style={{ color: "#eab308" }}>inward only</span>. The Domain layer has{" "}
          <span style={{ color: "#eab308" }}>zero</span> knowledge of outer layers.
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// CODE TABS
// ─────────────────────────────────────────────

const DOMAIN_CODE = `// ── DOMAIN LAYER (innermost) ────────────────────────────
// No imports from other layers. Pure TypeScript.

type Category = 'electronics' | 'clothing' | 'books' | 'home'

interface Product {
  id: string
  name: string
  category: Category
  price: number
  rating: number
  inStock: boolean
  description: string
  emoji: string
}

// PORT — Repository interface (dependency inversion)
// Domain defines the contract; Infrastructure fulfills it.
interface IProductRepository {
  findAll(): Promise<Product[]>
  findById(id: string): Promise<Product | null>
  findByCategory(category: Category): Promise<Product[]>
  search(query: string): Promise<Product[]>
}
// No classes, no React, no fetch — just types & contracts.`;

const USECASE_CODE = `// ── APPLICATION LAYER (Use Cases) ───────────────────────
// Depends only on Domain. No React, no HTTP, no DB.

class GetAllProductsUseCase {
  constructor(private repo: IProductRepository) {}

  async execute(filter?: {
    category?: Category
    sortBy?: 'price' | 'rating'
  }): Promise<Product[]> {
    let products = filter?.category
      ? await this.repo.findByCategory(filter.category)
      : await this.repo.findAll()

    if (filter?.sortBy === 'price')
      products = [...products].sort((a, b) => a.price - b.price)
    else if (filter?.sortBy === 'rating')
      products = [...products].sort((a, b) => b.rating - a.rating)

    return products
  }
}

class SearchProductsUseCase {
  constructor(private repo: IProductRepository) {}
  async execute(query: string): Promise<Product[]> {
    if (!query.trim()) return this.repo.findAll()
    return this.repo.search(query)
  }
}

class GetProductDetailsUseCase {
  constructor(private repo: IProductRepository) {}
  async execute(id: string): Promise<Product | null> {
    return this.repo.findById(id)
  }
}`;

const ADAPTER_CODE = `// ── INTERFACE ADAPTERS ──────────────────────────────────
// Adapters translate between domain and frameworks.

// 1. Repository implementation (Infrastructure → Domain port)
class InMemoryProductRepository implements IProductRepository {
  private products: Product[] = [/* 8 products */]

  async findAll() { return [...this.products] }
  async findById(id: string) {
    return this.products.find(p => p.id === id) ?? null
  }
  async findByCategory(category: Category) {
    return this.products.filter(p => p.category === category)
  }
  async search(query: string) {
    const q = query.toLowerCase()
    return this.products.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q)
    )
  }
}

// 2. Presenter — transforms domain entities → view models
interface ProductCardVM {
  id: string; displayName: string; displayPrice: string
  ratingStars: string; categoryBadge: string
  inStock: boolean; emoji: string
}

class ProductPresenter {
  toCardVM(product: Product): ProductCardVM {
    return {
      id: product.id,
      displayName: product.name,
      displayPrice: \`$\${product.price.toFixed(2)}\`,
      ratingStars: '★'.repeat(Math.round(product.rating)),
      categoryBadge: product.category,
      inStock: product.inStock,
      emoji: product.emoji,
    }
  }
}`;

const FRAMEWORK_CODE = `// ── FRAMEWORKS & DRIVERS (React UI) ─────────────────────
// Wire up the use cases + render view models.

// Singleton wiring (Composition Root)
const repository = new InMemoryProductRepository()
const presenter = new ProductPresenter()
const getAllProducts = new GetAllProductsUseCase(repository)
const searchProducts = new SearchProductsUseCase(repository)
const getProductDetails = new GetProductDetailsUseCase(repository)

// Pure display component — receives VM only, knows nothing of domain
function ProductCard({ vm, onClick }: {
  vm: ProductCardVM
  onClick: () => void
}) {
  return (
    <button onClick={onClick}>
      <span>{vm.emoji}</span>
      <span>{vm.displayName}</span>
      <span>{vm.displayPrice}</span>
      <span>{vm.ratingStars}</span>
    </button>
  )
}

// Page — calls use cases, maps results through presenter
export default function ProductCatalogPage() {
  const [products, setProducts] = useState<ProductCardVM[]>([])

  useEffect(() => {
    getAllProducts.execute()
      .then(list => setProducts(list.map(p => presenter.toCardVM(p))))
  }, [])

  return <div>{products.map(vm => <ProductCard vm={vm} />)}</div>
}`;

const CLEAN_TABS = [
  { label: "Domain", code: DOMAIN_CODE, color: "#eab308" },
  { label: "Use Cases", code: USECASE_CODE, color: "#22c55e" },
  { label: "Adapters", code: ADAPTER_CODE, color: "#3b82f6" },
  { label: "Frameworks", code: FRAMEWORK_CODE, color: "#9ca3af" },
];

function CodeHighlight({ code }: { code: string }) {
  return (
    <pre
      style={{
        margin: 0,
        fontFamily: "var(--font-mono)",
        fontSize: "0.77rem",
        lineHeight: 1.65,
        color: "#e2e8f0",
        whiteSpace: "pre",
        overflowX: "auto",
      }}
    >
      {code.split("\n").map((line, i) => {
        if (line.trimStart().startsWith("//")) {
          return (
            <span key={i} style={{ color: "#4b5563" }}>
              {line}
              {"\n"}
            </span>
          );
        }
        const colored = line
          .replace(
            /\b(class|function|const|let|type|interface|return|if|async|await|new|private|void|string|boolean|number|implements|extends)\b/g,
            (m) => `\x00kw:${m}\x00`
          )
          .replace(/\b(useState|useEffect|useCallback)\b/g, (m) => `\x00hook:${m}\x00`)
          .replace(/(`[^`]*`)/g, (m) => `\x00str:${m}\x00`)
          .replace(/('[^']*')/g, (m) => `\x00str:${m}\x00`);

        const parts = colored.split("\x00");
        return (
          <span key={i}>
            {parts.map((part, j) => {
              if (part.startsWith("kw:"))
                return <span key={j} style={{ color: "#a78bfa" }}>{part.slice(3)}</span>;
              if (part.startsWith("hook:"))
                return <span key={j} style={{ color: "#38bdf8" }}>{part.slice(5)}</span>;
              if (part.startsWith("str:"))
                return <span key={j} style={{ color: "#86efac" }}>{part.slice(4)}</span>;
              return <span key={j}>{part}</span>;
            })}
            {"\n"}
          </span>
        );
      })}
    </pre>
  );
}

function CodeTabs() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div>
      <div style={{ display: "flex", gap: "0.25rem", marginBottom: "0" }}>
        {CLEAN_TABS.map((tab, i) => (
          <button
            key={tab.label}
            onClick={() => setActiveTab(i)}
            style={{
              background: activeTab === i ? "#13131f" : "transparent",
              border: `1px solid ${activeTab === i ? tab.color : "#252535"}`,
              borderBottom: activeTab === i ? "1px solid #13131f" : "1px solid #252535",
              borderRadius: "6px 6px 0 0",
              padding: "0.4rem 0.9rem",
              color: activeTab === i ? tab.color : "#4b5563",
              cursor: "pointer",
              fontFamily: "var(--font-mono)",
              fontSize: "0.75rem",
              fontWeight: activeTab === i ? 600 : 400,
              transition: "all 0.15s",
              position: "relative",
              zIndex: activeTab === i ? 1 : 0,
              marginBottom: "-1px",
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div
        style={{
          background: "#13131f",
          border: "1px solid #252535",
          borderRadius: "0 6px 6px 6px",
          padding: "1.25rem",
          overflowX: "auto",
          maxHeight: "400px",
          overflowY: "auto",
        }}
      >
        <CodeHighlight code={CLEAN_TABS[activeTab].code} />
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// MAIN PAGE
// ─────────────────────────────────────────────

export default function CleanArchPage() {
  const [products, setProducts] = useState<ProductCardVM[]>([]);
  const [selectedDetail, setSelectedDetail] = useState<ProductDetailVM | null>(null);
  const [category, setCategory] = useState<Category | "all">("all");
  const [sortBy, setSortBy] = useState<"price" | "rating" | "none">("none");
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);

  const loadProducts = useCallback(async () => {
    const filter: { category?: Category; sortBy?: "price" | "rating" } = {};
    if (category !== "all") filter.category = category;
    if (sortBy !== "none") filter.sortBy = sortBy;
    const results = await getAllProducts.execute(filter);
    setProducts(results.map((p) => presenter.toCardVM(p)));
  }, [category, sortBy]);

  useEffect(() => {
    if (!searchQuery.trim()) {
      setIsSearching(false);
      loadProducts();
    }
  }, [category, sortBy, searchQuery, loadProducts]);

  const handleSearch = useCallback(async (q: string) => {
    setSearchQuery(q);
    if (!q.trim()) {
      setIsSearching(false);
      return;
    }
    setIsSearching(true);
    const results = await searchProducts.execute(q);
    setProducts(results.map((p) => presenter.toCardVM(p)));
  }, []);

  const handleProductClick = useCallback(async (id: string) => {
    const product = await getProductDetails.execute(id);
    if (product) setSelectedDetail(presenter.toDetailVM(product));
  }, []);

  const handleFilterChange = useCallback(
    (f: { category: Category | "all"; sortBy: "price" | "rating" | "none" }) => {
      setCategory(f.category);
      setSortBy(f.sortBy);
      setSearchQuery("");
      setIsSearching(false);
    },
    []
  );

  return (
    <div style={{ minHeight: "100vh", background: "#0d0d16", color: "#e2e8f0" }}>
      <DemoNav
        title="Clean Architecture"
        subtitle="Concentric Layers with Dependency Inversion — Product Catalog"
      />

      <main style={{ maxWidth: "1280px", margin: "0 auto", padding: "2rem 1.5rem" }}>
        {/* Top split */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "3fr 2fr",
            gap: "1.5rem",
            marginBottom: "2rem",
          }}
        >
          {/* LEFT — Live Demo */}
          <div
            style={{
              background: "#13131f",
              border: "1px solid #252535",
              borderRadius: "12px",
              padding: "1.5rem",
              display: "flex",
              flexDirection: "column",
              gap: "1rem",
            }}
          >
            {/* Header */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <h2
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.95rem",
                  fontWeight: 600,
                  color: "#e2e8f0",
                  margin: 0,
                }}
              >
                Product Catalog
              </h2>
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.65rem",
                  letterSpacing: "0.1em",
                  color: "#eab308",
                  background: "rgba(234,179,8,0.1)",
                  border: "1px solid rgba(234,179,8,0.3)",
                  borderRadius: "4px",
                  padding: "0.2rem 0.5rem",
                }}
              >
                LIVE DEMO
              </span>
            </div>

            {/* Layer badges */}
            <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap" }}>
              {[
                { label: "Domain", color: "#eab308" },
                { label: "Use Cases", color: "#22c55e" },
                { label: "Adapters", color: "#3b82f6" },
                { label: "Frameworks", color: "#9ca3af" },
              ].map(({ label, color }) => (
                <span
                  key={label}
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.65rem",
                    color,
                    background: `${color}14`,
                    border: `1px solid ${color}44`,
                    borderRadius: "3px",
                    padding: "0.1rem 0.45rem",
                  }}
                >
                  {label}
                </span>
              ))}
            </div>

            {/* Search */}
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
              placeholder="Search products… (calls SearchProductsUseCase)"
              style={{
                background: "#0d0d16",
                border: "1px solid #252535",
                borderRadius: "6px",
                padding: "0.5rem 0.75rem",
                color: "#e2e8f0",
                fontFamily: "var(--font-mono)",
                fontSize: "0.8rem",
                outline: "none",
                width: "100%",
                boxSizing: "border-box",
              }}
            />

            {/* Filters (hidden during search) */}
            {!isSearching && (
              <ProductFilter
                category={category}
                sortBy={sortBy}
                onFilterChange={handleFilterChange}
              />
            )}

            {/* Product list + detail panel */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem" }}>
              {/* Product cards */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.5rem",
                  maxHeight: "420px",
                  overflowY: "auto",
                  paddingRight: "0.25rem",
                }}
              >
                {products.length === 0 ? (
                  <div
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.8rem",
                      color: "#4b5563",
                      textAlign: "center",
                      padding: "2rem 0",
                    }}
                  >
                    No products found
                  </div>
                ) : (
                  products.map((vm) => (
                    <ProductCard
                      key={vm.id}
                      vm={vm}
                      selected={selectedDetail?.id === vm.id}
                      onClick={() => handleProductClick(vm.id)}
                    />
                  ))
                )}
              </div>

              {/* Detail panel */}
              <div
                style={{
                  background: "#0d0d16",
                  border: "1px solid #252535",
                  borderRadius: "8px",
                  padding: "1rem",
                  maxHeight: "420px",
                  overflowY: "auto",
                }}
              >
                <ProductDetail vm={selectedDetail} />
              </div>
            </div>
          </div>

          {/* RIGHT — Architecture Diagram */}
          <div
            style={{
              background: "#13131f",
              border: "1px solid #252535",
              borderRadius: "12px",
              padding: "1.5rem",
            }}
          >
            <CleanArchDiagram />
          </div>
        </div>

        {/* Bottom — Code Tabs */}
        <div style={{ borderRadius: "12px" }}>
          <div
            style={{
              marginBottom: "1rem",
              display: "flex",
              alignItems: "center",
              gap: "0.75rem",
            }}
          >
            <h3
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.7rem",
                letterSpacing: "0.12em",
                color: "#6b7280",
                textTransform: "uppercase",
                margin: 0,
              }}
            >
              Source Code — Layer by Layer
            </h3>
            <div style={{ height: "1px", flex: 1, background: "#252535" }} />
          </div>
          <CodeTabs />
        </div>
      </main>
    </div>
  );
}
