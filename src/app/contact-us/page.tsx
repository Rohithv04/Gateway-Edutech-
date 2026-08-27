import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Accordion } from '@/components/ui/Accordion';
import { StructuredData } from '@/components/seo/StructuredData';
import { ContactInfoStrip } from '@/components/contact/ContactInfoStrip';
import { StudentEnquiryForm } from '@/components/contact/StudentEnquiryForm';
import { PartnerEnquiryForm } from '@/components/contact/PartnerEnquiryForm';
import {
  contactHeroData,
  postEnquirySteps,
  contactFaqsData,
} from '@/data/contactData';
import { ArrowRight, CheckCircle2, MessageSquare, Briefcase } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Contact Gateway Edutech SEA | Study Abroad Consultation',
  description:
    'Contact Gateway Edutech SEA in Singapore for student counselling, course and destination guidance, application support or education-agent partnerships.',
  keywords: [
    'study abroad consultation Singapore',
    'contact education consultant Singapore',
    'overseas education enquiry',
    'student counselling',
  ],
  alternates: {
    canonical: 'https://gatewayedutechsea.com/contact-us',
  },
};

export default function ContactUsPage() {
  return (
    <>
      <StructuredData type="FAQPage" faqs={contactFaqsData} />
      <Breadcrumbs items={[{ label: 'Contact' }]} />

      {/* 1. Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white via-pale-blue/30 to-off-white py-16 sm:py-20 lg:py-24 border-b border-soft-border/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-pale-blue border border-soft-border text-gateway-navy text-xs sm:text-sm font-heading font-extrabold tracking-wider uppercase">
              <span className="w-2 h-2 rounded-full bg-gateway-sky" />
              <span>{contactHeroData.eyebrow}</span>
            </div>

            <h1 className="font-heading font-extrabold text-3xl sm:text-4xl md:text-5xl text-deep-navy tracking-tight leading-tight">
              {contactHeroData.title}
            </h1>

            <p className="text-base sm:text-lg lg:text-xl text-muted-text leading-relaxed font-normal">
              {contactHeroData.body}
            </p>
          </div>
        </div>
      </section>

      {/* 2. Confirmed Contact Information Strip */}
      <section className="py-12 bg-off-white border-b border-soft-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ContactInfoStrip />
        </div>
      </section>

      {/* 3. Student Enquiry Form & 4. Partner Enquiry Form */}
      <section className="py-20 sm:py-24 bg-white border-b border-soft-border/60">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 sm:space-y-20">
          
          {/* Quick Form Selector Navigation */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="#student-enquiry"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-pale-blue text-gateway-navy text-xs sm:text-sm font-heading font-bold border border-soft-border hover:bg-gateway-navy hover:text-white transition-colors"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Jump to Student Enquiry Form</span>
            </a>

            <a
              href="#partner-enquiry"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-pale-blue text-gateway-navy text-xs sm:text-sm font-heading font-bold border border-soft-border hover:bg-gateway-navy hover:text-white transition-colors"
            >
              <Briefcase className="w-4 h-4" />
              <span>Jump to Agent / Partner Form</span>
            </a>
          </div>

          {/* Student Form with Suspense boundary */}
          <Suspense fallback={<div className="p-12 text-center text-muted-text">Loading enquiry form...</div>}>
            <StudentEnquiryForm />
          </Suspense>

          {/* Partner & Institutional Form */}
          <PartnerEnquiryForm />

        </div>
      </section>

      {/* 5. What Happens After You Enquire (4 Steps) */}
      <section className="py-20 sm:py-24 bg-off-white border-b border-soft-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="TRANSPARENT WORKFLOW"
            title="What Happens After You Enquire"
            subtitle="Our disciplined intake process ensures your enquiry is reviewed with care by the relevant advisory lead."
            align="center"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {postEnquirySteps.map((step) => (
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

      {/* 6. Contact FAQs */}
      <section className="py-20 sm:py-24 bg-white border-b border-soft-border/60">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="CONTACT FAQS"
            title="Frequently Asked Questions About Contacting Us"
            subtitle="Key details on advisory response times, parent enquiries, and partner submission processes."
            align="center"
          />

          <Accordion items={contactFaqsData} />
        </div>
      </section>
    </>
  );
}
