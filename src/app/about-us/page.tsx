import React from 'react';
import type { Metadata } from 'next';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { IconHelper } from '@/components/ui/IconHelper';
import { FinalCta } from '@/components/home/FinalCta';
import {
  aboutHeroData,
  whoWeAreData,
  ourPurposeData,
  whatWeDoCards,
  howGuidanceWorksSteps,
  whoWeSupportData,
  ourPrinciplesData,
  aboutFinalCtaData,
} from '@/data/aboutData';
import { ArrowRight, CheckCircle2, Target, HeartHandshake, ShieldCheck } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About Gateway Edutech SEA | Education Consultants Singapore',
  description:
    'Learn how Gateway Edutech SEA supports students and education partners with course selection, applications and international study planning from Singapore.',
  keywords: [
    'education consultancy Singapore',
    'study abroad advisors',
    'international education consultants',
    'overseas education guidance',
  ],
  alternates: {
    canonical: 'https://gatewayedutechsea.com/about-us',
  },
};

export default function AboutUsPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: 'About Us' }]} />

      {/* 1. Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white via-pale-blue/30 to-off-white py-16 sm:py-20 lg:py-24 border-b border-soft-border/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-pale-blue border border-soft-border text-gateway-navy text-xs sm:text-sm font-heading font-extrabold tracking-wider uppercase">
              <span className="w-2 h-2 rounded-full bg-gateway-sky" />
              <span>{aboutHeroData.eyebrow}</span>
            </div>

            <h1 className="font-heading font-extrabold text-3xl sm:text-4xl md:text-5xl text-deep-navy tracking-tight leading-tight">
              {aboutHeroData.title}
            </h1>

            <p className="text-base sm:text-lg lg:text-xl text-muted-text leading-relaxed font-normal">
              {aboutHeroData.body}
            </p>

            <div className="pt-2">
              <Button
                href={aboutHeroData.cta.href}
                variant="primary"
                size="lg"
                icon={<ArrowRight className="w-5 h-5" />}
              >
                {aboutHeroData.cta.label}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Who We Are Editorial Split Section */}
      <section className="py-20 sm:py-24 bg-white border-b border-soft-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            <div className="lg:col-span-7 space-y-6">
              <SectionHeader
                eyebrow="OUR IDENTITY"
                title={whoWeAreData.heading}
                className="mb-6"
              />

              {whoWeAreData.paragraphs.map((para, idx) => (
                <p key={idx} className="text-base sm:text-lg text-muted-text leading-relaxed">
                  {para}
                </p>
              ))}
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl bg-off-white border border-soft-border p-8 space-y-6 card-navy-accent">
                <div className="w-12 h-12 rounded-2xl bg-pale-blue text-gateway-navy flex items-center justify-center">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="font-heading font-bold text-xl text-deep-navy">
                  Singapore-Based Advisory
                </h3>
                <p className="text-sm text-muted-text leading-relaxed">
                  Operating from Singapore, we provide international education guidance rooted in deep knowledge of Asian learning pathways, global university standards, and practical student needs.
                </p>
                <div className="pt-2 border-t border-soft-border/70 text-xs font-semibold text-institutional-blue flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-gateway-sky" />
                  <span>Objective & Profile-Centered Guidance</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. Purpose Statement Panel */}
      <section className="py-16 sm:py-20 bg-off-white border-b border-soft-border/60">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card variant="pale" className="p-8 sm:p-12 border-soft-border text-center space-y-6">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-gateway-navy text-white mx-auto">
              <Target className="w-6 h-6" />
            </div>

            <span className="block text-xs font-heading font-extrabold uppercase tracking-widest text-institutional-blue">
              Our Core Purpose
            </span>

            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-deep-navy max-w-2xl mx-auto leading-tight">
              {ourPurposeData.heading}
            </h2>

            <p className="text-base sm:text-lg text-muted-text leading-relaxed max-w-3xl mx-auto">
              {ourPurposeData.body}
            </p>
          </Card>
        </div>
      </section>

      {/* 4. What We Do - Six Cards */}
      <section className="py-20 sm:py-24 bg-white border-b border-soft-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="OUR SCOPE"
            title="What We Do"
            subtitle="Six interconnected areas of guidance supporting every milestone of international education."
            align="center"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {whatWeDoCards.map((card, index) => (
              <Card key={card.title} variant="white" navyTopAccent className="flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-pale-blue text-gateway-navy flex items-center justify-center flex-shrink-0">
                    <IconHelper name={card.iconName} className="w-6 h-6" />
                  </div>
                  <h3 className="font-heading font-bold text-lg text-deep-navy">
                    {card.title}
                  </h3>
                  <p className="text-sm text-muted-text leading-relaxed">
                    {card.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-soft-border/60 text-xs font-bold text-institutional-blue">
                  0{index + 1} &bull; Service Area
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 5. How Our Guidance Works - 5 Steps Timeline */}
      <section id="guidance-process" className="py-20 sm:py-24 bg-off-white border-b border-soft-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="GUIDANCE METHODOLOGY"
            title="How Our Guidance Works"
            subtitle="A transparent, five-step consultation framework built around the student's unique circumstances."
            align="center"
          />

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {howGuidanceWorksSteps.map((step) => (
              <div key={step.number} className="bg-white rounded-2xl p-6 border border-soft-border flex flex-col justify-between shadow-2xs hover:border-gateway-sky/60 transition-all">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-gateway-navy text-white flex items-center justify-center font-heading font-extrabold text-lg mb-4">
                    0{step.number}
                  </div>
                  <h3 className="font-heading font-bold text-base text-deep-navy mb-2 leading-snug">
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

      {/* 6. Who We Support - Four Audience Cards */}
      <section id="who-we-support" className="py-20 sm:py-24 bg-white border-b border-soft-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="STAKEHOLDERS"
            title="Who We Support"
            subtitle="Tailored coordination for students, families, education agents, and institutional partners."
            align="center"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {whoWeSupportData.map((item) => (
              <Card key={item.title} variant="pale" className="flex flex-col justify-between border-soft-border">
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-white text-gateway-navy flex items-center justify-center flex-shrink-0 shadow-2xs">
                    <IconHelper name={item.iconName} className="w-6 h-6" />
                  </div>
                  <h3 className="font-heading font-bold text-lg text-deep-navy">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-text leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Five Core Principles */}
      <section id="principles" className="py-20 sm:py-24 bg-deep-navy text-white relative overflow-hidden border-b border-soft-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl mx-auto text-center mb-14">
            <span className="text-xs font-heading font-extrabold uppercase tracking-widest text-gateway-sky mb-3 block">
              OUR STANDARDS
            </span>
            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl md:text-4xl text-white tracking-tight leading-tight mb-4">
              Our Five Guiding Principles
            </h2>
            <p className="text-base sm:text-lg text-cool-blue-grey leading-relaxed">
              We hold our advisory practice to strict standards of transparency, integrity, and long-term student success.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {ourPrinciplesData.map((p, idx) => (
              <div
                key={p.title}
                className="rounded-2xl bg-institutional-blue/30 border border-institutional-blue/60 p-6 flex flex-col justify-between hover:bg-institutional-blue/50 transition-all"
              >
                <div className="space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-institutional-blue text-gateway-sky flex items-center justify-center">
                    <IconHelper name={p.iconName} className="w-5 h-5" />
                  </div>
                  <h3 className="font-heading font-bold text-lg text-white">
                    {p.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-cool-blue-grey leading-relaxed">
                    {p.description}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-institutional-blue/40 text-[11px] font-bold text-gateway-sky">
                  Principle 0{idx + 1}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Final Dual CTA */}
      <FinalCta
        heading={aboutFinalCtaData.heading}
        body={aboutFinalCtaData.body}
        buttonLabel={aboutFinalCtaData.primaryCta.label}
        buttonHref={aboutFinalCtaData.primaryCta.href}
        secondaryButtonLabel={aboutFinalCtaData.secondaryCta.label}
        secondaryButtonHref={aboutFinalCtaData.secondaryCta.href}
      />
    </>
  );
}
