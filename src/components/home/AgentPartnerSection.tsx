import React from 'react';
import { agentPartnerHomeData } from '@/data/homeData';
import { Button } from '@/components/ui/Button';
import { Briefcase, ArrowRight, CheckCircle2 } from 'lucide-react';

export const AgentPartnerSection: React.FC = () => {
  return (
    <section className="py-20 bg-white border-b border-soft-border/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="rounded-3xl bg-gradient-to-r from-pale-blue via-pale-blue/60 to-off-white p-8 sm:p-12 lg:p-14 border border-soft-border shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white text-gateway-navy text-xs font-heading font-extrabold tracking-wider uppercase border border-soft-border">
                <Briefcase className="w-3.5 h-3.5 text-gateway-sky" />
                <span>{agentPartnerHomeData.eyebrow}</span>
              </div>

              <h2 className="font-heading font-extrabold text-2xl sm:text-3xl md:text-4xl text-deep-navy tracking-tight leading-tight">
                {agentPartnerHomeData.heading}
              </h2>

              <p className="text-base text-muted-text leading-relaxed max-w-2xl">
                {agentPartnerHomeData.body}
              </p>

              <div className="pt-2 flex flex-wrap gap-4 text-xs font-semibold text-deep-navy">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-gateway-sky" />
                  Responsive Coordination
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-gateway-sky" />
                  Accurate Course Info
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-gateway-sky" />
                  Transparent Processes
                </span>
              </div>
            </div>

            <div className="lg:col-span-4 flex lg:justify-end">
              <Button
                href={agentPartnerHomeData.cta.href}
                variant="primary"
                size="lg"
                icon={<ArrowRight className="w-5 h-5" />}
              >
                {agentPartnerHomeData.cta.label}
              </Button>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
