import { IWeatherPort } from "../../ports/IWeatherPort";
import { WeatherData, ForecastDay } from "../domain/WeatherData";

export class WeatherService {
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
