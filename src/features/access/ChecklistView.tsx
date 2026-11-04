import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';

import { access, checklist } from '@/shared/content';
import { Button, Checkbox, ShortPage } from '@/shared/design-system';
import { duration, easing } from '@/shared/motion/tokens';
import { Link } from '@/shared/router';

import { itemId, readChecked, writeChecked, type Checked } from './checklistStore';

const TOTAL = checklist.moments.reduce((n, m) => n + m.items.length, 0);

/** Checklist de 40 pontos para usar no celular durante o test drive: uma mão, alvos ≥ 44 px, salvo no aparelho. */
export function ChecklistView() {
  const [checked, setChecked] = useState<Checked>(readChecked);
  const [cleared, setCleared] = useState(false);
  const done = Object.values(checked).filter(Boolean).length;

  useEffect(() => writeChecked(checked), [checked]);
  useEffect(() => {
    if (!cleared) return;
    const t = window.setTimeout(() => setCleared(false), 2400);
    return () => window.clearTimeout(t);
  }, [cleared]);

  return (
    <ShortPage className="md:pt-20">
      <ShortPage.Item>
        <Link
          href="/access"
          className="inline-flex min-h-11 items-center text-body-s text-muted underline-offset-4 hover:text-ink hover:underline"
        >
          {access.checklist.back}
        </Link>
      </ShortPage.Item>
      <ShortPage.Item as="h1" className="mt-3 display text-display-l">
        {access.checklist.title}
      </ShortPage.Item>

      {/* Progresso: gruda no topo enquanto rola o checklist. */}
      <ShortPage.Item className="sticky top-[4.25rem] z-10 -mx-4 mt-6 bg-paper/95 px-4 py-3 backdrop-blur md:top-[5.5rem] md:mx-0 md:px-0">
        <div className="flex items-baseline justify-between gap-4">
          <p className="label text-[0.75rem]" aria-live="polite">
            {access.checklist.progress(done, TOTAL)}
          </p>
          <p className="text-body-s text-muted">{access.checklist.saved}</p>
        </div>
        <div aria-hidden className="mt-2 h-1.5 bg-surface">
          <motion.div
            className="h-full origin-left bg-accent"
            initial={false}
            animate={{ scaleX: done / TOTAL }}
            transition={{ duration: duration.base, ease: easing.standard }}
          />
        </div>
      </ShortPage.Item>

      <div className="mt-4 grid gap-x-10 gap-y-8 md:grid-cols-2">
        {checklist.moments.map((m) => {
          const n = m.items.filter((_, i) => checked[itemId(m.id, i)]).length;
          return (
            <ShortPage.Item key={m.id} className="border-t border-ink pt-4">
              <fieldset>
                <legend className="flex w-full items-baseline justify-between gap-4">
                  <span className="text-heading-s font-semibold">{m.title}</span>
                  <span className="label text-[0.75rem] text-muted">
                    {n}/{m.items.length}
                  </span>
                </legend>
                <div className="mt-2">
                  {m.items.map((it, i) => {
                    const id = itemId(m.id, i);
                    return (
                      <Checkbox
                        key={id}
                        size="lg"
                        label={it}
                        checked={!!checked[id]}
                        onChange={(v) => setChecked((c) => ({ ...c, [id]: v }))}
                      />
                    );
                  })}
                </div>
              </fieldset>
            </ShortPage.Item>
          );
        })}
      </div>

      <ShortPage.Item className="mt-10 flex flex-wrap items-center gap-4 border-t border-rule pt-6">
        <Button
          variant="secondary"
          disabled={done === 0}
          onClick={() => {
            setChecked({});
            setCleared(true);
          }}
        >
          {access.checklist.reset}
        </Button>
        <AnimatePresence>
          {cleared && (
            <motion.p
              role="status"
              className="text-body-s text-muted"
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
            >
              {access.checklist.resetDone}
            </motion.p>
          )}
        </AnimatePresence>
      </ShortPage.Item>
    </ShortPage>
  );
}
