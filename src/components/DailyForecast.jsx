function DailyForecast({ daily }) {
  return (
    <div className="daily">
      <h3>7-Day Forecast</h3>

      <div className="daily-grid">
        {daily.slice(1, 8).map((day, index) => (
          <div key={index} className="day-card">
            <p>
              {new Date(day.dt * 1000).toLocaleDateString("en-US", {
                weekday: "short",
              })}
            </p>

            <img
              src={`https://openweathermap.org/img/wn/${day.weather[0].icon}.png`}
              alt=""
            />

            <p>
              {Math.round(day.temp.max)}° / {Math.round(day.temp.min)}°
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default DailyForecast;
