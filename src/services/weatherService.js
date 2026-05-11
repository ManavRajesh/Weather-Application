import axios from "axios";

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY || "";
 
const ensureApiKey = () => {
  if (!API_KEY) {
    throw new Error(
      "Missing VITE_WEATHER_API_KEY. Add your OpenWeather API key to .env or your local environment."
    );
  }
};
 
export const getForecast = async (lat, lon) => {
  ensureApiKey();
 
  const response = await fetch(
    `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`
  );
  if (!response.ok) {
    const body = await response.json().catch(() => null);
    throw new Error(body?.message || "Failed to fetch forecast data");
  }
 
  const data = await response.json();
 
  // Transform the free API's "list" array into hourly and daily
  // so the rest of the app (HourlyForecast, DailyForecast) keeps working
 
  // Hourly: next 8 entries = 24 hours (each entry is 3h apart)
  const hourly = data.list.slice(0, 8).map((item) => ({
    dt: item.dt,
    temp: item.main.temp,
    feels_like: item.main.feels_like,
    humidity: item.main.humidity,
    weather: item.weather,
    wind_speed: item.wind.speed,
    pop: item.pop ?? 0,
  }));
 
  // Daily: group by date and pick one entry per day (noon preferred)
  const dayMap = {};
  data.list.forEach((item) => {
    const date = new Date(item.dt * 1000).toISOString().split("T")[0];
    if (!dayMap[date]) {
      dayMap[date] = [];
    }
    dayMap[date].push(item);
  });
 
  const daily = Object.entries(dayMap).map(([, items]) => {
    // Prefer the entry closest to noon
    const noon = items.reduce((prev, curr) => {
      const prevHour = new Date(prev.dt * 1000).getUTCHours();
      const currHour = new Date(curr.dt * 1000).getUTCHours();
      return Math.abs(currHour - 12) < Math.abs(prevHour - 12) ? curr : prev;
    });
 
    const temps = items.map((i) => i.main.temp);
    const minTemp = Math.min(...temps);
    const maxTemp = Math.max(...temps);
 
    return {
      dt: noon.dt,
      temp: {
        day: noon.main.temp,
        min: minTemp,
        max: maxTemp,
        night: items[items.length - 1].main.temp,
      },
      feels_like: { day: noon.main.feels_like },
      humidity: noon.main.humidity,
      weather: noon.weather,
      wind_speed: noon.wind.speed,
      pop: Math.max(...items.map((i) => i.pop ?? 0)),
    };
  });
 
  return { hourly, daily };
};
 
export const getWeather = async (city) => {
  const response = await axios.get(
    "https://api.openweathermap.org/data/2.5/weather",
    {
      params: {
        q: city,
        units: "metric",
        appid: API_KEY,
      },
    }
  );
 
  return response.data;
};
 
export const getAQI = async (lat, lon) => {
  const response = await axios.get(
    "https://api.openweathermap.org/data/2.5/air_pollution",
    {
      params: {
        lat,
        lon,
        appid: API_KEY,
      },
    }
  );
 
  return response.data.list[0].main.aqi;
};
 




