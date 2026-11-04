import type { ReactNode } from 'react';

import { cn } from '../cn';
import { Tag } from './Tag';

/** Product contents row (07): Kind = Item (número) | Bonus (+ e etiqueta amarela). */
export function ContentRow({
  n,
  title,
  body,
  tag,
  bonus,
  hideIndexOnMobile,
  className,
}: {
  n: string;
  title: string;
  body: string;
  tag: ReactNode;
  bonus?: boolean;
  hideIndexOnMobile?: boolean;
  className?: string;
}) {
  const isBonus = bonus ?? n === '+';
  return (
    <div
      className={cn(
        'grid grid-cols-[auto_1fr_auto] items-start gap-x-4 border-b border-rule py-7 md:gap-x-6 md:py-9',
        className,
      )}
    >
      <span
        aria-hidden={isBonus || undefined}
        className={cn(
          isBonus
            ? 'w-[2.75rem] pt-0.5 text-heading-m leading-none md:w-[3.25rem]'
            : 'w-[2.75rem] display text-heading-m leading-none md:w-[3.25rem]',
          hideIndexOnMobile && 'hidden md:block',
        )}
      >
        {n}
      </span>
      <div className={cn(hideIndexOnMobile && 'col-span-2 md:col-span-1')}>
        <h3 className="text-heading-s font-semibold">{title}</h3>
        <p className="mt-1.5 max-w-[38rem] text-body-m text-muted">{body}</p>
      </div>
      <div className="pt-0.5">{typeof tag === 'string' ? <Tag accent={isBonus}>{tag}</Tag> : tag}</div>
    </div>
  );
}
