'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';

export function ReadingProgress() {
  const path = usePathname();
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    function update() {
      const max = document.documentElement.scrollHeight - innerHeight;
      if (bar.current)
        bar.current.style.transform =
          'scaleX(' +
          (max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0) +
          ')';
    }
    const observer = new ResizeObserver(update);
    observer.observe(document.body);
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [path]);
  return <div ref={bar} className="reading" aria-hidden="true" />;
}
