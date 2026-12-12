'use client';

import Link from 'next/link';
import { useRef, type ReactNode, type PointerEvent } from 'react';

interface Props {
  children: ReactNode;
  href?: string;
  className?: string;
  as?: 'article' | 'div' | 'li';
}

/** Card with a cursor-following glow and subtle 3D tilt (pointer devices only). */
export function SpotlightCard({ children, href, className = '', as: Tag = 'article' }: Props) {
  const ref = useRef<HTMLElement | null>(null);

  const onMove = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    el.style.setProperty('--mx', `${x}px`);
    el.style.setProperty('--my', `${y}px`);
    el.style.setProperty('--rx', `${((y / r.height) - 0.5) * -4}deg`);
    el.style.setProperty('--ry', `${((x / r.width) - 0.5) * 4}deg`);
  };
  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
  };

  const classes = `card spotlight ${href ? 'card-link' : ''} ${className}`;

  if (href) {
    return (
      <Link
        href={href}
        ref={ref as React.Ref<HTMLAnchorElement>}
        className={classes}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
      >
        {children}
      </Link>
    );
  }
  return (
    <Tag
      ref={ref as React.Ref<never>}
      className={classes}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      {children}
    </Tag>
  );
}
