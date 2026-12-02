import { cn } from '../cn';

/**
 * Foto de cena: imagem real com borda ink e legenda em Cutive Mono (como uma nota de continuidade).
 * Sempre lazy — nenhuma delas fica acima da dobra.
 */
export function ScenePhoto({
  src,
  alt,
  caption,
  width,
  height,
  className,
  imgClassName,
}: {
  src: string;
  alt: string;
  caption?: string;
  width: number;
  height: number;
  className?: string;
  /** Proporção e enquadramento (ex.: 'aspect-[3/2] object-[50%_40%]'). */
  imgClassName?: string;
}) {
  return (
    <figure className={className}>
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
        decoding="async"
        className={cn('block aspect-[3/2] h-auto w-full border border-ink object-cover', imgClassName)}
      />
      {caption && <figcaption className="mt-2 label text-[0.75rem] text-muted">{caption}</figcaption>}
    </figure>
  );
}
