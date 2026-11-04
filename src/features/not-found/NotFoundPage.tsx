import { notFound } from '@/shared/content';
import { ButtonLink, DialogueLine, ShortPage } from '@/shared/design-system';
import { useTypewriter } from '@/shared/motion/useTypewriter';

/** 404 (tela 06): o vendedor "digita" a fala — "not on the lot" — e o CTA volta para o playbook. */
export function NotFoundPage() {
  const tw = useTypewriter([notFound.line.text], { startMs: 300 });
  return (
    <ShortPage>
      <ShortPage.Item className="max-w-[26rem] screenplay">
        <DialogueLine line={notFound.line} count={tw.counts[0]} caret={tw.active === 0} className="mt-0" />
      </ShortPage.Item>
      <ShortPage.Item as="h1" className="mt-8 display text-display-l">
        {notFound.title}
      </ShortPage.Item>
      <ShortPage.Item className="mt-8">
        <ButtonLink href="/">{notFound.cta}</ButtonLink>
      </ShortPage.Item>
    </ShortPage>
  );
}
