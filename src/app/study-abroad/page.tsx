import React from 'react';
import type { Metadata } from 'next';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Button } from '@/components/ui/Button';
import { Accordion } from '@/components/ui/Accordion';
import { DisclaimerBox } from '@/components/ui/DisclaimerBox';
import { FinalCta } from '@/components/home/FinalCta';
import { StructuredData } from '@/components/seo/StructuredData';
import { DestinationExplorer } from '@/components/destinations/DestinationExplorer';
import {
  destinationsHeroData,
  destinationComparisonChecklist,
  allDestinations,
  howWeHelpCompareDestinations,
  destinationFaqsData,
  destinationsFinalCtaData,
} from '@/data/destinationsData';
import { ArrowRight, CheckCircle2, AlertTriangle, ShieldCheck } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Study Abroad Destinations | Gateway Edutech SEA',
  description:
    'Compare international study destinations across Asia, Europe, North America, Oceania and the Middle East with guidance from Gateway Edutech SEA.',
  keywords: [
    'study abroad destinations',
    'study overseas',
    'international education destinations',
    'choose a country to study abroad',
  ],
  alternates: {
    canonical: 'https://gatewayedutechsea.com/study-abroad',
  },
};

export default function StudyAbroadPage() {
  return (
    <>
      <StructuredData type="FAQPage" faqs={destinationFaqsData} />
      <Breadcrumbs items={[{ label: 'Study Destinations' }]} />

      {/* 1. Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white via-pale-blue/30 to-off-white py-16 sm:py-20 lg:py-24 border-b border-soft-border/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-pale-blue border border-soft-border text-gateway-navy text-xs sm:text-sm font-heading font-extrabold tracking-wider uppercase">
              <span className="w-2 h-2 rounded-full bg-gateway-sky" />
              <span>{destinationsHeroData.eyebrow}</span>
            </div>

            <h1 className="font-heading font-extrabold text-3xl sm:text-4xl md:text-5xl text-deep-navy tracking-tight leading-tight">
              {destinationsHeroData.title}
            </h1>

            <p className="text-base sm:text-lg lg:text-xl text-muted-text leading-relaxed font-normal">
              {destinationsHeroData.body}
            </p>

            <div className="pt-2">
              <Button
                href={destinationsHeroData.cta.href}
                variant="primary"
                size="lg"
                icon={<ArrowRight className="w-5 h-5" />}
              >
                {destinationsHeroData.cta.label}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. What to Compare Before Choosing a Country & 3. Information Disclaimer */}
      <section className="py-16 sm:py-20 bg-white border-b border-soft-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-4">
              <span className="text-xs font-heading font-extrabold uppercase tracking-widest text-institutional-blue">
                DECISION FACTORS
              </span>
              <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-deep-navy tracking-tight leading-tight">
                {destinationComparisonChecklist.heading}
              </h2>
              <p className="text-sm sm:text-base text-muted-text leading-relaxed">
                Evaluating these critical criteria early helps ensure your educational, financial, and lifestyle expectations align with the destination country.
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {destinationComparisonChecklist.points.map((point) => (
                  <div
                    key={point}
                    className="p-3.5 rounded-xl bg-off-white border border-soft-border flex items-start gap-3"
                  >
                    <CheckCircle2 className="w-4 h-4 text-gateway-sky flex-shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm font-semibold text-deep-navy leading-snug">
                      {point}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 3. Prominent Information Change Disclaimer */}
          <DisclaimerBox variant="info" title="Immigration & Information Notice">
            {destinationComparisonChecklist.disclaimer}
          </DisclaimerBox>

        </div>
      </section>

      {/* 4. Destination Explorer (16 Countries + Region Filters) */}
      <section id="destinations-explorer" className="py-20 sm:py-24 bg-off-white border-b border-soft-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="GLOBAL PORTFOLIO"
            title="Explore Study Destinations"
            subtitle="Review countries across Asia, Europe, North America, Oceania, and the Middle East with guidance from our Singapore team."
            align="center"
          />

          <DestinationExplorer destinations={allDestinations} />
        </div>
      </section>

      {/* 5. How We Help You Compare Destinations (5 Steps) */}
      <section className="py-20 sm:py-24 bg-white border-b border-soft-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="COMPARATIVE FRAMEWORK"
            title="How We Help You Compare Destinations"
            subtitle="We do not recommend a destination only because it is popular. Our advisors help you compare the practical fit of each country using your profile, programme preference, budget, timeline and personal priorities."
            align="center"
          />

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {howWeHelpCompareDestinations.map((step) => (
              <div
                key={step.number}
                className="p-6 rounded-2xl bg-off-white border border-soft-border flex flex-col justify-between hover:border-gateway-sky/60 transition-all shadow-2xs"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-gateway-navy text-white flex items-center justify-center font-heading font-extrabold text-lg mb-4">
                    0{step.number}
                  </div>
                  <h3 className="font-heading font-bold text-base text-deep-navy mb-2">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-text leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Destination FAQs */}
      <section className="py-20 sm:py-24 bg-off-white border-b border-soft-border/60">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="DESTINATION FAQS"
            title="Frequently Asked Questions About Study Destinations"
            subtitle="Guidance on multiple applications, working rights, cost estimation, and country comparisons."
            align="center"
          />

          <Accordion items={destinationFaqsData} />
        </div>
      </section>

      {/* 7. Final Destination Consultation CTA */}
      <FinalCta
        heading={destinationsFinalCtaData.heading}
        body={destinationsFinalCtaData.body}
        buttonLabel={destinationsFinalCtaData.cta.label}
        buttonHref={destinationsFinalCtaData.cta.href}
      />
    </>
  );
}
