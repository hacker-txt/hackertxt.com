export type Point = [number, number, number];
const rad = Math.PI / 180;

export function globePoint(lon: number, lat: number): Point {
  const ring = Math.cos(lat * rad);
  return [
    ring * Math.sin(lon * rad),
    Math.sin(lat * rad),
    ring * Math.cos(lon * rad),
  ];
}

// Rotate longitude, then tilt the north pole towards the observer.
export function camera(yaw: number, tilt: number) {
  const a = Math.cos(yaw),
    b = Math.sin(yaw),
    c = Math.cos(tilt),
    d = Math.sin(tilt);
  return ([x, y, z]: Point, out: Point): Point => {
    const depth = z * a - x * b;
    out[0] = x * a + z * b;
    out[1] = y * c - depth * d;
    out[2] = y * d + depth * c;
    return out;
  };
}

export function flight(from: Point, to: Point) {
  return Array.from({ length: 65 }, (_, index): Point => {
    const t = index / 64;
    const [x, y, z] = from.map((n, i) => n + (to[i] - n) * t);
    const scale = (1 + 0.075 * Math.sin(Math.PI * t)) / Math.hypot(x, y, z);
    return [x * scale, y * scale, z * scale];
  });
}

export function smooth(value: number) {
  const t = Math.max(0, Math.min(1, value));
  return t * t * (3 - 2 * t);
}

// Pick land in the upper, visible hemisphere at spawn time. Keep endpoints
// in world coordinates so the route rotates with the underlying map.
export function randomFlight(
  land: Point[],
  project: ReturnType<typeof camera>,
  random = Math.random,
) {
  if (!land.length) return;
  const view: Point = [0, 0, 0];
  let from: Point | undefined;
  for (let attempt = 0; attempt < 160; attempt++) {
    const point = land[Math.floor(random() * land.length)];
    project(point, view);
    if (view[2] < 0.19 || view[1] < 0.62 || Math.abs(view[0]) > 0.76) continue;
    if (!from) {
      from = point;
      continue;
    }
    const distance = Math.hypot(
      point[0] - from[0],
      point[1] - from[1],
      point[2] - from[2],
    );
    if (distance > 0.18 && distance < 1.25) return flight(from, point);
  }
}
