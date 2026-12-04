import React, { useEffect, useRef } from 'react';
import { observeReveal } from '../utils/revealObserver';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
  as?: 'div' | 'article' | 'section';
}

export const Reveal: React.FC<RevealProps> = React.memo(
  ({ children, className = '', delayMs = 0, as: Tag = 'div' }) => {
    const ref = useRef<HTMLDivElement | null>(null);

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    useEffect(() => {
      const el = ref.current;
      if (!el) return;

      if (prefersReducedMotion || el.getAttribute('data-reveal') === 'visible') {
        el.setAttribute('data-reveal', 'visible');
        el.setAttribute('data-reveal-done', 'true');
        return;
      }

      const handleTransitionEnd = (e: TransitionEvent) => {
        if (e.target === el && e.propertyName === 'opacity') {
          el.setAttribute('data-reveal-done', 'true');
        }
      };

      el.addEventListener('transitionend', handleTransitionEnd);

      const unobserve = observeReveal(el, () => {
        el.setAttribute('data-reveal', 'visible');
      });

      return () => {
        unobserve();
        el.removeEventListener('transitionend', handleTransitionEnd);
      };
    }, [prefersReducedMotion]);

    const Component = Tag as React.ElementType;

    return (
      <Component
        ref={ref}
        data-reveal={prefersReducedMotion ? 'visible' : 'hidden'}
        style={delayMs > 0 && !prefersReducedMotion ? { transitionDelay: `${delayMs}ms` } : undefined}
        className={className}
      >
        {children}
      </Component>
    );
  }
);

Reveal.displayName = 'Reveal';
