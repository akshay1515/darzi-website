import React, { useEffect, useMemo, useState } from 'react';

interface AnimatedCounterProps {
  rawValue: string;
  className?: string;
  delayMs?: number;
}

function parseValue(rawValue: string): { target: number | null; suffix: string } {
  const raw = rawValue.trim();
  let i = 0;
  while (i < raw.length && /[0-9.,]/.test(raw[i])) {
    i++;
  }
  if (i === 0) return { target: null, suffix: raw };
  const numStr = raw.slice(0, i).replace(/,/g, '');
  const suffix = raw.slice(i);
  const num = Number.parseFloat(numStr);
  if (Number.isNaN(num)) return { target: null, suffix: raw };
  return { target: num, suffix };
}

export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  rawValue,
  className = '',
  delayMs = 0,
}) => {
  const { target, suffix } = useMemo(() => parseValue(rawValue), [rawValue]);
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (target === null) return;
    const duration = 1200 + delayMs;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      // easeOut cubic
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(target * eased);
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [target, delayMs]);

  if (target === null) {
    return <span className={className}>{rawValue}</span>;
  }

  const display = target >= 10 ? Math.round(value).toString() : value.toFixed(1);
  return (
    <span className={className}>
      {display}
      {suffix}
    </span>
  );
};
