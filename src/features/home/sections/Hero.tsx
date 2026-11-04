import { motion } from 'motion/react';

import { cta, hero } from '@/shared/content';
import { ButtonLink, container, Eyebrow, ScriptPage } from '@/shared/design-system';
import { easing, fanTransition } from '@/shared/motion/tokens';
import { useIsMobile } from '@/shared/motion/useMediaQuery';
import { useTypewriter } from '@/shared/motion/useTypewriter';

/** Leque final das páginas de revisão atrás da página branca (desktop / mobile). */
const FAN = {
  desktop: [
    { x: 52, y: 130, rotate: -1.4 }, // azul
    { x: 30, y: 210, rotate: 2.2 }, // rosa
  ],
  mobile: [
    { x: 6, y: 12, rotate: -1 },
    { x: 4, y: 22, rotate: 1.6 },
  ],
};

/**
 * Hero — "Typewriter teleprompter" (storyboard B, 0 → 4,6 s):
 * a cena 12 se digita fala a fala com caret; as falas de YOU ganham marca-texto;
 * no fim as páginas de revisão abrem em leque e o CTA entra. "Skip" sempre visível.
 */
export function Hero() {
  const isMobile = useIsMobile();
  // Mobile: só as 2 primeiras falas (doc "Home — Mobile").
  const scene = isMobile ? { ...hero.scene, lines: hero.scene.lines.slice(0, 2) } : hero.scene;
  const tw = useTypewriter([scene.action, ...scene.lines.map((l) => l.text)]);
  const fan = isMobile ? FAN.mobile : FAN.desktop;

  return (
    <section id="top" aria-labelledby="hero-title" className="overflow-hidden bg-paper">
      <div
        className={`${container} grid gap-8 pt-10 pb-16 md:gap-12 md:pt-16 md:pb-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,37.5rem)] lg:items-start lg:pt-12 lg:pb-28`}
      >
        <div className="lg:pt-16">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
            <Eyebrow>{hero.eyebrow}</Eyebrow>
          </motion.div>
          {/* LCP: o título é HTML puro e aparece de cara; só a cena anima depois. */}
          <h1 id="hero-title" className="mt-5 display text-display-xl md:mt-7">
            {hero.title.map((l) => (
              <span key={l} className="lg:block">
                {l}{' '}
              </span>
            ))}
          </h1>
          <p className="mt-7 hidden max-w-[34rem] text-body-l text-muted md:block">{hero.body}</p>
          <HeroCta show={tw.done} onFocus={tw.skip} className="mt-8 hidden lg:block" />
        </div>

        <div className="md:mx-auto md:w-full md:max-w-[37.5rem] lg:mx-0">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={tw.done ? tw.replay : tw.skip}
              className="-mr-2 inline-flex min-h-11 items-center gap-2 px-2 label text-[0.75rem] text-muted underline-offset-4 hover:text-ink hover:underline md:mr-12"
            >
              {tw.done ? `↺ ${hero.replay}` : `${hero.skip} ⏭`}
            </button>
          </div>
          {/* Espaço do leque reservado desde o início (CLS 0). */}
          <div className="pr-2 pb-6 md:pr-14 md:pb-56">
            <div className="relative">
              {(['blue', 'pink'] as const).map((tint, i) => (
                <motion.div
                  key={tint}
                  aria-hidden
                  className={`absolute inset-0 shadow-page ${tint === 'blue' ? 'bg-rev-blue' : 'bg-signature'}`}
                  style={{ zIndex: 2 - i }}
                  initial={false}
                  animate={tw.done ? fan[i] : { x: 0, y: 0, rotate: 0 }}
                  transition={fanTransition(i)}
                />
              ))}
              <ScriptPage scene={scene} typed={tw.done ? undefined : tw} className="relative z-10" />
            </div>
          </div>
        </div>

        <HeroCta show={tw.done || isMobile} onFocus={tw.skip} className="-mt-2 lg:hidden" />
      </div>
    </section>
  );
}

function HeroCta({ show, onFocus, className }: { show: boolean; onFocus: () => void; className?: string }) {
  return (
    <motion.div
      className={className}
      // Quem chega no CTA pelo teclado antes da cena acabar: a cena completa na hora e o botão aparece.
      onFocus={onFocus}
      initial={false}
      animate={show ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
      transition={{ duration: 0.45, ease: easing.enter }}
    >
      <ButtonLink href="/checkout" className="w-full sm:w-auto">
        {cta}
      </ButtonLink>
      <p className="mt-4 max-w-[34rem] label text-[0.75rem] text-muted">{hero.meta}</p>
    </motion.div>
  );
}
