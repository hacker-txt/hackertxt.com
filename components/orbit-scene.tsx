'use client';

import { Pause, Play } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { camera, randomFlight, globePoint, Point, smooth } from '@/lib/orbit';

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

export function OrbitScene({ children }: { children: React.ReactNode }) {
  const [paused, setPaused] = useState(false);
  const ref = useRef<HTMLCanvasElement>(null);
  const pauseScene = useRef<(pause: boolean) => void>();
  useEffect(() => {
    const canvas = ref.current!;
    const viewport = canvas.parentElement!;
    const stage = viewport.parentElement!;
    const sky = viewport.querySelector('canvas')!;
    const telescope = stage.querySelector<HTMLElement>('.telescope i');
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
    const routes = Array.from({ length: low ? 6 : 10 }, () => ({
      path: undefined as Point[] | undefined,
      start: 0,
      duration: 0,
    }));
    const stars = Array.from({ length: low ? 90 : 240 }, () => [
      Math.random(),
      Math.random(),
      Math.random(),
    ]);
    const q: Point = [0, 0, 0];

    let r = 0,
      start = 0,
      previous = -1,
      resumeAt = 0,
      opacity = 1;
    function resize() {
      width = viewport.clientWidth;
      height = viewport.clientHeight;
      if (!width || !height) return;
      start = stage.getBoundingClientRect().top + window.scrollY;
      heroHeight = hero.offsetHeight;
      horizon = Math.max(
        heroHeight * 0.605,
        copy.offsetTop + copy.offsetHeight + 24,
      );
      r = Math.max(width * 0.57, height * (width >= 760 ? 0.42 : 0.66));
      const side = r * 2.24;
      const pixels = Math.min(
        low ? 1100 : 2048,
        Math.round(side * devicePixelRatio),
      );
      canvas.style.width = canvas.style.height = side + 'px';
      canvas.width = canvas.height = pixels;
      ctx!.setTransform(pixels / side, 0, 0, pixels / side, 0, 0);
      sky.width = width;
      sky.height = height;
      const background = sky.getContext('2d');
      if (background) {
        background.fillStyle = '#cae7ff';
        for (const [x, y, s] of stars) {
          background.globalAlpha = 0.25 + 0.7 * s;
          background.beginPath();
          background.arc(x * width, y * height, 0.45 + s, 0, Math.PI * 2);
          background.fill();
        }
      }
      if (ready && visible && !document.hidden && !motion.matches) {
        position(Math.max(0, window.scrollY - start));
        paint();
      }
    }
    // Move the existing texture at display cadence, independent of dot projection.
    function position(scrolled: number) {
      previous = scrolled;
      const progress = smooth(scrolled / heroHeight);
      opacity =
        (1 - 0.48 * progress) *
        (1 - smooth((scrolled / heroHeight - 0.86) * 2.5));
      const scale = 1 - 0.18 * progress;
      const x = width * (0.5 + 0.43 * progress) + px * 22;
      const y =
        (horizon + r) * (1 - progress) + height * 0.57 * progress + py * 10;
      canvas.style.transform = `translate3d(${x}px,${y}px,0) translate(-50%,-50%) scale(${scale})`;
      canvas.style.opacity = String(opacity);
      sky.style.transform = `translate3d(${px * 20}px,${py * 12 - scrolled * 0.07}px,0)`;
    }
    function pointer(e: PointerEvent) {
      if (e.pointerType !== 'mouse' || !visible) return;
      aimX = e.clientX / width - 0.5;
      aimY = e.clientY / height - 0.5;
    }
    // The render loop stops while paused, but the globe still has to leave the
    // hero with the page or it stays bright behind the next section's text.
    function follow() {
      if (stopped && ready && visible && !motion.matches)
        position(Math.max(0, window.scrollY - start));
    }
    function render(now: number) {
      frame = requestAnimationFrame(render);
      const scrolled = Math.max(0, window.scrollY - start);
      if (scrolled !== previous) {
        position(scrolled);
        resumeAt = now + 120;
        last = now;
        return;
      }
      if (!opacity || now < resumeAt || now - last < (low ? 50 : 40)) return;
      time += Math.min(0.075, (now - last) / 1000);
      last = now;
      px += (aimX - px) * 0.065;
      py += (aimY - py) * 0.065;
      position(scrolled);
      paint();
    }
    function paint() {
      const c = ctx!;
      const cx = r * 1.12,
        cy = cx;
      c.clearRect(0, 0, cx * 2, cy * 2);
      const project = camera(
        0.14 - time * 0.024 + px * 0.065,
        -0.14 + py * 0.04,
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
      c.fillRect(0, 0, cx * 2, cy * 2);
      const size = Math.max(1.25, Math.min(2.6, r * 0.0028));
      dots.forEach((group, i) => {
        c.fillStyle = ['#3475ca', '#67baff', '#9cdbff', '#efffff'][i];
        const d = size * (0.65 + i * 0.23);
        for (const point of group) {
          project(point, q);
          if (q[2] < 0) continue;
          const y = cy - q[1] * r;

          const x = cx + q[0] * r;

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
      routes.forEach((slot, i) => {
        if (time >= slot.start + slot.duration) {
          const first = slot.duration === 0;
          slot.path = randomFlight(dots[0], project);
          slot.duration = slot.path ? 2.8 + Math.random() * 3 : 0.4;
          slot.start = time - (first ? (slot.duration * i) / routes.length : 0);
        }
        const route = slot.path;
        if (!route) return;
        const phase = (time - slot.start) / slot.duration;
        c.globalAlpha = smooth(Math.min(phase, 1 - phase) * 6);
        const head = Math.round(phase * (route.length - 1));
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
        project(route[0], q);
        if (q[2] > 0) beacon(3, phase);
        project(route[route.length - 1], q);
        if (q[2] > 0) beacon(3, 1 - phase);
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
      c.globalAlpha = 1;
      telescope?.style.setProperty(
        '--track',
        px * 7 - py * 10 + Math.sin(time * 0.4) * 2 + 'deg',
      );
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
      follow();
    });
    observer.observe(stage);
    const sizes = new ResizeObserver(resize);
    sizes.observe(viewport);
    sizes.observe(hero);
    sizes.observe(copy);
    motion.addEventListener('change', sync);
    document.addEventListener('visibilitychange', sync);
    window.addEventListener('pointermove', pointer);
    window.addEventListener('scroll', follow, { passive: true });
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
      window.removeEventListener('scroll', follow);
    };
  }, []);
  return (
    <>
      <div aria-hidden="true" className="orbit">
        <canvas />
        <canvas ref={ref} />
      </div>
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
