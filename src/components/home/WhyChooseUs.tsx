import React from 'react';
import { whyChooseUsData } from '@/data/homeData';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { IconHelper } from '@/components/ui/IconHelper';

export const WhyChooseUs: React.FC = () => {
  return (
    <section className="py-20 sm:py-24 bg-off-white border-b border-soft-border/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeader
          eyebrow="WHY CHOOSE GATEWAY EDUTECH SEA"
          title="Practical, Personalized Guidance at Every Step"
          subtitle="We focus on clarity, academic suitability, and transparent preparation so you can make informed decisions about studying overseas."
          align="center"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {whyChooseUsData.map((item, index) => (
            <Card
              key={item.title}
              variant="white"
              navyTopAccent
              className="flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-pale-blue text-gateway-navy flex items-center justify-center flex-shrink-0">
                  <IconHelper name={item.iconName} className="w-6 h-6" />
                </div>

                <h3 className="font-heading font-bold text-lg text-deep-navy">
                  {item.title}
                </h3>

                <p className="text-sm text-muted-text leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-soft-border/60 flex items-center justify-between text-xs font-semibold text-institutional-blue">
                <span>0{index + 1}</span>
                <span className="uppercase tracking-wider">Gateway Standard</span>
              </div>
            </Card>
          ))}
        </div>

      </div>
    </section>
  );
};
