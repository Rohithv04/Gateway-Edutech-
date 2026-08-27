import React from 'react';
import Link from 'next/link';
import { Logo } from '@/components/ui/Logo';
import { siteConfig, footerLinks } from '@/data/siteData';
import { MapPin, Phone, Mail, Clock, ArrowRight } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-deep-navy text-white pt-16 pb-12 border-t-4 border-gateway-navy">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 pb-14 border-b border-institutional-blue/50">
          
          {/* Column 1: Brand & Contact Summary */}
          <div className="lg:col-span-2 space-y-6">
            <Logo variant="light" />
            <p className="text-sm text-cool-blue-grey leading-relaxed max-w-sm">
              {siteConfig.shortDescription}
            </p>

            <div className="space-y-3 pt-2 text-sm text-cool-blue-grey">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-institutional-blue/60 flex items-center justify-center text-gateway-sky flex-shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <span><strong>Location:</strong> {siteConfig.contact.location}</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-institutional-blue/60 flex items-center justify-center text-gateway-sky flex-shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <a href="tel:+6590216575" className="hover:text-white transition-colors">
                  <strong>Phone:</strong> {siteConfig.contact.primaryPhone}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-institutional-blue/60 flex items-center justify-center text-gateway-sky flex-shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="space-y-0.5">
                  <div><span className="text-xs text-cool-blue-grey/80">Students: </span><a href={`mailto:${siteConfig.contact.studentEmail}`} className="hover:text-white transition-colors underline-offset-2 hover:underline">{siteConfig.contact.studentEmail}</a></div>
                  <div><span className="text-xs text-cool-blue-grey/80">Admin: </span><a href={`mailto:${siteConfig.contact.adminEmail}`} className="hover:text-white transition-colors underline-offset-2 hover:underline">{siteConfig.contact.adminEmail}</a></div>
                </div>
              </div>
              <div className="flex items-center gap-3 pt-1">
                <div className="w-8 h-8 rounded-lg bg-institutional-blue/60 flex items-center justify-center text-gateway-sky flex-shrink-0">
                  <Clock className="w-4 h-4" />
                </div>
                <span className="text-xs text-cool-blue-grey/90">{siteConfig.contact.responseNotice}</span>
              </div>
            </div>
          </div>

          {/* Column 2: Popular Courses */}
          <div className="space-y-4">
            <h4 className="font-heading font-bold text-sm tracking-wider text-white uppercase border-b border-institutional-blue/40 pb-2">
              Popular Courses
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-cool-blue-grey">
              {footerLinks.courses.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="hover:text-white hover:translate-x-0.5 transition-all inline-block py-0.5"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Study Destinations */}
          <div className="space-y-4">
            <h4 className="font-heading font-bold text-sm tracking-wider text-white uppercase border-b border-institutional-blue/40 pb-2">
              Study Destinations
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-cool-blue-grey">
              {footerLinks.destinations.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="hover:text-white hover:translate-x-0.5 transition-all inline-block py-0.5"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Student Services & Youth Programmes */}
          <div className="space-y-4">
            <h4 className="font-heading font-bold text-sm tracking-wider text-white uppercase border-b border-institutional-blue/40 pb-2">
              Services & Programmes
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-cool-blue-grey">
              {footerLinks.services.slice(0, 4).map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="hover:text-white hover:translate-x-0.5 transition-all inline-block py-0.5"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li className="pt-2 border-t border-institutional-blue/30 font-semibold text-gateway-sky">
                <Link href="/nus-scale-youth-programmes" className="hover:text-white flex items-center gap-1.5 py-0.5">
                  <span>NUS SCALE Youth Programmes</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </li>
              <li className="font-semibold text-gateway-sky">
                <Link href="/contact-us#partner-enquiry" className="hover:text-white flex items-center gap-1.5 py-0.5">
                  <span>For Agents & Partners</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-cool-blue-grey/80">
          <div>
            <p>{siteConfig.copyright}</p>
          </div>

          <div className="text-center md:text-right text-[11px] text-cool-blue-grey/70 max-w-xl">
            <p>Admission decisions, visas, scholarships and certificates are subject to institutional and regulatory approval. Content provided for informational purposes.</p>
          </div>

          <div className="flex items-center space-x-6">
            {footerLinks.legal.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="hover:text-white transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
