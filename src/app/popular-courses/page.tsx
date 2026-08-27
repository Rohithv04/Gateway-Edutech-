import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Accordion } from '@/components/ui/Accordion';
import { IconHelper } from '@/components/ui/IconHelper';
import { FinalCta } from '@/components/home/FinalCta';
import { StructuredData } from '@/components/seo/StructuredData';
import {
  coursesHeroData,
  courseSelectionChecklist,
  allCourseCategories,
  courseConsultationSteps,
  courseFaqsData,
  coursesFinalCtaData,
} from '@/data/coursesData';
import { ArrowRight, CheckCircle2, BookOpen } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Popular Courses to Study Abroad | Gateway Edutech SEA',
  description:
    'Explore popular international course categories including engineering, hospitality, health sciences, medicine, architecture, tourism and pathway programmes.',
  keywords: [
    'courses to study abroad',
    'international courses',
    'overseas university programmes',
    'popular study abroad courses',
  ],
  alternates: {
    canonical: 'https://gatewayedutechsea.com/popular-courses',
  },
};

export default function PopularCoursesPage() {
  return (
    <>
      <StructuredData type="FAQPage" faqs={courseFaqsData} />
      <Breadcrumbs items={[{ label: 'Popular Courses' }]} />

      {/* 1. Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white via-pale-blue/30 to-off-white py-16 sm:py-20 lg:py-24 border-b border-soft-border/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-pale-blue border border-soft-border text-gateway-navy text-xs sm:text-sm font-heading font-extrabold tracking-wider uppercase">
              <span className="w-2 h-2 rounded-full bg-gateway-sky" />
              <span>{coursesHeroData.eyebrow}</span>
            </div>

            <h1 className="font-heading font-extrabold text-3xl sm:text-4xl md:text-5xl text-deep-navy tracking-tight leading-tight">
              {coursesHeroData.title}
            </h1>

            <p className="text-base sm:text-lg lg:text-xl text-muted-text leading-relaxed font-normal">
              {coursesHeroData.body}
            </p>

            <div className="pt-2">
              <Button
                href={coursesHeroData.cta.href}
                variant="primary"
                size="lg"
                icon={<ArrowRight className="w-5 h-5" />}
              >
                {coursesHeroData.cta.label}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. How to Choose the Right Course - Checklist */}
      <section className="py-16 sm:py-20 bg-white border-b border-soft-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            <div className="lg:col-span-5 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-heading font-extrabold tracking-wider uppercase text-institutional-blue">
                <span>Evaluation Strategy</span>
              </div>
              <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-deep-navy tracking-tight leading-tight">
                {courseSelectionChecklist.heading}
              </h2>
              <p className="text-base text-muted-text leading-relaxed">
                {courseSelectionChecklist.body}
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {courseSelectionChecklist.points.map((point) => (
                  <div
                    key={point}
                    className="p-4 rounded-xl bg-off-white border border-soft-border flex items-start gap-3"
                  >
                    <CheckCircle2 className="w-5 h-5 text-gateway-sky flex-shrink-0 mt-0.5" />
                    <span className="text-sm font-semibold text-deep-navy leading-snug">
                      {point}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. Responsive Course-Category Grid (All 8 Categories) */}
      <section id="categories" className="py-20 sm:py-24 bg-off-white border-b border-soft-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="ACADEMIC DISCIPLINES"
            title="Explore Course Categories"
            subtitle="Review common study areas, qualification pathways, and connect with an advisor to verify specific entry prerequisites."
            align="center"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
            {allCourseCategories.map((cat) => (
              <Card
                key={cat.id}
                id={cat.id}
                variant="white"
                navyTopAccent
                className="flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-pale-blue text-gateway-navy flex items-center justify-center flex-shrink-0">
                    <IconHelper name={cat.iconName} className="w-6 h-6" />
                  </div>

                  <h3 className="font-heading font-bold text-lg text-deep-navy leading-snug">
                    {cat.name}
                  </h3>

                  <p className="text-xs sm:text-sm text-muted-text leading-relaxed">
                    {cat.description}
                  </p>

                  <div className="pt-3 border-t border-soft-border/60 space-y-1.5">
                    <span className="block text-[11px] font-heading font-extrabold uppercase tracking-wider text-institutional-blue">
                      Common Study Areas:
                    </span>
                    <p className="text-xs text-deep-navy/80 leading-relaxed font-medium">
                      {cat.commonAreas}
                    </p>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-soft-border/60">
                  <Button
                    href={`/contact-us?course=${encodeURIComponent(cat.name)}#student-enquiry`}
                    variant="secondary"
                    size="sm"
                    className="w-full text-xs font-bold"
                  >
                    Enquire About {cat.name}
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Course Consultation Process (4 Steps) */}
      <section className="py-20 sm:py-24 bg-white border-b border-soft-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="ADVISORY PROCESS"
            title="Course Consultation Process"
            subtitle="How we guide you from your initial profile to finalized course selections."
            align="center"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {courseConsultationSteps.map((step) => (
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

      {/* 5. Course Page FAQs */}
      <section className="py-20 sm:py-24 bg-off-white border-b border-soft-border/60">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="COURSE FAQS"
            title="Frequently Asked Questions About Courses"
            subtitle="Key insights regarding qualifications, pathways, cross-country comparisons, and career readiness."
            align="center"
          />

          <Accordion items={courseFaqsData} />
        </div>
      </section>

      {/* 6. Consultation CTA */}
      <FinalCta
        heading={coursesFinalCtaData.heading}
        body={coursesFinalCtaData.body}
        buttonLabel={coursesFinalCtaData.cta.label}
        buttonHref={coursesFinalCtaData.cta.href}
      />
    </>
  );
}
