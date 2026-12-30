import SmartLink from './SmartLink';
import { asset } from '../data/asset';
import { useState, type FormEvent } from 'react';
import { FOOTER, LINKS, RIBBON_BLACK, RIBBON_BLUE } from '../data/content';
import { Marquee } from './ui';

const Ribbon = ({ words, variant }: { words: string[]; variant: 'blue' | 'black' }) => (
  <div className={`ribbon ribbon--${variant}`} aria-hidden="true">
    <Marquee speed={50} gap={0} repeat={4}>
      {words.map((w) => (
        <span className="ribbon__item" key={w}>{w}<img className="ribbon__x" src={asset('icons/ribbon-flower.svg')} alt="" width={16} height={16} /></span>
      ))}
    </Marquee>
  </div>
);

export default function Footer() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) return;
    // No newsletter endpoint is public on the live site; wire your provider here.
    setSent(true);
  };
  return (
    <>
      <div className="ribbons">
        <Ribbon words={RIBBON_BLACK} variant="black" />
        <Ribbon words={RIBBON_BLUE} variant="blue" />
      </div>
      <footer className="footer">
        <div className="footer__top">
          <div className="footer__brand">
            <img src={asset('logos/dezignplex-logo-footer.png')} alt="DezignPlex" width={168} height={35} />
            <p>{FOOTER.blurb}</p>
          </div>
          <nav className="footer__col" aria-label="Company">
            <h4>Company</h4>
            {FOOTER.company.map((l) => <SmartLink key={l.label} href={l.href}>{l.label}</SmartLink>)}
          </nav>
          <nav className="footer__col" aria-label="Social">
            <h4>Social</h4>
            {FOOTER.social.map((l) => <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer">{l.label}</a>)}
          </nav>
          <div className="footer__news">
            <h4>Get Notified</h4>
            <form onSubmit={submit} className="news">
              <label htmlFor="news-email" className="sr-only">Email address</label>
              <input id="news-email" type="email" placeholder="Your Email ..." value={email} onChange={(e) => { setEmail(e.target.value); setSent(false); }} required />
              <button type="submit" className="btn btn--blue">Send</button>
            </form>
            {sent && <p className="news__ok" role="status">Thanks — you're on the list.</p>}
          </div>
        </div>
        <img className="footer__wordmark" src={asset('logos/footer-wordmark.jpg')} alt="" loading="lazy" />
        <div className="footer__bottom">
          <a href={LINKS.credit} target="_blank" rel="noopener noreferrer">© 2026 Dezignplex</a>
          <div>
            <SmartLink href={LINKS.terms}>Terms &amp; Conditions</SmartLink>
            <span className="footer__sep" />
            <SmartLink href={LINKS.privacy}>Privacy Policy</SmartLink>
          </div>
        </div>
      </footer>
    </>
  );
}
