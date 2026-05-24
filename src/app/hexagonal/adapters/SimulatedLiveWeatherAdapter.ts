import { IWeatherPort } from "../ports/IWeatherPort";
import { WeatherData, ForecastDay } from "../core/domain/WeatherData";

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

export class SimulatedLiveWeatherAdapter implements IWeatherPort {
  async getWeather(city: string): Promise<WeatherData> {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 200));

    const base = BASE_TEMPS[city] ?? 20;
    const r = () => Math.random();
    const temp = Math.round(base + (r() - 0.5) * 14);
    const humidity = Math.round(40 + r() * 55);
    const condition = CONDITIONS[Math.floor(r() * CONDITIONS.length)] ?? CONDITIONS[0];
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
      const condition = CONDITIONS[Math.floor(r() * CONDITIONS.length)] ?? CONDITIONS[0];
      const high = Math.round(base + r() * 10);
      const low = Math.round(high - 5 - r() * 8);
      return {
        day,
        high,
        low,
        condition: condition.name,
        emoji: condition.emoji,
      };
    });
  }
}
