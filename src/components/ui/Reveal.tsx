'use client';

import { useEffect, useRef, type ElementType, type ReactNode, type CSSProperties } from 'react';

interface Props {
  as?: ElementType;
  className?: string;
  delay?: number;
  children: ReactNode;
  style?: CSSProperties;
  id?: string;
  'aria-labelledby'?: string;
}

/** Fades and lifts its children into view once, when scrolled into the viewport. */
export function Reveal({ as: Tag = 'div', className = '', delay = 0, children, style, id, ...aria }: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!('IntersectionObserver' in window)) {
      el.classList.add('is-visible');
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          // Reveal when visible, or when the user has already jumped past it (anchor links, End key).
          if (e.isIntersecting || e.boundingClientRect.top < 0) {
            e.target.classList.add('is-visible');
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag ref={ref} id={id} {...aria} className={`reveal ${className}`} style={{ ...style, '--delay': `${delay}ms` } as CSSProperties}>
      {children}
    </Tag>
  );
}
