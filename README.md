# NYE 2026 · Skopje day parties

A frontend-only sketch map of Skopje showing 31 December day parties around **Silbo** (Debar Maalo).
No build step and no dependencies: plain HTML, CSS and JavaScript.

- **Red filled pins** are confirmed events.
- **Grey dashed pins with "?"** are TBA placeholders, places we expect to add later.
- Dashed rings show 5 / 10 / 15 / 20 / 30 minute walks from Silbo.
- Click a pin or a list row for details (time, line-up, music, price, booking phone, notes, source).
- Search, filter by status and limit by walking time from the side panel.

## Live site

https://petarpetreski24.github.io/nye-parties-2026/

Every push to `main` is copied to the `gh-pages` branch by `.github/workflows/pages.yml`, and GitHub Pages serves that branch.

## Run it locally

Open `index.html` through any static server, for example:

```powershell
python -m http.server 5173
```

Then go to http://localhost:5173. (Opening the file directly also works in most browsers.)

## Add or confirm a party

All data lives in [`data/parties.js`](data/parties.js).

- To confirm a TBA place, change `status: "tba"` to `status: "confirmed"` and fill in `starts`, `performers`, `music`, `price` and so on.
- To add a place, copy any block and edit it.
- Pins are placed from `lat` / `lon`. To get them, right-click the place in Google Maps; the first line of the menu is "lat, lon".
- `distance` (straight-line metres from Silbo) and `walk` (minutes) are shown as text; keep them in step when you move a pin.
- Places further than the frame (Vlae, Aerodrom) are pinned at the edge with an arrow and their real distance.

Venue positions come from Google Maps and OpenStreetMap. The Vardar and the parks are real outlines from OpenStreetMap (© OpenStreetMap contributors, ODbL), simplified and drawn in a hand-sketched style. Kale, the Stone Bridge, Macedonia Square and Čaršija are drawn as small icons at their real spots.
