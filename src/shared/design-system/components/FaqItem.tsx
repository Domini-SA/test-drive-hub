import { AnimatePresence, motion } from 'motion/react';
import { useId } from 'react';

import { duration, easing } from '@/shared/motion/tokens';

/** FAQ item (07): State = Closed | Open. Abre em motion/duration/base (280 ms). */
export function FaqItem({ q, a, open, onToggle }: { q: string; a: string; open: boolean; onToggle: () => void }) {
  const id = useId();
  return (
    <div className="border-b border-rule">
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={`${id}-a`}
          onClick={onToggle}
          className="flex min-h-11 w-full items-center justify-between gap-6 pt-10 pb-5 text-left text-heading-s font-semibold md:pt-14"
        >
          {q}
          <span aria-hidden className="relative size-4 shrink-0">
            <span className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 bg-ink" />
            <motion.span
              className="absolute inset-y-0 left-[calc(50%-1px)] w-0.5 bg-ink"
              initial={false}
              animate={{ scaleY: open ? 0 : 1 }}
              transition={{ duration: duration.base, ease: easing.standard }}
            />
          </span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={`${id}-a`}
            role="region"
            aria-label={q}
            className="overflow-hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: duration.base, ease: easing.standard }}
          >
            <p className="max-w-[52rem] pb-5 text-body-m text-muted">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
