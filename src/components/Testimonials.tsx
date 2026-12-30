import { asset } from '../data/asset';
import { REVIEW_FEATURED as F, REVIEW_SECOND as S2, REVIEW_TICKER } from '../data/content';
import { Marquee, Reveal, SectionHeading } from './ui';

function Person({ avatar, name, role, logo, size = 'sm' }: { avatar: string; name: string; role: string; logo: string; size?: 'sm' | 'md' | 'lg' }) {
  return (
    <div className={`person person--${size}`}>
      <img className="person__avatar" src={avatar} alt="" loading="lazy" />
      <div className="person__text"><strong>{name}</strong><span>{role}</span></div>
      <img className="person__logo" src={logo} alt="" loading="lazy" />
    </div>
  );
}

export default function Testimonials() {
  return (
    <section className="reviews" id="review">
      <SectionHeading label="Review" icon={asset('icons/lbl-review.png')} title={<>Why Brands Love<br />Our Work?</>} />
      <Reveal className="reviews__box" y={40}>
        <figure className="rcard rcard--featured">
          <div className="rcard__stat">{F.stat}</div>
          <div className="rcard__statlabel">{F.statLabel}</div>
          <img className="rcard__quote" src={asset('logos/quote.png')} alt="" width={31} height={21} />
          <blockquote>{F.quote}</blockquote>
          <figcaption><Person {...F} size="lg" /></figcaption>
        </figure>

        <figure className="rcard rcard--second">
          <div className="rcard__row">
            <div><span className="rcard__stat rcard__stat--sm">{S2.stat}</span> <span className="rcard__statlabel rcard__statlabel--inline">{S2.statLabel}</span></div>
            <img className="rcard__quote" src={asset('logos/quote.png')} alt="" width={24} height={16} />
          </div>
          <blockquote>{S2.quote}</blockquote>
          <figcaption><Person {...S2} size="md" /></figcaption>
        </figure>

        <div className="reviews__ticker">
          <Marquee speed={40} gap={16} repeat={2} fade>
            {REVIEW_TICKER.map((r) => (
              <figure className="rcard rcard--small" key={r.name}>
                <img className="rcard__quote" src={asset('logos/quote.png')} alt="" width={24} height={16} />
                <blockquote>{r.quote}</blockquote>
                <figcaption><Person {...r} /></figcaption>
              </figure>
            ))}
          </Marquee>
        </div>
      </Reveal>
    </section>
  );
}
