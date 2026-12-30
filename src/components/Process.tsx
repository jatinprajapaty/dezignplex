import SmartLink from './SmartLink';
import { asset } from '../data/asset';
import { useEffect, useRef, useState } from 'react';
import { LINKS, PROCESS } from '../data/content';
import { ScrollTrigger, scrollToTarget } from '../hooks/smooth';
import { Reveal, SectionHeading } from './ui';

const STEP_DEG = 45;

/**
 * Pinned, scroll-driven process wheel. While the section is pinned, scrolling rotates the wheel
 * 45° per step so the active number sits at the top of the arc; the copy below cross-fades.
 * Badges and dots are clickable and scroll to their step.
 */
export default function Process() {
  const [active, setActive] = useState(0);
  const ref = useRef<HTMLElement>(null);

  // The pin itself is CSS `position: sticky`; ScrollTrigger maps scroll progress through the section to the active step.
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const st = ScrollTrigger.create({
      trigger: el, start: 'top top', end: 'bottom bottom',
      onUpdate: ({ progress }) => {
        const i = Math.min(PROCESS.length - 1, Math.floor(progress * PROCESS.length * 0.999));
        setActive((a) => (a === i ? a : i));
      },
    });
    return () => st.kill();
  }, []);

  const go = (i: number) => {
    const el = ref.current; if (!el) return;
    const span = el.offsetHeight - window.innerHeight;
    const top = el.getBoundingClientRect().top + window.scrollY;
    scrollToTarget(top + span * ((i + 0.5) / PROCESS.length));
  };

  const step = PROCESS[active];
  return (
    <section ref={ref} className="process" id="process" style={{ ['--steps' as string]: PROCESS.length }}>
      <div className="process__pin">
        <SectionHeading label="Process" icon={asset('icons/lbl-process.png')} title="We Engineer Everything" />
        <Reveal className="process__stage" y={40}>
          <div className="wheel" style={{ transform: `rotate(${-active * STEP_DEG}deg)` }}>
            <div className="wheel__ring" />
            {PROCESS.map((s, i) => (
              <button key={s.n} type="button" className={`wheel__badge ${i === active ? 'is-active' : ''} ${Math.abs(i - active) > 1 ? 'is-far' : ''}`}
                style={{ transform: `rotate(${i * STEP_DEG}deg) translateY(calc(var(--r) * -1))` }}
                onClick={() => go(i)} aria-label={`Step ${s.n}: ${s.title}`} aria-current={i === active ? 'step' : undefined}>
                {s.n}
              </button>
            ))}
          </div>
          <div className="process__copy" aria-live="polite">
            <div className="process__swap" key={active}>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </div>
            <SmartLink href={LINKS.contact} className="btn btn--blue btn--md process__btn"><span className="btn__roll"><span data-text="Start Your Project">Start Your Project</span></span></SmartLink>
            <div className="process__count"><span>{step.n}</span>/05</div>
            <div className="process__dots">
              {PROCESS.map((s, i) => (
                <button key={s.n} type="button" className={i === active ? 'is-active' : ''} onClick={() => go(i)} aria-label={`Go to step ${s.n}`} />
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
