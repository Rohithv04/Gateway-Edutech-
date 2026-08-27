import React from 'react';
import { nusScaleSpotlightData } from '@/data/homeData';
import { Button } from '@/components/ui/Button';
import { DisclaimerBox } from '@/components/ui/DisclaimerBox';
import { FactTile } from '@/components/ui/FactTile';
import { ArrowRight, Sparkles, Binary, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

export const NusScaleSpotlight: React.FC = () => {
  return (
    <section className="py-20 sm:py-24 bg-deep-navy text-white relative overflow-hidden">
      {/* Subtle Geometric Background */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-institutional-blue/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-gateway-sky/10 rounded-full blur-2xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-institutional-blue/60 border border-gateway-sky/30 text-gateway-sky text-xs font-heading font-extrabold tracking-widest uppercase mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{nusScaleSpotlightData.eyebrow}</span>
          </div>

          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl md:text-4xl text-white tracking-tight leading-tight mb-4">
            {nusScaleSpotlightData.heading}
          </h2>

          <p className="text-base sm:text-lg text-cool-blue-grey leading-relaxed">
            {nusScaleSpotlightData.body}
          </p>
        </div>

        {/* Factual Highlight Tiles */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {nusScaleSpotlightData.highlights.map((item, index) => {
            const icons = ['school', 'clock', 'users', 'award'];
            return (
              <FactTile
                key={item.label}
                label={item.label}
                value={item.value}
                iconName={icons[index]}
                variant="navy"
              />
            );
          })}
        </div>

        {/* Summer and Winter Program Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
          
          {/* Summer Program Card */}
          <div className="rounded-3xl bg-white text-deep-navy p-7 sm:p-8 border border-soft-border flex flex-col justify-between shadow-lg relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-pale-blue rounded-full blur-xl pointer-events-none" />

            <div className="space-y-4 relative z-10">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-pale-blue text-gateway-navy text-xs font-heading font-extrabold rounded-full border border-soft-border">
                <span>{nusScaleSpotlightData.summerProgram.title}</span>
              </div>

              <h3 className="font-heading font-extrabold text-xl text-deep-navy">
                {nusScaleSpotlightData.summerProgram.subtitle}
              </h3>

              <p className="text-sm text-muted-text leading-relaxed">
                {nusScaleSpotlightData.summerProgram.description}
              </p>
            </div>

            <div className="mt-8 pt-4 border-t border-soft-border flex items-center justify-between">
              <Link
                href={nusScaleSpotlightData.summerProgram.href}
                className="inline-flex items-center gap-1.5 font-heading font-bold text-sm text-gateway-navy hover:text-gateway-sky transition-colors"
              >
                <span>View Syllabus & Details</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/contact-us?program=summer#student-enquiry"
                className="text-xs font-semibold text-institutional-blue hover:underline"
              >
                Enquire Now
              </Link>
            </div>
          </div>

          {/* Winter Program Card */}
          <div className="rounded-3xl bg-white text-deep-navy p-7 sm:p-8 border border-soft-border flex flex-col justify-between shadow-lg relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-pale-blue rounded-full blur-xl pointer-events-none" />

            <div className="space-y-4 relative z-10">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-pale-blue text-gateway-navy text-xs font-heading font-extrabold rounded-full border border-soft-border">
                <span>{nusScaleSpotlightData.winterProgram.title}</span>
              </div>

              <h3 className="font-heading font-extrabold text-xl text-deep-navy">
                {nusScaleSpotlightData.winterProgram.subtitle}
              </h3>

              <p className="text-sm text-muted-text leading-relaxed">
                {nusScaleSpotlightData.winterProgram.description}
              </p>
            </div>

            <div className="mt-8 pt-4 border-t border-soft-border flex items-center justify-between">
              <Link
                href={nusScaleSpotlightData.winterProgram.href}
                className="inline-flex items-center gap-1.5 font-heading font-bold text-sm text-gateway-navy hover:text-gateway-sky transition-colors"
              >
                <span>View Syllabus & Details</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/contact-us?program=winter#student-enquiry"
                className="text-xs font-semibold text-institutional-blue hover:underline"
              >
                Enquire Now
              </Link>
            </div>
          </div>

        </div>

        {/* Academic Delivery Clarification Statement */}
        <div className="mb-10">
          <DisclaimerBox variant="compliance" title="Academic Delivery Clarification">
            {nusScaleSpotlightData.academicDeliveryDisclaimer}
          </DisclaimerBox>
        </div>

        {/* CTA */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 p-6 rounded-2xl bg-institutional-blue/30 border border-institutional-blue/60">
          <p className="text-sm text-cool-blue-grey">
            Learn more about participant eligibility, daily itinerary (Days 1–8), and team project assessments.
          </p>

          <Button
            href={nusScaleSpotlightData.cta.href}
            variant="white"
            size="md"
            className="flex-shrink-0"
            icon={<ArrowRight className="w-4 h-4" />}
          >
            {nusScaleSpotlightData.cta.label}
          </Button>
        </div>

      </div>
    </section>
  );
};
