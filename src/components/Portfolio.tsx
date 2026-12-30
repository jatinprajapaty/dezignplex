import SmartLink from './SmartLink';
import { asset } from '../data/asset';
import { WORK } from '../data/content';
import { Reveal, SectionHeading } from './ui';
import type { ReactNode } from 'react';

export default function Portfolio({ showHeading = true, label = 'Our Work', title = (<>Ideas Crafted Into<br />Real Design</>) }: { showHeading?: boolean; label?: string; title?: ReactNode }) {
  return (
    <section className={`work ${showHeading ? '' : 'work--flush'}`} id="work">
      {showHeading && <SectionHeading label={label} icon={asset('icons/lbl-ourwork.png')} title={title} />}
      <div className="work__grid">
        {WORK.map((p, i) => (
          <Reveal key={p.slug} className="project" delay={(i % 2) * 0.08} y={40}>
            <SmartLink href={`/project/${p.slug}`} className="project__link">
            <div className="project__media"><img src={p.img} alt={`${p.title} project`} loading="lazy" width={590} height={410} /></div>
            <h3 className="project__title">{p.title}</h3>
            <div className="project__tags">{p.tags.map((t) => <span key={t}>{t}</span>)}</div>
            </SmartLink>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
