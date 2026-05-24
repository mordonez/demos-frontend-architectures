"use client";

import { ForecastDay } from "../core/domain/WeatherData";

export function ForecastGrid({ forecast }: { forecast: ForecastDay[] }) {
  return (
    <div
      style={{
        background: "#0d0d16",
        border: "1px solid #252535",
        borderRadius: "10px",
        padding: "1rem",
      }}
    >
      <div
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "0.65rem",
          color: "#6b7280",
          letterSpacing: "0.08em",
          marginBottom: "0.75rem",
        }}
      >
        7-DAY FORECAST
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(7, 1fr)",
          gap: "0.3rem",
        }}
      >
        {forecast.map((day) => (
          <div
            key={day.day}
            style={{
              background: "#13131f",
              border: "1px solid #252535",
              borderRadius: "6px",
              padding: "0.5rem 0.25rem",
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.62rem",
                color: "#6b7280",
                marginBottom: "0.25rem",
              }}
            >
              {day.day}
            </div>
            <div style={{ fontSize: "1.1rem", marginBottom: "0.25rem" }}>
              {day.emoji}
            </div>
            <div
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.7rem",
                fontWeight: 600,
                color: "#e2e8f0",
              }}
            >
              {day.high}°
            </div>
            <div
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.65rem",
                color: "#4b5563",
              }}
            >
              {day.low}°
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
