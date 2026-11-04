import { clsx, type ClassValue } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

// O tailwind-merge precisa conhecer a escala de texto própria, senão trata text-body-m como cor.
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      'font-size': [
        {
          text: [
            'display-xl',
            'display-l',
            'price',
            'heading-m',
            'heading-s',
            'signature',
            'body-l',
            'body-m',
            'body-s',
            'label',
            'button',
          ],
        },
      ],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
