function InfoGrid({ weather }) {
  return (
    <div className="info-grid">
      <div className="info-card">🌡 Feels: {Math.round(weather.main.feels_like)}°C</div>
      <div className="info-card">💧 Humidity: {weather.main.humidity}%</div>
      <div className="info-card">🌬 Wind: {weather.wind.speed} m/s</div>
      <div className="info-card">🧭 Pressure: {weather.main.pressure} hPa</div>
      <div className="info-card">👁 Visibility: {(weather.visibility / 1000).toFixed(1)} km</div>
    </div>
  );
}

export default InfoGrid;
