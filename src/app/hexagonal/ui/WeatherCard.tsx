"use client";

import { WeatherData } from "../core/domain/WeatherData";
import { WeatherService } from "../core/services/WeatherService";

export function WeatherCard({
  data,
  service,
}: {
  data: WeatherData;
  service: WeatherService;
}) {
  const comfort = service.getComfortIndex(data.temperature, data.humidity);
  const comfortColor = service.getComfortColor(comfort);
  const fahrenheit = service.celsiusToFahrenheit(data.temperature);

  return (
    <div
      style={{
        background: "#0d0d16",
        border: "1px solid #252535",
        borderRadius: "10px",
        padding: "1.25rem",
      }}
    >
      {/* City + condition */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          marginBottom: "0.75rem",
        }}
      >
        <div>
          <div
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.72rem",
              color: "#6b7280",
              letterSpacing: "0.08em",
              marginBottom: "0.2rem",
            }}
          >
            CURRENT WEATHER
          </div>
          <div
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "1rem",
              fontWeight: 700,
              color: "#e2e8f0",
            }}
          >
            {data.city}
          </div>
        </div>
        <span style={{ fontSize: "2.5rem", lineHeight: 1 }}>{data.emoji}</span>
      </div>

      {/* Temperature */}
      <div
        style={{
          display: "flex",
          alignItems: "baseline",
          gap: "0.5rem",
          marginBottom: "0.5rem",
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "2.75rem",
            fontWeight: 700,
            color: "#14b8a6",
            lineHeight: 1,
          }}
        >
          {data.temperature}°C
        </span>
        <span
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "1rem",
            color: "#4b5563",
          }}
        >
          {fahrenheit}°F
        </span>
      </div>

      <div
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "0.82rem",
          color: "#94a3b8",
          marginBottom: "1rem",
        }}
      >
        {data.condition} · Feels like {data.feelsLike}°C
      </div>

      {/* Stats grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          gap: "0.5rem",
        }}
      >
        {[
          { label: "Humidity", value: `${data.humidity}%`, icon: "💧" },
          { label: "Wind", value: `${data.windSpeed} km/h`, icon: "💨" },
          {
            label: "Comfort",
            value: comfort,
            icon: "🌡️",
            color: comfortColor,
          },
        ].map((stat) => (
          <div
            key={stat.label}
            style={{
              background: "#13131f",
              border: "1px solid #252535",
              borderRadius: "6px",
              padding: "0.5rem",
              textAlign: "center",
            }}
          >
            <div style={{ fontSize: "1rem", marginBottom: "0.2rem" }}>
              {stat.icon}
            </div>
            <div
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.78rem",
                fontWeight: 600,
                color: stat.color ?? "#e2e8f0",
              }}
            >
              {stat.value}
            </div>
            <div
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.62rem",
                color: "#4b5563",
                marginTop: "0.1rem",
              }}
            >
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
