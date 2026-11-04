import { motion } from 'motion/react';
import type { ReactNode } from 'react';

import { cascade, cascadeItem } from '@/shared/motion/tokens';

import { cn } from '../cn';
import { container } from './Section';

/** Molde das telas curtas (thanks, access, 404, legais): fundo paper, conteúdo em cascata, ocupa a tela. */
export function ShortPage({
  children,
  className,
  stateKey,
}: {
  children: ReactNode;
  className?: string;
  stateKey?: string;
}) {
  return (
    <main id="content" className={cn(container, 'min-h-[calc(100svh-5rem)] pt-16 pb-24 md:pt-28 md:pb-32', className)}>
      <motion.div key={stateKey} variants={cascade} initial="hidden" animate="shown">
        {children}
      </motion.div>
    </main>
  );
}

const items = { div: motion.div, p: motion.p, h1: motion.h1, ol: motion.ol, ul: motion.ul } as const;

ShortPage.Item = function Item({
  as = 'div',
  className,
  children,
}: {
  as?: keyof typeof items;
  className?: string;
  children: ReactNode;
}) {
  const Tag = items[as];
  return (
    <Tag variants={cascadeItem} className={className}>
      {children}
    </Tag>
  );
};
