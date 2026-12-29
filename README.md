# Weather Wizard

Forecast the next few hours from a changing UK sky. Watch the clouds, read the station observations, choose an outcome and check your prediction against the rest of the day. Four fictional skies include an approaching warm front, a cold front, a false alarm and local showers.

Compare **Sky 1** and **Sky 3**. The first observation is identical. Which later clues would make you revise your forecast?

After a frontal case, change the speed and angle of a rain band on the map. Arrival time uses the initial distance divided by the speed perpendicular to the band. The displayed range uses an illustrative 20% distance uncertainty. It is not a calibrated forecast interval. Actual fronts can turn, stall, change shape and bring different sequences of clouds. The notebook lasts until reset or reload.

See [NWS cloud classification](https://www.weather.gov/lmk/cloud_classification) and the [Met Office guide to waving fronts](https://weather.metoffice.gov.uk/learn-about/weather/how-weather-works/waving-front).

## Open the lesson

Download [index.html](index.html) and open it in a modern browser. The simulation works offline. These synthetic examples are for learning only. Never use them for flight planning.

![Weather School interactive lesson](docs/preview.jpg)

## Development

Use Node.js 20 or later. Run `npm test` to rebuild the self-contained page and test the model. No package installation is required. Edit the files in `src/` and commit the rebuilt `index.html`.

The valley and cloud artwork are from [Cloud Lab](https://github.com/awestuk/cloud-lab) and [Updraft](https://github.com/awestuk/updraft). The bundled Inter font is distributed under the [SIL Open Font License](assets/inter/LICENSE).
