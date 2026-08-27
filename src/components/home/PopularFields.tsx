import React from 'react';
import { popularFieldsHomeData } from '@/data/homeData';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { IconHelper } from '@/components/ui/IconHelper';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

export const PopularFields: React.FC = () => {
  return (
    <section className="py-20 sm:py-24 bg-off-white border-b border-soft-border/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <SectionHeader
            eyebrow="FIELDS OF STUDY"
            title="Popular Academic Disciplines"
            subtitle={popularFieldsHomeData.intro}
            className="mb-0 max-w-2xl"
          />

          <Button
            href={popularFieldsHomeData.cta.href}
            variant="outline"
            size="md"
            className="self-start md:self-auto flex-shrink-0"
            icon={<ArrowRight className="w-4 h-4" />}
          >
            {popularFieldsHomeData.cta.label}
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {popularFieldsHomeData.fields.map((field) => (
            <Card
              key={field.id}
              variant="white"
              navyTopAccent
              className="flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-pale-blue text-gateway-navy flex items-center justify-center flex-shrink-0">
                  <IconHelper name={field.iconName} className="w-6 h-6" />
                </div>

                <h3 className="font-heading font-bold text-lg text-deep-navy">
                  {field.title}
                </h3>

                <p className="text-sm text-muted-text leading-relaxed">
                  {field.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-soft-border/60">
                <Link
                  href={field.href}
                  className="inline-flex items-center gap-1.5 text-xs font-heading font-bold text-gateway-navy hover:text-gateway-sky transition-colors"
                >
                  <span>Explore Programme Fit</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </Card>
          ))}
        </div>

      </div>
    </section>
  );
};
