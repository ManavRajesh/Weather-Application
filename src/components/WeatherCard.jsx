import InfoGrid from "./InfoGrid";

function WeatherCard({ weather }) {
  if (!weather) return null;

  const iconUrl = `https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`;

  return (
    <div className="weather-card animate-in">

      <h2>{weather.name}</h2>
      <img src={iconUrl} alt="weather icon" className="weather-icon" />
      <p className="temp">{Math.round(weather.main.temp)}°C</p>
      <p className="desc">{weather.weather[0].description}</p>

      <InfoGrid weather={weather} />
    </div>
  );
}

export default WeatherCard;
