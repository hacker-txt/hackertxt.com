'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Github, Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

export function SiteNav() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    const fine = matchMedia(
      '(pointer: fine) and (prefers-reduced-motion: no-preference)',
    );
    let current: HTMLElement | null = null;
    function reset() {
      current?.style.removeProperty('--pull-x');
      current?.style.removeProperty('--pull-y');
      current = null;
    }
    function follow(event: PointerEvent) {
      const target =
        event.target instanceof Element
          ? event.target.closest<HTMLElement>('.action')
          : null;
      if (target !== current) reset();
      if (!fine.matches || !target) return;
      current = target;
      const box = target.getBoundingClientRect();
      target.style.setProperty(
        '--pull-x',
        (event.clientX - box.left - box.width / 2) * 0.045 + 'px',
      );
      target.style.setProperty(
        '--pull-y',
        (event.clientY - box.top - box.height / 2) * 0.12 + 'px',
      );
    }
    document.addEventListener('pointermove', follow);
    document.addEventListener('pointerleave', reset);
    fine.addEventListener('change', reset);
    return () => {
      reset();
      document.removeEventListener('pointermove', follow);
      document.removeEventListener('pointerleave', reset);
      fine.removeEventListener('change', reset);
    };
  }, [path]);
  return (
    <header
      className={path === '/' ? 'mast home' : 'mast'}
      onKeyDown={(e) => {
        if (e.key === 'Escape') {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <div className="wrap">
        <Link className="brand" href="/" onClick={() => setOpen(false)}>
          hacker.txt
        </Link>
        <button
          ref={toggle}
          className="menu-toggle"
          aria-expanded={open}
          aria-label="Menu"
          aria-controls="primary"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav
          id="primary"
          aria-label="Main"
          data-open={open}
          onClick={() => setOpen(false)}
        >
          {Object.entries({
            '/docs': 'Documentation',
            '/generator': 'Generator',
            '/websites': 'Websites',
          }).map(([url, label]) => (
            <Link
              key={url}
              href={url}
              aria-current={path.startsWith(url) ? 'page' : undefined}
            >
              {label}
            </Link>
          ))}
          <a href="https://github.com/hacker-txt/hackertxt.com">
            <Github size={20} /> GitHub
          </a>
        </nav>
      </div>
    </header>
  );
}
