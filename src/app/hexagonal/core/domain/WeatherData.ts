export interface WeatherData {
  city: string;
  temperature: number;
  humidity: number;
  condition: string;
  windSpeed: number;
  emoji: string;
  feelsLike: number;
}

export interface ForecastDay {
  day: string;
  high: number;
  low: number;
  condition: string;
  emoji: string;
}
