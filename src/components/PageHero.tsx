import type { ReactNode } from 'react';
import { Reveal, SectionLabel } from './ui';

/** Top of every inner page: label pill, large title, optional intro and actions. */
export default function PageHero({ label, icon, title, intro, children }: { label: string; icon: string; title: ReactNode; intro?: ReactNode; children?: ReactNode }) {
  return (
    <section className="page-hero">
      <SectionLabel icon={icon}>{label}</SectionLabel>
      <Reveal as="h1" className="page-hero__title" delay={0.06}>{title}</Reveal>
      {intro && <Reveal as="p" className="page-hero__intro" delay={0.12}>{intro}</Reveal>}
      {children && <Reveal className="page-hero__actions" delay={0.18}>{children}</Reveal>}
    </section>
  );
}
