"use client";

// ═══════════════════════════════════════════════════════════════
// COMPOSITION ROOT — wires all layers together
// Imports from every layer; instantiates infrastructure and use cases.
// ═══════════════════════════════════════════════════════════════

import { useState, useEffect, useCallback } from "react";
import DemoNav from "@/components/DemoNav";

// Domain
import { Category } from "./domain/entities/Product";

// Application
import { GetAllProductsUseCase } from "./application/usecases/GetAllProductsUseCase";
import { SearchProductsUseCase } from "./application/usecases/SearchProductsUseCase";
import { GetProductDetailsUseCase } from "./application/usecases/GetProductDetailsUseCase";

// Infrastructure
import { InMemoryProductRepository } from "./infrastructure/repositories/InMemoryProductRepository";

// Presentation — View Models
import { ProductCardVM, ProductDetailVM } from "./presentation/viewmodels/ProductCardVM";

// Presentation — Presenter
import { ProductPresenter } from "./presentation/presenters/ProductPresenter";

// Presentation — Components
import { ProductCard } from "./presentation/components/ProductCard";
import { ProductFilter, FilterCategory, FilterSort } from "./presentation/components/ProductFilter";
import { ProductDetail } from "./presentation/components/ProductDetail";

// ─────────────────────────────────────────────
// Singleton wiring (Composition Root)
// ─────────────────────────────────────────────
const repository = new InMemoryProductRepository();
const presenter = new ProductPresenter();
const getAllProducts = new GetAllProductsUseCase(repository);
const searchProducts = new SearchProductsUseCase(repository);
const getProductDetails = new GetProductDetailsUseCase(repository);

// ─────────────────────────────────────────────
// CODE TABS (static strings — no layer imports needed)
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

// ─────────────────────────────────────────────
// DIAGRAM COMPONENT (self-contained, no layer imports)
// ─────────────────────────────────────────────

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
// CODE HIGHLIGHT + TABS (self-contained)
// ─────────────────────────────────────────────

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
// MAIN PAGE — Composition Root
// ─────────────────────────────────────────────

export default function CleanArchPage() {
  const [products, setProducts] = useState<ProductCardVM[]>([]);
  const [selectedDetail, setSelectedDetail] = useState<ProductDetailVM | null>(null);
  const [category, setCategory] = useState<FilterCategory>("all");
  const [sortBy, setSortBy] = useState<FilterSort>("none");
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);

  const loadProducts = useCallback(async () => {
    const filter: { category?: Category; sortBy?: "price" | "rating" } = {};
    if (category !== "all") filter.category = category as Category;
    if (sortBy !== "none") filter.sortBy = sortBy as "price" | "rating";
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
    (f: { category: FilterCategory; sortBy: FilterSort }) => {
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
