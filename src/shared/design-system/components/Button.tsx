import type { ButtonHTMLAttributes, ReactNode } from 'react';

import { Link } from '@/shared/router';

import { cn } from '../cn';

type Variant = 'primary' | 'secondary';
type Size = 'md' | 'sm';

/** Button (07): Kind = Primary | Secondary × State = Default | Hover | Focus | Disabled. Alvo ≥ 44 px. */
const base =
  'inline-flex min-h-14 items-center justify-center gap-2.5 px-8 text-center font-display text-button font-semibold whitespace-nowrap select-none transition-[background-color,color,border-color,transform] duration-(--motion-duration-fast) ease-(--motion-ease-standard) active:translate-y-px focus-visible:outline-4 focus-visible:outline-offset-0 focus-visible:outline-focus disabled:pointer-events-none';

const variants: Record<Variant, string> = {
  primary: 'bg-primary text-on-ink hover:bg-primary-hover disabled:bg-disabled-bg disabled:text-disabled-text',
  secondary:
    'border-2 border-ink bg-surface text-ink hover:bg-accent disabled:border-disabled-text disabled:bg-surface disabled:text-disabled-text',
};

const sizes: Record<Size, string> = { md: '', sm: 'min-h-11 px-5 text-body-m md:min-h-14 md:px-8 md:text-button' };

type Common = { variant?: Variant; size?: Size; className?: string; children: ReactNode };

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  ...rest
}: Common & ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button type="button" className={cn(base, variants[variant], sizes[size], className)} {...rest} />;
}

export function ButtonLink({
  variant = 'primary',
  size = 'md',
  className,
  href,
  children,
  ...rest
}: Common & { href: string; target?: string; rel?: string; 'aria-label'?: string }) {
  return (
    <Link href={href} className={cn(base, variants[variant], sizes[size], className)} {...rest}>
      {children}
    </Link>
  );
}
