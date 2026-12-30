import { asset } from '../data/asset';
import { useEffect, useRef } from 'react';
import { ABOUT } from '../data/content';
import { prefersReducedMotion, useCountUp, useInView } from '../hooks/motion';
import { ScrollTrigger } from '../hooks/smooth';
import { Reveal, SectionLabel } from './ui';

/** Words darken one by one as the paragraph scrolls up through the viewport (scroll-linked, like the live site). */
function ScrollText({ text }: { text: string }) {
  const words = text.split(' ');
  const ref = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const spans = [...el.querySelectorAll<HTMLSpanElement>('.about__word')];
    const st = ScrollTrigger.create({
      trigger: el, start: 'top 85%', end: 'bottom 45%', scrub: true,
      onUpdate: ({ progress }) => {
        const lit = progress * spans.length;
        spans.forEach((s, i) => s.style.setProperty('--k', Math.min(1, Math.max(0, lit - i)).toFixed(3)));
      },
    });
    if (prefersReducedMotion()) spans.forEach((s) => s.style.setProperty('--k', '1'));
    return () => st.kill();
  }, []);
  return (
    <p ref={ref} className="about__text" aria-label={text}>
      {words.map((w, i) => (
        <span aria-hidden="true" key={i} className="about__word">{w}{i < words.length - 1 ? ' ' : ''}</span>
      ))}
    </p>
  );
}

function Stat({ prefix, value, label, run }: { prefix: string; value: number; label: string; run: boolean }) {
  const v = useCountUp(value, run);
  return (
    <div className="stat">
      <div className="stat__num">
        {prefix === '%' ? <img className="stat__pct" src={asset('logos/percent.png')} alt="%" width={34} height={33} /> : <span className="stat__plus">+</span>}
        <span>{v}</span>
      </div>
      <div className="stat__label">{label}</div>
    </div>
  );
}

export default function About() {
  const [statsRef, statsIn] = useInView<HTMLDivElement>({ threshold: 0.4 });
  return (
    <section className="about" id="about-us">
      <SectionLabel icon={asset('icons/lbl-aboutus.png')}>About us</SectionLabel>
      <ScrollText text={ABOUT.text} />
      <div className="tags">
        {ABOUT.tags.map((t, i) => (
          <Reveal key={t.t} delay={0.04 * i} y={12} className="tag" style={{ background: t.bg, color: t.c, ['--bd' as string]: t.c }}>{t.t}</Reveal>
        ))}
      </div>
      <div className="stats" ref={statsRef}>
        {ABOUT.stats.map((s) => <Stat key={s.label} {...s} run={statsIn} />)}
      </div>
    </section>
  );
}
