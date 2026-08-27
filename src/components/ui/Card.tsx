import React from 'react';

interface CardProps {
  children: React.ReactNode;
  variant?: 'white' | 'pale' | 'navy' | 'outline';
  navyTopAccent?: boolean;
  hoverEffect?: boolean;
  className?: string;
  id?: string;
}

export const Card: React.FC<CardProps> = ({
  children,
  variant = 'white',
  navyTopAccent = false,
  hoverEffect = true,
  className = '',
  id,
}) => {
  const variantStyles = {
    white: 'bg-white border border-soft-border/80 text-primary-text',
    pale: 'bg-pale-blue border border-soft-border text-primary-text',
    navy: 'bg-deep-navy border border-institutional-blue/40 text-white',
    outline: 'bg-transparent border-2 border-soft-border text-primary-text',
  };

  return (
    <div
      id={id}
      className={`rounded-2xl p-6 sm:p-8 ${variantStyles[variant]} ${navyTopAccent ? 'card-navy-accent' : ''} ${hoverEffect ? 'transition-card' : ''} ${className}`}
    >
      {children}
    </div>
  );
};
