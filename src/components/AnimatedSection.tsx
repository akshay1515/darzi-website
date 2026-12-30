import React, { useEffect, useState } from 'react';

interface AnimatedSectionProps {
  children: React.ReactNode;
  delayMs?: number;
  slideFrom?: 'up' | 'left' | 'right';
  className?: string;
}

export const AnimatedSection: React.FC<AnimatedSectionProps> = ({
  children,
  delayMs = 0,
  slideFrom = 'up',
  className = '',
}) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(true), delayMs);
    return () => window.clearTimeout(timer);
  }, [delayMs]);

  const hiddenTransform =
    slideFrom === 'left'
      ? '-translate-x-6'
      : slideFrom === 'right'
        ? 'translate-x-6'
        : 'translate-y-6';

  return (
    <div
      className={`transition-all duration-700 ease-out ${
        visible ? 'translate-x-0 translate-y-0 opacity-100' : `${hiddenTransform} opacity-0`
      } ${className}`}
    >
      {children}
    </div>
  );
};
