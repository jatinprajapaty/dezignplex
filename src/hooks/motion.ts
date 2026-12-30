import { useEffect, useRef, useState, type RefObject } from 'react';

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Adds `.is-in` once the element enters the viewport (Framer "appear on scroll"). */
export function useInView<T extends Element>(opts: { threshold?: number; rootMargin?: string; once?: boolean } = {}): [RefObject<T | null>, boolean] {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion()) { setInView(true); return; }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) { setInView(true); if (opts.once !== false) io.disconnect(); }
        else if (opts.once === false) setInView(false);
      },
      { threshold: opts.threshold ?? 0.15, rootMargin: opts.rootMargin ?? '0px 0px -8% 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, inView];
}

/** Shared rAF scroll loop so every scroll-linked effect reads layout once per frame. */
type Sub = () => void;
const subs = new Set<Sub>();
let ticking = false;
function loop() { ticking = false; subs.forEach((f) => f()); }
function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(loop); } }
export function subscribeScroll(fn: Sub) {
  if (subs.size === 0) { window.addEventListener('scroll', onScroll, { passive: true }); window.addEventListener('resize', onScroll); }
  subs.add(fn); fn();
  return () => { subs.delete(fn); if (subs.size === 0) { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); } };
}

/**
 * Progress (0..1) of an element moving through the viewport.
 * start/end are viewport fractions for the element's top edge, e.g. start 0.9 → begins when top hits 90% of viewport.
 */
export function useScrollProgress<T extends HTMLElement>(cb: (p: number, el: T) => void, start = 0.85, end = 0.35) {
  const ref = useRef<T | null>(null);
  const cbRef = useRef(cb); cbRef.current = cb;
  useEffect(() => subscribeScroll(() => {
    const el = ref.current; if (!el) return;
    const r = el.getBoundingClientRect(); const vh = window.innerHeight;
    const a = vh * start, b = vh * end - r.height * 0.5;
    const p = Math.min(1, Math.max(0, (a - r.top) / (a - b)));
    cbRef.current(p, el);
  }), [start, end]);
  return ref;
}

/** Counts from 0 to `to` with an ease-out curve once `run` is true. */
export function useCountUp(to: number, run: boolean, duration = 1600) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!run) return;
    if (prefersReducedMotion()) { setV(to); return; }
    let raf = 0; const t0 = performance.now();
    const step = (t: number) => {
      const k = Math.min(1, (t - t0) / duration);
      setV(Math.round(to * (1 - Math.pow(1 - k, 3))));
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [run, to, duration]);
  return v;
}
