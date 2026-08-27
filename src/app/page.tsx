import React from 'react';
import type { Metadata } from 'next';
import { Hero } from '@/components/home/Hero';
import { IntroSection } from '@/components/home/IntroSection';
import { WhyChooseUs } from '@/components/home/WhyChooseUs';
import { SupportJourney } from '@/components/home/SupportJourney';
import { PopularFields } from '@/components/home/PopularFields';
import { FeaturedDestinations } from '@/components/home/FeaturedDestinations';
import { FeaturedServices } from '@/components/home/FeaturedServices';
import { NusScaleSpotlight } from '@/components/home/NusScaleSpotlight';
import { AgentPartnerSection } from '@/components/home/AgentPartnerSection';
import { HomeFaqs } from '@/components/home/HomeFaqs';
import { FinalCta } from '@/components/home/FinalCta';

export const metadata: Metadata = {
  title: 'Study Abroad Consultancy in Singapore | Gateway Edutech',
  description:
    'Explore courses, destinations and study abroad services with Gateway Edutech SEA, a Singapore-based international education consultancy for students and agents.',
  keywords: [
    'study abroad consultancy Singapore',
    'overseas education consultant Singapore',
    'international education guidance',
    'study abroad counselling',
  ],
  alternates: {
    canonical: 'https://gatewayedutechsea.com/',
  },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <IntroSection />
      <WhyChooseUs />
      <SupportJourney />
      <PopularFields />
      <FeaturedDestinations />
      <FeaturedServices />
      <NusScaleSpotlight />
      <AgentPartnerSection />
      <HomeFaqs />
      <FinalCta />
    </>
  );
}
