'use client';

import React, { useState } from 'react';
import { Destination } from '@/types';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { DisclaimerBox } from '@/components/ui/DisclaimerBox';
import { MapPin, Globe, ArrowRight, AlertTriangle } from 'lucide-react';

interface DestinationExplorerProps {
  destinations: Destination[];
}

export const DestinationExplorer: React.FC<DestinationExplorerProps> = ({ destinations }) => {
  const [selectedRegion, setSelectedRegion] = useState<string>('All');

  const regions = ['All', 'Asia & Pacific', 'Europe', 'North America', 'Middle East'];

  const filteredDestinations = selectedRegion === 'All'
    ? destinations
    : destinations.filter((d) => d.region === selectedRegion);

  return (
    <div className="space-y-8">
      {/* Region Filter Buttons */}
      <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3" role="tablist" aria-label="Filter destinations by region">
        {regions.map((region) => {
          const isSelected = selectedRegion === region;
          return (
            <button
              key={region}
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedRegion(region)}
              className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-heading font-bold transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-gateway-navy ${
                isSelected
                  ? 'bg-gateway-navy text-white shadow-sm'
                  : 'bg-white text-deep-navy border border-soft-border hover:bg-pale-blue'
              }`}
            >
              {region} {region !== 'All' && `(${destinations.filter((d) => d.region === region).length})`}
            </button>
          );
        })}
      </div>

      {/* Destinations Grid (All 16 Countries) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredDestinations.map((dest) => {
          const isUkraine = dest.id === 'ukraine';

          return (
            <Card
              key={dest.id}
              id={dest.id}
              variant={isUkraine ? 'white' : 'white'}
              navyTopAccent={!isUkraine}
              className={`flex flex-col justify-between ${
                isUkraine ? 'border-[#F9DBAF] bg-[#FFFCF8]' : ''
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className={`px-2.5 py-1 text-[11px] font-heading font-extrabold rounded-full border ${
                    isUkraine
                      ? 'bg-[#FEE4E2] text-[#B42318] border-[#FECDCA]'
                      : 'bg-pale-blue text-gateway-navy border-soft-border'
                  }`}>
                    {dest.region}
                  </span>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    isUkraine ? 'bg-[#FEF0C7] text-[#B54708]' : 'bg-pale-blue text-gateway-sky'
                  }`}>
                    {isUkraine ? <AlertTriangle className="w-4 h-4" /> : <MapPin className="w-4 h-4" />}
                  </div>
                </div>

                <div>
                  <h3 className="font-heading font-bold text-lg sm:text-xl text-deep-navy">
                    Study in {dest.name}
                  </h3>
                </div>

                <p className="text-xs sm:text-sm text-muted-text leading-relaxed">
                  {dest.description}
                </p>

                {dest.caution && (
                  <div className="pt-2">
                    <DisclaimerBox variant="caution" title="Important Notice">
                      {dest.caution}
                    </DisclaimerBox>
                  </div>
                )}
              </div>

              <div className="mt-6 pt-4 border-t border-soft-border/60">
                <Button
                  href={`/contact-us?destination=${encodeURIComponent(dest.name)}#student-enquiry`}
                  variant={isUkraine ? 'outline' : 'secondary'}
                  size="sm"
                  className="w-full text-xs font-bold"
                >
                  Enquire About Studying in {dest.name}
                </Button>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
};
