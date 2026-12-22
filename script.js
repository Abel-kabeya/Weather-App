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