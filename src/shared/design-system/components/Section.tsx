import type { ReactNode } from 'react';

import { cn } from '../cn';
import { Eyebrow } from './Eyebrow';
import { Reveal } from './Reveal';

type Tone = 'paper' | 'surface' | 'blue' | 'green' | 'accent' | 'ink';

const tones: Record<Tone, string> = {
  paper: 'bg-paper',
  surface: 'bg-surface',
  blue: 'bg-rev-blue',
  green: 'bg-rev-green',
  accent: 'bg-accent',
  ink: 'bg-ink text-on-ink',
};

/** Largura e margens do grid do 07: 16 / 32 / 64 px, máximo 1312 px de conteúdo. */
export const container = 'mx-auto w-full max-w-[90rem] px-4 md:px-8 lg:px-16';

/** Uma "cena" da home: fundo próprio (cores das páginas de revisão), cabeçalho de cena e título. */
export function Section({
  id,
  tone = 'paper',
  eyebrow,
  title,
  intro,
  children,
  className,
}: {
  id?: string;
  tone?: Tone;
  eyebrow?: string;
  title?: ReactNode;
  intro?: ReactNode;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      className={cn(tones[tone], 'py-16 md:py-24', className)}
      aria-labelledby={id && title ? `${id}-title` : undefined}
    >
      <div className={container}>
        {eyebrow && (
          <Reveal>
            <Eyebrow>{eyebrow}</Eyebrow>
          </Reveal>
        )}
        {title && (
          <Reveal
            as="h2"
            i={1}
            id={id ? `${id}-title` : undefined}
            className="mt-5 max-w-[72rem] display text-display-l text-balance md:mt-6"
          >
            {title}
          </Reveal>
        )}
        {intro && (
          <Reveal as="p" i={2} className="mt-5 max-w-[54rem] text-body-l text-muted md:mt-6">
            {intro}
          </Reveal>
        )}
        {children}
      </div>
    </section>
  );
}
