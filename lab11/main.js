import { geocodeCity, fetchWeather, fetchWeatherChained } from "./api.js";
import { setStatus, clearStatus, renderCurrent, renderHourlyForecast } from "./ui.js";

const els = {
  form: document.getElementById("searchForm"),
  q: document.getElementById("q"),
  status: document.getElementById("status"),

  place: document.getElementById("place"),
  subtitle: document.getElementById("subtitle"),
  badge: document.getElementById("badge"),

  temp: document.getElementById("temp"),
  humidity: document.getElementById("humidity"),
  wind: document.getElementById("wind"),
  cond: document.getElementById("cond"),

  forecastGrid: document.getElementById("forecastGrid")
};

async function runSearch(query) {
  clearStatus(els.status);
  setStatus(els.status, "Searching location…", "loading");

  try {
    const place = await geocodeCity(query);

    // 1) async/await fetch for current
    setStatus(els.status, "Loading current weather…", "loading");
    const weatherNow = await fetchWeather(place.lat, place.lon, place.timezone);

    renderCurrent(
      {
        placeEl: els.place,
        subtitleEl: els.subtitle,
        badgeEl: els.badge,
        tempEl: els.temp,
        humidityEl: els.humidity,
        windEl: els.wind,
        condEl: els.cond
      },
      place,
      weatherNow
    );

    // 2) Promise chaining for forecast (same API, separate call)
    setStatus(els.status, "Loading forecast…", "loading");
    await fetchWeatherChained(place.lat, place.lon, place.timezone)
      .then((w2) => renderHourlyForecast(els.forecastGrid, w2))
      .catch(() => setStatus(els.status, "Forecast failed to load.", "error"));

    setStatus(els.status, "Done.", "success");
  } catch (err) {
    setStatus(els.status, err.message || "Something went wrong.", "error");
    els.badge.textContent = "Error";
  }
}

els.form.addEventListener("submit", (e) => {
  e.preventDefault();
  const query = els.q.value.trim();
  if (!query) return;
  runSearch(query);
});

// Optional: load a default city on first open
runSearch("Bengaluru");
