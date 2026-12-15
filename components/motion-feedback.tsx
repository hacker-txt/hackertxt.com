'use client';

import { Fragment, useEffect, useRef, useState } from 'react';
import { Check } from 'lucide-react';

export function useConfirmation() {
  const [done, setDone] = useState(false);
  const timer = useRef<number>();
  useEffect(() => () => window.clearTimeout(timer.current), []);
  function confirm() {
    window.clearTimeout(timer.current);
    setDone(true);
    timer.current = window.setTimeout(() => setDone(false), 1800);
  }
  return {
    confirm,
    icon: done ? <Check className="confirmed" aria-hidden="true" /> : null,
  };
}

// Keep the full text selectable. Only the changed directives replay their light sweep.
export function PolicyPreview({ value }: { value: string }) {
  const lines = value.split('\n');
  return (
    <>
      {lines.map((line, i) => (
        <Fragment key={i + ':' + line}>
          <span className="policy-line">{line}</span>
          {i < lines.length - 1 ? '\n' : ''}
        </Fragment>
      ))}
    </>
  );
}
