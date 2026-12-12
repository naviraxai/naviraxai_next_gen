'use client';

import { useEffect, useRef, type ReactNode } from 'react';

interface Props {
  className?: string;
  max?: number; // max tilt in degrees
  ariaHidden?: boolean;
  children: ReactNode;
}

/** Tilts its content in 3D toward the pointer (desktop) or device tilt (mobile). */
export function Tilt3D({ className = "", max = 8, ariaHidden, children }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const set = (x: number, y: number) => {
      el.style.setProperty('--ty', `${(x * max).toFixed(2)}deg`);
      el.style.setProperty('--tx', `${(-y * max).toFixed(2)}deg`);
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      set(e.clientX / window.innerWidth - 0.5, e.clientY / window.innerHeight - 0.5);
    };
    const onOrient = (e: DeviceOrientationEvent) => {
      if (e.gamma == null || e.beta == null) return;
      set(Math.max(-0.5, Math.min(0.5, e.gamma / 60)), Math.max(-0.5, Math.min(0.5, (e.beta - 45) / 60)));
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('deviceorientation', onOrient, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('deviceorientation', onOrient);
    };
  }, [max]);

  return (
    <div ref={ref} className={className} aria-hidden={ariaHidden || undefined}>
      {children}
    </div>
  );
}
