"use client";

import { useState, useCallback, useEffect } from "react";
import DemoNav from "@/components/DemoNav";

// ═══════════════════════════════════════════════════════════════
// CORE DOMAIN — isolated, no framework dependencies
// ═══════════════════════════════════════════════════════════════

interface WeatherData {
  city: string;
  temperature: number;
  humidity: number;
  condition: string;
  windSpeed: number;
  emoji: string;
  feelsLike: number;
}

interface ForecastDay {
  day: string;
  high: number;
  low: number;
  condition: string;
  emoji: string;
}

// PORT (inbound) — the contract the core exposes to the outside world
interface IWeatherPort {
  getWeather(city: string): Promise<WeatherData>;
  getForecast(city: string): Promise<ForecastDay[]>;
}

// Core service — pure business logic, depends only on the port
class WeatherService {
  constructor(private weatherPort: IWeatherPort) {}

  async getCurrentWeather(city: string): Promise<WeatherData> {
    return this.weatherPort.getWeather(city);
  }

  async getWeekForecast(city: string): Promise<ForecastDay[]> {
    return this.weatherPort.getForecast(city);
  }

  celsiusToFahrenheit(c: number): number {
    return Math.round(c * 1.8 + 32);
  }

  getComfortIndex(temp: number, humidity: number): string {
    const heatIndex = temp - (0.55 - 0.0055 * humidity) * (temp - 14.5);
    if (heatIndex < 10) return "Cold";
    if (heatIndex < 18) return "Cool";
    if (heatIndex < 24) return "Comfortable";
    if (heatIndex < 30) return "Warm";
    return "Hot";
  }

  getComfortColor(index: string): string {
    const map: Record<string, string> = {
      Cold: "#60a5fa",
      Cool: "#34d399",
      Comfortable: "#14b8a6",
      Warm: "#f59e0b",
      Hot: "#ef4444",
    };
    return map[index] ?? "#14b8a6";
  }
}

// ═══════════════════════════════════════════════════════════════
// ADAPTER 1 — Mock / Static Data
// ═══════════════════════════════════════════════════════════════

const MOCK_WEATHER: Record<string, WeatherData> = {
  "New York": {
    city: "New York",
    temperature: 22,
    feelsLike: 20,
    humidity: 65,
    condition: "Partly Cloudy",
    windSpeed: 14,
    emoji: "⛅",
  },
  London: {
    city: "London",
    temperature: 15,
    feelsLike: 13,
    humidity: 80,
    condition: "Rainy",
    windSpeed: 20,
    emoji: "🌧️",
  },
  Tokyo: {
    city: "Tokyo",
    temperature: 28,
    feelsLike: 31,
    humidity: 70,
    condition: "Sunny",
    windSpeed: 8,
    emoji: "☀️",
  },
  Sydney: {
    city: "Sydney",
    temperature: 18,
    feelsLike: 17,
    humidity: 60,
    condition: "Windy",
    windSpeed: 30,
    emoji: "💨",
  },
};

const MOCK_FORECAST: Record<string, ForecastDay[]> = {
  "New York": [
    { day: "Mon", high: 23, low: 16, condition: "Sunny", emoji: "☀️" },
    { day: "Tue", high: 21, low: 14, condition: "Cloudy", emoji: "☁️" },
    { day: "Wed", high: 18, low: 12, condition: "Rainy", emoji: "🌧️" },
    { day: "Thu", high: 20, low: 13, condition: "Partly Cloudy", emoji: "⛅" },
    { day: "Fri", high: 25, low: 17, condition: "Sunny", emoji: "☀️" },
    { day: "Sat", high: 26, low: 18, condition: "Sunny", emoji: "☀️" },
    { day: "Sun", high: 22, low: 15, condition: "Windy", emoji: "💨" },
  ],
  London: [
    { day: "Mon", high: 16, low: 10, condition: "Rainy", emoji: "🌧️" },
    { day: "Tue", high: 14, low: 9, condition: "Stormy", emoji: "⛈️" },
    { day: "Wed", high: 15, low: 10, condition: "Cloudy", emoji: "☁️" },
    { day: "Thu", high: 17, low: 11, condition: "Partly Cloudy", emoji: "⛅" },
    { day: "Fri", high: 18, low: 12, condition: "Partly Cloudy", emoji: "⛅" },
    { day: "Sat", high: 20, low: 13, condition: "Sunny", emoji: "☀️" },
    { day: "Sun", high: 16, low: 11, condition: "Rainy", emoji: "🌧️" },
  ],
  Tokyo: [
    { day: "Mon", high: 29, low: 23, condition: "Sunny", emoji: "☀️" },
    { day: "Tue", high: 30, low: 24, condition: "Sunny", emoji: "☀️" },
    { day: "Wed", high: 27, low: 21, condition: "Partly Cloudy", emoji: "⛅" },
    { day: "Thu", high: 25, low: 20, condition: "Rainy", emoji: "🌧️" },
    { day: "Fri", high: 28, low: 22, condition: "Cloudy", emoji: "☁️" },
    { day: "Sat", high: 31, low: 25, condition: "Sunny", emoji: "☀️" },
    { day: "Sun", high: 32, low: 26, condition: "Sunny", emoji: "☀️" },
  ],
  Sydney: [
    { day: "Mon", high: 19, low: 13, condition: "Windy", emoji: "💨" },
    { day: "Tue", high: 17, low: 12, condition: "Rainy", emoji: "🌧️" },
    { day: "Wed", high: 16, low: 11, condition: "Stormy", emoji: "⛈️" },
    { day: "Thu", high: 18, low: 12, condition: "Cloudy", emoji: "☁️" },
    { day: "Fri", high: 21, low: 14, condition: "Partly Cloudy", emoji: "⛅" },
    { day: "Sat", high: 23, low: 15, condition: "Sunny", emoji: "☀️" },
    { day: "Sun", high: 20, low: 14, condition: "Windy", emoji: "💨" },
  ],
};

class MockWeatherAdapter implements IWeatherPort {
  async getWeather(city: string): Promise<WeatherData> {
    const data = MOCK_WEATHER[city];
    if (!data) throw new Error(`City not found: ${city}`);
    return { ...data };
  }

  async getForecast(city: string): Promise<ForecastDay[]> {
    const forecast = MOCK_FORECAST[city];
    if (!forecast) throw new Error(`Forecast not found: ${city}`);
    return [...forecast];
  }
}

// ═══════════════════════════════════════════════════════════════
// ADAPTER 2 — Simulated Live Data (generates random realistic data)
// ═══════════════════════════════════════════════════════════════

const CONDITIONS = [
  { name: "Sunny", emoji: "☀️" },
  { name: "Partly Cloudy", emoji: "⛅" },
  { name: "Cloudy", emoji: "☁️" },
  { name: "Rainy", emoji: "🌧️" },
  { name: "Stormy", emoji: "⛈️" },
  { name: "Windy", emoji: "💨" },
  { name: "Foggy", emoji: "🌫️" },
];

const BASE_TEMPS: Record<string, number> = {
  "New York": 20,
  London: 13,
  Tokyo: 26,
  Sydney: 17,
};

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

class SimulatedLiveWeatherAdapter implements IWeatherPort {
  private seededRandom(seed: number): number {
    // Deterministic per-render but different from mock data
    const x = Math.sin(seed + Date.now() * 0.00001) * 10000;
    return x - Math.floor(x);
  }

  async getWeather(city: string): Promise<WeatherData> {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 200));

    const base = BASE_TEMPS[city] ?? 20;
    const r = () => Math.random();
    const temp = Math.round(base + (r() - 0.5) * 14);
    const humidity = Math.round(40 + r() * 55);
    const condition = CONDITIONS[Math.floor(r() * CONDITIONS.length)];
    const windSpeed = Math.round(5 + r() * 40);
    const feelsLike = Math.round(temp - (r() - 0.5) * 4);

    return {
      city,
      temperature: temp,
      feelsLike,
      humidity,
      condition: condition.name,
      windSpeed,
      emoji: condition.emoji,
    };
  }

  async getForecast(city: string): Promise<ForecastDay[]> {
    await new Promise((resolve) => setTimeout(resolve, 150));

    const base = BASE_TEMPS[city] ?? 20;
    return DAYS.map((day) => {
      const r = () => Math.random();
      const condition = CONDITIONS[Math.floor(r() * CONDITIONS.length)];
      const high = Math.round(base + r() * 10);
      const low = Math.round(high - 5 - r() * 8);
      return { day, high, low, condition: condition.name, emoji: condition.emoji };
    });
  }
}

// ═══════════════════════════════════════════════════════════════
// FRAMEWORKS & DRIVERS — React UI
// ═══════════════════════════════════════════════════════════════

const CITIES = ["New York", "London", "Tokyo", "Sydney"] as const;
type City = (typeof CITIES)[number];

// Adapter factory — swapping adapters changes data source, not the core
function createWeatherService(adapter: "mock" | "live"): WeatherService {
  const port =
    adapter === "mock" ? new MockWeatherAdapter() : new SimulatedLiveWeatherAdapter();
  return new WeatherService(port);
}

function WeatherCard({ data, service }: { data: WeatherData; service: WeatherService }) {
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
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "0.75rem" }}>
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
      <div style={{ display: "flex", alignItems: "baseline", gap: "0.5rem", marginBottom: "0.5rem" }}>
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
        <span style={{ fontFamily: "var(--font-mono)", fontSize: "1rem", color: "#4b5563" }}>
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
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "0.5rem" }}>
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
            <div style={{ fontSize: "1rem", marginBottom: "0.2rem" }}>{stat.icon}</div>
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

function ForecastRow({ forecast }: { forecast: ForecastDay[] }) {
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
      <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: "0.3rem" }}>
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
            <div style={{ fontSize: "1.1rem", marginBottom: "0.25rem" }}>{day.emoji}</div>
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

function AdapterToggle({
  adapter,
  onChange,
}: {
  adapter: "mock" | "live";
  onChange: (a: "mock" | "live") => void;
}) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "0.75rem",
        background: "#0d0d16",
        border: "1px solid #252535",
        borderRadius: "8px",
        padding: "0.6rem 0.9rem",
      }}
    >
      <span
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "0.7rem",
          color: "#6b7280",
          letterSpacing: "0.06em",
        }}
      >
        ADAPTER:
      </span>
      <div style={{ display: "flex", gap: "0.35rem" }}>
        {(["mock", "live"] as const).map((a) => (
          <button
            key={a}
            onClick={() => onChange(a)}
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.72rem",
              padding: "0.25rem 0.7rem",
              borderRadius: "5px",
              border: `1px solid ${adapter === a ? "#14b8a6" : "#252535"}`,
              background: adapter === a ? "rgba(20,184,166,0.12)" : "transparent",
              color: adapter === a ? "#14b8a6" : "#6b7280",
              cursor: "pointer",
              fontWeight: adapter === a ? 600 : 400,
              transition: "all 0.15s",
            }}
          >
            {a === "mock" ? "Mock Data" : "Simulated Live"}
          </button>
        ))}
      </div>
      <div
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "0.65rem",
          color: adapter === "live" ? "#14b8a6" : "#4b5563",
          marginLeft: "0.25rem",
        }}
      >
        {adapter === "live" ? "● Simulating API…" : "● Static dataset"}
      </div>
    </div>
  );
}

// Hexagon SVG diagram
function HexDiagram({ activeAdapter }: { activeAdapter: "mock" | "live" }) {
  // Hexagon points helper
  const hex = (cx: number, cy: number, r: number) => {
    return Array.from({ length: 6 }, (_, i) => {
      const angle = (Math.PI / 3) * i - Math.PI / 6;
      return `${cx + r * Math.cos(angle)},${cy + r * Math.sin(angle)}`;
    }).join(" ");
  };

  const cx = 140;
  const cy = 140;

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", gap: "1rem" }}>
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
        Hexagonal Diagram
      </h3>

      <div style={{ display: "flex", justifyContent: "center" }}>
        <svg width="280" height="280" viewBox="0 0 280 280">
          {/* Outer hexagon — Adapters layer */}
          <polygon
            points={hex(cx, cy, 118)}
            fill="rgba(20,184,166,0.04)"
            stroke="rgba(20,184,166,0.25)"
            strokeWidth="1"
            strokeDasharray="4,3"
          />

          {/* Middle hexagon — Ports */}
          <polygon
            points={hex(cx, cy, 80)}
            fill="rgba(20,184,166,0.07)"
            stroke="rgba(20,184,166,0.4)"
            strokeWidth="1.5"
          />

          {/* Inner hexagon — Core Domain */}
          <polygon
            points={hex(cx, cy, 44)}
            fill="rgba(20,184,166,0.15)"
            stroke="#14b8a6"
            strokeWidth="2"
          />

          {/* Core label */}
          <text x={cx} y={cy - 8} textAnchor="middle" fill="#14b8a6" fontSize="9" fontFamily="monospace" fontWeight="bold">
            Core
          </text>
          <text x={cx} y={cy + 4} textAnchor="middle" fill="#14b8a688" fontSize="8" fontFamily="monospace">
            WeatherService
          </text>
          <text x={cx} y={cy + 15} textAnchor="middle" fill="#14b8a666" fontSize="7" fontFamily="monospace">
            + IWeatherPort
          </text>

          {/* Port labels on the hexagon edge (top & bottom) */}
          <text x={cx} y={cy - 88} textAnchor="middle" fill="#5eead4" fontSize="7.5" fontFamily="monospace">
            IWeatherPort
          </text>
          <text x={cx} y={cy - 78} textAnchor="middle" fill="#2dd4bf44" fontSize="6.5" fontFamily="monospace">
            (port)
          </text>

          {/* Adapter 1 — Mock — left side */}
          <rect
            x="2"
            y="105"
            width="62"
            height="36"
            rx="5"
            fill={activeAdapter === "mock" ? "rgba(20,184,166,0.18)" : "rgba(20,184,166,0.06)"}
            stroke={activeAdapter === "mock" ? "#14b8a6" : "rgba(20,184,166,0.3)"}
            strokeWidth={activeAdapter === "mock" ? "1.5" : "1"}
          />
          <text x="33" y="120" textAnchor="middle" fill={activeAdapter === "mock" ? "#14b8a6" : "#5eead466"} fontSize="7.5" fontFamily="monospace" fontWeight="bold">
            Mock
          </text>
          <text x="33" y="131" textAnchor="middle" fill={activeAdapter === "mock" ? "#2dd4bf" : "#4b5563"} fontSize="6.5" fontFamily="monospace">
            Adapter
          </text>

          {/* Line from Mock adapter to port */}
          <line x1="64" y1="123" x2="90" y2="123" stroke={activeAdapter === "mock" ? "#14b8a6" : "#252535"} strokeWidth="1.5" markerEnd="url(#arr-teal)" />

          {/* Adapter 2 — Live — right side */}
          <rect
            x="216"
            y="105"
            width="62"
            height="36"
            rx="5"
            fill={activeAdapter === "live" ? "rgba(20,184,166,0.18)" : "rgba(20,184,166,0.06)"}
            stroke={activeAdapter === "live" ? "#14b8a6" : "rgba(20,184,166,0.3)"}
            strokeWidth={activeAdapter === "live" ? "1.5" : "1"}
          />
          <text x="247" y="120" textAnchor="middle" fill={activeAdapter === "live" ? "#14b8a6" : "#5eead466"} fontSize="7.5" fontFamily="monospace" fontWeight="bold">
            Simulated
          </text>
          <text x="247" y="131" textAnchor="middle" fill={activeAdapter === "live" ? "#2dd4bf" : "#4b5563"} fontSize="6.5" fontFamily="monospace">
            Live Adapter
          </text>

          {/* Line from Live adapter to port */}
          <line x1="216" y1="123" x2="190" y2="123" stroke={activeAdapter === "live" ? "#14b8a6" : "#252535"} strokeWidth="1.5" markerEnd="url(#arr-teal)" />

          {/* React UI — below */}
          <rect
            x="95"
            y="230"
            width="90"
            height="32"
            rx="5"
            fill="rgba(99,102,241,0.1)"
            stroke="rgba(99,102,241,0.4)"
            strokeWidth="1"
          />
          <text x={cx} y="248" textAnchor="middle" fill="#818cf8" fontSize="8" fontFamily="monospace" fontWeight="bold">
            React UI
          </text>
          <text x={cx} y="258" textAnchor="middle" fill="#4b5563" fontSize="6.5" fontFamily="monospace">
            Frameworks Layer
          </text>

          {/* Line from React UI to core */}
          <line x1={cx} y1="230" x2={cx} y2="196" stroke="#6366f1" strokeWidth="1.5" strokeDasharray="3,2" markerEnd="url(#arr-indigo)" />

          {/* "same interface" annotation */}
          <text x={cx} y="96" textAnchor="middle" fill="#4b5563" fontSize="6.5" fontFamily="monospace">
            same interface →
          </text>

          <defs>
            <marker id="arr-teal" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
              <path d="M0,0 L0,6 L6,3 z" fill="#14b8a6" />
            </marker>
            <marker id="arr-indigo" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
              <path d="M0,0 L0,6 L6,3 z" fill="#6366f1" />
            </marker>
          </defs>
        </svg>
      </div>

      {/* Legend */}
      <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
        {[
          { label: "Core Domain", sublabel: "WeatherService + IWeatherPort", color: "#14b8a6", border: "#14b8a6" },
          { label: "Ports", sublabel: "Interface contracts on the boundary", color: "#2dd4bf", border: "rgba(20,184,166,0.5)" },
          { label: "Adapters", sublabel: "Mock & SimulatedLive — same port", color: "#5eead4", border: "rgba(20,184,166,0.3)" },
          { label: "Frameworks", sublabel: "React UI, driving the core", color: "#818cf8", border: "rgba(99,102,241,0.4)" },
        ].map((item) => (
          <div key={item.label} style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
            <div
              style={{
                width: "10px",
                height: "10px",
                borderRadius: "2px",
                background: `${item.color}20`,
                border: `1.5px solid ${item.border}`,
                flexShrink: 0,
              }}
            />
            <div>
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.72rem",
                  color: item.color,
                  fontWeight: 600,
                }}
              >
                {item.label}
              </span>
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.65rem",
                  color: "#4b5563",
                  marginLeft: "0.4rem",
                }}
              >
                — {item.sublabel}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Key insight */}
      <div
        style={{
          background: "rgba(20,184,166,0.05)",
          border: "1px solid rgba(20,184,166,0.2)",
          borderRadius: "8px",
          padding: "0.75rem",
          marginTop: "auto",
        }}
      >
        <div
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.62rem",
            color: "#14b8a6",
            letterSpacing: "0.1em",
            marginBottom: "0.35rem",
          }}
        >
          KEY INSIGHT
        </div>
        <div
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.73rem",
            color: "#9ca3af",
            lineHeight: 1.6,
          }}
        >
          The{" "}
          <span style={{ color: "#14b8a6" }}>core domain never changes</span> when
          you swap adapters. Toggle between Mock and Live above — the{" "}
          <span style={{ color: "#14b8a6" }}>WeatherService</span> is identical,
          only the adapter plugged into the port differs.
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// CODE TABS
// ─────────────────────────────────────────────

const CORE_CODE = `// ── CORE DOMAIN ──────────────────────────────────────────
// No React, no HTTP, no DB. Pure TypeScript.

interface WeatherData {
  city: string; temperature: number; humidity: number
  condition: string; windSpeed: number; emoji: string; feelsLike: number
}

interface ForecastDay {
  day: string; high: number; low: number
  condition: string; emoji: string
}

// PORT — the contract the core exposes at its boundary
interface IWeatherPort {
  getWeather(city: string): Promise<WeatherData>
  getForecast(city: string): Promise<ForecastDay[]>
}

// Core service — only depends on the port interface
class WeatherService {
  constructor(private weatherPort: IWeatherPort) {}

  async getCurrentWeather(city: string): Promise<WeatherData> {
    return this.weatherPort.getWeather(city)
  }

  async getWeekForecast(city: string): Promise<ForecastDay[]> {
    return this.weatherPort.getForecast(city)
  }

  celsiusToFahrenheit(c: number): number {
    return Math.round(c * 1.8 + 32)
  }

  getComfortIndex(temp: number, humidity: number): string {
    const hi = temp - (0.55 - 0.0055 * humidity) * (temp - 14.5)
    if (hi < 10) return 'Cold'
    if (hi < 18) return 'Cool'
    if (hi < 24) return 'Comfortable'
    if (hi < 30) return 'Warm'
    return 'Hot'
  }
}`;

const MOCK_CODE = `// ── ADAPTER 1: MockWeatherAdapter ──────────────────────
// Implements IWeatherPort with static data.
// Zero network calls — perfect for tests and demos.

class MockWeatherAdapter implements IWeatherPort {
  private data: Record<string, WeatherData> = {
    'New York': {
      temperature: 22, humidity: 65,
      condition: 'Partly Cloudy', windSpeed: 14, emoji: '⛅',
      feelsLike: 20, city: 'New York'
    },
    'London': {
      temperature: 15, humidity: 80,
      condition: 'Rainy', windSpeed: 20, emoji: '🌧️',
      feelsLike: 13, city: 'London'
    },
    'Tokyo': {
      temperature: 28, humidity: 70,
      condition: 'Sunny', windSpeed: 8, emoji: '☀️',
      feelsLike: 31, city: 'Tokyo'
    },
    'Sydney': {
      temperature: 18, humidity: 60,
      condition: 'Windy', windSpeed: 30, emoji: '💨',
      feelsLike: 17, city: 'Sydney'
    },
  }

  async getWeather(city: string): Promise<WeatherData> {
    const entry = this.data[city]
    if (!entry) throw new Error(\`City not found: \${city}\`)
    return { ...entry }
  }

  async getForecast(city: string): Promise<ForecastDay[]> {
    return MOCK_FORECAST[city] ?? []
  }
}`;

const LIVE_CODE = `// ── ADAPTER 2: SimulatedLiveWeatherAdapter ─────────────
// Implements the SAME IWeatherPort with random data.
// Simulates a real API with artificial latency.
// The core WeatherService doesn't know which adapter it uses.

class SimulatedLiveWeatherAdapter implements IWeatherPort {
  async getWeather(city: string): Promise<WeatherData> {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 200))

    const base = BASE_TEMPS[city] ?? 20
    const temp = Math.round(base + (Math.random() - 0.5) * 14)
    const humidity = Math.round(40 + Math.random() * 55)
    const condition = CONDITIONS[
      Math.floor(Math.random() * CONDITIONS.length)
    ]
    return {
      city,
      temperature: temp,
      humidity,
      condition: condition.name,
      windSpeed: Math.round(5 + Math.random() * 40),
      emoji: condition.emoji,
      feelsLike: Math.round(temp + (Math.random() - 0.5) * 4),
    }
  }

  async getForecast(city: string): Promise<ForecastDay[]> {
    await new Promise(resolve => setTimeout(resolve, 150))
    const base = BASE_TEMPS[city] ?? 20
    return DAYS.map(day => {
      const condition = CONDITIONS[Math.floor(Math.random() * CONDITIONS.length)]
      const high = Math.round(base + Math.random() * 10)
      return { day, high, low: Math.round(high - 5 - Math.random() * 8),
               condition: condition.name, emoji: condition.emoji }
    })
  }
}`;

const WIRING_CODE = `// ── COMPOSITION ROOT (wiring adapters to core) ──────────
// The only place where concrete adapter types are mentioned.

// Factory: swap adapter = swap data source, core unchanged
function createWeatherService(
  adapter: 'mock' | 'live'
): WeatherService {
  const port = adapter === 'mock'
    ? new MockWeatherAdapter()
    : new SimulatedLiveWeatherAdapter()

  // Core domain gets the port, not the concrete class
  return new WeatherService(port)
}

// React page usage
export default function HexagonalPage() {
  const [adapter, setAdapter] = useState<'mock' | 'live'>('mock')
  const [service, setService] = useState(
    () => createWeatherService('mock')
  )

  // Swapping adapters: just recreate the service
  const handleAdapterChange = (a: 'mock' | 'live') => {
    setAdapter(a)
    setService(createWeatherService(a))  // core is identical
  }

  // ... render weather using service.getCurrentWeather(city)
}`;

const HEX_TABS = [
  { label: "Core Domain", code: CORE_CODE, color: "#14b8a6" },
  { label: "Mock Adapter", code: MOCK_CODE, color: "#22c55e" },
  { label: "Live Adapter", code: LIVE_CODE, color: "#f59e0b" },
  { label: "Wiring", code: WIRING_CODE, color: "#6366f1" },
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
            /\b(class|function|const|let|type|interface|return|if|async|await|new|private|void|string|boolean|number|implements|extends|Record)\b/g,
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
        {HEX_TABS.map((tab, i) => (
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
        <CodeHighlight code={HEX_TABS[activeTab].code} />
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// MAIN PAGE
// ─────────────────────────────────────────────

export default function HexagonalPage() {
  const [selectedCity, setSelectedCity] = useState<City>("Tokyo");
  const [adapterType, setAdapterType] = useState<"mock" | "live">("mock");
  const [service, setService] = useState<WeatherService>(() =>
    createWeatherService("mock")
  );
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [forecast, setForecast] = useState<ForecastDay[]>([]);
  const [loading, setLoading] = useState(false);

  const loadWeather = useCallback(
    async (city: City, svc: WeatherService) => {
      setLoading(true);
      try {
        const [w, f] = await Promise.all([
          svc.getCurrentWeather(city),
          svc.getWeekForecast(city),
        ]);
        setWeather(w);
        setForecast(f);
      } finally {
        setLoading(false);
      }
    },
    []
  );

  useEffect(() => {
    loadWeather(selectedCity, service);
  }, [selectedCity, service, loadWeather]);

  const handleAdapterChange = useCallback((a: "mock" | "live") => {
    setAdapterType(a);
    const newService = createWeatherService(a);
    setService(newService);
  }, []);

  return (
    <div style={{ minHeight: "100vh", background: "#0d0d16", color: "#e2e8f0" }}>
      <DemoNav
        title="Hexagonal Architecture"
        subtitle="Ports & Adapters — Weather App"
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
                Weather App
              </h2>
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.65rem",
                  letterSpacing: "0.1em",
                  color: "#14b8a6",
                  background: "rgba(20,184,166,0.1)",
                  border: "1px solid rgba(20,184,166,0.3)",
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
                { label: "Core Domain", color: "#14b8a6" },
                { label: "IWeatherPort", color: "#2dd4bf" },
                { label: "Mock Adapter", color: "#22c55e" },
                { label: "Live Adapter", color: "#f59e0b" },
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

            {/* Adapter toggle */}
            <AdapterToggle adapter={adapterType} onChange={handleAdapterChange} />

            {/* City selector */}
            <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap" }}>
              {CITIES.map((city) => (
                <button
                  key={city}
                  onClick={() => setSelectedCity(city)}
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

            {/* Weather display */}
            {weather && !loading ? (
              <>
                <WeatherCard data={weather} service={service} />
                {forecast.length > 0 && <ForecastRow forecast={forecast} />}
              </>
            ) : (
              <div
                style={{
                  height: "200px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#4b5563",
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.8rem",
                }}
              >
                {loading ? "Fetching weather…" : "Select a city"}
              </div>
            )}

            {/* Adapter swap notice */}
            <div
              style={{
                background: "rgba(20,184,166,0.05)",
                border: "1px solid rgba(20,184,166,0.15)",
                borderRadius: "6px",
                padding: "0.6rem 0.75rem",
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.72rem",
                  color: "#5eead4",
                }}
              >
                Toggle between adapters above.{" "}
              </span>
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.72rem",
                  color: "#4b5563",
                }}
              >
                The{" "}
                <span style={{ color: "#14b8a6" }}>WeatherService core</span> is
                unchanged — only the adapter plugged into{" "}
                <span style={{ color: "#14b8a6" }}>IWeatherPort</span> swaps.
              </span>
            </div>
          </div>

          {/* RIGHT — Hex Diagram */}
          <div
            style={{
              background: "#13131f",
              border: "1px solid #252535",
              borderRadius: "12px",
              padding: "1.5rem",
            }}
          >
            <HexDiagram activeAdapter={adapterType} />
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
              Source Code — Core vs Adapters
            </h3>
            <div style={{ height: "1px", flex: 1, background: "#252535" }} />
          </div>
          <CodeTabs />
        </div>
      </main>
    </div>
  );
}
