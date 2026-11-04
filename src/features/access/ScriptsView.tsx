import { motion } from 'motion/react';

import { access, libraryScenes } from '@/shared/content';
import { ScriptPage, ShortPage, type Tint } from '@/shared/design-system';
import { fanTransition } from '@/shared/motion/tokens';
import { Link } from '@/shared/router';

const TINTS: Tint[] = ['white', 'blue', 'pink'];

/** Scripts no celular: as páginas de revisão entram em leque, uma por cena (amostra de 3 das 25). */
export function ScriptsView() {
  return (
    <ShortPage className="md:pt-20">
      <ShortPage.Item>
        <Link
          href="/access"
          className="inline-flex min-h-11 items-center text-body-s text-muted underline-offset-4 hover:text-ink hover:underline"
        >
          {access.scripts.back}
        </Link>
      </ShortPage.Item>
      <ShortPage.Item as="h1" className="mt-3 display text-display-l">
        {access.scripts.title}
      </ShortPage.Item>
      <ShortPage.Item as="p" className="mt-4 max-w-[40rem] text-body-l text-muted">
        {access.scripts.sub}
      </ShortPage.Item>
      <div className="mt-10 grid max-w-[37.5rem] gap-8">
        {libraryScenes.map((scene, i) => (
          <motion.div
            key={scene.slug}
            initial={{ opacity: 0, y: 24, rotate: i % 2 ? 1.2 : -1.2 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={fanTransition(i + 2)}
          >
            <ScriptPage scene={scene} tint={TINTS[i % TINTS.length]} />
          </motion.div>
        ))}
      </div>
    </ShortPage>
  );
}
