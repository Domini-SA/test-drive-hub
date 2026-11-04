import { motion } from 'motion/react';
import { Fragment, useState } from 'react';

import { cta, faq, finalCta, pricing } from '@/shared/content';
import { ButtonLink, container, FaqItem, PriceTag, Reveal, Section } from '@/shared/design-system';
import { easing } from '@/shared/motion/tokens';

/** Cena 7 — preço: a etiqueta "cai" na página ao entrar e os itens se marcam um a um. */
export function Pricing() {
  return (
    <Section id="price" tone="green" eyebrow={pricing.eyebrow} title={pricing.title}>
      <div className="mt-8 grid gap-10 md:mt-6 md:grid-cols-[minmax(0,22rem)_1fr] md:items-center md:gap-12">
        <motion.div
          initial={{ opacity: 0, y: -18, rotate: -3 }}
          whileInView={{ opacity: 1, y: 0, rotate: 0 }}
          viewport={{ once: true, margin: '0px 0px -10% 0px' }}
          transition={{ duration: 0.6, ease: easing.enter }}
        >
          <PriceTag />
        </motion.div>
        <div>
          <ul className="space-y-3 text-body-l">
            {pricing.items.map((it, i) => (
              <Reveal as="li" key={it} i={i} className="flex gap-3">
                <span aria-hidden>✓</span>
                {it}
              </Reveal>
            ))}
          </ul>
          <Reveal i={4} className="mt-6">
            <ButtonLink href="/checkout" className="w-full sm:w-auto">
              {cta}
            </ButtonLink>
            <p className="mt-4 text-body-s text-muted">{pricing.note}</p>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}

/** Cena 8 — FAQ. A primeira pergunta já vem aberta (tela 06). */
export function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <Section id="faq" tone="surface" eyebrow={faq.eyebrow} title={faq.title}>
      <div className="mt-4 md:mt-6">
        {faq.items.map((it, i) => (
          <FaqItem key={it.q} q={it.q} a={it.a} open={open === i} onToggle={() => setOpen(open === i ? -1 : i)} />
        ))}
      </div>
    </Section>
  );
}

/** Faixa final amarela: o título se "digita" palavra a palavra ao entrar. */
export function FinalCta() {
  const words = finalCta.title.split(' ');
  return (
    <section id="final" className="bg-accent py-20 text-center md:py-24" aria-labelledby="final-title">
      <div className={container}>
        <motion.h2
          id="final-title"
          className="display text-display-xl"
          initial="hidden"
          whileInView="shown"
          viewport={{ once: true, margin: '0px 0px -15% 0px' }}
          variants={{ hidden: {}, shown: { transition: { staggerChildren: 0.09 } } }}
        >
          {words.map((w, i) => (
            <Fragment key={i}>
              <motion.span
                className="inline-block"
                variants={{
                  hidden: { opacity: 0, y: '0.3em' },
                  shown: { opacity: 1, y: 0, transition: { duration: 0.45, ease: easing.enter } },
                }}
              >
                {w}
              </motion.span>{' '}
            </Fragment>
          ))}
        </motion.h2>
        <Reveal i={3} className="mt-8">
          <ButtonLink href="/checkout">{cta}</ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}
