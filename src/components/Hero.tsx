import SmartLink from './SmartLink';
import { asset } from '../data/asset';
import { HERO, LINKS } from '../data/content';
import { ArrowUpRight, PhoneIcon } from './ui';

/** Each character fades in from a blur, one after another — matches the live headline's type-on effect. */
function TypeLine({ text, start, step = 0.045, className = '' }: { text: string; start: number; step?: number; className?: string }) {
  let i = 0;
  return (
    <span className={`type-line ${className}`} aria-hidden="true">
      {text.split(' ').map((word, wi, arr) => (
        <span className="type-word" key={wi}>
          {[...word].map((ch) => {
            const d = start + step * i++;
            return <span className="type-ch" key={i} style={{ animationDelay: `${d}s` }}>{ch}</span>;
          })}
          {wi < arr.length - 1 && <span className="type-ch type-sp" style={{ animationDelay: `${start + step * i++}s` }}>&nbsp;</span>}
        </span>
      ))}
    </span>
  );
}

export default function Hero() {
  const l1 = HERO.line1.length;
  return (
    <section className="hero" id="hero">
      <div className="hero__inner">
        <div className="slot appear" style={{ ['--d' as string]: '0.05s' }}>
          <span className="slot__badge"><i className="slot__dot" />{HERO.slot}</span>
          <span className="slot__text">{HERO.slotText}</span>
        </div>

        <h1 className="hero__title" aria-label={`${HERO.line1} ${HERO.line2}`}>
          <span className="hero__line">
            <TypeLine text={HERO.line1} start={0.25} />
            <img className="hero__tiles appear-pop" src={asset('icons/hero-tiles.png')} alt="" width={121} height={71} style={{ ['--d' as string]: `${0.25 + l1 * 0.045}s` }} />
          </span>
          <span className="hero__line">
            <TypeLine text={HERO.line2} start={0.3 + l1 * 0.045} />
          </span>
        </h1>

        <p className="hero__sub appear" style={{ ['--d' as string]: '0.35s' }}>{HERO.sub}</p>

        <div className="hero__ctas appear" style={{ ['--d' as string]: '0.45s' }}>
          <a href={LINKS.bookCall} target="_blank" rel="noopener noreferrer" className="btn btn--dark btn--lg">
            <span className="btn__icon btn__icon--dark"><PhoneIcon size={13} /></span>
            <span className="btn__roll"><span data-text="Book an intro call">Book an intro call</span></span>
          </a>
          <SmartLink href={LINKS.services} className="btn btn--outline btn--lg">
            <span className="btn__roll"><span data-text="View services">View services</span></span>
            <span className="btn__icon btn__icon--light"><ArrowUpRight size={11} /></span>
          </SmartLink>
        </div>

        <div className="proof appear" style={{ ['--d' as string]: '0.55s' }}>
          <div className="proof__avatars">
            {HERO.avatars.map((a) => <img key={a} src={a} alt="" width={42} height={42} />)}
            <span className="proof__more">+21</span>
          </div>
          <div className="proof__rating">
            <img src={asset('logos/stars.png')} alt="5 out of 5 stars" width={82} height={15} />
            <span>{HERO.reviews}</span>
          </div>
        </div>
      </div>

      <div className="float-tag float-tag--left appear" style={{ ['--d' as string]: '0.7s' }} aria-hidden="true">
        <img src={asset('icons/cursor0.png')} alt="" className="float-tag__cursor" width={24} height={26} />
        <span className="float-tag__pill float-tag__pill--blue">Lead designer</span>
      </div>
      <div className="float-tag float-tag--right appear" style={{ ['--d' as string]: '0.8s' }} aria-hidden="true">
        <img src={asset('icons/cursor1.png')} alt="" className="float-tag__cursor" width={24} height={26} />
        <span className="float-tag__pill float-tag__pill--dark">Perhaps you?</span>
      </div>
    </section>
  );
}
