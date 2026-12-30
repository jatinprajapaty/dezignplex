import { CLIENTS } from '../data/content';
import { Marquee, Reveal } from './ui';

export default function TrustedClients() {
  return (
    <section className="trusted" aria-label="Trusted by">
      <Reveal as="p" className="trusted__title">Trusted by 17,000+ founders &amp; business owners</Reveal>
      <Reveal delay={0.1}>
        <Marquee speed={40} gap={50} fade className="trusted__strip">
          {CLIENTS.map((c) => (
            <span className="trusted__logo" key={c.alt}>
              {c.text && <span className="trusted__word">{c.text}</span>}
              <img src={c.src} alt={c.alt} style={{ width: c.w, height: c.h }} />
            </span>
          ))}
        </Marquee>
      </Reveal>
    </section>
  );
}
