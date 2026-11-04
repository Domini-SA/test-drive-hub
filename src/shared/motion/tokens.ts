import type { Transition, Variants } from 'motion/react';

/*
 * Tokens de motion do design system "Revision Pages" (07) — assinatura "Typewriter teleprompter".
 * Mesmos valores do Figma, em segundos, prontos para o Framer Motion.
 */
export const duration = {
  fast: 0.15, // hover, press, foco
  base: 0.28, // FAQ, sticky bar
  slow: 0.6, // páginas em leque
  signature: 0.45, // varredura do marca-texto
} as const;

/** Digitação: 28 ms por caractere, 350 ms entre falas, começa 400 ms após o load. */
export const typing = { charMs: 28, linePauseMs: 350, startMs: 400 } as const;

export const stagger = { fan: 0.08, rows: 0.06 } as const;

export const easing = {
  standard: [0.4, 0, 0.2, 1],
  enter: [0.2, 0.8, 0.2, 1],
  exit: [0.4, 0, 1, 1],
  signature: [0.65, 0, 0.35, 1],
} as const satisfies Record<string, Transition['ease']>;

/** Marca-texto: varre da esquerda (scaleX 0 → 1) em 450 ms. */
export const highlightTransition: Transition = { duration: duration.signature, ease: easing.signature };

/** Páginas de revisão em leque: 600 ms, stagger 80 ms. */
export const fanTransition = (i: number): Transition => ({
  duration: duration.slow,
  ease: easing.enter,
  delay: i * stagger.fan,
});

/** Entrada de bloco no scroll (sobe 16 px). */
export const revealVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  shown: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: duration.slow, ease: easing.enter, delay: i * stagger.rows },
  }),
};

/** Entrada de página (troca de rota). */
export const pageVariants: Variants = {
  hidden: { opacity: 0 },
  shown: { opacity: 1, transition: { duration: duration.base, ease: easing.enter } },
  exit: { opacity: 0, transition: { duration: 0.16, ease: easing.exit } },
};

/** Telas curtas (thanks, access, 404): filhos entram em cascata. */
export const cascade: Variants = {
  hidden: {},
  shown: { transition: { staggerChildren: 0.07, delayChildren: 0.04 } },
};
export const cascadeItem: Variants = {
  hidden: { opacity: 0, y: 12 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.5, ease: easing.enter } },
};
