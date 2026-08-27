import React from 'react';
import { homeHeroData } from '@/data/homeData';
import { Button } from '@/components/ui/Button';
import { HeroConsultationForm } from '@/components/home/HeroConsultationForm';
import { CheckCircle2, ArrowRight } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-pale-blue/30 to-off-white py-16 sm:py-20 lg:py-24 border-b border-soft-border/70">
      {/* Decorative Subtle Geometry */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-pale-blue/40 to-transparent pointer-events-none -z-0" />
      <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-gateway-sky/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Text Content & CTAs */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8">
            
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-pale-blue border border-soft-border text-gateway-navy text-xs sm:text-sm font-heading font-extrabold tracking-wider uppercase shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-gateway-sky animate-pulse" />
              <span>{homeHeroData.eyebrow}</span>
            </div>

            {/* H1 */}
            <h1 className="font-heading font-extrabold text-3xl sm:text-4xl md:text-5xl lg:text-[2.85rem] xl:text-[3.25rem] text-deep-navy tracking-tight leading-[1.12]">
              {homeHeroData.title}
            </h1>

            {/* Body */}
            <p className="text-base sm:text-lg lg:text-xl text-muted-text leading-relaxed max-w-2xl font-normal">
              {homeHeroData.body}
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <Button
                href={homeHeroData.primaryCta.href}
                variant="primary"
                size="lg"
                icon={<ArrowRight className="w-5 h-5" />}
              >
                {homeHeroData.primaryCta.label}
              </Button>

              <Button
                href={homeHeroData.secondaryCta.href}
                variant="secondary"
                size="lg"
              >
                {homeHeroData.secondaryCta.label}
              </Button>
            </div>

            {/* Trust Line */}
            <div className="pt-4 border-t border-soft-border/80">
              <p className="text-xs sm:text-sm font-medium text-institutional-blue flex flex-wrap items-center gap-y-2 gap-x-3">
                <span className="inline-flex items-center gap-1.5 font-semibold text-deep-navy">
                  <CheckCircle2 className="w-4 h-4 text-gateway-sky" />
                  Singapore-based guidance
                </span>
                <span className="text-cool-blue-grey hidden sm:inline">&bull;</span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-gateway-sky" />
                  International study options
                </span>
                <span className="text-cool-blue-grey hidden sm:inline">&bull;</span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-gateway-sky" />
                  Support from enquiry to pre-departure
                </span>
              </p>
            </div>
          </div>

          {/* Right Column: Interactive Consultation Form */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <HeroConsultationForm />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
