
import {
  Thermometer,
  Droplets,
  Wind,
  Gauge,
  Eye,
  Sun,
  Compass,
  Cloud,
  CloudSun,
} from "lucide-react";

function CurrentWeather({ weatherData }) {
  if (!weatherData) {
    return (
      <div className="weather-empty">
        <CloudSun size={64} />
        <h2>Check the Weather</h2>
        <p>Search for a city to see current weather information.</p>
      </div>
    );
  }

  const weatherDetails = [
    {
      label: "Feels Like",
      value: `${Math.round(weatherData.apparent_temperature)}°C`,
      icon: Thermometer,
    },
    {
      label: "Humidity",
      value: `${weatherData.relative_humidity_2m}%`,
      icon: Droplets,
    },
    {
      label: "Wind Speed",
      value: `${weatherData.wind_speed_10m} km/h`,
      icon: Wind,
    },
    {
      label: "Pressure",
      value: `${weatherData.pressure_msl} hPa`,
      icon: Gauge,
    },
    {
      label: "Visibility",
      value:
        weatherData.visibility != null
          ? `${(weatherData.visibility / 1000).toFixed(1)} km`
          : "N/A",
      icon: Eye,
    },
    {
      label: "UV Index",
      value: weatherData.uv_index ?? "N/A",
      icon: Sun,
    },
    {
      label: "Wind Direction",
      value:
        weatherData.wind_direction_10m != null
          ? `${weatherData.wind_direction_10m}°`
          : "N/A",
      icon: Compass,
    },
    {
      label: "Cloud Cover",
      value:
        weatherData.cloud_cover != null
          ? `${weatherData.cloud_cover}%`
          : "N/A",
      icon: Cloud,
    },
  ];

  return (
    <section className="weather-card">
      <div className="weather-main">
        <div className="weather-icon">
          <CloudSun size={72} strokeWidth={1.5} />
        </div>

        <div className="temperature">
          <h2>{Math.round(weatherData.temperature_2m)}°C</h2>
          <p>Current Temperature</p>
        </div>
      </div>

      <div className="weather-details">
        {weatherDetails.map((detail) => {
          const Icon = detail.icon;

          return (
            <div className="detail-item" key={detail.label}>
              <Icon size={24} />

              <div>
                <p>{detail.label}</p>
                <h3>{detail.value}</h3>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default CurrentWeather;
