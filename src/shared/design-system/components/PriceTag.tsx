import { PRICE, pricing } from '@/shared/content';

import { cn } from '../cn';

/** Price tag (07): Size = Large | Compact. */
export function PriceTag({ size = 'large', className }: { size?: 'large' | 'compact'; className?: string }) {
  if (size === 'compact') {
    return (
      <div className={cn('inline-flex items-center gap-4 border border-ink bg-surface px-4 py-3', className)}>
        <span className="label text-[0.75rem]">{pricing.tagLabel}</span>
        <span className="display text-heading-m">{PRICE}</span>
      </div>
    );
  }
  return (
    <div className={cn('border border-ink bg-surface px-6 py-8 shadow-tag md:px-8 md:py-9', className)}>
      <p className="label text-[0.75rem]">{pricing.tagLabel}</p>
      <p className="mt-4 display text-price">{PRICE}</p>
      <p className="mt-5 text-body-s">{pricing.tagSub}</p>
    </div>
  );
}
