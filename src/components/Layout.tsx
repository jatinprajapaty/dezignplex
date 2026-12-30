import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import { ScrollTrigger, scrollToTarget, startSmoothScroll } from '../hooks/smooth';

/** On every route change: jump to top, or to the #section in the URL, then let ScrollTrigger re-measure. */
function ScrollManager() {
  const { pathname, hash, key } = useLocation();
  useEffect(() => {
    let tries = 0; let timer = 0;
    // Wait a frame or two for the new page to render, so Lenis knows the new page height.
    const run = () => {
      ScrollTrigger.refresh();
      if (hash) {
        const el = document.getElementById(hash.slice(1));
        if (el) { scrollToTarget(el); return; }
        if (tries++ < 20) { timer = window.setTimeout(run, 50); return; }
      }
      scrollToTarget(0, { immediate: true });
    };
    if (!hash) scrollToTarget(0, { immediate: true });
    timer = window.setTimeout(run, 60);
    return () => clearTimeout(timer);
  }, [pathname, hash, key]);
  return null;
}

export default function Layout() {
  useEffect(() => startSmoothScroll(), []);
  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <ScrollManager />
      <Header />
      <main id="main"><Outlet /></main>
      <Footer />
    </>
  );
}
