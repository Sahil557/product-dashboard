import React from 'react';
import { twMerge } from 'tailwind-merge';

interface DividerProps {
  label?: string;
  className?: string;
  lineClass?: string;
}

const Divider: React.FC<DividerProps> = ({ label, className = '', lineClass }) => {
  if (!label) {
    return <div className={twMerge('w-full h-px bg-shell', className)} />;
  }

  return (
    <div className={twMerge('flex items-center gap-4 text-string text-xs', className)}>
      <div className={twMerge('flex-1 h-px bg-shell', lineClass)} />
      <span className="whitespace-nowrap">{label}</span>
      <div className={twMerge('flex-1 h-px bg-shell', lineClass)} />
    </div>
  );
};

export default Divider;