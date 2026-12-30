import SmartLink from './SmartLink';
import { asset } from '../data/asset';
import { useEffect, useState } from 'react';
import { LINKS, NAV } from '../data/content';
import { subscribeScroll } from '../hooks/motion';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => subscribeScroll(() => setScrolled(window.scrollY > 60)), []);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <header className={`header ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
      <nav className="nav" aria-label="Primary">
        <SmartLink href="/" className="nav__logo" aria-label="Dezignplex home" onClick={() => { setOpen(false); if (location.pathname === '/') window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
          <img src={asset('logos/dezignplex-logo.png')} alt="DezignPlex" width={190} height={40} />
        </SmartLink>
        <ul className="nav__links">
          {NAV.map((n) => (
            <li key={n.href}><SmartLink href={n.href} className="nav__link"><span><span data-text={n.label}>{n.label}</span></span></SmartLink></li>
          ))}
        </ul>
        <SmartLink href={LINKS.contact} className="btn btn--blue nav__cta"><span className="btn__roll"><span data-text="Contact Us">Contact Us</span></span></SmartLink>
        <button className="nav__burger" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen((o) => !o)}>
          <span /><span />
        </button>
        <div id="mobile-menu" className="nav__menu" aria-hidden={!open} inert={!open ? true : undefined}>
          {NAV.map((n, i) => (
            <SmartLink key={n.href} href={n.href} style={{ transitionDelay: `${0.04 * i}s` }} onClick={() => setOpen(false)}>{n.label}</SmartLink>
          ))}
          <SmartLink href={LINKS.contact} className="btn btn--blue" onClick={() => setOpen(false)}>Contact Us</SmartLink>
        </div>
      </nav>
    </header>
  );
}
