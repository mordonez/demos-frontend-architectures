"use client";

// PRESENTATION LAYER — Component
// Filter and sort UI. No domain types — uses plain string literals
// that match Category values without importing the domain type.

export type FilterCategory = "electronics" | "clothing" | "books" | "home" | "all";
export type FilterSort = "price" | "rating" | "none";

export function ProductFilter({
  category,
  sortBy,
  onFilterChange,
}: {
  category: FilterCategory;
  sortBy: FilterSort;
  onFilterChange: (f: { category: FilterCategory; sortBy: FilterSort }) => void;
}) {
  const categories: { value: FilterCategory; label: string }[] = [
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
      <div style={{ width: "1px", height: "16px", background: "#252535", flexShrink: 0 }} />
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
