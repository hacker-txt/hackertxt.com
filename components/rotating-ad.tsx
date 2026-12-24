"use client"

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { ArrowRight, ExternalLink, Pause, Play } from 'lucide-react';

const ads = [
  {
    company: 'Ulties',
    url: 'https://ulties.com',
    description: 'Ulties is a software development house, with speciality in security and performance. Reach out for a free quote.'
  },
  {
    company: 'GetPatched.dev',
    url: 'https://getpatched.dev',
    description: 'Explore security backports for open-source dependencies with GetPatched.dev.'
  },
  {
    company: 'Your Company',
    url: '/partners',
    description: 'Want to advertise here? Become a partner and reach thousands of security professionals and developers.'
  }
];

export function RotatingAd() {
  const [currentAdIndex, setCurrentAdIndex] = useState(0);
  // Assume reduced motion until the preference is known.
  const [reducedMotion, setReducedMotion] = useState(true);
  const [paused, setPaused] = useState(false);
  const [held, setHeld] = useState(false);
  const [contentHeight, setContentHeight] = useState(0);
  const contentRefs = useRef<(HTMLDivElement | null)[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);

  // Calculate maximum content height
  useEffect(() => {
    const calculateMaxHeight = () => {
      const heights = contentRefs.current
        .filter(Boolean)
        .map(ref => ref?.offsetHeight || 0);
      setContentHeight(Math.max(...heights));
    };

    calculateMaxHeight();
    window.addEventListener('resize', calculateMaxHeight);
    
    return () => window.removeEventListener('resize', calculateMaxHeight);
  }, []);

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(motion.matches);
    update();
    motion.addEventListener('change', update);
    return () => motion.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (reducedMotion || paused || held) return;
    const interval = setInterval(() => {
      setCurrentAdIndex((current) => (current + 1) % ads.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [reducedMotion, paused, held]);

  return (
    <div
      className="glass-card rounded-xl p-6 relative"
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
    >
      {/* Advertisement Label */}
      <div className="absolute -top-3 left-4 px-2 py-1 bg-blue-900/90 rounded text-xs font-medium text-slate-100/90 backdrop-blur-sm border border-blue-800">
        Advertisement
      </div>

      <div className="overflow-hidden">
        <div 
          ref={containerRef}
          className="relative" 
          style={{ height: contentHeight > 0 ? `${contentHeight}px` : 'auto' }}
        >
          {ads.map((ad, index) => (
            <div
              key={index}
              ref={el => contentRefs.current[index] = el}
              className="absolute top-0 left-0 w-full transition-transform duration-500 ease-in-out"
              style={{
                transform: `translateX(${(index - currentAdIndex) * 100}%)`,
                visibility: index === currentAdIndex ? 'visible' : 'hidden'
              }}
            >
              <div className="flex items-start justify-between gap-4 pr-6">
                <div className="flex-1 min-w-0">
                  <Link 
                    href={ad.url}
                    target={ad.url.startsWith('http') ? "_blank" : undefined}
                    rel={ad.url.startsWith('http') ? "noopener noreferrer" : undefined}
                    className="inline-flex items-center gap-2 text-blue-100 hover:text-slate-100 font-bold mb-2"
                  >
                    {ad.company}
                    {ad.url.startsWith('http') ? <ExternalLink className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
                  </Link>
                  <p className="text-slate-100/80 text-sm leading-relaxed">{ad.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-3 flex items-center justify-end">
        {!reducedMotion && (
          <button
            type="button"
            className="grid place-items-center w-6 h-6 mr-1 text-blue-100 hover:text-white"
            aria-label={paused ? 'Play ads' : 'Pause ads'}
            onClick={() => {
              setPaused(!paused);
              setHeld(false);
            }}
          >
            {paused ? <Play size={14} /> : <Pause size={14} />}
          </button>
        )}
        {ads.map((_, i) => (
          <button
            key={i}
            type="button"
            className="group grid place-items-center w-6 h-6"
            onClick={() => {
              setCurrentAdIndex(i);
              setPaused(true);
            }}
            aria-label={`Go to ad ${i + 1}`}
            aria-current={i === currentAdIndex}
          >
            <span
              className={`w-3 h-3 rounded-full transition-colors duration-300 ${
                i === currentAdIndex ? 'bg-blue-400' : 'bg-blue-800 group-hover:bg-blue-700'
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
