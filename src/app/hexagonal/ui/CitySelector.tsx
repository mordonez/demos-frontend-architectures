"use client";

export const CITIES = ["New York", "London", "Tokyo", "Sydney"] as const;
export type City = (typeof CITIES)[number];

export function CitySelector({
  selectedCity,
  loading,
  onSelect,
}: {
  selectedCity: City;
  loading: boolean;
  onSelect: (city: City) => void;
}) {
  return (
    <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap" }}>
      {CITIES.map((city) => (
        <button
          key={city}
          onClick={() => onSelect(city)}
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.75rem",
            padding: "0.3rem 0.8rem",
            borderRadius: "6px",
            border: `1px solid ${selectedCity === city ? "#14b8a6" : "#252535"}`,
            background:
              selectedCity === city ? "rgba(20,184,166,0.12)" : "transparent",
            color: selectedCity === city ? "#14b8a6" : "#6b7280",
            cursor: "pointer",
            fontWeight: selectedCity === city ? 600 : 400,
            transition: "all 0.15s",
          }}
        >
          {city}
        </button>
      ))}
      {loading && (
        <span
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.72rem",
            color: "#14b8a6",
            alignSelf: "center",
            marginLeft: "0.25rem",
          }}
        >
          Loading…
        </span>
      )}
    </div>
  );
}
