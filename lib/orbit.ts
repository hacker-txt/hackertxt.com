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
