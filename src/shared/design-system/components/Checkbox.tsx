import { motion } from 'motion/react';
import { useId } from 'react';

import { duration, easing } from '@/shared/motion/tokens';

import { cn } from '../cn';

/**
 * Checkbox do checklist: input nativo (teclado, leitor de tela, uso com uma mão), alvo ≥ 44 px.
 * O "✓" se desenha (pathLength) em motion/duration/fast.
 */
export function Checkbox({
  label,
  checked,
  onChange,
  size = 'md',
}: {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
  size?: 'md' | 'lg';
}) {
  const id = useId();
  return (
    <label
      htmlFor={id}
      className={cn(
        'group flex min-h-11 cursor-pointer items-center gap-3',
        size === 'lg' ? 'text-body-l' : 'text-body-m',
      )}
    >
      <span className="relative grid size-5 shrink-0 place-items-center">
        <input
          id={id}
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className="peer absolute inset-0 size-5 cursor-pointer appearance-none border-[1.5px] border-ink bg-surface transition-colors duration-(--motion-duration-fast) checked:bg-accent focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-focus"
        />
        <svg aria-hidden viewBox="0 0 20 20" className="pointer-events-none relative size-5">
          <motion.path
            d="M4.5 10.5 L8.5 14.5 L15.5 5.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="square"
            initial={false}
            animate={{ pathLength: checked ? 1 : 0, opacity: checked ? 1 : 0 }}
            transition={{ duration: duration.base, ease: easing.enter }}
          />
        </svg>
      </span>
      <span
        className={cn(
          'transition-colors duration-(--motion-duration-fast)',
          checked && 'text-muted line-through decoration-rule',
        )}
      >
        {label}
      </span>
    </label>
  );
}
