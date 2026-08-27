import React from 'react';
import { studentServicesHomeData } from '@/data/homeData';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { IconHelper } from '@/components/ui/IconHelper';
import { ArrowRight } from 'lucide-react';

export const FeaturedServices: React.FC = () => {
  return (
    <section className="py-20 sm:py-24 bg-off-white border-b border-soft-border/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <SectionHeader
            eyebrow="STUDENT SUPPORT"
            title="Comprehensive Services for Overseas Education"
            subtitle="From your first exploratory discussion to arriving at your study destination, our advisors provide structured assistance."
            className="mb-0 max-w-2xl"
          />

          <Button
            href={studentServicesHomeData.cta.href}
            variant="outline"
            size="md"
            className="self-start md:self-auto flex-shrink-0"
            icon={<ArrowRight className="w-4 h-4" />}
          >
            {studentServicesHomeData.cta.label}
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {studentServicesHomeData.services.map((service, index) => (
            <Card
              key={service.title}
              variant="white"
              navyTopAccent
              className="flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-pale-blue text-gateway-navy flex items-center justify-center flex-shrink-0">
                  <IconHelper name={service.iconName} className="w-6 h-6" />
                </div>

                <h3 className="font-heading font-bold text-lg text-deep-navy">
                  {service.title}
                </h3>

                <p className="text-sm text-muted-text leading-relaxed">
                  {service.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-soft-border/60 flex items-center justify-between text-xs text-institutional-blue font-semibold">
                <span>Stage 0{index + 1}</span>
                <span className="text-gateway-navy hover:text-gateway-sky transition-colors flex items-center gap-1">
                  Learn More <ArrowRight className="w-3 h-3" />
                </span>
              </div>
            </Card>
          ))}
        </div>

      </div>
    </section>
  );
};
