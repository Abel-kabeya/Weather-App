// Used if location is denied or unavailable (Cape Town)
const FALLBACK = { latitude: -33.9249, longitude: 18.4241 };

// Build the request URL
function buildUrl({ latitude, longitude }) {
  const params = new URLSearchParams({
    latitude,
    longitude,
    current: "temperature_2m,relative_humidity_2m,wind_speed_10m,surface_pressure,weather_code",
    daily: "weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset",
    timezone: "auto",
  });
  return `https://api.open-meteo.com/v1/forecast?${params}`;
}

// Call the API
async function loadWeather(coords, label) {
  try {
    const response = await fetch(buildUrl(coords));
    if (!response.ok) {
      throw new Error(`API returned status ${response.status}`);
    }
    const data = await response.json();
    console.log(data);

    document.getElementById("temp").textContent =
      `${Math.round(data.current.temperature_2m)}°C`;
    document.getElementById("city").textContent = label;
    document.getElementById("coords").textContent =
      `${data.latitude.toFixed(2)}, ${data.longitude.toFixed(2)}`;
      showExtras(data);
  } catch (error) {
    console.error(error);
    document.getElementById("city").textContent = "Could not load weather";
  }
}

// Ask the browser for the user's location
if (navigator.geolocation) {
  navigator.geolocation.getCurrentPosition(
    async (position) => loadWeather(position.coords, await getPlaceName(position.coords)),
    () => loadWeather(FALLBACK, "Default location")
  );
} else {
  loadWeather(FALLBACK, "Default location")
}

// Turn coordinates into a place name
async function getPlaceName({ latitude, longitude }) {
  const params = new URLSearchParams({ latitude, longitude, localityLanguage: "en" });
  const url = `https://api.bigdatacloud.net/data/reverse-geocode-client?${params}`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Geocoding returned status ${response.status}`);
    }
    const data = await response.json();
    return data.city || data.locality || "Your location";
  } catch (error) {
    console.error(error);
    return "Your location";
  }
}

// Turn the API's numeric weather code into words
function describe(code) {
  if (code === 0) return "Clear";
  if (code <= 2) return "Partly cloudy";
  if (code === 3) return "Overcast";
  if (code <= 48) return "Fog";
  if (code <= 57) return "Drizzle";
  if (code <= 67) return "Rain";
  if (code <= 77) return "Snow";
  if (code <= 82) return "Rain showers";
  if (code <= 86) return "Snow showers";
  return "Thunderstorm";
}

// Show the rest of the API response
function showExtras({ current, current_units, daily }) {
  document.getElementById("description").textContent = describe(current.weather_code);

  const details = [
    ["Humidity", `${current.relative_humidity_2m}${current_units.relative_humidity_2m}`],
    ["Wind", `${current.wind_speed_10m} ${current_units.wind_speed_10m}`],
    ["Pressure", `${current.surface_pressure} ${current_units.surface_pressure}`],
    ["Sunrise", daily.sunrise[0].slice(11)],
    ["Sunset", daily.sunset[0].slice(11)],
  ];

  document.getElementById("details").innerHTML = details
    .map(([name, value]) => `<div class="detail-card"><div>${name}</div><strong>${value}</strong></div>`)
    .join("");

  document.getElementById("forecast").innerHTML = daily.time
    .map((date, i) => {
      const day = new Date(`${date}T00:00`).toLocaleDateString("en-ZA", { weekday: "short" });
      return `<div class="forecast-card">
        <div>${day}</div>
        <div>${describe(daily.weather_code[i])}</div>
        <strong>${Math.round(daily.temperature_2m_max[i])}° / ${Math.round(daily.temperature_2m_min[i])}°</strong>
      </div>`;
    })
    .join("");
}

// Clock
function updateClock() {
  const now = new Date();
  document.getElementById("time").textContent =
    now.toLocaleTimeString("en-ZA", { hour: "2-digit", minute: "2-digit" });
  document.getElementById("date").textContent =
    now.toLocaleDateString("en-ZA", { weekday: "long", day: "numeric", month: "long" });
}

updateClock();
setInterval(updateClock, 1000);