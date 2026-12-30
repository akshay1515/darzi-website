import React from 'react';

interface SectionHeaderProps {
  badge?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
  titleClassName?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  badge,
  title,
  subtitle,
  centered = true,
  titleClassName = '',
}) => {
  return (
    <div className={`flex flex-col ${centered ? 'items-center text-center' : 'items-start text-left'}`}>
      {badge && (
        <div className="mb-3.5 inline-flex items-center rounded-[20px] border border-primary-cyan/50 bg-cyan-50 px-3.5 py-1.5 dark:border-primary-cyan/30 dark:bg-dark-pill">
          <span className="text-[11px] font-bold tracking-[1.2px] text-cyan-dark dark:text-primary-cyan">
            {badge.toUpperCase()}
          </span>
        </div>
      )}
      <h2
        className={`text-[32px] font-extrabold leading-[1.2] tracking-[-0.5px] text-text-main-light dark:text-text-main-dark ${titleClassName}`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3.5 max-w-[720px] text-base leading-[1.6] text-text-secondary-light dark:text-text-secondary-dark">
          {subtitle}
        </p>
      )}
    </div>
  );
};
