import React from 'react';
import { confirmedContactInfo } from '@/data/contactData';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export const ContactInfoStrip: React.FC = () => {
  return (
    <div className="rounded-2xl bg-white border border-soft-border p-6 sm:p-8 shadow-sm">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Location */}
        <div className="flex items-start gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-pale-blue flex items-center justify-center text-gateway-navy flex-shrink-0">
            <MapPin className="w-5 h-5" />
          </div>
          <div>
            <span className="block text-[11px] font-heading font-extrabold uppercase tracking-wider text-institutional-blue">
              Advisory Location
            </span>
            <span className="font-heading font-bold text-base text-deep-navy">
              {confirmedContactInfo.location}
            </span>
            <p className="text-xs text-muted-text mt-0.5">International Education Consultancy</p>
          </div>
        </div>

        {/* Primary Phone */}
        <div className="flex items-start gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-pale-blue flex items-center justify-center text-gateway-navy flex-shrink-0">
            <Phone className="w-5 h-5" />
          </div>
          <div>
            <span className="block text-[11px] font-heading font-extrabold uppercase tracking-wider text-institutional-blue">
              Primary Phone / WhatsApp
            </span>
            <a
              href="tel:+6590216575"
              className="font-heading font-bold text-base text-deep-navy hover:text-gateway-sky transition-colors"
            >
              {confirmedContactInfo.primaryPhone}
            </a>
            <p className="text-xs text-muted-text mt-0.5">Direct Advisory Line</p>
          </div>
        </div>

        {/* Direct Emails */}
        <div className="flex items-start gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-pale-blue flex items-center justify-center text-gateway-navy flex-shrink-0">
            <Mail className="w-5 h-5" />
          </div>
          <div>
            <span className="block text-[11px] font-heading font-extrabold uppercase tracking-wider text-institutional-blue">
              Official Email Enquiries
            </span>
            <div className="space-y-0.5 text-xs font-semibold text-deep-navy">
              <div>
                <a href={`mailto:${confirmedContactInfo.studentEmail}`} className="hover:text-gateway-sky transition-colors">
                  {confirmedContactInfo.studentEmail}
                </a>
              </div>
              <div>
                <a href={`mailto:${confirmedContactInfo.adminEmail}`} className="hover:text-gateway-sky transition-colors">
                  {confirmedContactInfo.adminEmail}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Response Notice */}
        <div className="flex items-start gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-pale-blue flex items-center justify-center text-gateway-navy flex-shrink-0">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <span className="block text-[11px] font-heading font-extrabold uppercase tracking-wider text-institutional-blue">
              Advisory Response Policy
            </span>
            <p className="text-xs text-muted-text leading-relaxed mt-0.5">
              {confirmedContactInfo.responseNotice}
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};
