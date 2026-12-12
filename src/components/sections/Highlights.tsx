'use client';

import { useEffect, useRef, useState } from 'react';
import { Icon, type IconName } from '@/components/ui/Icon';
import { industries } from '@/content/industries';
import { platformModules } from '@/content/platform';
import { services } from '@/content/services';

interface Item {
  icon: IconName;
  value: number | '∞';
  suffix?: string;
  label: string;
  text: string;
}

// Facts about the offering only, derived from the site content.
const items: Item[] = [
  { icon: 'layers', value: services.length, label: 'Service practices', text: 'AI, software, automation, cloud, data and transformation' },
  { icon: 'box', value: platformModules.length, label: 'Platform modules', text: 'One integrated Navirax Flow platform' },
  { icon: 'users', value: '∞', label: 'AI agents', text: 'Create as many as your business needs' },
  { icon: 'target', value: industries.length, suffix: '+', label: 'Industries in focus', text: 'From finance and insurance to startups' }
];

function Counter({ to, run }: { to: number; run: boolean }) {
  // Server HTML carries the real value (for search engines, previews, no-JS);
  // the count-up animation only happens in the browser.
  const [n, setN] = useState(to);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    setN(0);
    setReady(true);
  }, [to]);
  useEffect(() => {
    if (!run || !ready) return;
    let raf = 0;
    const start = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / 1400);
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [run, ready, to]);
  return <>{n}</>;
}

export function Highlights() {
  const ref = useRef<HTMLUListElement>(null);
  const [run, setRun] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting || e.boundingClientRect.top < 0) {
        setRun(true);
        io.disconnect();
      }
    }, { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section className="section highlights-section" aria-label="Highlights">
      <div className="container">
        <ul ref={ref} className={`highlights ${run ? 'is-on' : ''}`} role="list">
          {items.map((it, i) => (
            <li key={it.label} className="hl" style={{ '--i': i } as React.CSSProperties}>
              <span className="hl-border" aria-hidden="true" />
              <span className="hl-icon">
                <Icon name={it.icon} />
              </span>
              <p className="hl-value">
                {it.value === '∞' ? <svg className="hl-inf" viewBox="0 0 48 24" width="72" height="36" aria-label="Unlimited" role="img"><path d="M12 4C6.5 4 3 7.8 3 12s3.5 8 9 8c7 0 17-16 24-16 5.5 0 9 3.8 9 8s-3.5 8-9 8c-7 0-17-16-24-16Z" fill="none" stroke="url(#hlg)" strokeWidth="3.2" strokeLinecap="round"/><defs><linearGradient id="hlg" x1="0" x2="1"><stop offset="0" stopColor="#22d3ee"/><stop offset="1" stopColor="#3b5bfd"/></linearGradient></defs></svg> : <Counter to={it.value} run={run} />}
                {it.suffix}
              </p>
              <h3>{it.label}</h3>
              <p className="hl-text">{it.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
