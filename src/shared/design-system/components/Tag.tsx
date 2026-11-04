import type { ReactNode } from 'react';

import { cn } from '../cn';

/** Etiqueta mono das linhas de conteúdo (PDF, SHEETS + XLSX…). "accent" = bônus. */
export function Tag({ children, accent, className }: { children: ReactNode; accent?: boolean; className?: string }) {
  return (
    <span
      className={cn(
        'inline-block border border-ink px-2 py-1 font-mono text-[0.75rem] leading-none tracking-[0.14em] whitespace-nowrap uppercase',
        accent ? 'bg-accent' : 'bg-transparent',
        className,
      )}
    >
      {children}
    </span>
  );
}
