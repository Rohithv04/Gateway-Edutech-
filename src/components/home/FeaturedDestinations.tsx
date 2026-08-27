import React from 'react';
import { studyDestinationsHomeData } from '@/data/homeData';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { ArrowRight, MapPin } from 'lucide-react';
import Link from 'next/link';

export const FeaturedDestinations: React.FC = () => {
  return (
    <section className="py-20 sm:py-24 bg-white border-b border-soft-border/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <SectionHeader
            eyebrow="GLOBAL DESTINATIONS"
            title="Where Can You Study?"
            subtitle={studyDestinationsHomeData.intro}
            className="mb-0 max-w-2xl"
          />

          <Button
            href={studyDestinationsHomeData.cta.href}
            variant="outline"
            size="md"
            className="self-start md:self-auto flex-shrink-0"
            icon={<ArrowRight className="w-4 h-4" />}
          >
            {studyDestinationsHomeData.cta.label}
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {studyDestinationsHomeData.destinations.map((dest) => (
            <Card
              key={dest.id}
              variant="pale"
              className="flex flex-col justify-between border-soft-border hover:border-gateway-sky/60"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 bg-white text-gateway-navy text-xs font-heading font-extrabold rounded-full border border-soft-border shadow-2xs">
                    {dest.badge}
                  </span>
                  <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-gateway-sky">
                    <MapPin className="w-4 h-4" />
                  </div>
                </div>

                <h3 className="font-heading font-bold text-xl text-deep-navy">
                  {dest.name}
                </h3>

                <p className="text-sm text-muted-text leading-relaxed">
                  {dest.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-soft-border/70 flex items-center justify-between">
                <Link
                  href={`/study-abroad#${dest.id}`}
                  className="inline-flex items-center gap-1.5 text-xs font-heading font-bold text-gateway-navy hover:text-gateway-sky transition-colors"
                >
                  <span>Explore Destination</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>

                <Link
                  href={`/contact-us?destination=${dest.id}#student-enquiry`}
                  className="text-xs text-institutional-blue hover:underline font-medium"
                >
                  Enquire Now
                </Link>
              </div>
            </Card>
          ))}
        </div>

      </div>
    </section>
  );
};
