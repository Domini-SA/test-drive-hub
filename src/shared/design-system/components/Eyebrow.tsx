import type { ReactNode } from 'react';

import { cn } from '../cn';

/** Cabeçalho de cena ("SCENE 3 — WHAT'S INSIDE"): Label em Cutive Mono, cor muted. */
export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn('label text-muted', className)}>{children}</p>;
}
