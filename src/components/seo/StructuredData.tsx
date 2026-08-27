import React from 'react';
import { siteConfig } from '@/data/siteData';
import { FaqItem } from '@/types';

interface StructuredDataProps {
  type?: 'Organization' | 'FAQPage' | 'WebPage';
  faqs?: FaqItem[];
  pageName?: string;
  pageDescription?: string;
  pageUrl?: string;
}

export const StructuredData: React.FC<StructuredDataProps> = ({
  type = 'Organization',
  faqs,
  pageName,
  pageDescription,
  pageUrl,
}) => {
  if (type === 'Organization') {
    const orgSchema = {
      '@context': 'https://schema.org',
      '@type': 'EducationalOrganization',
      name: siteConfig.name,
      legalName: siteConfig.legalName,
      url: siteConfig.domain,
      description: siteConfig.shortDescription,
      address: {
        '@type': 'PostalAddress',
        addressCountry: 'SG',
        addressLocality: 'Singapore',
      },
      telephone: siteConfig.contact.primaryPhone,
      email: siteConfig.contact.studentEmail,
      contactPoint: [
        {
          '@type': 'ContactPoint',
          telephone: siteConfig.contact.primaryPhone,
          contactType: 'customer service',
          email: siteConfig.contact.studentEmail,
          areaServed: 'SG',
          availableLanguage: ['English'],
        },
        {
          '@type': 'ContactPoint',
          telephone: siteConfig.contact.primaryPhone,
          contactType: 'administrative',
          email: siteConfig.contact.adminEmail,
        },
      ],
    };

    return (
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
      />
    );
  }

  if (type === 'FAQPage' && faqs && faqs.length > 0) {
    const faqSchema = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    };

    return (
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    );
  }

  if (type === 'WebPage') {
    const pageSchema = {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: pageName,
      description: pageDescription,
      url: pageUrl,
      publisher: {
        '@type': 'EducationalOrganization',
        name: siteConfig.name,
      },
    };

    return (
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }}
      />
    );
  }

  return null;
};
