import React from 'react';

interface ParallaxHeroBackgroundProps {
  scrollOffset: number;
  isDark: boolean;
}

export const ParallaxHeroBackground: React.FC<ParallaxHeroBackgroundProps> = ({
  scrollOffset,
  isDark,
}) => {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Subtle diagonal woven fabric dot-grid pattern */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `radial-gradient(${
            isDark ? 'rgba(19,200,236,0.06)' : 'rgba(19,200,236,0.08)'
          } 1px, transparent 1px), radial-gradient(${
            isDark ? 'rgba(19,200,236,0.06)' : 'rgba(19,200,236,0.08)'
          } 1px, transparent 1px)`,
          backgroundSize: '20px 20px',
          backgroundPosition: '0 0, 10px 10px',
        }}
      />

      {/* Orb 1 — large cyan blob, top-left */}
      <div
        className="absolute -left-20 h-[360px] w-[360px] rounded-full"
        style={{
          top: `${-60 + scrollOffset * 0.3}px`,
          background: `radial-gradient(circle, rgba(19,200,236,${isDark ? 0.08 : 0.05}), transparent 70%)`,
        }}
      />

      {/* Orb 2 — medium purple blob, top-right */}
      <div
        className="absolute -right-14 h-[280px] w-[280px] rounded-full"
        style={{
          top: `${20 - scrollOffset * 0.2}px`,
          background: `radial-gradient(circle, rgba(168,85,247,${isDark ? 0.07 : 0.04}), transparent 70%)`,
        }}
      />

      {/* Orb 3 — small sky blob, centre-right */}
      <div
        className="absolute right-[120px] h-[180px] w-[180px] rounded-full"
        style={{
          top: `${140 + scrollOffset * 0.15}px`,
          background: `radial-gradient(circle, rgba(56,189,248,${isDark ? 0.09 : 0.06}), transparent 70%)`,
        }}
      />

      {/* Orb 4 — tiny green accent, bottom-left */}
      <div
        className="absolute left-[200px] h-[140px] w-[140px] rounded-full"
        style={{
          bottom: `${-20 - scrollOffset * 0.1}px`,
          background: `radial-gradient(circle, rgba(34,197,94,${isDark ? 0.06 : 0.04}), transparent 70%)`,
        }}
      />
    </div>
  );
};
