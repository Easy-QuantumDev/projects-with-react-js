import "./App.css";
import { useState } from "react";
import WeatherMap from "./components/WeatherMap";
import SearchBar from "./components/SearchBar";
import CurrentWeather from "./components/CurrentWeather";
import { getCityFromCoordinates } from "./services/weatherapi";
import WeeklyForecast from "./components/WeeklyForecast";
import { getCityCoordinates, getWeather } from "./services/weatherapi";

function App() {
  const [city, setCity] = useState("");
  const [weatherData, setWeatherData] = useState(null);
  const [dailyForecast, setDailyForecast] = useState(null);
  

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSearch(cityName) {
    setLoading(true);
    setError("");

    try {
      const data = await getCityCoordinates(cityName);

      if (!data.results || data.results.length === 0) {
        setError("City not found!");
        return;
      }

      const cityData = data.results[0];

      const weather = await getWeather(cityData.latitude, cityData.longitude);
      setWeatherData(weather.current);
      setDailyForecast(weather.daily);
      setCity(cityData.name);
      console.log("Daily Forecast:", weather.daily);
    } catch (err) {
      console.error(err);
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }
  async function handleMapSelect(location) {
    setLoading(true);
    setError("");
    try {
      const locationData = await getCityFromCoordinates(
        location.latitude,
        location.longitude,
      );
      const weather = await getWeather(location.latitude, location.longitude);

      setCity(
        locationData.country
          ? `${locationData.city},${locationData.country}`
          : locationData.city,
      );
      setWeatherData(weather.current);
      setDailyForecast(weather.daily);
      console.log("Daily Forecast:", weather.daily);
    } catch (err) {
      console.error(err);
      setError("Could not get weather for this location.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="app">
      <header className="app-header">
        <h1>
          Weather<span>App</span>
        </h1>

        <p>Discover the weather in your city.</p>
      </header>

      <SearchBar onSearch={handleSearch} />

      {error && <p className="error-message">{error}</p>}

      {loading ? (
        <div className="loading">
          <p>Loading weather data...</p>
        </div>
      ) : (
        <>
          {city && <p className="city-name">Weather in {city}</p>}

          <CurrentWeather weatherData={weatherData} />
          <WeeklyForecast dailyForecast={dailyForecast}/>
        </>
      )}
      <WeatherMap onLocationSelect={handleMapSelect} />
    </main>
  );
}

export default App;
