import { useState } from "react";
import { getWeather, getForecast } from "../services/weatherService";

export function useWeather() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [forecast, setForecast] = useState(null);

  const fetchWeather = async (city) => {
    try {
      setLoading(true);
      setError(null);

      const data = await getWeather(city);
      setWeather(data);

      const forecastData = await getForecast(data.coord.lat, data.coord.lon);
      setForecast(forecastData);
    } catch (error) {
      const message =
        error?.response?.data?.message || error?.message || "City not found";
      setError(message);
      setWeather(null);
      setForecast(null);
    } finally {
      setLoading(false);
    }
  };

  return { weather, forecast, loading, error, fetchWeather };
}
