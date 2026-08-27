import React from 'react';
import type { Metadata } from 'next';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { FactTile } from '@/components/ui/FactTile';
import { DisclaimerBox } from '@/components/ui/DisclaimerBox';
import { Accordion } from '@/components/ui/Accordion';
import { FinalCta } from '@/components/home/FinalCta';
import { StructuredData } from '@/components/seo/StructuredData';
import { IconHelper } from '@/components/ui/IconHelper';
import {
  nusScaleHeroData,
  academicDeliveryStatement,
  nusScaleGlanceTiles,
  whyJoinNusScaleData,
  summerProgramDetail,
  winterProgramDetail,
  programComparisonData,
  eightDayJourneyData,
  learningExperienceCards,
  completionRequirementsData,
  whoCanEnquireData,
  preRegistrationChecklist,
  nusScaleFaqsData,
  nusScaleFinalCtaData,
} from '@/data/nusScaleData';
import { ArrowRight, CheckCircle2, Sparkles, School, Award, Calendar, Check, AlertCircle } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Summer & Winter AI Programs by NUS SCALE | Gateway Edutech SEA',
  description:
    'Explore eight-day Summer and Winter AI and Machine Learning youth programmes in Singapore, with five days of academic delivery by NUS SCALE and a team-project assessment.',
  keywords: [
    'NUS SCALE youth programmes Singapore',
    'NUS summer program Singapore',
    'NUS winter program Singapore',
    'AI youth programme Singapore',
    'machine learning programme for students',
  ],
  alternates: {
    canonical: 'https://gatewayedutechsea.com/nus-scale-youth-programmes',
  },
};

export default function NusScaleYouthProgrammesPage() {
  return (
    <>
      <StructuredData type="FAQPage" faqs={nusScaleFaqsData} />
      <Breadcrumbs items={[{ label: 'NUS SCALE Youth Programmes' }]} />

      {/* 1. Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white via-pale-blue/40 to-off-white py-16 sm:py-20 lg:py-24 border-b border-soft-border/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-pale-blue border border-soft-border text-gateway-navy text-xs sm:text-sm font-heading font-extrabold tracking-wider uppercase">
              <span className="w-2 h-2 rounded-full bg-gateway-sky" />
              <span>{nusScaleHeroData.eyebrow}</span>
            </div>

            <h1 className="font-heading font-extrabold text-3xl sm:text-4xl md:text-5xl text-deep-navy tracking-tight leading-[1.15]">
              {nusScaleHeroData.title}
            </h1>

            <p className="text-base sm:text-lg lg:text-xl text-muted-text leading-relaxed font-normal">
              {nusScaleHeroData.body}
            </p>

            <div className="pt-2 flex flex-col sm:flex-row gap-4">
              <Button
                href={nusScaleHeroData.primaryCta.href}
                variant="primary"
                size="lg"
                icon={<ArrowRight className="w-5 h-5" />}
              >
                {nusScaleHeroData.primaryCta.label}
              </Button>

              <Button
                href={nusScaleHeroData.secondaryCta.href}
                variant="secondary"
                size="lg"
              >
                {nusScaleHeroData.secondaryCta.label}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Academic Delivery Statement (Dashed Border) */}
      <section id="academic-statement" className="py-10 bg-white border-b border-soft-border/60">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <DisclaimerBox variant="compliance" title="Academic Delivery Statement">
            {academicDeliveryStatement.text}
          </DisclaimerBox>
        </div>
      </section>

      {/* 3. Programme at a Glance Factual Tiles */}
      <section className="py-16 sm:py-20 bg-off-white border-b border-soft-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="PROGRAMME METRICS"
            title="Programme at a Glance"
            subtitle="Key structural components of the seasonal youth learning journeys in Singapore."
            align="center"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
            {nusScaleGlanceTiles.map((tile) => (
              <FactTile
                key={tile.label}
                label={tile.label}
                value={tile.value}
                iconName={tile.iconName}
                variant="light"
              />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Why Join the Programme? */}
      <section className="py-20 sm:py-24 bg-white border-b border-soft-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-7 space-y-6">
              <SectionHeader
                eyebrow="EDUCATIONAL VALUE"
                title={whyJoinNusScaleData.heading}
                className="mb-4"
              />

              <p className="text-base sm:text-lg text-muted-text leading-relaxed">
                {whyJoinNusScaleData.body}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-xl bg-pale-blue/60 border border-soft-border">
                  <span className="block font-heading font-bold text-sm text-deep-navy mb-1">
                    On-Campus Exposure
                  </span>
                  <p className="text-xs text-muted-text">
                    5 days of academic sessions delivered by NUS SCALE in Singapore.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-pale-blue/60 border border-soft-border">
                  <span className="block font-heading font-bold text-sm text-deep-navy mb-1">
                    Faculty Project Showcase
                  </span>
                  <p className="text-xs text-muted-text">
                    Collaborative team presentation assessed by NUS faculty members.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <Card variant="pale" className="p-8 space-y-4 border-soft-border">
                <div className="w-12 h-12 rounded-2xl bg-gateway-navy text-white flex items-center justify-center">
                  <Award className="w-6 h-6" />
                </div>
                <h3 className="font-heading font-bold text-xl text-deep-navy">
                  Certificate by NUS
                </h3>
                <p className="text-sm text-muted-text leading-relaxed">
                  Participants who meet all completion criteria (minimum 85% attendance, passing assignments, and completing evaluation) receive a Certificate by NUS.
                </p>
              </Card>
            </div>

          </div>
        </div>
      </section>

      {/* 5. Summer Program Feature & 6. Winter Program Feature */}
      <section className="py-20 sm:py-24 bg-off-white border-b border-soft-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          
          <SectionHeader
            eyebrow="SEASONAL CURRICULA"
            title="Summer & Winter Programme Tracks"
            subtitle="Two specialized seasonal tracks offering distinct depths of artificial intelligence and machine learning exploration."
            align="center"
          />

          {/* Summer Program Deep Dive */}
          <div id="summer-program" className="rounded-3xl bg-white border border-soft-border p-8 sm:p-12 shadow-sm card-navy-accent">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-pale-blue text-gateway-navy text-xs font-heading font-extrabold rounded-full border border-soft-border">
                  <span>{summerProgramDetail.code}</span>
                </div>

                <div>
                  <span className="block text-sm font-heading font-bold text-institutional-blue uppercase tracking-wider mb-1">
                    {summerProgramDetail.title}
                  </span>
                  <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-deep-navy leading-tight">
                    {summerProgramDetail.heading}
                  </h3>
                </div>

                <p className="text-sm sm:text-base text-muted-text leading-relaxed">
                  {summerProgramDetail.body}
                </p>

                <div className="p-4 rounded-xl bg-pale-blue/40 border border-soft-border">
                  <h4 className="font-heading font-bold text-xs uppercase tracking-wider text-institutional-blue mb-1">
                    Learning Outcomes:
                  </h4>
                  <p className="text-xs sm:text-sm text-deep-navy font-medium leading-relaxed">
                    {summerProgramDetail.learningOutcomes}
                  </p>
                </div>

                <div>
                  <Button
                    href={summerProgramDetail.cta.href}
                    variant="primary"
                    size="md"
                    icon={<ArrowRight className="w-4 h-4" />}
                  >
                    {summerProgramDetail.cta.label}
                  </Button>
                </div>
              </div>

              <div className="lg:col-span-5 bg-off-white rounded-2xl p-6 border border-soft-border space-y-4">
                <h4 className="font-heading font-bold text-base text-deep-navy border-b border-soft-border pb-3">
                  What You Will Learn
                </h4>
                <ul className="space-y-2.5">
                  {summerProgramDetail.whatYouWillLearn.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-muted-text">
                      <CheckCircle2 className="w-4 h-4 text-gateway-sky flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>
          </div>

          {/* Winter Program Deep Dive */}
          <div id="winter-program" className="rounded-3xl bg-white border border-soft-border p-8 sm:p-12 shadow-sm card-navy-accent">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-pale-blue text-gateway-navy text-xs font-heading font-extrabold rounded-full border border-soft-border">
                  <span>{winterProgramDetail.code}</span>
                </div>

                <div>
                  <span className="block text-sm font-heading font-bold text-institutional-blue uppercase tracking-wider mb-1">
                    {winterProgramDetail.title}
                  </span>
                  <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-deep-navy leading-tight">
                    {winterProgramDetail.heading}
                  </h3>
                </div>

                <p className="text-sm sm:text-base text-muted-text leading-relaxed">
                  {winterProgramDetail.body}
                </p>

                <div className="p-4 rounded-xl bg-pale-blue/40 border border-soft-border">
                  <h4 className="font-heading font-bold text-xs uppercase tracking-wider text-institutional-blue mb-1">
                    Learning Outcomes:
                  </h4>
                  <p className="text-xs sm:text-sm text-deep-navy font-medium leading-relaxed">
                    {winterProgramDetail.learningOutcomes}
                  </p>
                </div>

                <div>
                  <Button
                    href={winterProgramDetail.cta.href}
                    variant="primary"
                    size="md"
                    icon={<ArrowRight className="w-4 h-4" />}
                  >
                    {winterProgramDetail.cta.label}
                  </Button>
                </div>
              </div>

              <div className="lg:col-span-5 bg-off-white rounded-2xl p-6 border border-soft-border space-y-4">
                <h4 className="font-heading font-bold text-base text-deep-navy border-b border-soft-border pb-3">
                  What You Will Learn
                </h4>
                <ul className="space-y-2.5">
                  {winterProgramDetail.whatYouWillLearn.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-muted-text">
                      <CheckCircle2 className="w-4 h-4 text-gateway-sky flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* 7. Side-by-Side Summer vs Winter Comparison Table */}
      <section className="py-20 sm:py-24 bg-white border-b border-soft-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="SIDE-BY-SIDE EVALUATION"
            title="Summer vs. Winter Programme Comparison"
            subtitle="Compare academic focus, learning formats, and technical depth across both tracks."
            align="center"
          />

          <div className="overflow-x-auto rounded-2xl border border-soft-border shadow-xs">
            <table className="w-full text-left border-collapse" aria-label="Summer vs Winter Program comparison table">
              <thead>
                <tr className="bg-deep-navy text-white font-heading font-bold text-xs sm:text-sm">
                  <th className="py-4 px-6 border-b border-institutional-blue">Comparison Dimension</th>
                  <th className="py-4 px-6 border-b border-institutional-blue bg-gateway-navy/90">Summer Program (Applications)</th>
                  <th className="py-4 px-6 border-b border-institutional-blue">Winter Program (Fundamentals)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-soft-border text-xs sm:text-sm">
                {programComparisonData.map((row, idx) => (
                  <tr key={idx} className={idx % 2 === 0 ? 'bg-white' : 'bg-off-white/60'}>
                    <td className="py-4 px-6 font-heading font-bold text-deep-navy">{row.dimension}</td>
                    <td className="py-4 px-6 text-muted-text leading-relaxed bg-pale-blue/20">{row.summer}</td>
                    <td className="py-4 px-6 text-muted-text leading-relaxed">{row.winter}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 8. Shared Eight-Day Journey Timeline (Days 1–8) */}
      <section id="journey" className="py-20 sm:py-24 bg-off-white border-b border-soft-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="DAY-BY-DAY SCHEDULE"
            title="The Shared Eight-Day Student Journey"
            subtitle="A structured 8-day itinerary in Singapore featuring 5 on-campus academic days by NUS SCALE followed by indicative experiential activities."
            align="center"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {eightDayJourneyData.map((day) => (
              <div
                key={day.day}
                className={`rounded-2xl p-6 border flex flex-col justify-between transition-all ${
                  day.isAcademic
                    ? 'bg-white border-gateway-navy shadow-sm'
                    : 'bg-white/80 border-soft-border'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-heading font-extrabold text-xl text-deep-navy">
                      {day.day}
                    </span>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-heading font-extrabold uppercase tracking-wider ${
                      day.isAcademic
                        ? 'bg-pale-blue text-gateway-navy border border-soft-border'
                        : 'bg-off-white text-muted-text border border-soft-border'
                    }`}>
                      {day.tag}
                    </span>
                  </div>

                  <h3 className="font-heading font-bold text-base text-deep-navy">
                    {day.title}
                  </h3>

                  <p className="text-xs text-muted-text leading-relaxed">
                    {day.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-soft-border/60 text-[11px] font-semibold text-institutional-blue">
                  {day.isAcademic ? 'Academic Session (NUS SCALE)' : 'Experiential / Logistics'}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center text-xs text-muted-text max-w-2xl mx-auto">
            <p>* Note: Day 7 Sentosa tour and Universal Studios activities are indicative and subject to availability, confirmation, permissions, and the agreed programme scope.</p>
          </div>
        </div>
      </section>

      {/* 9. How the Learning Experience Works */}
      <section className="py-20 sm:py-24 bg-white border-b border-soft-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="PEDAGOGY"
            title="How the Learning Experience Works"
            subtitle="Four core pillars ensuring robust learning, collaborative engagement, and demonstrable project outcomes."
            align="center"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {learningExperienceCards.map((card) => (
              <Card key={card.title} variant="white" navyTopAccent className="flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-pale-blue text-gateway-navy flex items-center justify-center flex-shrink-0">
                    <IconHelper name={card.iconName} className="w-6 h-6" />
                  </div>
                  <h3 className="font-heading font-bold text-lg text-deep-navy">
                    {card.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-text leading-relaxed">
                    {card.description}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Completion Requirements & 11. Who Can Enquire */}
      <section className="py-20 sm:py-24 bg-off-white border-b border-soft-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Completion Requirements */}
            <div className="lg:col-span-7">
              <Card variant="white" navyTopAccent className="p-8 sm:p-10 space-y-6">
                <div className="inline-flex items-center gap-2 text-xs font-heading font-extrabold uppercase tracking-wider text-institutional-blue">
                  <Award className="w-4 h-4 text-gateway-sky" />
                  <span>Certification Criteria</span>
                </div>

                <h2 className="font-heading font-extrabold text-2xl text-deep-navy">
                  {completionRequirementsData.heading}
                </h2>

                <p className="text-sm text-muted-text leading-relaxed">
                  {completionRequirementsData.intro}
                </p>

                <div className="space-y-3">
                  {completionRequirementsData.requirements.map((req, idx) => (
                    <div key={idx} className="p-3.5 rounded-xl bg-off-white border border-soft-border flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-gateway-navy text-white flex items-center justify-center font-bold text-xs flex-shrink-0 mt-0.5">
                        {idx + 1}
                      </div>
                      <span className="text-xs sm:text-sm font-semibold text-deep-navy leading-snug">
                        {req}
                      </span>
                    </div>
                  ))}
                </div>

                <p className="text-xs text-muted-text border-t border-soft-border pt-4">
                  {completionRequirementsData.footerNote}
                </p>
              </Card>
            </div>

            {/* Who Can Enquire */}
            <div className="lg:col-span-5 space-y-6">
              <div className="p-8 rounded-3xl bg-pale-blue border border-soft-border space-y-4">
                <span className="text-xs font-heading font-extrabold uppercase tracking-widest text-institutional-blue">
                  PARTICIPANT SCOPE
                </span>
                <h3 className="font-heading font-extrabold text-2xl text-deep-navy">
                  {whoCanEnquireData.heading}
                </h3>
                <p className="text-sm text-muted-text leading-relaxed">
                  {whoCanEnquireData.body}
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 12. What to Request Before Registering - Checklist */}
      <section className="py-20 sm:py-24 bg-white border-b border-soft-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="PRE-ENROLMENT DILIGENCE"
            title={preRegistrationChecklist.heading}
            subtitle="We recommend confirming all logistics, terms, and eligibility specifics with our advisory team prior to registration."
            align="center"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
            {preRegistrationChecklist.points.map((item, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl bg-off-white border border-soft-border flex items-start gap-3"
              >
                <CheckCircle2 className="w-4 h-4 text-gateway-sky flex-shrink-0 mt-0.5" />
                <span className="text-xs sm:text-sm font-semibold text-deep-navy leading-snug">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 13. Programme FAQs */}
      <section className="py-20 sm:py-24 bg-off-white border-b border-soft-border/60">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="NUS SCALE FAQS"
            title="Frequently Asked Questions About the Youth Programmes"
            subtitle="Clarifications regarding academic delivery, assessment, certification, and activity confirmations."
            align="center"
          />

          <Accordion items={nusScaleFaqsData} />
        </div>
      </section>

      {/* 14. Final Dual CTA */}
      <FinalCta
        heading={nusScaleFinalCtaData.heading}
        body={nusScaleFinalCtaData.body}
        buttonLabel={nusScaleFinalCtaData.primaryCta.label}
        buttonHref={nusScaleFinalCtaData.primaryCta.href}
        secondaryButtonLabel={nusScaleFinalCtaData.secondaryCta.label}
        secondaryButtonHref={nusScaleFinalCtaData.secondaryCta.href}
      />
    </>
  );
}
