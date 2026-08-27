import React from 'react';
import { homeFaqsData } from '@/data/homeData';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Accordion } from '@/components/ui/Accordion';
import { StructuredData } from '@/components/seo/StructuredData';

export const HomeFaqs: React.FC = () => {
  return (
    <section className="py-20 sm:py-24 bg-off-white border-b border-soft-border/60">
      <StructuredData type="FAQPage" faqs={homeFaqsData} />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeader
          eyebrow="FREQUENTLY ASKED QUESTIONS"
          title="Common Questions About Studying Abroad"
          subtitle="Clear answers about planning timelines, admissions, course selection, and scholarship support."
          align="center"
        />

        <Accordion items={homeFaqsData} />

      </div>
    </section>
  );
};
