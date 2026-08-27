import React from 'react';
import { homeIntroData } from '@/data/homeData';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Check, Target, Compass, Sparkles } from 'lucide-react';

export const IntroSection: React.FC = () => {
  return (
    <section className="py-20 sm:py-24 bg-white border-b border-soft-border/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left: Editorial Narrative */}
          <div className="lg:col-span-7 space-y-6">
            <SectionHeader
              eyebrow={homeIntroData.eyebrow}
              title={homeIntroData.heading}
              className="mb-6"
            />
            
            <p className="text-base sm:text-lg text-muted-text leading-relaxed font-normal">
              {homeIntroData.body}
            </p>

            <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-start gap-3 p-4 rounded-xl bg-off-white border border-soft-border">
                <div className="w-6 h-6 rounded-full bg-pale-blue text-gateway-navy flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Check className="w-3.5 h-3.5" />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-sm text-deep-navy">Objective Guidance</h4>
                  <p className="text-xs text-muted-text mt-0.5">Focusing on your academic fit and practical budget.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 rounded-xl bg-off-white border border-soft-border">
                <div className="w-6 h-6 rounded-full bg-pale-blue text-gateway-navy flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Check className="w-3.5 h-3.5" />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-sm text-deep-navy">Structured Process</h4>
                  <p className="text-xs text-muted-text mt-0.5">From eligibility check to pre-departure readiness.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Informational Editorial Panel */}
          <div className="lg:col-span-5">
            <Card variant="pale" className="space-y-6 p-8 border-soft-border">
              <div className="flex items-center gap-3 pb-4 border-b border-soft-border/80">
                <div className="w-10 h-10 rounded-xl bg-gateway-navy text-white flex items-center justify-center">
                  <Target className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-[11px] font-heading font-extrabold uppercase tracking-wider text-institutional-blue">
                    Our Core Philosophy
                  </span>
                  <h3 className="font-heading font-bold text-lg text-deep-navy">
                    Clarity Before Persuasion
                  </h3>
                </div>
              </div>

              <p className="text-sm text-deep-navy/80 leading-relaxed">
                We believe students make better decisions when they understand entry requirements, costs, deadlines, and progression routes before submitting applications.
              </p>

              <div className="space-y-3 pt-2 text-xs font-semibold text-deep-navy">
                <div className="flex items-center justify-between p-3 rounded-lg bg-white border border-soft-border/70">
                  <span>Profile Assessment</span>
                  <span className="text-gateway-sky">Academic First</span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-white border border-soft-border/70">
                  <span>Country & Course Shortlist</span>
                  <span className="text-gateway-sky">Realistic Options</span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-white border border-soft-border/70">
                  <span>Visa & Application Support</span>
                  <span className="text-gateway-sky">Document Check</span>
                </div>
              </div>
            </Card>
          </div>

        </div>
      </div>
    </section>
  );
};
