'use client';

import { Pause, Play } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { camera, flight, globePoint, Point, smooth } from '@/lib/orbit';

// Sample the equirectangular land mask once. Wider longitude steps near the poles
// keep dot spacing even on the sphere. The rendering loop only projects points.
function continents(image: HTMLImageElement, step: number) {
  const map = document.createElement('canvas');
  map.width = image.naturalWidth;
  map.height = image.naturalHeight;
  const ctx = map.getContext('2d', { willReadFrequently: true })!;
  ctx.drawImage(image, 0, 0);
  const { data } = ctx.getImageData(0, 0, map.width, map.height);
  const groups: Point[][] = [[], [], [], []];
  const land = (x: number, y: number) =>
    data[(y * map.width + x) * 4 + 3] > 100;
  for (let lat = -86; lat < 86; lat += step) {
    const stride = step / Math.cos((lat * Math.PI) / 180);
    for (let lon = -180; lon < 180; lon += stride) {
      const x = Math.floor((180 + lon) * 6),
        y = Math.floor((90 - lat) * 6);
      if (!land(x, y)) continue;
      const coast =
        !land(x + 4, y) ||
        !land(x - 4, y) ||
        !land(x, y + 4) ||
        !land(x, y - 4);
      groups[coast ? 3 : Math.floor(Math.random() * 3)].push(
        globePoint(lon, lat),
      );
    }
  }
  return groups;
}

const cities = [
  [-74, 41],
  [-0.13, 51.5],
  [12.6, 55.7],
  [29, 41],
  [55, 25],
  [103, 1],
  [140, 36],
  [-122, 38],
  [-46, -23],
  [18, -34],
  [-99, 19],
  [77, 28],
].map(([x, y]) => globePoint(x, y));
const routes = [
  [0, 1],
  [1, 3],
  [2, 4],
  [3, 11],
  [4, 5],
  [5, 6],
  [7, 0],
  [0, 8],
  [9, 4],
  [10, 0],
  [11, 6],
].map(([a, b]) => flight(cities[a], cities[b]));

export function OrbitScene({ children }: { children: React.ReactNode }) {
  const [paused, setPaused] = useState(false);
  const ref = useRef<HTMLCanvasElement>(null);
  const pauseScene = useRef<(pause: boolean) => void>();
  useEffect(() => {
    const canvas = ref.current!;
    const stage = canvas.parentElement!;
    let stopped = false;
    const hero = stage.querySelector<HTMLElement>('.hero')!;
    const copy = hero.querySelector<HTMLElement>('.wrap')!;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const low = innerWidth < 760 || navigator.hardwareConcurrency <= 4;
    const image = new Image();
    const plate = new Image();
    let disposed = false,
      visible = false,
      ready = false,
      frame = 0,
      last = 0,
      time = 0;
    let width = 0,
      height = 0,
      heroHeight = 0,
      horizon = 0;
    let aimX = 0,
      aimY = 0,
      px = 0,
      py = 0;
    let dots: Point[][] = [];
    const stars = Array.from({ length: low ? 90 : 240 }, () => [
      Math.random(),
      Math.random(),
      Math.random(),
    ]);
    const q: Point = [0, 0, 0];

    function resize() {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      heroHeight = hero.offsetHeight;
      horizon = Math.max(
        heroHeight * 0.605,
        copy.offsetTop + copy.offsetHeight + 24,
      );
      const ratio = Math.min(devicePixelRatio, low ? 1.25 : 1.75, 2200 / width);
      if (!width || !height) return;
      if (canvas.width !== Math.round(width * ratio))
        canvas.width = Math.round(width * ratio);
      if (canvas.height !== Math.round(height * ratio))
        canvas.height = Math.round(height * ratio);
      ctx!.setTransform(ratio, 0, 0, ratio, 0, 0);
      if (ready && visible && !document.hidden && !motion.matches) paint();
    }
    function pointer(e: PointerEvent) {
      if (e.pointerType !== 'mouse' || !visible) return;
      aimX = e.clientX / width - 0.5;
      aimY = e.clientY / height - 0.5;
    }
    function render(now: number) {
      frame = requestAnimationFrame(render);
      if (now - last < (low ? 40 : 25)) return;
      time += Math.min(0.075, (now - last) / 1000);
      last = now;
      px += (aimX - px) * 0.065;
      py += (aimY - py) * 0.065;
      paint();
    }
    function paint() {
      const scrolled = Math.max(0, -stage.getBoundingClientRect().top);
      const progress = smooth(scrolled / heroHeight);
      const fade = smooth((scrolled / heroHeight - 0.86) * 2.5);
      const c = ctx!;
      c.clearRect(0, 0, width, height);
      for (const [x, y, s] of stars) {
        c.globalAlpha = 0.5 + 0.45 * Math.sin(time * (1 + s) + x * 90);
        c.fillStyle = '#cae7ff';
        c.beginPath();
        c.arc(
          x * width + px * 42 * s,
          y * height + py * 24 * s - scrolled * 0.07,
          0.45 + s,
          0,
          Math.PI * 2,
        );
        c.fill();
      }
      c.globalAlpha = (1 - 0.48 * progress) * (1 - fade);
      // Tighter curvature leaves room for the telescope on portrait tablets.
      const minRadius = height * (width >= 760 ? 0.42 : 0.66);
      const r = Math.max(width * 0.57, minRadius) * (1 - 0.18 * progress);
      const cx = width * (0.5 + 0.43 * progress) + px * 22;
      const cy =
        horizon +
        r -
        scrolled * (1 - progress) -
        progress * (horizon + r - height * 0.57) +
        py * 10;
      const project = camera(
        0.14 - time * 0.024 - progress * 0.62 + px * 0.065,
        -0.14 + py * 0.04 + progress * 0.27,
      );
      const light = c.createRadialGradient(cx, cy, 0, cx, cy, r * 1.12);
      for (const [stop, color] of [
        [0, '#010817'],
        [0.72, '#031635'],
        [0.84, '#07346c'],
        [0.881, '#167bec'],
        [0.891, '#d7faff'],
        [0.894, '#83deff'],
        [0.902, '#278bffa1'],
        [0.93, '#006bff40'],
        [1, '#006bff00'],
      ] as const)
        light.addColorStop(stop, color);
      c.fillStyle = light;
      c.fillRect(0, 0, width, height);
      const size = Math.max(1.25, Math.min(2.6, r * 0.0028));
      dots.forEach((group, i) => {
        c.fillStyle = ['#3475ca', '#67baff', '#9cdbff', '#efffff'][i];
        const d = size * (0.65 + i * 0.23);
        for (const point of group) {
          project(point, q);
          if (q[2] < 0) continue;
          const y = cy - q[1] * r;
          if (y < 0 || y > height) continue;
          const x = cx + q[0] * r;
          if (x < 0 || x > width) continue;
          if (i === 3) {
            c.fillStyle = '#409dff55';
            c.fillRect(x - d, y - d, 3 * d, 3 * d);
            c.fillStyle = '#efffff';
          }
          c.fillRect(x, y, d, d);
        }
      });
      c.strokeStyle = '#89ccff87';
      c.lineWidth = 1;
      routes.forEach((route, i) => {
        const head = Math.floor(((time * 0.22 + i * 0.31) % 1) * 64);
        c.beginPath();
        let drawing = false;
        for (const point of route) {
          project(point, q);
          if (q[2] < 0) {
            drawing = false;
            continue;
          }
          const x = cx + q[0] * r,
            y = cy - q[1] * r;
          if (drawing) c.lineTo(x, y);
          else c.moveTo(x, y);
          drawing = true;
        }
        c.stroke();
        project(route[head], q);
        if (q[2] > 0) beacon(2, 0);
      });
      function beacon(radius: number, pulse: number) {
        const x = cx + q[0] * r,
          y = cy - q[1] * r;
        c.beginPath();
        c.arc(x, y, radius, 0, Math.PI * 2);
        c.shadowBlur = 12;
        c.shadowColor = '#36aaff';
        c.fillStyle = 'white';
        c.fill();
        c.shadowBlur = 0;
        if (pulse) {
          c.beginPath();
          c.arc(x, y, 5 + 12 * pulse, 0, Math.PI * 2);
          c.stroke();
        }
      }
      cities.forEach((point, i) => {
        project(point, q);
        if (q[2] > 0) beacon(3, (time * 0.6 + i * 0.28) % 1);
      });
      c.globalAlpha = 1;
      hero.style.setProperty(
        '--track',
        px * 7 - py * 10 + Math.sin(time * 0.4) * 2 + 'deg',
      );
      hero.style.setProperty('--sky-offset', px * 12 + 'px');
    }
    function sync() {
      cancelAnimationFrame(frame);
      if (!motion.matches && !ready && !image.src) {
        image.src = '/land.svg';
        plate.src = '/observatory.webp';
        Promise.all([image.decode(), plate.decode()])
          .then(() => {
            if (disposed) return;
            dots = continents(image, low ? 0.94 : 0.54);
            ready = true;
            sync();
          })
          .catch(() => {
            /* Keep the pre-rendered scene on asset failure. */
          });
      }
      stage.classList.toggle('live', ready && !motion.matches);
      if (ready && visible && !document.hidden && !motion.matches && !stopped) {
        resize();
        last = 0;
        frame = requestAnimationFrame(render);
      }
    }
    pauseScene.current = (pause) => {
      stopped = pause;
      stage.classList.toggle('paused', pause);
      sync();
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(stage);
    const sizes = new ResizeObserver(resize);
    sizes.observe(canvas);
    sizes.observe(hero);
    sizes.observe(copy);
    motion.addEventListener('change', sync);
    document.addEventListener('visibilitychange', sync);
    window.addEventListener('pointermove', pointer);
    sync();
    return () => {
      disposed = true;
      pauseScene.current = undefined;
      cancelAnimationFrame(frame);
      observer.disconnect();
      sizes.disconnect();
      motion.removeEventListener('change', sync);
      document.removeEventListener('visibilitychange', sync);
      window.removeEventListener('pointermove', pointer);
    };
  }, []);
  return (
    <>
      <canvas aria-hidden="true" ref={ref} className="orbit" />
      <section className="hero">
        {children}
        <button
          className="scene-control"
          type="button"
          aria-label={paused ? 'Play sky animation' : 'Pause sky animation'}
          onClick={() => {
            pauseScene.current?.(!paused);
            setPaused(!paused);
          }}
        >
          {paused ? <Play size={16} /> : <Pause size={16} />}
        </button>
      </section>
    </>
  );
}
