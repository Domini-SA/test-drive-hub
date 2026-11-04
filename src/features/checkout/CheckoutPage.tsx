import { AnimatePresence, motion } from 'motion/react';
import { useMemo, useRef, useState } from 'react';

import { checkout, PRICE_CENTS, PRODUCT } from '@/shared/content';
import { Button, cn } from '@/shared/design-system';
import { duration, easing } from '@/shared/motion/tokens';
import { Link } from '@/shared/router';

import { newOrderRef, saveOrder, startCheckout } from './api';

type Step = 'review' | 'pay';

/**
 * Checkout 2thx — mesmo fluxo do gta-vi: revisar o pedido → pagar na página hospedada (Dominipay / Stripe Connect)
 * → voltar em /thanks?ref=…. O cartão nunca passa por este site; o preço é definido no servidor.
 */
export function CheckoutPage() {
  const [step, setStep] = useState<Step>('review');
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const ref = useMemo(() => newOrderRef(), []);
  const payRef = useRef<HTMLElement>(null);

  const next = () => {
    setStep('pay');
    requestAnimationFrame(() => payRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  };

  // A cobrança nasce no servidor e o comprador segue para a página do provedor. Nenhuma credencial passa pelo browser.
  const pay = async () => {
    setSending(true);
    setError('');
    saveOrder(ref);
    try {
      window.location.href = await startCheckout(ref);
    } catch {
      setError(checkout.error);
      setSending(false);
    }
  };

  // Kit ✓ · Review (agora → ✓) · Payment (depois → agora) · Done
  const stepState = (i: number) => {
    if (i === 0 || (i === 1 && step === 'pay')) return 'done';
    if ((i === 1 && step === 'review') || (i === 2 && step === 'pay')) return 'now';
    return 'next';
  };

  return (
    <main id="content" className="min-h-[calc(100svh-5rem)] px-4 pt-8 pb-20 md:px-8 md:pt-14">
      <div className="mx-auto max-w-[38.75rem]">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center text-body-s text-muted underline-offset-4 hover:text-ink hover:underline"
        >
          {checkout.back}
        </Link>

        <h1 className="mt-3 text-heading-s font-semibold">{checkout.title}</h1>

        {/* Passos (Kit ✓ · Review · Payment · Done), como no gta-vi. */}
        <ol aria-label="Steps" className="mt-4 flex flex-wrap gap-1.5">
          {checkout.steps.map((label, i) => {
            const s = stepState(i);
            return (
              <li
                key={label}
                aria-current={s === 'now' ? 'step' : undefined}
                className={cn(
                  'inline-flex items-center gap-2 border-2 px-3 py-1.5 label text-[0.75rem] transition-colors duration-(--motion-duration-base)',
                  s === 'done' && 'border-ink bg-ink text-on-ink',
                  s === 'now' && 'border-ink bg-accent text-ink',
                  s === 'next' && 'border-rule text-muted',
                )}
              >
                <span className="tabular-nums">{s === 'done' ? '✓' : String(i + 1).padStart(2, '0')}</span>
                {label}
              </li>
            );
          })}
        </ol>

        {/* Resumo do pedido */}
        <div className="mt-5 border border-ink bg-surface">
          <div className="bg-ink px-4 py-3 text-on-ink">
            <p className="label text-[0.75rem] text-accent">
              {checkout.order} {ref}
            </p>
            <p className="mt-1 text-body-m font-semibold">{PRODUCT}</p>
          </div>
          <dl className="space-y-2 px-4 py-4 text-body-s">
            <div className="flex justify-between gap-4">
              <dt>{checkout.delivery}</dt>
              <dd className="text-right text-muted">{checkout.deliveryValue}</dd>
            </div>
            <div className="flex items-baseline justify-between gap-4 border-t-2 border-ink pt-3">
              <dt className="label text-[0.75rem]">{checkout.total}</dt>
              <dd className="text-heading-s font-bold whitespace-nowrap">{PRICE_CENTS}</dd>
            </div>
          </dl>
        </div>

        <div className="mt-5 space-y-4">
          {/* 02 · Revisar */}
          <section
            className={cn(
              'border bg-surface-alt px-4 py-6 md:px-8 md:py-8',
              step === 'review' ? 'border-2 border-ink' : 'border-rule',
            )}
          >
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-heading-s font-semibold">{checkout.reviewTitle}</h2>
              {step === 'pay' && (
                <button
                  type="button"
                  onClick={() => setStep('review')}
                  className="min-h-11 text-body-s font-semibold text-ink underline underline-offset-4 hover:underline"
                >
                  {checkout.edit}
                </button>
              )}
            </div>
            <AnimatePresence initial={false} mode="wait">
              {step === 'review' ? (
                <motion.div
                  key="review"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: duration.fast, ease: easing.enter }}
                >
                  <p className="mt-3 text-body-m">{checkout.reviewBody}</p>
                  <Button type="button" onClick={next} className="mt-5 w-full sm:w-auto">
                    {checkout.continue} <span aria-hidden>→</span>
                  </Button>
                </motion.div>
              ) : (
                <motion.p
                  key="summary"
                  className="mt-2 text-body-s text-muted"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: duration.fast }}
                >
                  {checkout.order} {ref} · {PRODUCT}
                </motion.p>
              )}
            </AnimatePresence>
          </section>

          {/* 03 · Pagamento (página hospedada do provedor) */}
          <section
            ref={payRef}
            id="payment"
            inert={step !== 'pay'}
            className={cn(
              'scroll-mt-6 border bg-surface-alt px-4 py-6 transition-opacity duration-(--motion-duration-fast) md:px-8 md:py-8',
              step === 'pay' ? 'border-2 border-ink' : 'border-rule opacity-55',
            )}
          >
            <h2 className="text-heading-s font-semibold">{checkout.payTitle}</h2>
            <motion.div
              key={step}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: duration.fast }}
            >
              <p className="mt-3 text-body-m">{checkout.payBody}</p>
              <div
                aria-hidden
                className="mt-4 grid min-h-14 place-items-center border-2 border-dashed border-rule bg-surface px-3 text-center label text-[0.75rem] text-muted"
              >
                {checkout.slot}
              </div>
              <Button
                type="button"
                onClick={pay}
                disabled={step !== 'pay' || sending}
                aria-busy={sending}
                className={cn('mt-5 w-full', sending && 'disabled:bg-primary-hover disabled:text-on-ink')}
              >
                {sending ? (
                  <>
                    <motion.span
                      aria-hidden
                      className="size-4 border-2 border-on-ink/30 border-t-on-ink"
                      animate={{ rotate: 360 }}
                      transition={{ repeat: Infinity, duration: 0.8, ease: 'linear' }}
                    />
                    {checkout.redirecting}
                  </>
                ) : (
                  <>
                    {checkout.pay} <span aria-hidden>→</span>
                  </>
                )}
              </Button>
              <p className="mt-4 text-body-s text-muted">
                {checkout.terms[0]}
                <Link href="/terms" className="underline underline-offset-4 hover:text-ink">
                  {checkout.terms[1]}
                </Link>
                {checkout.terms[2]}
                <Link href="/refund" className="underline underline-offset-4 hover:text-ink">
                  {checkout.terms[3]}
                </Link>
                {checkout.terms[4]}
              </p>
              <AnimatePresence>
                {error && (
                  <motion.p
                    role="alert"
                    className="mt-4 border-2 border-error bg-surface px-4 py-3 text-body-s font-semibold text-error"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto', x: [0, -5, 4, -2, 0] }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: duration.base, ease: easing.standard, x: { duration: 0.4, delay: 0.15 } }}
                  >
                    {error}
                  </motion.p>
                )}
              </AnimatePresence>
            </motion.div>
          </section>
        </div>

        <p className="mt-6 text-body-s text-muted">{checkout.note}</p>
      </div>
    </main>
  );
}
