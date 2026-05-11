import SearchBox from "./components/SearchBox";
import WeatherCard from "./components/WeatherCard";
import ThemeToggle from "./components/ThemeToggle";
import HourlyForecast from "./components/HourlyForecast";
import DailyForecast from "./components/DailyForecast";
import Chatbot from "./components/Chatbot";

import { useWeather } from "./hooks/useWeather";
import "./styles/App.css";

function App() {
  const { weather, forecast, loading, error, fetchWeather } = useWeather();

  const getWeatherBackground = () => {
    if (!weather) return "bg-default";

    const condition = weather.weather[0].main;

    switch (condition) {
      case "Clear":
        return "bg-clear";
      case "Clouds":
        return "bg-clouds";
      case "Rain":
      case "Drizzle":
        return "bg-rain";
      case "Snow":
        return "bg-snow";
      case "Mist":
      case "Fog":
      case "Haze":
        return "bg-mist";
      default:
        return "bg-default";
    }
  };

  const getWeatherEffect = () => {
  if (!weather) return "";

  const condition = weather.weather[0].main;

  if (condition === "Rain" || condition === "Drizzle") return "rain";
  if (condition === "Snow") return "snow";
  if (condition === "Clear") return "sun";

  return "";
};


  return (
    <div className={`app ${getWeatherBackground()} ${getWeatherEffect()}`}>

      <ThemeToggle />

      <h1 className="app-title">Weather Now</h1>

      <SearchBox onSearch={fetchWeather} />

      {loading && <div className="loader"></div>}
      {error && <p className="error">{error}</p>}

      {weather && <WeatherCard weather={weather} />}

      {forecast && (
        <>
          <HourlyForecast hourly={forecast.hourly} />
          <DailyForecast daily={forecast.daily} />
        </>
      )}

      <Chatbot weather={weather} forecast={forecast} />
    </div>
  );
}

export default App;
