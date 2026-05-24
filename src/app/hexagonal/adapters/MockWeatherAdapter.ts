import { IWeatherPort } from "../ports/IWeatherPort";
import { WeatherData, ForecastDay } from "../core/domain/WeatherData";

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

export class MockWeatherAdapter implements IWeatherPort {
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
