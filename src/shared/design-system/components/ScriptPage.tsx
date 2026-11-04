import { motion } from 'motion/react';
import { forwardRef } from 'react';

import type { Line, Scene } from '@/shared/content';
import { highlightTransition } from '@/shared/motion/tokens';

import { cn } from '../cn';

export type Tint = 'white' | 'blue' | 'pink';

const tints: Record<Tint, string> = { white: 'bg-surface', blue: 'bg-rev-blue', pink: 'bg-signature' };

type Props = {
  scene: Scene;
  tint?: Tint;
  /** Digitação: caracteres visíveis por bloco ([ação, ...falas]) e bloco ativo (caret). Sem isso, cena completa. */
  typed?: { counts: number[]; active: number };
  /** Teleprompter: quantas falas já "passaram" (as demais ficam esmaecidas). Sem isso, todas acesas. */
  lit?: number;
  className?: string;
};

/**
 * Script page (assinatura, 07): cabeçalho de revisão, slug da cena, ação e falas.
 * O diálogo é texto real — o que ainda não foi "digitado" fica transparente, mas já ocupa o espaço final.
 */
export const ScriptPage = forwardRef<HTMLDivElement, Props>(function ScriptPage(
  { scene, tint = 'white', typed, lit, className },
  ref,
) {
  const count = (i: number, text: string) => typed?.counts[i] ?? text.length;
  const caretAt = typed?.active ?? -1;

  return (
    <div
      ref={ref}
      className={cn('px-4 py-6 screenplay text-ink shadow-page md:px-12 md:py-11', tints[tint], className)}
    >
      <div className="flex justify-between gap-4 text-muted">
        <span>{scene.rev}</span>
        <span>{scene.page}</span>
      </div>
      <p className="mt-4">{scene.slug}</p>
      <p className="mt-4">
        <Typed text={scene.action} count={count(0, scene.action)} caret={caretAt === 0} />
      </p>
      <div className="mt-2">
        {scene.lines.map((line, i) => (
          <DialogueLine
            key={i}
            line={line}
            count={count(i + 1, line.text)}
            caret={caretAt === i + 1}
            dim={lit !== undefined && i >= lit}
          />
        ))}
      </div>
    </div>
  );
});

/**
 * Dialogue line (assinatura, 07): personagem centralizado + fala. As falas de YOU ganham marca-texto
 * quando terminam de aparecer — e o rótulo "YOU" garante que a cor não é o único indicador.
 */
export function DialogueLine({
  line,
  count = line.text.length,
  caret = false,
  dim = false,
  className,
}: {
  line: Line;
  count?: number;
  caret?: boolean;
  dim?: boolean;
  className?: string;
}) {
  const you = line.who === 'you';
  const complete = count >= line.text.length && !dim;
  const shown = count > 0 || caret;
  return (
    <motion.p
      className={cn('mt-4', className)}
      animate={{ opacity: dim ? 0.28 : 1 }}
      transition={{ duration: 0.3, ease: 'linear' }}
    >
      <span
        className={cn(
          'block text-center transition-opacity duration-(--motion-duration-fast)',
          shown ? 'opacity-100' : 'opacity-0',
        )}
      >
        {you ? 'YOU' : 'SALESPERSON'}
      </span>
      <span className="relative mt-1.5 block px-2 py-1">
        {you && (
          <motion.span
            aria-hidden
            className="absolute inset-0 origin-left bg-accent"
            initial={false}
            animate={{ scaleX: complete ? 1 : 0 }}
            transition={highlightTransition}
          />
        )}
        <span className="relative">
          <Typed text={line.text} count={count} caret={caret} />
        </span>
      </span>
    </motion.p>
  );
}

/** Texto parcialmente digitado: o resto fica no DOM (transparente), então a altura não muda e o leitor de tela lê tudo. */
function Typed({ text, count, caret }: { text: string; count: number; caret: boolean }) {
  if (count >= text.length && !caret) return <>{text}</>;
  return (
    <>
      {text.slice(0, count)}
      {caret && <span aria-hidden className="caret" />}
      <span className="text-transparent">{text.slice(count)}</span>
    </>
  );
}
