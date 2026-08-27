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
  Globe,
  Sparkles,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  School,
  Compass,
  FileCheck,
  Award,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Student Programmes & Study Pathways | Gateway Edutech SEA',
  description:
    'Discover international study pathways, destination choices, NUS SCALE seasonal youth programmes, and comprehensive student services with Gateway Edutech SEA.',
  keywords: [
    'student programmes Singapore',
    'study destinations',
    'NUS SCALE youth programmes Singapore',
    'study abroad services',
  ],
  alternates: {
    canonical: 'https://gatewayedutechsea.com/student-programmes',
  },
};

export default function StudentProgrammesPage() {
  const programmePillars = [
    {
      id: 'destinations',
      badge: 'Global Pathways',
      title: 'Study Destinations',
      subtitle: 'Compare 16 International Countries',
      description:
        'Explore study opportunities across Singapore, Australia, Canada, the United Kingdom, the United States, Europe, and the UAE. We help you compare academic eligibility, living costs, entry conditions, and visa considerations.',
      highlights: [
        '16 countries across Asia, Europe, North America, Oceania & Middle East',
        'Transparent cost, requirement, and intake comparison',
        'Official immigration notice and regular regulatory reviews',
      ],
      href: '/study-abroad',
      ctaText: 'Explore Study Destinations',
      icon: <Globe className="w-6 h-6" />,
    },
    {
      id: 'nus-scale',
      badge: 'Seasonal Youth Track',
      title: 'NUS SCALE Youth Programmes',
      subtitle: '8-Day AI & Machine Learning in Singapore',
      description:
        'Structured eight-day learning journeys for youth and student groups. Features 5 days on campus, 15 training hours delivered by NUS SCALE, team project assessment, and certificate eligibility upon meeting completion requirements.',
      highlights: [
        'Summer Program: Machine Learning Applications',
        'Winter Program: AI & ML Fundamentals',
        '5 days on-campus academic delivery by NUS SCALE',
      ],
      href: '/nus-scale-youth-programmes',
      ctaText: 'Explore NUS SCALE Programmes',
      icon: <School className="w-6 h-6" />,
      disclaimer:
        "NUS SCALE delivers the programme's academic component. Other activities and arrangements are provided independently.",
    },
    {
      id: 'services',
      badge: 'End-to-End Support',
      title: 'Student Services',
      subtitle: '9 Connected Stages of Guidance',
      description:
        'From course shortlisting and profile assessment to institution applications, visa-document guidance, scholarship planning, and pre-departure preparation, our team provides practical, structured support.',
      highlights: [
        'Profile-first counselling and institution selection',
        'Complete admission & visa-document checklist guidance',
        'Accommodation planning and pre-departure orientation',
      ],
      href: '/study-services',
      ctaText: 'View All Student Services',
      icon: <FileCheck className="w-6 h-6" />,
    },
  ];

  return (
    <>
      <Breadcrumbs items={[{ label: 'Student Programmes' }]} />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white via-pale-blue/30 to-off-white py-16 sm:py-20 lg:py-24 border-b border-soft-border/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-pale-blue border border-soft-border text-gateway-navy text-xs sm:text-sm font-heading font-extrabold tracking-wider uppercase">
              <span className="w-2 h-2 rounded-full bg-gateway-sky" />
              <span>STUDENT PROGRAMMES & PATHWAYS</span>
            </div>

            <h1 className="font-heading font-extrabold text-3xl sm:text-4xl md:text-5xl text-deep-navy tracking-tight leading-tight">
              Comprehensive Study Programmes Designed Around Your Future
            </h1>

            <p className="text-base sm:text-lg lg:text-xl text-muted-text leading-relaxed font-normal">
              Whether you are planning full-degree overseas studies, looking for short-term seasonal academic immersion in Singapore, or seeking step-by-step application guidance, explore our primary student programme pillars below.
            </p>
          </div>
        </div>
      </section>

      {/* Three Pillars Grid */}
      <section className="py-20 sm:py-24 bg-white border-b border-soft-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <SectionHeader
            eyebrow="PROGRAMME PILLARS"
            title="Explore Our Core Student Offerings"
            subtitle="Choose a pathway below to discover detailed requirements, syllabi, country profiles, and advisory processes."
            align="center"
          />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {programmePillars.map((pillar) => (
              <Card
                key={pillar.id}
                variant="white"
                navyTopAccent
                className="flex flex-col justify-between p-8 sm:p-9 shadow-sm"
              >
                <div className="space-y-5">
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 bg-pale-blue text-gateway-navy text-xs font-heading font-extrabold rounded-full border border-soft-border">
                      {pillar.badge}
                    </span>
                    <div className="w-12 h-12 rounded-xl bg-pale-blue text-gateway-navy flex items-center justify-center flex-shrink-0">
                      {pillar.icon}
                    </div>
                  </div>

                  <div>
                    <h3 className="font-heading font-extrabold text-2xl text-deep-navy">
                      {pillar.title}
                    </h3>
                    <span className="text-xs font-heading font-bold text-institutional-blue uppercase tracking-wider block mt-1">
                      {pillar.subtitle}
                    </span>
                  </div>

                  <p className="text-sm text-muted-text leading-relaxed">
                    {pillar.description}
                  </p>

                  <div className="space-y-2 pt-2 border-t border-soft-border/70">
                    {pillar.highlights.map((hl, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs text-deep-navy font-medium">
                        <CheckCircle2 className="w-4 h-4 text-gateway-sky flex-shrink-0 mt-0.5" />
                        <span>{hl}</span>
                      </div>
                    ))}
                  </div>

                  {pillar.disclaimer && (
                    <div className="pt-2">
                      <p className="text-[11px] text-muted-text italic bg-off-white p-2.5 rounded-lg border border-soft-border/60">
                        {pillar.disclaimer}
                      </p>
                    </div>
                  )}
                </div>

                <div className="mt-8 pt-4 border-t border-soft-border/70">
                  <Button
                    href={pillar.href}
                    variant="primary"
                    size="md"
                    className="w-full"
                    icon={<ArrowRight className="w-4 h-4" />}
                  >
                    {pillar.ctaText}
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How We Support You Section */}
      <section className="py-20 sm:py-24 bg-off-white border-b border-soft-border/60">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <SectionHeader
            eyebrow="ADVISORY COMMITMENT"
            title="Guidance Built Around the Student"
            subtitle="Every student profile is unique. Our Singapore-based advisors evaluate your academic strengths, budget, and long-term career direction to identify the most suitable programmes."
            align="center"
            className="mb-8"
          />

          <div className="p-8 rounded-3xl bg-white border border-soft-border shadow-xs text-left max-w-3xl mx-auto">
            <h3 className="font-heading font-bold text-lg text-deep-navy mb-3">
              Need personalized guidance on which programme fits your goals?
            </h3>
            <p className="text-sm text-muted-text leading-relaxed mb-6">
              Connect directly with an education advisor in Singapore to review courses, entry prerequisites, intake calendars, and application timelines.
            </p>
            <Button
              href="/contact-us#student-enquiry"
              variant="primary"
              size="md"
              icon={<ArrowRight className="w-4 h-4" />}
            >
              Book a Consultation
            </Button>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <FinalCta
        heading="Find the right programme pathway with confidence."
        body="Share your academic history, target intake, and interests with our Singapore team. We will help you evaluate study destinations, youth programmes, and required application steps."
        buttonLabel="Book a Student Consultation"
        buttonHref="/contact-us#student-enquiry"
      />
    </>
  );
}
