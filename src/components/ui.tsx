import { useEffect, useRef, type CSSProperties, type ElementType, type ReactNode } from 'react';
import { useInView } from '../hooks/motion';

/** Framer-style appear: fade + blur + 24px rise when scrolled into view. */
export function Reveal({ as: Tag = 'div', children, className = '', delay = 0, y = 24, style, ...rest }: {
  as?: ElementType; children?: ReactNode; className?: string; delay?: number; y?: number; style?: CSSProperties; [k: string]: unknown;
}) {
  const [ref, inView] = useInView<HTMLElement>();
  return (
    <Tag ref={ref} className={`reveal ${inView ? 'is-in' : ''} ${className}`}
      style={{ ...style, ['--d' as string]: `${delay}s`, ['--y' as string]: `${y}px` }} {...rest}>
      {children}
    </Tag>
  );
}

/**
 * Seamless infinite marquee. Two identical groups are translated by exactly one group width,
 * so the loop has no visible jump. Speed is in px/second (measured from the live site).
 */
export function Marquee({ children, speed = 60, reverse = false, gap = 20, repeat = 2, className = '', fade = false }: {
  children: ReactNode; speed?: number; reverse?: boolean; gap?: number; repeat?: number; className?: string; fade?: boolean;
}) {
  const track = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = track.current; if (!el) return;
    const group = el.firstElementChild as HTMLElement;
    const set = () => {
      const w = group.getBoundingClientRect().width + gap;
      el.style.setProperty('--dist', `${w}px`);
      el.style.setProperty('--dur', `${w / speed}s`);
    };
    set();
    const ro = new ResizeObserver(set); ro.observe(group);
    return () => ro.disconnect();
  }, [speed, gap]);
  const items = Array.from({ length: repeat }, (_, i) => <div className="marquee__set" key={i} style={{ gap }}>{children}</div>);
  return (
    <div className={`marquee ${fade ? 'marquee--fade' : ''} ${className}`}>
      <div ref={track} className={`marquee__track ${reverse ? 'is-reverse' : ''}`} style={{ gap }}>
        <div className="marquee__group" style={{ gap }}>{items}</div>
        <div className="marquee__group" aria-hidden="true" style={{ gap }}>{items}</div>
      </div>
    </div>
  );
}

export function SectionLabel({ icon, children }: { icon: string; children: ReactNode }) {
  return (
    <Reveal className="label-pill">
      <img src={icon} alt="" width={16} height={16} />
      <span>{children}</span>
    </Reveal>
  );
}

export function SectionHeading({ label, icon, title, id }: { label: string; icon: string; title: ReactNode; id?: string }) {
  return (
    <div className="section-head" id={id}>
      <SectionLabel icon={icon}>{label}</SectionLabel>
      <Reveal as="h2" className="h2" delay={0.08}>{title}</Reveal>
    </div>
  );
}

export const PhoneIcon = ({ size = 14 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z" />
  </svg>
);
export const ArrowUpRight = ({ size = 12 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);
