import { useId } from 'react';

interface Props {
  size?: number;
  animated?: boolean;
  className?: string;
  title?: string;
}

/**
 * Vector Navirax "N" mark: a circuit-style N with four terminal nodes and a
 * central junction. When animated, a light pulse travels along the circuit.
 */
export function NMark({ size = 40, animated = false, className = '', title }: Props) {
  const id = useId().replace(/:/g, '');
  const path = 'M12 52 V12 L52 52 V12';
  return (
    <svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      className={`nmark ${animated ? 'is-animated' : ''} ${className}`}
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <defs>
        <linearGradient id={`g${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#22d3ee" />
          <stop offset="1" stopColor="#3b5bfd" />
        </linearGradient>
      </defs>
      <g fill="none" stroke={`url(#g${id})`} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
        <path d={path} />
        <path d="M20 32 H30" opacity=".85" />
        <path d="M40 46 L46 40" opacity=".6" strokeWidth="2.5" />
      </g>
      {animated && <path d={path} className="nmark-pulse" pathLength={100} fill="none" />}
      <g fill="#050a18" stroke={`url(#g${id})`} strokeWidth="3.2">
        <circle cx="12" cy="12" r="5" />
        <circle cx="52" cy="12" r="5" />
        <circle cx="12" cy="52" r="5" />
        <circle cx="52" cy="52" r="5" />
        <circle cx="32" cy="32" r="5" className="nmark-core" />
      </g>
    </svg>
  );
}
