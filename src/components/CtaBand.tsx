import { LINKS, SERVICES } from '../data/content';
import SmartLink from './SmartLink';
import { PhoneIcon, Reveal } from './ui';

/** Closing call-to-action used at the bottom of inner pages (copy from the homepage services card). */
export default function CtaBand() {
  return (
    <section className="cta-band-wrap">
      <Reveal className="cta-band" y={30}>
        <p className="cta-band__text">{SERVICES.cta}</p>
        <div className="cta-band__actions">
          <a href={LINKS.bookCall} target="_blank" rel="noopener noreferrer" className="btn btn--blue btn--lg">
            <span className="btn__icon btn__icon--blue"><PhoneIcon size={13} /></span>
            <span className="btn__roll"><span data-text="Book an intro call">Book an intro call</span></span>
          </a>
          <SmartLink href={LINKS.contact} className="btn btn--ghost btn--lg">
            <span className="btn__roll"><span data-text="Contact Us">Contact Us</span></span>
          </SmartLink>
        </div>
      </Reveal>
    </section>
  );
}
