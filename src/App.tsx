import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { useEffect } from 'react';

import { AccessPage } from '@/features/access/AccessPage';
import { CheckoutPage } from '@/features/checkout/CheckoutPage';
import { HomePage } from '@/features/home/HomePage';
import { LegalPage } from '@/features/legal/LegalPage';
import { NotFoundPage } from '@/features/not-found/NotFoundPage';
import { ThanksPage } from '@/features/thanks/ThanksPage';
import { legal } from '@/shared/content';
import { pageVariants } from '@/shared/motion/tokens';
import { usePathname } from '@/shared/router';
import { Footer } from '@/shell/Footer';
import { Nav } from '@/shell/Nav';
import { StickyBuyBar } from '@/shell/StickyBuyBar';

const BRAND = 'TestDriveHub';
const TITLES: Record<string, string> = {
  '/': `${BRAND} · Test Drive & Buy Smart — the car buyer's playbook`,
  '/checkout': `Secure checkout · ${BRAND}`,
  '/thanks': `You're in · ${BRAND}`,
  '/access': `Your library · ${BRAND}`,
  '/access/checklist': `40-point checklist · ${BRAND}`,
  '/access/scripts': `Negotiation scripts · ${BRAND}`,
};

function pageFor(path: string) {
  if (path === '/') return <HomePage />;
  if (path === '/checkout') return <CheckoutPage />;
  if (path === '/thanks') return <ThanksPage />;
  if (path === '/access') return <AccessPage />;
  if (path === '/access/checklist') return <AccessPage sub="checklist" />;
  if (path === '/access/scripts') return <AccessPage sub="scripts" />;
  if (legal[path]) return <LegalPage path={path} />;
  return <NotFoundPage />;
}

export function App() {
  const path = usePathname();

  useEffect(() => {
    document.title = TITLES[path] ?? (legal[path] ? `${legal[path].eyebrow} · ${BRAND}` : `Page not found · ${BRAND}`);
    // Âncora vinda de outra página (/#faq): rola até a seção depois que a home entra.
    if (path === '/' && window.location.hash) {
      const t = window.setTimeout(() => document.getElementById(window.location.hash.slice(1))?.scrollIntoView(), 320);
      return () => window.clearTimeout(t);
    }
  }, [path]);

  return (
    // reducedMotion="user": com "reduzir movimento" no sistema, o Framer Motion troca estados sem trajeto.
    <MotionConfig reducedMotion="user">
      <Nav />
      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={path} variants={pageVariants} initial="hidden" animate="shown" exit="exit">
          {pageFor(path)}
          {path !== '/checkout' && <Footer />}
        </motion.div>
      </AnimatePresence>
      {path === '/' && <StickyBuyBar />}
    </MotionConfig>
  );
}
