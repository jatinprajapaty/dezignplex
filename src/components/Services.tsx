import { asset } from '../data/asset';
import { LINKS, SERVICES as S } from '../data/content';
import { Marquee, PhoneIcon, Reveal, SectionHeading } from './ui';
import ServiceMarquee from './ServiceMarquee';

function CardHead({ icon, title, desc }: { icon: string; title: string; desc: string }) {
  return (
    <>
      <h3 className="svc__title"><img src={icon} alt="" width={25} height={25} />{title}</h3>
      <p className="svc__desc">{desc}</p>
    </>
  );
}

export default function Services({ showHeading = true }: { showHeading?: boolean }) {
  return (
    <section className={`services ${showHeading ? '' : 'services--flush'}`} id="services">
      {showHeading && <SectionHeading label="Our Service" icon={asset('icons/lbl-ourservice.png')} title={<>What We Design<br />For You</>} />}
      <div className="svc-grid">
        <div className="svc-col">
          <Reveal className="svc svc--website">
            <CardHead icon={S.website.icon} title={S.website.title} desc={S.website.desc} />
            <div className="svc__media"><img src={S.website.img} alt="Competishun website shown on a laptop" loading="lazy" /></div>
          </Reveal>
          <Reveal className="svc" delay={0.05}>
            <CardHead icon={S.graphic.icon} title={S.graphic.title} desc={S.graphic.desc} />
          </Reveal>
          <Reveal className="svc svc--apps" delay={0.1}>
            <CardHead icon={S.apps.icon} title={S.apps.title} desc={S.apps.desc} />
            <div className="svc__phone"><img src={S.apps.img} alt="Course app shown on a phone" loading="lazy" /></div>
          </Reveal>
        </div>
        <div className="svc-col">
          <Reveal className="svc" delay={0.05}>
            <CardHead icon={S.logo.icon} title={S.logo.title} desc={S.logo.desc} />
          </Reveal>
          <Reveal className="svc svc--framer" delay={0.1}>
            <CardHead icon={S.framer.icon} title={S.framer.title} desc={S.framer.desc} />
            <Marquee speed={45} gap={10} repeat={2} className="svc__ticker" fade>
              {S.framer.ticker.map((src) => <img key={src} src={src} alt="" loading="lazy" />)}
            </Marquee>
          </Reveal>
          <Reveal className="svc svc--mvp" delay={0.15}>
            <CardHead icon={S.mvp.icon} title={S.mvp.title} desc={S.mvp.desc} />
            <div className="svc__dash"><img src={S.mvp.img} alt="ClinicBot dashboard" loading="lazy" /></div>
          </Reveal>
          <Reveal className="svc svc--cta" delay={0.2}>
            <p className="svc-cta__text">{S.cta}</p>
            <a href={LINKS.bookCall} target="_blank" rel="noopener noreferrer" className="btn btn--blue btn--md">
              <span className="btn__icon btn__icon--blue"><PhoneIcon size={12} /></span>
              <span className="btn__roll"><span data-text="Get started">Get started</span></span>
            </a>
          </Reveal>
        </div>
      </div>
      <ServiceMarquee />
    </section>
  );
}
