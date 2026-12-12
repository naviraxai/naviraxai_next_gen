'use client';

import { useEffect, useState } from 'react';

interface Props {
  words: string[];
  interval?: number;
}

/** Cycles through words with a vertical slide. Screen readers get the full list once. */
export function RotatingWords({ words, interval = 2600 }: Props) {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => setI((v) => (v + 1) % words.length), interval);
    return () => clearInterval(t);
  }, [words.length, interval]);

  return (
    <span className="rotating">
      <span className="sr-only">{words.join(', ')}</span>
      <span className="rotating-track" aria-hidden="true">
        {words.map((w, idx) => (
          <span key={w} className={`rotating-word ${idx === i ? 'is-active' : ''}`}>
            {w}
          </span>
        ))}
      </span>
    </span>
  );
}
