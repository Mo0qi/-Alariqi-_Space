import { useEffect, useRef, type ReactNode, type ElementType } from 'react';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  from?: 'up' | 'left' | 'right' | 'scale';
  as?: ElementType;
}

/** Scroll-triggered reveal animation with directional options. */
export function Reveal({ children, className = '', delay = 0, from = 'up', as }: RevealProps) {
  const Tag: ElementType = as ?? 'div';
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const fromClass = from === 'left' ? 'from-left' : from === 'right' ? 'from-right' : from === 'scale' ? 'from-scale' : '';

  return (
    <Tag ref={ref} className={`reveal ${fromClass} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </Tag>
  );
}
