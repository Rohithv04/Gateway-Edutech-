import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { DisclaimerBox } from '@/components/ui/DisclaimerBox';
import { FinalCta } from '@/components/home/FinalCta';
import {
  servicesHeroData,
  allStudentServices,
  sevenStepProcessData,
  firstConsultationChecklist,
  servicesFinalCtaData,
} from '@/data/servicesData';
import { ArrowRight, CheckCircle2, ShieldCheck, Compass, FileCheck2, Calendar, Home, Sparkles } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Study Abroad Services in Singapore | Gateway Edutech SEA',
  description:
    'Get support with course counselling, admissions, visa-document preparation, scholarships, accommodation, immersion programmes and pre-departure planning.',
  keywords: [
    'study abroad services Singapore',
    'study abroad counselling',
    'admission assistance',
    'student visa guidance',
    'scholarship guidance',
    'accommodation support',
  ],
  alternates: {
    canonical: 'https://gatewayedutechsea.com/study-services',
  },
};

export default function StudyServicesPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: 'Student Services' }]} />

      {/* 1. Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white via-pale-blue/30 to-off-white py-16 sm:py-20 lg:py-24 border-b border-soft-border/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-pale-blue border border-soft-border text-gateway-navy text-xs sm:text-sm font-heading font-extrabold tracking-wider uppercase">
              <span className="w-2 h-2 rounded-full bg-gateway-sky" />
              <span>{servicesHeroData.eyebrow}</span>
            </div>

            <h1 className="font-heading font-extrabold text-3xl sm:text-4xl md:text-5xl text-deep-navy tracking-tight leading-tight">
              {servicesHeroData.title}
            </h1>

            <p className="text-base sm:text-lg lg:text-xl text-muted-text leading-relaxed font-normal">
              {servicesHeroData.body}
            </p>

            <div className="pt-2">
              <Button
                href={servicesHeroData.cta.href}
                variant="primary"
                size="lg"
                icon={<ArrowRight className="w-5 h-5" />}
              >
                {servicesHeroData.cta.label}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Nine Detailed Numbered Service Sections (Alternating Layouts) */}
      <section className="py-20 sm:py-24 bg-white border-b border-soft-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 sm:space-y-20">
          
          <SectionHeader
            eyebrow="SERVICE PORTFOLIO"
            title="Our Full Range of Study Abroad Services"
            subtitle="Step-by-step advisory modules ensuring academic fit, document accuracy, and smooth transition overseas."
            align="center"
          />

          {allStudentServices.map((service, index) => {
            const isEven = index % 2 === 1;

            return (
              <div
                key={service.id}
                id={service.id}
                className={`rounded-3xl border border-soft-border p-8 sm:p-12 shadow-sm card-navy-accent ${
                  isEven ? 'bg-off-white' : 'bg-white'
                }`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  
                  {/* Left Column */}
                  <div className="lg:col-span-7 space-y-5">
                    <div className="flex items-center gap-3">
                      <span className="w-10 h-10 rounded-xl bg-gateway-navy text-white flex items-center justify-center font-heading font-extrabold text-base flex-shrink-0 shadow-xs">
                        0{service.number}
                      </span>
                      <span className="text-xs font-heading font-extrabold uppercase tracking-widest text-institutional-blue">
                        Stage 0{service.number} Guidance
                      </span>
                    </div>

                    <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-deep-navy leading-tight">
                      {service.title}
                    </h3>

                    <p className="text-base text-muted-text leading-relaxed font-normal">
                      {service.body}
                    </p>

                    {/* Featured Seasonal Immersion Block */}
                    {service.featuredSeasonal && (
                      <div className="space-y-4 pt-2">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="p-4 rounded-2xl bg-white border border-soft-border space-y-1">
                            <span className="text-xs font-heading font-extrabold text-gateway-navy uppercase tracking-wider block">
                              {service.featuredSeasonal.summer.title}
                            </span>
                            <p className="text-xs text-muted-text">
                              {service.featuredSeasonal.summer.desc}
                            </p>
                          </div>

                          <div className="p-4 rounded-2xl bg-white border border-soft-border space-y-1">
                            <span className="text-xs font-heading font-extrabold text-gateway-navy uppercase tracking-wider block">
                              {service.featuredSeasonal.winter.title}
                            </span>
                            <p className="text-xs text-muted-text">
                              {service.featuredSeasonal.winter.desc}
                            </p>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-deep-navy">
                          <div className="p-3.5 rounded-xl bg-pale-blue/60 border border-soft-border">
                            <span className="font-bold block mb-1">Academic Exposure:</span>
                            <span>{service.featuredSeasonal.academicExposure}</span>
                          </div>
                          <div className="p-3.5 rounded-xl bg-pale-blue/60 border border-soft-border">
                            <span className="font-bold block mb-1">Cultural Immersion:</span>
                            <span>{service.featuredSeasonal.culturalImmersion}</span>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-3 pt-2">
                          <Button
                            href="/contact-us#student-enquiry"
                            variant="primary"
                            size="sm"
                          >
                            Plan an Immersion Programme
                          </Button>
                          <Button
                            href="/nus-scale-youth-programmes"
                            variant="secondary"
                            size="sm"
                          >
                            Explore NUS SCALE Youth Programmes
                          </Button>
                        </div>
                      </div>
                    )}

                    {/* Prominent Calm Disclaimer Box */}
                    {service.disclaimer && (
                      <div className="pt-2">
                        <DisclaimerBox
                          variant={service.id === 'visa-guidance' ? 'compliance' : 'info'}
                          title={service.id === 'visa-guidance' ? 'Regulatory Compliance Notice' : 'Important Advisory Notice'}
                        >
                          {service.disclaimer}
                        </DisclaimerBox>
                      </div>
                    )}
                  </div>

                  {/* Right Column: Key Inclusions / Checklists */}
                  <div className="lg:col-span-5 bg-white rounded-2xl p-6 border border-soft-border shadow-2xs space-y-4">
                    {service.supportIncludes && (
                      <>
                        <h4 className="font-heading font-bold text-sm sm:text-base text-deep-navy border-b border-soft-border pb-3">
                          Support Includes:
                        </h4>
                        <ul className="space-y-2.5">
                          {service.supportIncludes.map((inc, i) => (
                            <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-muted-text">
                              <CheckCircle2 className="w-4 h-4 text-gateway-sky flex-shrink-0 mt-0.5" />
                              <span>{inc}</span>
                            </li>
                          ))}
                        </ul>
                      </>
                    )}

                    {service.commonOptions && (
                      <>
                        <h4 className="font-heading font-bold text-sm sm:text-base text-deep-navy border-b border-soft-border pb-3">
                          Common Housing Options:
                        </h4>
                        <ul className="space-y-2.5">
                          {service.commonOptions.map((opt, i) => (
                            <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-muted-text">
                              <Home className="w-4 h-4 text-gateway-sky flex-shrink-0 mt-0.5" />
                              <span>{opt}</span>
                            </li>
                          ))}
                        </ul>
                      </>
                    )}

                    {service.topics && (
                      <>
                        <h4 className="font-heading font-bold text-sm sm:text-base text-deep-navy border-b border-soft-border pb-3">
                          Topics Covered:
                        </h4>
                        <div className="grid grid-cols-2 gap-2">
                          {service.topics.map((t, i) => (
                            <span key={i} className="p-2 rounded-lg bg-off-white text-[11px] font-semibold text-deep-navy border border-soft-border/60">
                              {t}
                            </span>
                          ))}
                        </div>
                      </>
                    )}

                    <div className="pt-3 border-t border-soft-border/60">
                      <Link
                        href={`/contact-us?service=${encodeURIComponent(service.title)}#student-enquiry`}
                        className="inline-flex items-center gap-1.5 text-xs font-heading font-bold text-gateway-navy hover:text-gateway-sky transition-colors"
                      >
                        <span>Enquire About This Service</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>

                </div>
              </div>
            );
          })}

        </div>
      </section>

      {/* 3. Complete Seven-Step Student-Support Process */}
      <section className="py-20 sm:py-24 bg-off-white border-b border-soft-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="END-TO-END METHODOLOGY"
            title="Our Complete Student-Support Process"
            subtitle="Seven disciplined milestones guiding your international education from initial thought to settled arrival."
            align="center"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {sevenStepProcessData.map((step) => (
              <div
                key={step.number}
                className="p-6 rounded-2xl bg-white border border-soft-border flex flex-col justify-between hover:border-gateway-sky/60 transition-all shadow-2xs"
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

      {/* 4. What to Prepare for Your First Consultation Checklist */}
      <section className="py-20 sm:py-24 bg-white border-b border-soft-border/60">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card variant="pale" className="p-8 sm:p-12 border-soft-border space-y-6">
            <div className="text-center space-y-2">
              <span className="text-xs font-heading font-extrabold uppercase tracking-widest text-institutional-blue">
                CONSULTATION READINESS
              </span>
              <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-deep-navy">
                {firstConsultationChecklist.heading}
              </h2>
              <p className="text-sm text-muted-text max-w-xl mx-auto">
                Having these items ready enables our team to evaluate your academic profile and provide targeted recommendations during your first consultation.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-4">
              {firstConsultationChecklist.points.map((pt, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-xl bg-white border border-soft-border flex items-start gap-3 shadow-2xs"
                >
                  <CheckCircle2 className="w-4 h-4 text-gateway-sky flex-shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm font-semibold text-deep-navy leading-snug">
                    {pt}
                  </span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </section>

      {/* 5. Final Consultation CTA */}
      <FinalCta
        heading={servicesFinalCtaData.heading}
        body={servicesFinalCtaData.body}
        buttonLabel={servicesFinalCtaData.cta.label}
        buttonHref={servicesFinalCtaData.cta.href}
      />
    </>
  );
}
