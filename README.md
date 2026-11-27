# Gridlock

A starter for a real-time city traffic and transit simulator that runs in the browser, built with React, TypeScript, Tailwind CSS and Vite.

## Current state

- A 30×30 tile map drawn on a canvas, with a starting grid of roads.
- Click a tile to add or remove road.
- "Add car" places a car on a random road tile. Each tick (200 ms), every car hops to a random neighbouring road tile.
- Pause/Resume and Remove cars.
- Uses Math.random and a browser timer, so runs are not repeatable.
- No routes, destinations, lanes, intersections, signals, collisions, transit or statistics yet.

## Planned

- Deterministic simulation core with a seeded random source and fixed tick rate, run in a Web Worker
- Road network as a graph: lanes, one-way streets, intersections and speed limits
- Agents with homes, jobs and daily schedules, routed with A* and congestion-aware rerouting
- Car-following and lane-changing models, so jams form and clear realistically
- Traffic signals with fixed, actuated and adaptive timing
- Buses, trams and metro with timetables, stops and passenger boarding
- Rendering tens of thousands of vehicles with WebGL, plus heatmaps and charts
- A city editor and import of real street maps from OpenStreetMap
- Scenario comparison and replays

## Getting started

```bash
npm install
npm run dev
```

Other scripts: `npm run build`, `npm run preview`, `npm run typecheck`.

## License

MIT, see [LICENSE](./LICENSE).
