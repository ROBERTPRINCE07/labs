// API module (imports/exports)

export async function geocodeCity(query) {
  const url =
    "https://geocoding-api.open-meteo.com/v1/search?count=1&language=en&format=json&name=" +
    encodeURIComponent(query);

  const res = await fetch(url);
  if (!res.ok) throw new Error("Geocoding request failed: " + res.status);

  const data = await res.json();
  const place = data?.results?.[0];
  if (!place) throw new Error("No matching location found.");

  return {
    name: place.name,
    country: place.country,
    lat: place.latitude,
    lon: place.longitude,
    timezone: place.timezone
  };
}

export async function fetchWeather(lat, lon, timezone) {
  const params = new URLSearchParams({
    latitude: lat,
    longitude: lon,
    timezone: timezone,
    current: "temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code",
    hourly: "temperature_2m,relative_humidity_2m,weather_code",
    forecast_days: "1"
  });

  const url = "https://api.open-meteo.com/v1/forecast?" + params.toString();

  const res = await fetch(url);
  if (!res.ok) throw new Error("Weather request failed: " + res.status);

  return res.json();
}

// Promise chaining example (explicit .then/.catch) [web:184]
export function fetchWeatherChained(lat, lon, timezone) {
  const params = new URLSearchParams({
    latitude: lat,
    longitude: lon,
    timezone: timezone,
    current: "temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code",
    hourly: "temperature_2m,relative_humidity_2m,weather_code",
    forecast_days: "1"
  });

  return fetch("https://api.open-meteo.com/v1/forecast?" + params.toString())
    .then((res) => {
      if (!res.ok) throw new Error("Weather request failed: " + res.status);
      return res.json();
    });
}
