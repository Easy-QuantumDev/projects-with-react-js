import {
  Sun,
  CloudSun,
  CloudFog,
  CloudRain,
  Snowflake,
  CloudLightning,
  CloudRainWind,
  Droplets,
  SunMedium,
} from "lucide-react";

function getWeatherStatus(code) {
  if (code === 0) return "Clear Sky";
  if (code >= 1 && code <= 3) return "Partly Cloudy";
  if (code >= 45 && code <= 48) return "Fog";
  if (code >= 51 && code <= 67) return "Rain";
  if (code >= 71 && code <= 77) return "Snow";
  if (code >= 80 && code <= 82) return "Rain Showers";
  if (code >= 95 && code <= 99) return "Thunderstorm";

  return "Unknown";
}

function getWeatherIcon(code) {
  if (code === 0) return Sun;
  if (code >= 1 && code <= 3) return CloudSun;
  if (code >= 45 && code <= 48) return CloudFog;
  if (code >= 51 && code <= 67) return CloudRain;
  if (code >= 71 && code <= 77) return Snowflake;
  if (code >= 80 && code <= 82) return CloudRainWind;
  if (code >= 95 && code <= 99) return CloudLightning;

  return CloudSun;
}

function getDayName(dateString, index) {
  if (index === 0) {
    return "Today";
  }

  const date = new Date(`${dateString}T00:00:00`);

  return date.toLocaleDateString("en-US", {
    weekday: "long",
  });
}

function WeeklyForecast({ dailyForecast }) {
  if (!dailyForecast) {
    return null;
  }

  return (
    <section className="weekly-forecast">
      <div className="forecast-header">
        <div>
          <h2>7-Day Forecast</h2>
          <p>Weather forecast for the next 7 days</p>
        </div>
      </div>

      <div className="forecast-list">
        {dailyForecast.time.map((date, index) => {
          const weatherCode = dailyForecast.weather_code[index];
          const WeatherIcon = getWeatherIcon(weatherCode);

          return (
            <div className="forecast-card" key={date}>
              <p className="forecast-day">
                {getDayName(date, index)}
              </p>

              <div className="forecast-icon">
                <WeatherIcon size={42} strokeWidth={1.6} />
              </div>

              <p className="forecast-status">
                {getWeatherStatus(weatherCode)}
              </p>

              <div className="forecast-temperatures">
                <strong>
                  {Math.round(
                    dailyForecast.temperature_2m_max[index]
                  )}
                  °C
                </strong>

                <span>
                  {Math.round(
                    dailyForecast.temperature_2m_min[index]
                  )}
                  °C
                </span>
              </div>

              <div className="forecast-info">
                <p className="forecast-rain">
                  <Droplets size={13} />
                  {dailyForecast.precipitation_probability_max[index] ?? 0}%
                </p>

                <p className="forecast-uv">
                  <SunMedium size={13} />
                  {dailyForecast.uv_index_max[index] ?? "N/A"}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default WeeklyForecast;