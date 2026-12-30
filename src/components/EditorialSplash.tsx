import React, { useEffect, useRef, useState } from 'react';

interface EditorialSplashProps {
  siteName: string;
  tagLine: string;
  onBeginReveal: () => void;
}

const SESSION_KEY = 'darzi_editorial_splash_seen';

/**
 * Full-screen deep oxblood editorial intro curtain.
 * Embossed wordmark draws in with hairline stroke, fills ivory,
 * hairline progress sweeps across the bottom, then the curtain lifts cleanly.
 * Plays once per browser session and respects prefers-reduced-motion.
 */
export const EditorialSplash: React.FC<EditorialSplashProps> = ({
  siteName,
  tagLine,
  onBeginReveal,
}) => {
  const [phase, setPhase] = useState<'showing' | 'exiting' | 'done'>(() => {
    if (typeof window === 'undefined') return 'done';
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return 'done';
    try {
      return window.sessionStorage.getItem(SESSION_KEY) === '1' ? 'done' : 'showing';
    } catch {
      return 'showing';
    }
  });

  const revealedRef = useRef(false);
  const triggerReveal = () => {
    if (revealedRef.current) return;
    revealedRef.current = true;
    try {
      window.sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // Ignore storage access errors in private mode
    }
    onBeginReveal();
  };

  useEffect(() => {
    if (phase === 'done') {
      triggerReveal();
      return;
    }

    if (phase === 'showing') {
      const exitTimer = window.setTimeout(() => {
        setPhase('exiting');
        triggerReveal();
      }, 2000);
      return () => window.clearTimeout(exitTimer);
    }

    const doneTimer = window.setTimeout(() => {
      setPhase('done');
    }, 950);
    return () => window.clearTimeout(doneTimer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  const dismissNow = () => {
    if (phase === 'showing') {
      setPhase('exiting');
      triggerReveal();
    }
  };

  if (phase === 'done') return null;

  return (
    <div
      role="presentation"
      onClick={dismissNow}
      className={`splash-curtain fixed inset-0 z-[120] flex flex-col items-center justify-center overflow-hidden px-6 text-ivory ${
        phase === 'exiting' ? 'is-exiting' : ''
      }`}
      aria-hidden={phase === 'exiting'}
    >
      <div className="flex flex-col items-center text-center">
        <svg
          viewBox="0 0 640 150"
          className="h-auto w-[min(82vw,520px)] overflow-visible"
          role="img"
          aria-label={siteName}
        >
          <text
            x="50%"
            y="108"
            textAnchor="middle"
            className="splash-wordmark-stroke font-display text-[112px] font-semibold tracking-[-0.02em]"
          >
            {siteName}
          </text>
        </svg>

        {tagLine && (
          <p className="splash-tagline mt-1 font-mono text-[11px] uppercase tracking-[0.28em] text-ivory">
            {tagLine}
          </p>
        )}
      </div>

      {/* Bottom hairline progress sweep matching the video's curtain lift cue */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] bg-white/10">
        <div className="splash-progress-track h-full w-full bg-ivory/90" />
      </div>
    </div>
  );
};
