import axios from "axios";
const GEO_URL = "https://geocoding-api.open-meteo.com/v1/search";
export async function getCityCoordinates(city) {
  const response = await axios.get(GEO_URL, {
    params: {
      name: city,
      count: 1,
      language: "en",
      format: "json",
    },
  });
  return response.data;
}

export async function getWeather(latitude, longitude) {
  const WEATHER_URL = "https://api.open-meteo.com/v1/forecast";

  const response = await axios.get(WEATHER_URL, {
    params: {
      latitude,
      longitude,
      current:
        "temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m,pressure_msl,visibility,uv_index,wind_direction_10m,cloud_cover",
      daily:
        "weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,uv_index_max,precipitation_probability_max",
      forecast_days: 7,
      timezone: "auto",
    },
  });

  console.log("FULL API RESPONSE:", response.data);
  console.log("DAILY FORECAST:", response.data.daily);
console.log("STATUS:", response.status);
console.log("RESPONSE KEYS:", Object.keys(response.data));
console.log("DAILY EXISTS:", "daily" in response.data);
console.log("DAILY VALUE:", response.data.daily);
  return response.data;
}


const REVERSE_GEO_URL = "https://nominatim.openstreetmap.org/reverse";

export async function getCityFromCoordinates(latitude, longitude) {
  const response = await axios.get(REVERSE_GEO_URL, {
    params: {
      lat: latitude,
      lon: longitude,
      format: "jsonv2",
      zoom: 10,
      addressdetails: 1,
    },
  });

  const address = response.data.address || {};

  const city =
    address.city ||
    address.town ||
    address.village ||
    address.municipality ||
    address.county ||
    address.state ||
    response.data.name ||
    "Unknown location";

  return {
    city,
    country: address.country || "",
  };
}
