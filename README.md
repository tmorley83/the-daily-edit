# The Daily Edit — version 1.1

Mobile-first static website: nine linked HTML pages, shared styles and shared JavaScript. No build step or API keys.

## Version 1.1
- Live weather summary on homepage, including NWS alert counts.
- Two locations, 24-hour and seven-day forecasts, current model-based conditions, daylight, wind and humidity.
- NWS alerts, regional radar (play/pause) and area forecast discussion with official fallback links.
- Weather refreshes every 15 minutes while the page is visible, and on demand on The Forecast.
- Other sections retain foundation previews. Model comparison, storm tracking and cross-device personal storage are not implemented yet.

## Preview and publish
Open `index.html` in your browser. Some external APIs may restrict requests from file:// pages; test the published HTTPS site as well. To update, copy files into the existing cloned repository (do not replace the .git folder). Review changes in GitHub Desktop, commit to main, then Push origin. Existing GitHub Pages configuration will deploy the update.

## Learn
HTML defines content; styles.css defines shared design; app.js handles date and navigation. weather.css defines mobile-first weather layouts; weather.js fetches JSON and renders it using browser DOM methods. No secrets in the public repository.

## Sources
Open-Meteo: https://open-meteo.com/ (model-based weather; data CC BY 4.0, free API for noncommercial use within limits). NWS: https://www.weather.gov/ (official alerts, radar, discussion). This website is not an emergency alerting service.
