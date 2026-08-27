import React from 'react';

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  className?: string;
  dark?: boolean;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  className = '',
  dark = false,
}) => {
  const isCenter = align === 'center';

  return (
    <div className={`mb-10 sm:mb-14 ${isCenter ? 'text-center mx-auto max-w-3xl' : 'max-w-3xl'} ${className}`}>
      {eyebrow && (
        <div className={`inline-flex items-center gap-2 mb-3 ${isCenter ? 'justify-center' : ''}`}>
          <span className="w-2 h-2 rounded-full bg-gateway-sky" aria-hidden="true" />
          <span className={`text-xs sm:text-sm font-heading font-extrabold tracking-widest uppercase ${dark ? 'text-cool-blue-grey' : 'text-institutional-blue'}`}>
            {eyebrow}
          </span>
        </div>
      )}
      <h2 className={`font-heading font-extrabold text-2xl sm:text-3xl md:text-4xl tracking-tight leading-tight mb-4 ${dark ? 'text-white' : 'text-deep-navy'}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`text-base sm:text-lg leading-relaxed ${dark ? 'text-cool-blue-grey' : 'text-muted-text'} ${isCenter ? 'mx-auto' : ''}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
};
