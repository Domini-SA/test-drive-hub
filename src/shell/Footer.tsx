import { CONTACT, footer, nav, SISTER_SITE } from '@/shared/content';
import { container } from '@/shared/design-system';
import { Link } from '@/shared/router';

/** Footer (07): Viewport = Desktop (links em linha) | Mobile (empilhados). Disclaimer + cross-link discreto. */
export function Footer() {
  return (
    <footer className="bg-ink text-on-ink">
      <div className={`${container} py-14 md:py-20`}>
        <p className="display text-[1.75rem] tracking-[-0.01em]">{nav.brand}</p>
        <ul className="mt-6 flex flex-col gap-1 text-body-l md:flex-row md:flex-wrap md:gap-x-8">
          {footer.legal.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">
                {l.label}
              </Link>
            </li>
          ))}
          <li>
            <a
              href={`mailto:${CONTACT}`}
              className="inline-flex min-h-11 items-center underline-offset-4 hover:underline"
            >
              {footer.contact}
            </a>
          </li>
        </ul>
        <p className="mt-5 max-w-[40rem] text-body-s">{footer.disclaimer}</p>
        <p className="mt-5 text-body-s">
          <a href={SISTER_SITE} className="text-accent underline-offset-4 hover:underline" rel="noopener">
            {footer.sister}
          </a>
        </p>
        <p className="mt-5 text-body-s">{footer.copyright}</p>
      </div>
    </footer>
  );
}
