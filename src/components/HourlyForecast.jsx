function HourlyForecast({ hourly }) {
  return (
    <div className="hourly">
      <h3>Hourly Forecast</h3>

      <div className="hourly-scroll">
        {hourly.slice(0, 24).map((hour, index) => (
          <div key={index} className="hour-card">
            <p>
              {new Date(hour.dt * 1000).getHours()}:00
            </p>

            <img
              src={`https://openweathermap.org/img/wn/${hour.weather[0].icon}.png`}
              alt=""
            />

            <p>{Math.round(hour.temp)}°</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default HourlyForecast;
