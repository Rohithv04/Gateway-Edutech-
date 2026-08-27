import React from 'react';
import { supportStepsData } from '@/data/homeData';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export const SupportJourney: React.FC = () => {
  return (
    <section className="py-20 sm:py-24 bg-white border-b border-soft-border/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeader
          eyebrow="OUR FIVE-STEP SUPPORT PROCESS"
          title="How We Support You"
          subtitle="A structured, predictable progression designed to remove confusion and keep your application on track."
          align="center"
        />

        {/* Desktop Connected Journey (5-step grid) */}
        <div className="hidden lg:grid grid-cols-5 gap-4 relative">
          {/* Connector Line behind steps */}
          <div className="absolute top-8 left-12 right-12 h-1 bg-pale-blue-hover -z-0" />

          {supportStepsData.map((step) => (
            <div key={step.number} className="relative z-10 flex flex-col items-center text-center px-2 group">
              
              {/* Step Circle */}
              <div className="w-16 h-16 rounded-2xl bg-white border-2 border-gateway-navy group-hover:bg-gateway-navy group-hover:text-white transition-colors duration-200 flex items-center justify-center font-heading font-extrabold text-xl text-deep-navy shadow-sm mb-6">
                0{step.number}
              </div>

              <h3 className="font-heading font-bold text-base text-deep-navy mb-2 leading-snug">
                {step.title}
              </h3>

              <p className="text-xs text-muted-text leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* Mobile & Tablet Vertical Journey */}
        <div className="lg:hidden space-y-4">
          {supportStepsData.map((step, idx) => (
            <div
              key={step.number}
              className="flex items-start gap-4 p-5 rounded-2xl bg-off-white border border-soft-border relative"
            >
              <div className="w-12 h-12 rounded-xl bg-gateway-navy text-white flex items-center justify-center font-heading font-extrabold text-lg flex-shrink-0 shadow-xs">
                0{step.number}
              </div>
              <div className="space-y-1">
                <h3 className="font-heading font-bold text-base text-deep-navy">
                  {step.title}
                </h3>
                <p className="text-sm text-muted-text leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
