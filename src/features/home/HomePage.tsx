import { Hero } from './sections/Hero';
import { Faq, FinalCta, Pricing } from './sections/Offer';
import { Audience, Author, ChecklistExcerpt, Inside, Problem, ReadScript } from './sections/Story';

/** Home = oferta (sitemap 04): hero → os 2 momentos → ler um script → kit → checklist → público → autor → preço → FAQ → CTA. */
export function HomePage() {
  return (
    <main id="content">
      <Hero />
      <Problem />
      <ReadScript />
      <Inside />
      <ChecklistExcerpt />
      <Audience />
      <Author />
      <Pricing />
      <Faq />
      <FinalCta />
    </main>
  );
}
