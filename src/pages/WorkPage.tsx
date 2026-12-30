import PageHero from '../components/PageHero';
import Portfolio from '../components/Portfolio';
import TrustedClients from '../components/TrustedClients';
import CtaBand from '../components/CtaBand';
import { Reveal, SectionHeading } from '../components/ui';
import { EXPLORATIONS } from '../data/content';
import { asset } from '../data/asset';
import { useTitle } from '../hooks/useTitle';

export default function WorkPage() {
  useTitle('Our Work');
  return (
    <>
      <PageHero label="Our Work" icon={asset('icons/lbl-ourwork.png')} title={<>Ideas Crafted Into<br />Real Design</>} />
      <Portfolio showHeading={false} />
      <section className="explore">
        <SectionHeading label="More work" icon={asset('icons/lbl-ourwork.png')} title="More explorations" />
        <div className="explore__grid">
          {EXPLORATIONS.map((e, i) => (
            <Reveal key={e.img} className="explore__item" delay={(i % 3) * 0.06} y={30}>
              <img src={e.img} alt={e.alt} loading="lazy" width={372} height={227} />
            </Reveal>
          ))}
        </div>
      </section>
      <TrustedClients />
      <CtaBand />
    </>
  );
}
