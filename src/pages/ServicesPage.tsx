import PageHero from '../components/PageHero';
import Services from '../components/Services';
import Process from '../components/Process';
import Testimonials from '../components/Testimonials';
import FAQ from '../components/FAQ';
import CtaBand from '../components/CtaBand';
import SmartLink from '../components/SmartLink';
import { ArrowUpRight, PhoneIcon } from '../components/ui';
import { HERO, LINKS } from '../data/content';
import { asset } from '../data/asset';
import { useTitle } from '../hooks/useTitle';

export default function ServicesPage() {
  useTitle('Services');
  return (
    <>
      <PageHero label="Our Service" icon={asset('icons/lbl-ourservice.png')} title={<>What We Design<br />For You</>} intro={HERO.sub}>
        <a href={LINKS.bookCall} target="_blank" rel="noopener noreferrer" className="btn btn--dark btn--lg">
          <span className="btn__icon btn__icon--dark"><PhoneIcon size={13} /></span>
          <span className="btn__roll"><span data-text="Book an intro call">Book an intro call</span></span>
        </a>
        <SmartLink href="/work" className="btn btn--outline btn--lg">
          <span className="btn__roll"><span data-text="See our work">See our work</span></span>
          <span className="btn__icon btn__icon--light"><ArrowUpRight size={11} /></span>
        </SmartLink>
      </PageHero>
      <Services showHeading={false} />
      <Process />
      <Testimonials />
      <FAQ />
      <CtaBand />
    </>
  );
}
