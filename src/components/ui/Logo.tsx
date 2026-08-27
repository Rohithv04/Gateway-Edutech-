import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

interface LogoProps {
  variant?: 'light' | 'dark';
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const Logo: React.FC<LogoProps> = ({
  variant = 'dark',
  className = '',
  size = 'md',
}) => {
  const isLight = variant === 'light';

  // Sizing configurations
  const heightClasses = {
    sm: 'h-9 w-auto',
    md: 'h-11 sm:h-12 w-auto',
    lg: 'h-14 sm:h-16 w-auto',
  };

  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-gateway-navy rounded-xl group select-none transition-transform duration-150 hover:opacity-95 ${className}`}
      aria-label="Gateway Edutech SEA - Home"
    >
      {/* Official Gateway Edutech Logo Image */}
      <div
        className={`relative flex items-center justify-center transition-all ${
          isLight
            ? 'bg-white p-2 rounded-xl shadow-xs border border-white/20'
            : ''
        }`}
      >
        <Image
          src="/images/gateway-logo.png"
          alt="Gateway Edutech"
          width={517}
          height={255}
          priority
          className={`${heightClasses[size]} object-contain`}
        />
      </div>

      {/* Singapore Location Marker Badge */}
      <div className="hidden sm:flex flex-col text-left justify-center pl-1 border-l border-soft-border/80 my-1">
        <span
          className={`text-[9px] font-heading font-extrabold tracking-widest uppercase leading-none ${
            isLight ? 'text-gateway-sky' : 'text-gateway-navy'
          }`}
        >
          SINGAPORE
        </span>
        <span
          className={`text-[8px] font-semibold tracking-wider uppercase mt-0.5 leading-none ${
            isLight ? 'text-cool-blue-grey' : 'text-institutional-blue'
          }`}
        >
          SEA ADVISORY
        </span>
      </div>
    </Link>
  );
};
