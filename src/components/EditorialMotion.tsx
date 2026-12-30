import React, { useEffect, useRef, useState } from 'react';

/**
 * Reliable IntersectionObserver hook for scroll-triggered editorial reveals.
 * Ensures elements already visible on load reveal cleanly without getting stuck hidden.
 */
export function useInViewReveal<T extends HTMLElement>(
  options: { threshold?: number; rootMargin?: string } = {}
) {
  const ref = useRef<T | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        }
      },
      {
        threshold: options.threshold ?? 0.12,
        rootMargin: options.rootMargin ?? '0px 0px -48px 0px',
      }
    );

    observer.observe(el);

    // Fallback check for tall sections or instant anchor jumps
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.96 && rect.bottom > 0) {
      setVisible(true);
      observer.unobserve(el);
    }

    return () => observer.disconnect();
  }, [options.threshold, options.rootMargin]);

  return { ref, visible };
}

/**
 * Tracks page scroll progress (0..1) via requestAnimationFrame.
 */
export function useScrollProgress(): number {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      if (scrollable <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(1, Math.max(0, window.scrollY / scrollable)));
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return progress;
}

/**
 * Returns a subtle vertical parallax offset (in px) tied to scroll position.
 */
export function useParallaxOffset(
  ref: React.RefObject<HTMLElement | null>,
  maxShiftPx = 28
): number {
  const [shift, setShift] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;
    const update = () => {
      rafId = 0;
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const centerRatio = (rect.top + rect.height / 2 - vh / 2) / vh;
      const clamped = Math.max(-1, Math.min(1, centerRatio));
      setShift(Math.round(clamped * maxShiftPx * -10) / 10);
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, [ref, maxShiftPx]);

  return shift;
}

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  variant?: 'rise' | 'mask';
}

export const Reveal: React.FC<RevealProps> = ({
  children,
  className = '',
  delay = 0,
  variant = 'rise',
}) => {
  const { ref, visible } = useInViewReveal<HTMLDivElement>();

  if (variant === 'mask') {
    return (
      <div
        ref={ref}
        className={`editorial-reveal-mask ${visible ? 'is-visible' : ''} ${className}`}
        style={{ '--delay': `${delay}ms` } as React.CSSProperties}
      >
        <div className="editorial-reveal-mask-inner">{children}</div>
      </div>
    );
  }

  return (
    <div
      ref={ref}
      className={`editorial-reveal ${visible ? 'is-visible' : ''} ${className}`}
      style={{ '--delay': `${delay}ms` } as React.CSSProperties}
    >
      {children}
    </div>
  );
};
