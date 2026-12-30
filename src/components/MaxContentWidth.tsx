import React from 'react';

interface MaxContentWidthProps {
  children: React.ReactNode;
  maxWidth?: number;
  className?: string;
}

export const MaxContentWidth: React.FC<MaxContentWidthProps> = ({
  children,
  maxWidth = 1200,
  className = '',
}) => {
  return (
    <div className={`mx-auto w-full px-5 ${className}`} style={{ maxWidth: `${maxWidth}px` }}>
      {children}
    </div>
  );
};
