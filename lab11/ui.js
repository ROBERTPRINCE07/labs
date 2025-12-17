// UI module (DOM manipulation)

export function setStatus(el, text, kind = "info") {
  el.textContent = text;
  el.dataset.kind = kind;
  el.classList.remove("hidden");
}

export function clearStatus(el) {
  el.classList.add("hidden");
  el.textContent = "";
}

export function codeToText(code) {
  // Tiny mapping (not complete; just for demo)
  if (code === 0) return "Clear";
  if (code === 1 || code === 2) return "Mostly clear";
  if (code === 3) return "Cloudy";
  if (code >= 45 && code <= 48) return "Fog";
  if (code >= 51 && code <= 67) return "Rain";
  if (code >= 71 && code <= 77) return "Snow";
  if (code >= 80 && code <= 82) return "Showers";
  if (code >= 95) return "Thunder";
  return "Unknown";
}

export function renderCurrent({ placeEl, subtitleEl, badgeEl, tempEl, humidityEl, windEl, condEl }, place, w) {
  const cur = w.current;

  placeEl.textContent = `${place.name}, ${place.country}`;
  subtitleEl.textContent = `Timezone: ${place.timezone}`;

  badgeEl.textContent = "Updated";
  tempEl.textContent = `${cur.temperature_2m} °C`;
  humidityEl.textContent = `${cur.relative_humidity_2m} %`;
  windEl.textContent = `${cur.wind_speed_10m} km/h`;
  condEl.textContent = codeToText(cur.weather_code);
}

export function renderHourlyForecast(container, w) {
  // show next 6 hours
  const times = w.hourly.time.slice(0, 6);
  const temps = w.hourly.temperature_2m.slice(0, 6);
  const hums = w.hourly.relative_humidity_2m.slice(0, 6);
  const codes = w.hourly.weather_code.slice(0, 6);

  container.innerHTML = "";
  for (let i = 0; i < times.length; i++) {
    const t = new Date(times[i]);
    const card = document.createElement("div");
    card.className = "hour";
    card.innerHTML = `
      <div class="hour__t">${t.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</div>
      <div class="hour__m">Temp: <strong>${temps[i]}°C</strong></div>
      <div class="hour__m">Humidity: <strong>${hums[i]}%</strong></div>
      <div class="hour__m">Sky: <strong>${codeToText(codes[i])}</strong></div>
    `;
    container.appendChild(card);
  }
}
