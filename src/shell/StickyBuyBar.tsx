import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';

import { stickyBar } from '@/shared/content';
import { ButtonLink } from '@/shared/design-system';
import { duration, easing } from '@/shared/motion/tokens';

/**
 * Sticky buy bar (07, mobile 390): entra depois do hero (motion/duration/base).
 * Critério de aceite: nunca cobre o CTA do hero, o preço, a faixa final, o FAQ aberto ou o footer.
 */
export function StickyBuyBar() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const visible = new Map<Element, boolean>();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => visible.set(e.target, e.isIntersecting));
      setShow(![...visible.values()].some(Boolean));
    });
    const targets = ['#top', '#price', '#final', 'footer', '#faq [role="region"]'];
    const observe = () =>
      targets.forEach((sel) =>
        document.querySelectorAll(sel).forEach((el) => {
          if (visible.has(el)) return;
          visible.set(el, true);
          io.observe(el);
        }),
      );
    observe();
    // Respostas do FAQ entram e saem do DOM: observa as novas assim que aparecem.
    const mo = new MutationObserver(() => {
      for (const el of [...visible.keys()]) {
        if (!el.isConnected) {
          io.unobserve(el);
          visible.delete(el);
        }
      }
      observe();
      setShow(![...visible.values()].some(Boolean));
    });
    const faq = document.getElementById('faq');
    if (faq) mo.observe(faq, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-x-0 bottom-0 z-40 border-t border-ink bg-surface px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden"
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          exit={{ y: '100%' }}
          transition={{ duration: duration.base, ease: easing.enter }}
        >
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="display text-heading-s">{stickyBar.price}</p>
              <p className="text-body-s text-muted">{stickyBar.sub}</p>
            </div>
            <ButtonLink href="/checkout" className="min-h-12 px-6">
              {stickyBar.cta}
            </ButtonLink>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
