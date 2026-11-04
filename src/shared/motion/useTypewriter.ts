import { useCallback, useEffect, useRef, useState } from 'react';

import { typing } from './tokens';
import { useReducedMotion } from './useMediaQuery';

export type TypeState = {
  /** Quantos caracteres de cada bloco já apareceram. */
  counts: number[];
  /** Bloco sendo digitado agora (ou -1 quando acabou). */
  active: number;
  done: boolean;
};

/**
 * Digitação fala a fala (07 — "Diálogo digita"): rAF, 28 ms/caractere, pausa de 350 ms entre blocos.
 * O texto completo já está no DOM (SEO, leitor de tela, altura reservada → CLS 0); isto só controla o que aparece.
 * Com "reduzir movimento" ou depois do "skip", tudo aparece de uma vez.
 */
export function useTypewriter(
  blocks: string[],
  { start = true, startMs = typing.startMs as number }: { start?: boolean; startMs?: number } = {},
) {
  const reduced = useReducedMotion();
  const lengths = blocks.map((b) => b.length);
  const key = lengths.join(',');
  const full = useCallback(() => ({ counts: [...lengths], active: -1, done: true }), [key]); // eslint-disable-line react-hooks/exhaustive-deps
  const [state, setState] = useState<TypeState>(() =>
    reduced ? full() : { counts: lengths.map(() => 0), active: 0, done: false },
  );
  const [run, setRun] = useState(0);
  const raf = useRef(0);

  useEffect(() => {
    if (!start || reduced) return;
    // Linha do tempo: cada bloco começa depois do anterior + a pausa entre falas.
    const starts: number[] = [];
    let t = startMs;
    for (const len of lengths) {
      starts.push(t);
      t += len * typing.charMs + typing.linePauseMs;
    }
    const total = t - typing.linePauseMs;
    let t0 = 0;
    const tick = (now: number) => {
      if (!t0) t0 = now;
      const el = now - t0;
      const counts = lengths.map((len, i) => Math.max(0, Math.min(len, Math.floor((el - starts[i]!) / typing.charMs))));
      const active = counts.findIndex((c, i) => c < lengths[i]!);
      setState({ counts, active, done: el >= total });
      if (el < total) raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, [key, start, reduced, startMs, run]); // eslint-disable-line react-hooks/exhaustive-deps

  const skip = useCallback(() => {
    cancelAnimationFrame(raf.current);
    setState(full());
  }, [full]);

  const replay = useCallback(() => {
    setState({ counts: lengths.map(() => 0), active: 0, done: false });
    setRun((r) => r + 1);
  }, [key]); // eslint-disable-line react-hooks/exhaustive-deps

  return { ...(reduced ? full() : state), skip, replay, reduced };
}
