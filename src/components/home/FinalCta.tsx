import React from 'react';
import { homeFinalCtaData } from '@/data/homeData';
import { Button } from '@/components/ui/Button';
import { ArrowRight, Compass } from 'lucide-react';

interface FinalCtaProps {
  heading?: string;
  body?: string;
  buttonLabel?: string;
  buttonHref?: string;
  secondaryButtonLabel?: string;
  secondaryButtonHref?: string;
}

export const FinalCta: React.FC<FinalCtaProps> = ({
  heading = homeFinalCtaData.heading,
  body = homeFinalCtaData.body,
  buttonLabel = homeFinalCtaData.cta.label,
  buttonHref = homeFinalCtaData.cta.href,
  secondaryButtonLabel,
  secondaryButtonHref,
}) => {
  return (
    <section className="py-20 sm:py-24 bg-gradient-to-b from-white to-pale-blue/40 border-b border-soft-border/60">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="rounded-3xl bg-deep-navy text-white p-8 sm:p-14 text-center shadow-xl relative overflow-hidden card-navy-accent">
          {/* Subtle Graphic Accents */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-gateway-sky/15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-3xl mx-auto space-y-6">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-institutional-blue text-gateway-sky mb-2">
              <Compass className="w-6 h-6" />
            </div>

            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl md:text-4xl text-white tracking-tight leading-tight">
              {heading}
            </h2>

            <p className="text-base sm:text-lg text-cool-blue-grey leading-relaxed max-w-2xl mx-auto">
              {body}
            </p>

            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                href={buttonHref}
                variant="white"
                size="lg"
                icon={<ArrowRight className="w-5 h-5" />}
              >
                {buttonLabel}
              </Button>

              {secondaryButtonLabel && secondaryButtonHref && (
                <Button
                  href={secondaryButtonHref}
                  variant="secondary"
                  size="lg"
                >
                  {secondaryButtonLabel}
                </Button>
              )}
            </div>

            <p className="text-xs text-cool-blue-grey/80 pt-2">
              Singapore Advisory Team &bull; Transparent, Objective Guidance
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};
