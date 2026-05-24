import { WeatherData } from "../core/domain/WeatherData";
import { ForecastDay } from "../core/domain/WeatherData";

export interface IWeatherPort {
  getWeather(city: string): Promise<WeatherData>;
  getForecast(city: string): Promise<ForecastDay[]>;
}
