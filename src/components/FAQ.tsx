import { asset } from '../data/asset';
import { useState, type ReactNode } from 'react';
import { FAQ as ITEMS } from '../data/content';
import { Reveal, SectionHeading } from './ui';

export default function FAQ({
  label = "FAQ's",
  title = (<>All Your Queries<br />Answered Here</>),
}: { label?: string; title?: ReactNode } = {}) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="faq" id="faq">
      <SectionHeading label={label} icon={asset('icons/lbl-faqs.png')} title={title} />
      <div className="faq__list">
        {ITEMS.map((f, i) => {
          const isOpen = open === i;
          return (
            <Reveal key={f.q} className={`faq__item ${isOpen ? 'is-open' : ''}`} delay={0.03 * i} y={16}>
              <h3>
                <button type="button" className="faq__q" aria-expanded={isOpen} aria-controls={`faq-a-${i}`} id={`faq-q-${i}`} onClick={() => setOpen(isOpen ? null : i)}>
                  <span>{f.q}</span>
                  <span className="faq__icon" aria-hidden="true">
                    <i className="faq__bar faq__bar--a" />
                    <i className="faq__bar faq__bar--b" />
                  </span>
                </button>
              </h3>
              <div className="faq__a" id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`}>
                <div><p>{f.a}</p></div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
