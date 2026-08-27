import React from 'react';
import Link from 'next/link';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'white' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  className?: string;
  ariaLabel?: string;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  href,
  onClick,
  type = 'button',
  disabled = false,
  className = '',
  ariaLabel,
  icon,
  iconPosition = 'right',
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-heading font-bold rounded-xl transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed select-none min-h-[44px]';

  const sizeStyles = {
    sm: 'px-4 py-2 text-sm gap-2',
    md: 'px-6 py-3 text-base gap-2.5',
    lg: 'px-8 py-4 text-base sm:text-lg gap-3',
  };

  const variantStyles = {
    primary: 'bg-gateway-navy text-white hover:bg-deep-navy active:bg-[#0c2c52] shadow-sm hover:shadow focus-visible:ring-gateway-navy',
    secondary: 'bg-pale-blue text-gateway-navy border border-soft-border hover:bg-pale-blue-hover hover:border-gateway-sky/40 active:bg-blue-100 focus-visible:ring-gateway-sky',
    outline: 'bg-transparent text-gateway-navy border-2 border-gateway-navy hover:bg-gateway-navy hover:text-white active:bg-deep-navy focus-visible:ring-gateway-navy',
    white: 'bg-white text-gateway-navy hover:bg-pale-blue active:bg-blue-50 shadow-sm focus-visible:ring-white',
    dark: 'bg-deep-navy text-white hover:bg-gateway-navy active:bg-[#0a2340] focus-visible:ring-deep-navy',
  };

  const combinedClasses = `${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={combinedClasses} aria-label={ariaLabel}>
        {icon && iconPosition === 'left' && <span className="flex-shrink-0">{icon}</span>}
        <span>{children}</span>
        {icon && iconPosition === 'right' && <span className="flex-shrink-0">{icon}</span>}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={combinedClasses}
      aria-label={ariaLabel}
    >
      {icon && iconPosition === 'left' && <span className="flex-shrink-0">{icon}</span>}
      <span>{children}</span>
      {icon && iconPosition === 'right' && <span className="flex-shrink-0">{icon}</span>}
    </button>
  );
};
