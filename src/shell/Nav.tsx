import { motion, useMotionValueEvent, useScroll, useSpring } from 'motion/react';
import { useState } from 'react';

import { nav } from '@/shared/content';
import { ButtonLink, cn, container } from '@/shared/design-system';
import { Link, usePathname } from '@/shared/router';

/** Nav (07): Viewport = Desktop | Mobile. Marca em Fraunces, links em Cutive Mono, CTA "Get it — $57". */
export function Nav() {
  const path = usePathname();
  const onHome = path === '/';
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 220, damping: 34, restDelta: 0.001 });
  const [scrolled, setScrolled] = useState(false);
  useMotionValueEvent(scrollY, 'change', (y) => setScrolled(y > 16));

  return (
    <header
      className={cn(
        'sticky top-0 z-50 bg-paper transition-shadow duration-(--motion-duration-base)',
        scrolled && 'shadow-[0_1px_0_var(--color-rule)]',
      )}
    >
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:bg-ink focus:px-4 focus:py-2 focus:text-on-ink"
      >
        {nav.skip}
      </a>
      <div
        className={cn(
          container,
          'flex items-center justify-between gap-6 transition-[padding] duration-(--motion-duration-base) ease-(--motion-ease-standard)',
          scrolled ? 'py-2.5' : 'py-4 md:py-6',
        )}
      >
        <Link
          href="/"
          className="display text-[1.375rem] tracking-[-0.01em] md:text-[1.75rem]"
          aria-label="TestDriveHub — home"
        >
          {nav.brand}
        </Link>
        <nav aria-label="Main" className="flex items-center gap-8 lg:gap-24">
          <ul className="hidden items-center gap-8 md:flex">
            {nav.links.map((l) => (
              <li key={l.href}>
                <a
                  href={onHome ? l.href : `/${l.href}`}
                  className="relative isolate inline-flex min-h-11 items-center label text-[0.8125rem] after:absolute after:bottom-2 after:left-0 after:-z-10 after:h-[0.55em] after:w-full after:origin-left after:scale-x-0 after:bg-accent after:transition-transform after:duration-(--motion-duration-signature) after:ease-(--motion-ease-signature) hover:after:scale-x-100"
                >
                  <span>{l.label}</span>
                </a>
              </li>
            ))}
          </ul>
          <ButtonLink href="/checkout" className="min-h-12 px-5 md:min-h-14 md:px-8">
            <span className="hidden md:inline">{nav.cta}</span>
            <span className="md:hidden">{nav.ctaShort}</span>
          </ButtonLink>
        </nav>
      </div>
      {/* Linha de leitura (home): uma tira de marca-texto que acompanha a rolagem. */}
      {onHome && (
        <motion.div
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-[3px] origin-left bg-accent"
          style={{ scaleX: progress }}
        />
      )}
    </header>
  );
}
