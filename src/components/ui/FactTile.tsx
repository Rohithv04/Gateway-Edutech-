import React from 'react';
import { IconHelper } from './IconHelper';

interface FactTileProps {
  label: string;
  value: string;
  iconName?: string;
  className?: string;
  variant?: 'light' | 'navy' | 'pale';
}

export const FactTile: React.FC<FactTileProps> = ({
  label,
  value,
  iconName,
  className = '',
  variant = 'light',
}) => {
  const variantStyles = {
    light: 'bg-white border border-soft-border text-deep-navy shadow-xs',
    navy: 'bg-deep-navy/90 border border-institutional-blue/50 text-white shadow-sm',
    pale: 'bg-pale-blue border border-soft-border text-deep-navy',
  };

  const isNavy = variant === 'navy';

  return (
    <div className={`rounded-xl p-4 sm:p-5 flex items-start gap-3.5 ${variantStyles[variant]} ${className}`}>
      {iconName && (
        <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
          isNavy ? 'bg-institutional-blue text-white' : 'bg-pale-blue text-gateway-navy'
        }`}>
          <IconHelper name={iconName} className="w-5 h-5" />
        </div>
      )}
      <div className="space-y-1">
        <span className={`block text-[11px] font-heading font-extrabold uppercase tracking-wider ${
          isNavy ? 'text-cool-blue-grey' : 'text-institutional-blue'
        }`}>
          {label}
        </span>
        <p className={`font-heading font-bold text-sm sm:text-base leading-snug ${
          isNavy ? 'text-white' : 'text-deep-navy'
        }`}>
          {value}
        </p>
      </div>
    </div>
  );
};
