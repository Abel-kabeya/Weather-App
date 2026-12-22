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
async function loadWeather(coords) {
  try {
    const response = await fetch(buildUrl(coords));
    if (!response.ok) {
      throw new Error(`API returned status ${response.status}`);
    }
    const data = await response.json();
    console.log(data);

    document.getElementById("temp").textContent =
      `${Math.round(data.current.temperature_2m)}°C`;
    document.getElementById("city").textContent = data.timezone;
    document.getElementById("coords").textContent =
      `${data.latitude.toFixed(2)}, ${data.longitude.toFixed(2)}`;
  } catch (error) {
    console.error(error);
    document.getElementById("city").textContent = "Could not load weather";
  }
}

// Ask the browser for the user's location
if (navigator.geolocation) {
  navigator.geolocation.getCurrentPosition(
    (position) => loadWeather(position.coords),
    () => loadWeather(FALLBACK)
  );
} else {
  loadWeather(FALLBACK);
}