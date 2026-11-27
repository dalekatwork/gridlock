import { useEffect, useRef, useState } from "react";

const SIZE = 30;
const TILE = 20;

type Car = { id: number; x: number; y: number; colour: string };

const COLOURS = ["#f87171", "#fbbf24", "#34d399", "#60a5fa", "#c084fc"];

function startingRoads(): boolean[][] {
  const g = Array.from({ length: SIZE }, () => Array<boolean>(SIZE).fill(false));
  for (let i = 0; i < SIZE; i++) {
    g[5][i] = g[15][i] = g[24][i] = true;
    g[i][6] = g[i][18] = true;
  }
  return g;
}

export default function App() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [roads, setRoads] = useState(startingRoads);
  const [cars, setCars] = useState<Car[]>([]);
  const [running, setRunning] = useState(true);
  const nextId = useRef(1);

  // Naive movement: each tick, every car hops to a random neighbouring road tile.
  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setCars((cs) =>
        cs.map((c) => {
          const options = [
            [c.x + 1, c.y],
            [c.x - 1, c.y],
            [c.x, c.y + 1],
            [c.x, c.y - 1],
          ].filter(([x, y]) => x >= 0 && y >= 0 && x < SIZE && y < SIZE && roads[y][x]);
          if (options.length === 0) return c;
          const [x, y] = options[Math.floor(Math.random() * options.length)];
          return { ...c, x, y };
        }),
      );
    }, 200);
    return () => window.clearInterval(id);
  }, [running, roads]);

  useEffect(() => {
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;
    for (let y = 0; y < SIZE; y++) {
      for (let x = 0; x < SIZE; x++) {
        ctx.fillStyle = roads[y][x] ? "#475569" : "#1e3a2b";
        ctx.fillRect(x * TILE, y * TILE, TILE, TILE);
      }
    }
    for (const c of cars) {
      ctx.fillStyle = c.colour;
      ctx.fillRect(c.x * TILE + 5, c.y * TILE + 5, TILE - 10, TILE - 10);
    }
  }, [roads, cars]);

  const toggleRoad = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const scale = e.currentTarget.width / rect.width;
    const x = Math.floor(((e.clientX - rect.left) * scale) / TILE);
    const y = Math.floor(((e.clientY - rect.top) * scale) / TILE);
    if (x < 0 || y < 0 || x >= SIZE || y >= SIZE) return;
    setRoads((g) => g.map((row, ry) => (ry === y ? row.map((v, rx) => (rx === x ? !v : v)) : row)));
  };

  const spawnCar = () => {
    const tiles: [number, number][] = [];
    roads.forEach((row, y) => row.forEach((v, x) => v && tiles.push([x, y])));
    if (tiles.length === 0) return;
    const [x, y] = tiles[Math.floor(Math.random() * tiles.length)];
    const id = nextId.current++;
    setCars((cs) => [...cs, { id, x, y, colour: COLOURS[id % COLOURS.length] }]);
  };

  return (
    <main className="flex min-h-screen flex-col items-center gap-4 p-6">
      <h1 className="text-3xl font-semibold tracking-tight">Gridlock</h1>
      <div className="flex flex-wrap items-center gap-3 text-sm">
        <button onClick={spawnCar} className="rounded-md bg-sky-500 px-4 py-2 font-medium text-slate-950 hover:bg-sky-400">
          Add car
        </button>
        <button onClick={() => setRunning((r) => !r)} className="rounded-md border border-slate-600 px-3 py-2 hover:bg-slate-800">
          {running ? "Pause" : "Resume"}
        </button>
        <button onClick={() => setCars([])} className="rounded-md border border-slate-600 px-3 py-2 hover:bg-slate-800">
          Remove cars
        </button>
        <span className="text-slate-400">Cars: {cars.length}</span>
      </div>
      <canvas
        ref={canvasRef}
        width={SIZE * TILE}
        height={SIZE * TILE}
        onClick={toggleRoad}
        className="w-full max-w-[600px] cursor-crosshair rounded-md border border-slate-700"
      />
      <p className="max-w-md text-center text-xs text-slate-500">
        Click a tile to add or remove road. Cars wander to a random neighbouring road tile each tick. No routes,
        lanes, signals, collisions or transit yet.
      </p>
    </main>
  );
}
