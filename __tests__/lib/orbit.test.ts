import { camera, randomFlight, flight, globePoint, smooth } from '@/lib/orbit';

it('projects the near hemisphere and preserves radius while rotating', () => {
  const project = camera(Math.PI / 2, 0);
  expect(project(globePoint(-90, 0), [0, 0, 0])[2]).toBeCloseTo(1);
  expect(project(globePoint(90, 0), [0, 0, 0])[2]).toBeCloseTo(-1);
  expect(
    Math.hypot(...camera(0.5, 0.2)(globePoint(12, 56), [0, 0, 0])),
  ).toBeCloseTo(1);
});
it('arcs rise above the surface and land on the endpoints', () => {
  const a = globePoint(12, 56),
    b = globePoint(-74, 41);
  const path = flight(a, b);
  expect(path[0][0]).toBeCloseTo(a[0]);
  expect(path[path.length - 1][2]).toBeCloseTo(b[2]);
  expect(Math.hypot(...path[32])).toBeGreaterThan(1);
});
it('clamps the scroll camera', () => {
  expect([-1, 0, 0.5, 1, 2].map(smooth)).toEqual([0, 0, 0.5, 1, 1]);
});

it('picks distinct front-facing land endpoints above the horizon', () => {
  const land = [
    globePoint(180, 55),
    globePoint(0, -50),
    globePoint(-25, 55),
    globePoint(25, 55),
  ];
  const picks = [0, 0.3, 0.6, 0.6, 0.9];
  const route = randomFlight(land, camera(0, 0), () => picks.shift() ?? 0);
  expect(route?.[0][0]).toBeCloseTo(land[2][0]);
  expect(route?.[64][0]).toBeCloseTo(land[3][0]);
});
it('skips a route if no second endpoint is available', () => {
  expect(randomFlight([globePoint(0, 55)], camera(0, 0))).toBeUndefined();
});
