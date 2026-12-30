import { useParams } from 'react-router-dom';
import SmartLink from '../components/SmartLink';
import Portfolio from '../components/Portfolio';
import FAQ from '../components/FAQ';
import { Reveal, ArrowUpRight } from '../components/ui';
import { CASES, LINKS } from '../data/content';
import { useTitle } from '../hooks/useTitle';
import NotFound from './NotFound';
import type { ReactNode } from 'react';

/* Line icons for the three numbered blocks (goal / challenge / result). */
const GoalIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none" />
  </svg>
);
const ChallengeIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
    <path d="M10.3 3.6a1.8 1.8 0 0 1 3.4 0c.2.6.8 1 1.5.9l.6-.1a1.8 1.8 0 0 1 1.9 2.7c-.3.5-.2 1.2.3 1.6l.4.4a1.8 1.8 0 0 1-1 3.1c-.6.1-1.1.6-1.1 1.2v.6a1.8 1.8 0 0 1-2.9 1.4 1.3 1.3 0 0 0-1.6 0 1.8 1.8 0 0 1-2.9-1.4V15c0-.6-.5-1.1-1.1-1.2a1.8 1.8 0 0 1-1-3.1l.4-.4c.5-.4.6-1.1.3-1.6A1.8 1.8 0 0 1 7.9 6l.6.1c.7.1 1.3-.3 1.5-.9Z" />
  </svg>
);
const TrophyIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M7 4h10v4a5 5 0 0 1-10 0V4Z" /><path d="M17 5h2.5a0 0 0 0 1 0 0 3 3 0 0 1-3 3M7 5H4.5a0 0 0 0 0 0 0 3 3 0 0 0 3 3" /><path d="M12 13v3M9 20h6M10 20c0-1.5.6-2.4 2-2.4s2 .9 2 2.4" />
  </svg>
);
const ICONS: Record<string, ReactNode> = { goal: <GoalIcon />, challenge: <ChallengeIcon />, result: <TrophyIcon /> };

export default function CaseStudy({ slug: slugProp }: { slug?: string } = {}) {
  const params = useParams();
  const slug = slugProp ?? params.slug ?? '';
  // Own-property lookup only: a crafted slug like "__proto__" or "constructor"
  // otherwise resolves up the prototype chain to a truthy object, slips past the
  // `if (!C)` guard, and crashes the render on `C.title` (client-side DoS).
  const C = Object.hasOwn(CASES, slug) ? CASES[slug] : undefined;
  useTitle(C ? C.title.replace(/^(.)/, (m) => m.toUpperCase()) : 'Not found');
  if (!C) return <NotFound />;

  return (
    <>
      {/* Hero */}
      <section className="cs-hero">
        <div className="cs-hero__grid">
          <div className="cs-hero__left">
            <Reveal as="h1" className="cs-hero__title">{C.title}</Reveal>
            <Reveal className="cs-hero__intro" delay={0.05}>{C.intro}</Reveal>
            <Reveal delay={0.1}>
              <SmartLink href={LINKS.services} className="btn btn--dark btn--lg cs-hero__cta">
                <span className="btn__roll"><span data-text="View services">View services</span></span>
                <span className="btn__icon btn__icon--dark"><ArrowUpRight size={12} /></span>
              </SmartLink>
            </Reveal>
            <Reveal className="cs-hero__meta" delay={0.15}>
              <div><span className="cs-hero__k">Client</span><span className="cs-hero__v">{C.client}</span></div>
              <div><span className="cs-hero__k">Service Provided</span><span className="cs-hero__v">{C.service}</span></div>
            </Reveal>
          </div>
          <Reveal className="cs-hero__media" delay={0.1} y={30}>
            <img src={C.heroImg} alt={`${C.title} project`} width={1637} height={1048} />
          </Reveal>
        </div>
      </section>

      {/* Goal / Challenge / Result */}
      <section className="cs-detail">
        <div className="cs-detail__panel">
          {C.blocks.map((b, i) => (
            <Reveal key={b.n} className="cs-block" y={30} delay={0.04 * i}>
              <div className="cs-block__head">
                <span className="cs-block__icon">{ICONS[b.kind]}</span>
                <span className="cs-block__num">{b.n}</span>
              </div>
              <h2 className="cs-block__title">{b.title}</h2>
              <p className="cs-block__body">{b.body}</p>
              <div className="cs-block__media"><img src={b.img} alt={`${C.title} — ${b.title.replace(/:$/, '')}`} loading="lazy" /></div>
            </Reveal>
          ))}
        </div>
      </section>

      <Portfolio label="Our Work" title={<>Beautiful Ideas We<br />Shaped Design</>} />
      <FAQ label="FAQ's" title={<>Make Your Platform<br />Work Harder For You</>} />
    </>
  );
}
