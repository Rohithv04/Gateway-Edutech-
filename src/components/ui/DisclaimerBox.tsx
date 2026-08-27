import React from 'react';
import { AlertCircle, ShieldCheck, AlertTriangle } from 'lucide-react';

interface DisclaimerBoxProps {
  children: React.ReactNode;
  variant?: 'info' | 'compliance' | 'caution';
  className?: string;
  title?: string;
}

export const DisclaimerBox: React.FC<DisclaimerBoxProps> = ({
  children,
  variant = 'info',
  className = '',
  title,
}) => {
  if (variant === 'compliance') {
    return (
      <div 
        role="region" 
        aria-label={title || 'Academic delivery & compliance statement'}
        className={`bg-white rounded-xl p-5 sm:p-6 dashed-compliance-border text-deep-navy shadow-sm ${className}`}
      >
        <div className="flex items-start gap-3.5">
          <div className="w-8 h-8 rounded-full bg-pale-blue flex items-center justify-center flex-shrink-0 text-gateway-navy mt-0.5">
            <ShieldCheck className="w-5 h-5" aria-hidden="true" />
          </div>
          <div className="space-y-1">
            {title && (
              <h4 className="font-heading font-bold text-sm sm:text-base text-gateway-navy tracking-tight">
                {title}
              </h4>
            )}
            <div className="text-xs sm:text-sm text-deep-navy font-medium leading-relaxed">
              {children}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'caution') {
    return (
      <div 
        role="alert" 
        className={`bg-[#FEF6EE] border border-[#F9DBAF] rounded-xl p-4 sm:p-5 text-[#7A2E0E] shadow-sm ${className}`}
      >
        <div className="flex items-start gap-3">
          <div className="w-7 h-7 rounded-full bg-[#FDE8D0] flex items-center justify-center flex-shrink-0 text-[#B54708] mt-0.5">
            <AlertTriangle className="w-4 h-4" aria-hidden="true" />
          </div>
          <div className="space-y-1">
            {title && (
              <h4 className="font-heading font-bold text-xs sm:text-sm text-[#7A2E0E] uppercase tracking-wide">
                {title}
              </h4>
            )}
            <div className="text-xs sm:text-sm text-[#93370D] leading-relaxed">
              {children}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div 
      role="region" 
      aria-label={title || 'Information note'}
      className={`bg-pale-blue/80 border border-soft-border rounded-xl p-4 sm:p-5 text-primary-text ${className}`}
    >
      <div className="flex items-start gap-3">
        <div className="w-7 h-7 rounded-full bg-white flex items-center justify-center flex-shrink-0 text-gateway-sky mt-0.5 shadow-xs">
          <AlertCircle className="w-4 h-4" aria-hidden="true" />
        </div>
        <div className="space-y-0.5">
          {title && (
            <h4 className="font-heading font-bold text-xs sm:text-sm text-deep-navy">
              {title}
            </h4>
          )}
          <div className="text-xs sm:text-sm text-deep-navy/90 leading-relaxed font-medium">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};
