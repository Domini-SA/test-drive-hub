import { motion, useMotionValueEvent, useScroll } from 'motion/react';
import { useRef, useState } from 'react';

import cabinImg from '@/assets/photos/checklist-cabin.jpg';
import tireImg from '@/assets/photos/checklist-tire-tread.jpg';
import deskImg from '@/assets/photos/desk-signing.jpg';
import driveImg from '@/assets/photos/drive-hands-wheel.jpg';
import { audience, author, checklist, inside, problem, readScript } from '@/shared/content';
import { Checkbox, ContentRow, DialogueLine, Reveal, ScenePhoto, ScriptPage, Section } from '@/shared/design-system';
import { revealVariants } from '@/shared/motion/tokens';
import { useReducedMotion } from '@/shared/motion/useMediaQuery';

/** Cena 1 — o problema: improvisar × com o playbook (o lado certo ganha o amarelo do marca-texto). */
export function Problem() {
  return (
    <Section tone="surface" eyebrow={problem.eyebrow} title={problem.title} intro={problem.body}>
      {/* As duas cenas do título: o test drive (curto) e a mesa (longa). */}
      <div className="mt-10 grid grid-cols-2 gap-3 md:mt-12 md:gap-8">
        <Reveal i={0}>
          <ScenePhoto
            src={driveImg}
            width={1024}
            height={682}
            alt={problem.photos.drive.alt}
            caption={problem.photos.drive.caption}
            imgClassName="aspect-[4/3] object-[60%_50%] md:aspect-[16/9]"
          />
        </Reveal>
        <Reveal i={1}>
          <ScenePhoto
            src={deskImg}
            width={1024}
            height={768}
            alt={problem.photos.desk.alt}
            caption={problem.photos.desk.caption}
            imgClassName="aspect-[4/3] object-[50%_45%] md:aspect-[16/9]"
          />
        </Reveal>
      </div>
      <div className="mt-8 grid gap-6 md:mt-10 md:grid-cols-2 md:gap-8">
        {[problem.before, problem.after].map((col, i) => (
          <Reveal
            key={col.title}
            i={i}
            className={`border border-ink px-6 py-8 md:px-8 ${i ? 'bg-accent' : 'bg-surface-alt'}`}
          >
            <h3 className="display text-heading-m">{col.title}</h3>
            <ul className="mt-3 space-y-2.5 text-body-l">
              {col.items.map((it) => (
                <li key={it}>— {it}</li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/**
 * Cena 2 — "Read a script": teleprompter. A rolagem passa a cena fala a fala (scrub, reversível);
 * as falas ainda não lidas ficam esmaecidas e as suas ganham marca-texto. Reduced-motion: texto estático.
 */
export function ReadScript() {
  const pageRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const total = readScript.scene.lines.length;
  const [lit, setLit] = useState(0);
  const { scrollYProgress } = useScroll({ target: pageRef, offset: ['start 0.8', 'end 0.7'] });
  useMotionValueEvent(scrollYProgress, 'change', (p) => setLit(Math.min(total, Math.floor(p * (total + 0.6)))));

  return (
    <Section id="script" tone="blue" eyebrow={readScript.eyebrow} title={readScript.title}>
      <div className="mt-10 grid gap-10 md:mt-12 lg:grid-cols-[minmax(0,37.5rem)_1fr] lg:gap-12">
        <ScriptPage ref={pageRef} scene={readScript.scene} lit={reduced ? undefined : lit} />
        <div>
          <Reveal>
            <p className="label text-[0.75rem] text-muted">{readScript.whyLabel}</p>
          </Reveal>
          <ul className="mt-4 space-y-4">
            {readScript.why.map((w, i) => (
              <Reveal as="li" key={w.title} i={i + 1} className="bg-surface px-4 py-4">
                <p className="text-heading-s font-semibold">{w.title}</p>
                <p className="mt-1 text-body-m text-muted">→ {w.body}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}

/** Cena 3 — o que vem no kit: 7 itens + 2 bônus (Product contents row). */
export function Inside() {
  return (
    <Section id="inside" tone="paper" eyebrow={inside.eyebrow} title={inside.title} intro={inside.body}>
      <motion.ul
        className="mt-6 md:mt-8"
        initial="hidden"
        whileInView="shown"
        viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      >
        {inside.tools.map((t, i) => (
          <motion.li key={t.title} variants={revealVariants} custom={i}>
            <ContentRow n={t.n} title={t.title} body={t.body} tag={t.tag} bonus={t.bonus} />
          </motion.li>
        ))}
      </motion.ul>
    </Section>
  );
}

/** Cena 4 — trecho do checklist de 40 pontos, com checkboxes de verdade (dá para testar aqui mesmo). */
export function ChecklistExcerpt() {
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  return (
    <Section tone="surface" eyebrow={checklist.eyebrow} title={checklist.title}>
      <div className="mt-8 grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-3 md:mt-10 md:gap-8">
        <Reveal i={0}>
          <ScenePhoto
            src={tireImg}
            width={768}
            height={1024}
            alt={checklist.photos.tires.alt}
            caption={checklist.photos.tires.caption}
            imgClassName="aspect-[4/5] md:aspect-[4/3]"
          />
        </Reveal>
        <Reveal i={1}>
          <ScenePhoto
            src={cabinImg}
            width={1024}
            height={683}
            alt={checklist.photos.cabin.alt}
            caption={checklist.photos.cabin.caption}
            imgClassName="aspect-[6/5] object-[55%_60%] md:aspect-[2/1]"
          />
        </Reveal>
      </div>
      <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        {checklist.moments.map((m, i) => (
          <Reveal key={m.id} i={i}>
            <fieldset>
              <legend className="text-heading-s font-semibold">{m.title}</legend>
              <div className="mt-2">
                {m.items.slice(0, 3).map((it) => {
                  const id = `${m.id}-${it}`;
                  return (
                    <Checkbox
                      key={id}
                      label={it}
                      checked={!!checked[id]}
                      onChange={(v) => setChecked((c) => ({ ...c, [id]: v }))}
                    />
                  );
                })}
              </div>
            </fieldset>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/** Cena 5 — para quem é (e para quem não é). */
export function Audience() {
  return (
    <Section tone="paper" eyebrow={audience.eyebrow} title={audience.title}>
      <div className="mt-8 grid gap-6 md:mt-10 md:grid-cols-2 md:gap-8">
        {[audience.yes, audience.no].map((col, i) => (
          <Reveal key={col.title} i={i} className="border border-ink bg-surface px-6 py-8 md:px-8">
            <h3 className="text-heading-s font-semibold">{col.title}</h3>
            <ul className="mt-3 space-y-2.5 text-body-l">
              {col.items.map((it) => (
                <li key={it}>— {it}</li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/** Cena 6 — quem escreveu. Sem foto de banco de imagem: nome, cargo, bio e a fala que ele mais repete. */
export function Author() {
  return (
    <Section tone="surface" eyebrow={author.eyebrow}>
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,30rem)] lg:items-end lg:gap-16">
        <div>
          <Reveal as="h2" i={1} className="mt-5 display text-display-l md:mt-6">
            {author.name}
          </Reveal>
          <Reveal as="p" i={2} className="mt-4 label text-[0.75rem] text-muted">
            {author.role}
          </Reveal>
          {author.bio.map((p, i) => (
            <Reveal as="p" key={i} i={3 + i} className="mt-5 max-w-[46rem] text-body-l text-muted">
              {p}
            </Reveal>
          ))}
        </div>
        <Reveal i={4} className="border-l-2 border-ink pl-4 screenplay md:pl-6">
          <DialogueLine line={author.line} className="mt-0" />
        </Reveal>
      </div>
    </Section>
  );
}
