import { motion } from 'motion/react';

import { legal } from '@/shared/content';
import { Eyebrow, ShortPage } from '@/shared/design-system';
import { cascadeItem } from '@/shared/motion/tokens';
import { Link } from '@/shared/router';

/** Terms, Privacy e Refund — molde das telas curtas, com seções separadas por régua. */
export function LegalPage({ path }: { path: string }) {
  const doc = legal[path]!;
  const others = Object.entries(legal).filter(([p]) => p !== path);
  return (
    <ShortPage stateKey={path}>
      <ShortPage.Item>
        <Eyebrow>{doc.eyebrow}</Eyebrow>
      </ShortPage.Item>
      <ShortPage.Item as="h1" className="mt-6 max-w-[56rem] display text-display-l">
        {doc.title}
      </ShortPage.Item>
      <ShortPage.Item as="p" className="mt-4 text-body-s text-muted">
        {doc.updated}
      </ShortPage.Item>
      <div className="mt-10 max-w-[46rem]">
        {doc.sections.map((s) => (
          <motion.section key={s.h} variants={cascadeItem} className="border-t border-rule py-7">
            <h2 className="text-heading-s font-semibold">{s.h}</h2>
            <p className="mt-2 text-body-m text-muted">{s.p}</p>
          </motion.section>
        ))}
      </div>
      <ShortPage.Item className="mt-2 flex max-w-[46rem] flex-wrap gap-x-8 gap-y-1 border-t border-ink pt-5">
        {others.map(([p, d]) => (
          <Link
            key={p}
            href={p}
            className="inline-flex min-h-11 items-center label text-[0.75rem] underline-offset-4 hover:underline"
          >
            {d.eyebrow} →
          </Link>
        ))}
      </ShortPage.Item>
    </ShortPage>
  );
}
