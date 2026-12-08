# VarshaKavach — Jabalpur Monsoon Shield

VarshaKavach is an interactive preparedness simulation for Jabalpur. It uses Vite, React, Tailwind CSS, Lucide and Leaflet.

## Run locally

Install Node.js 20 or later, then run the following from this folder.

```sh
npm ci
npm run dev
```

To generate and serve the production build, use `npm run build` and `npm run preview`.

## Try the demo

- Run the 150 mm/h cloudburst from Executive Overview, then open the flood simulator to change rainfall and dam gates.
- On the radar, filter locations, inspect a hazard, confirm it, or assign one of the three demonstration pumps.
- Use the dry-path router to compare the scenario before and after the cloudburst.
- Drop an inspection pin and use the report form to see the new incident and earn demo karma.
- Enable Storm Mode to pause motion and use the bundled schematic. A successful production cache setup displays **Offline Cache Ready**.

The app uses illustrative locations and readings for flood hazards, shelters, routing, SMS/WhatsApp broadcasts, ward assignments and pumps. Reports and assignments stay in local browser storage. Voice input depends on the browser and microphone permission. Selected photos are previewed during the report and their filenames are saved with the local record. The simulated evidence uses illustrations. The map uses OpenStreetMap basemaps when online and a bundled schematic when those tiles are unavailable.


