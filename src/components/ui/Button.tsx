import Link from 'next/link';
import type { ComponentProps, ReactNode } from 'react';
import { Icon } from './Icon';

type Variant = 'primary' | 'secondary' | 'ghost';
type Size = 'md' | 'sm' | 'lg';

interface BaseProps {
  variant?: Variant;
  size?: Size;
  arrow?: boolean;
  children: ReactNode;
  className?: string;
}

const cls = (variant: Variant, size: Size, extra?: string) =>
  ['btn', `btn-${variant}`, size !== 'md' && `btn-${size}`, extra].filter(Boolean).join(' ');

export function ButtonLink({
  href,
  variant = 'primary',
  size = 'md',
  arrow,
  children,
  className,
  ...rest
}: BaseProps & Omit<ComponentProps<typeof Link>, 'className' | 'children'>) {
  return (
    <Link href={href} className={cls(variant, size, className)} {...rest}>
      <span className="btn-label">{children}</span>
      {arrow && <Icon name="arrow" size={18} className="btn-arrow" />}
    </Link>
  );
}

export function Button({
  variant = 'primary',
  size = 'md',
  arrow,
  children,
  className,
  ...rest
}: BaseProps & Omit<ComponentProps<'button'>, 'className' | 'children'>) {
  return (
    <button className={cls(variant, size, className)} {...rest}>
      <span className="btn-label">{children}</span>
      {arrow && <Icon name="arrow" size={18} className="btn-arrow" />}
    </button>
  );
}
