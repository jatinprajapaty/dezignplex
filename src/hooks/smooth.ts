import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from './motion';

gsap.registerPlugin(ScrollTrigger);

export const HEADER_OFFSET = -90;
let lenis: Lenis | null = null;

/** Starts Lenis smooth scrolling and drives it from GSAP's ticker so ScrollTrigger stays in sync. */
export function startSmoothScroll() {
  if (lenis || prefersReducedMotion()) return () => {};
  lenis = new Lenis({ duration: 1.1, smoothWheel: true, anchors: true });
  lenis.on('scroll', ScrollTrigger.update);
  const tick = (t: number) => lenis?.raf(t * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);
  return () => { gsap.ticker.remove(tick); lenis?.destroy(); lenis = null; };
}

/** Scrolls to a y position or element, smoothly when Lenis is running. */
export function scrollToTarget(target: number | HTMLElement, opts: { immediate?: boolean; offset?: number } = {}) {
  const offset = opts.offset ?? (typeof target === 'number' ? 0 : HEADER_OFFSET);
  // Lenis already honours CSS scroll-padding-top, so no extra header offset is needed here.
  if (lenis) { lenis.resize(); lenis.scrollTo(target, { offset: typeof target === 'number' ? 0 : (opts.offset ?? 0), immediate: opts.immediate, force: true }); return; }
  const y = typeof target === 'number' ? target : target.getBoundingClientRect().top + window.scrollY + offset;
  window.scrollTo({ top: y, behavior: opts.immediate || prefersReducedMotion() ? 'auto' : 'smooth' });
}

export { gsap, ScrollTrigger };
