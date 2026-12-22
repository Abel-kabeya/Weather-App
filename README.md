# Weather App

A static weather app built with HTML, CSS and JavaScript. It shows current conditions and a 7-day forecast for your location.

## APIs used
- [Open-Meteo](https://open-meteo.com/): weather data, no API key needed (free for non-commercial use)
- [BigDataCloud](https://www.bigdatacloud.com/): turns coordinates into a place name

## Run locally
    python3 -m http.server 8000

Then open http://localhost:8000.

## Privacy
If you allow location access, your coordinates are sent to Open-Meteo and BigDataCloud. If you don't, the app shows Cape Town's weather.

## Architecture (planned)
Private S3 bucket served through CloudFront with Origin Access Control (OAC).

## Cost notes
To be added after deployment.
