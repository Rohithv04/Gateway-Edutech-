'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { CheckCircle2, AlertCircle, Send, Loader2, MapPin, Sparkles } from 'lucide-react';

export const HeroConsultationForm: React.FC = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    nationality: 'Not specified',
    currentCountry: 'Singapore / International',
    highestQualification: 'Undergraduate / High School',
    yearCompleted: '2025',
    enquiryType: 'study-abroad',
    preferredCourse: '',
    preferredDestinations: '',
    consent: true,
    website_trap: '',
  });

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState<string>('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData((prev) => ({ ...prev, [name]: checked }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    setErrorMessage('');

    if (!formData.fullName || !formData.email || !formData.phone) {
      setStatus('error');
      setErrorMessage('Please fill in your name, email, and phone number.');
      return;
    }

    try {
      const res = await fetch('/api/enquiry/student', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setStatus('error');
        setErrorMessage(data.error || 'Unable to submit enquiry. Please try again.');
      } else {
        setStatus('success');
      }
    } catch (err) {
      setStatus('error');
      setErrorMessage('Network connection error. Please try again or email us directly.');
    }
  };

  if (status === 'success') {
    return (
      <div className="relative rounded-3xl bg-white p-7 sm:p-8 border border-soft-border shadow-xl card-navy-accent text-center space-y-5">
        <div className="w-14 h-14 rounded-full bg-pale-blue text-gateway-navy flex items-center justify-center mx-auto mt-2">
          <CheckCircle2 className="w-7 h-7" />
        </div>
        <div className="space-y-1">
          <h3 className="font-heading font-extrabold text-xl text-deep-navy">
            Consultation Requested
          </h3>
          <p className="text-xs sm:text-sm text-muted-text leading-relaxed">
            Thank you! Your details have been received. An advisor from Gateway Edutech SEA will review your requirements and reach out to you shortly.
          </p>
        </div>
        <div className="pt-2">
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={() => {
              setStatus('idle');
              setFormData({
                fullName: '',
                email: '',
                phone: '',
                nationality: 'Not specified',
                currentCountry: 'Singapore / International',
                highestQualification: 'Undergraduate / High School',
                yearCompleted: '2025',
                enquiryType: 'study-abroad',
                preferredCourse: '',
                preferredDestinations: '',
                consent: true,
                website_trap: '',
              });
            }}
          >
            Submit Another Request
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="relative rounded-3xl bg-white p-6 sm:p-7 border border-soft-border shadow-xl card-navy-accent overflow-hidden">
      {/* Background Accent */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-pale-blue/60 rounded-full blur-xl pointer-events-none" />

      {/* Form Card Header */}
      <div className="relative z-10 flex items-center justify-between pb-4 border-b border-soft-border/70 mb-4">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-pale-blue flex items-center justify-center text-gateway-navy flex-shrink-0">
            <MapPin className="w-3.5 h-3.5" />
          </div>
          <div>
            <span className="block text-[10px] font-heading font-extrabold uppercase tracking-wider text-institutional-blue leading-none">
              Advisory Hub &bull; Singapore
            </span>
            <h3 className="font-heading font-bold text-sm text-deep-navy mt-0.5 leading-tight">
              Request Student Consultation
            </h3>
          </div>
        </div>

        <span className="px-2.5 py-1 bg-pale-blue text-gateway-navy font-heading font-extrabold text-[10px] rounded-full border border-soft-border">
          Free Review
        </span>
      </div>

      <form onSubmit={handleSubmit} className="relative z-10 space-y-3.5" noValidate>
        {/* Honeypot Spam Trap */}
        <div className="hidden" aria-hidden="true">
          <input
            type="text"
            name="website_trap"
            value={formData.website_trap}
            onChange={handleChange}
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        {/* Error Notice */}
        {status === 'error' && (
          <div role="alert" className="p-2.5 rounded-lg bg-red-50 border border-red-200 text-red-700 flex items-center gap-2 text-xs">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Full Name */}
        <div className="space-y-1">
          <label htmlFor="hero-name" className="block text-[11px] font-heading font-bold uppercase tracking-wider text-deep-navy">
            Your Full Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="hero-name"
            name="fullName"
            required
            value={formData.fullName}
            onChange={handleChange}
            placeholder="e.g. Samuel Tan"
            className="w-full px-3.5 py-2.5 rounded-xl border border-soft-border bg-off-white/40 text-deep-navy text-xs sm:text-sm focus:bg-white focus:outline-none focus:border-gateway-navy transition-colors"
          />
        </div>

        {/* Email & Phone in 2 Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="space-y-1">
            <label htmlFor="hero-email" className="block text-[11px] font-heading font-bold uppercase tracking-wider text-deep-navy">
              Email Address <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              id="hero-email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="name@example.com"
              className="w-full px-3.5 py-2.5 rounded-xl border border-soft-border bg-off-white/40 text-deep-navy text-xs sm:text-sm focus:bg-white focus:outline-none focus:border-gateway-navy transition-colors"
            />
          </div>

          <div className="space-y-1">
            <label htmlFor="hero-phone" className="block text-[11px] font-heading font-bold uppercase tracking-wider text-deep-navy">
              Phone / WhatsApp <span className="text-red-500">*</span>
            </label>
            <input
              type="tel"
              id="hero-phone"
              name="phone"
              required
              value={formData.phone}
              onChange={handleChange}
              placeholder="(+65) 9123 4567"
              className="w-full px-3.5 py-2.5 rounded-xl border border-soft-border bg-off-white/40 text-deep-navy text-xs sm:text-sm focus:bg-white focus:outline-none focus:border-gateway-navy transition-colors"
            />
          </div>
        </div>

        {/* Study Interest / Program Type */}
        <div className="space-y-1">
          <label htmlFor="hero-enquiryType" className="block text-[11px] font-heading font-bold uppercase tracking-wider text-deep-navy">
            I am interested in:
          </label>
          <select
            id="hero-enquiryType"
            name="enquiryType"
            value={formData.enquiryType}
            onChange={handleChange}
            className="w-full px-3.5 py-2.5 rounded-xl border border-soft-border bg-off-white/40 text-deep-navy text-xs sm:text-sm focus:bg-white focus:outline-none focus:border-gateway-navy transition-colors"
          >
            <option value="study-abroad">Undergraduate / Postgraduate Study Abroad</option>
            <option value="summer-program">NUS SCALE Summer Program (AI/ML)</option>
            <option value="winter-program">NUS SCALE Winter Program (AI/ML)</option>
            <option value="immersion-general">Singapore Educational Immersion</option>
            <option value="progression-pathway">Academic Progression Pathway</option>
          </select>
        </div>

        {/* Preferred Course / Destination */}
        <div className="space-y-1">
          <label htmlFor="hero-destinations" className="block text-[11px] font-heading font-bold uppercase tracking-wider text-deep-navy">
            Preferred Country / Course Area
          </label>
          <input
            type="text"
            id="hero-destinations"
            name="preferredDestinations"
            value={formData.preferredDestinations}
            onChange={handleChange}
            placeholder="e.g. Singapore, Australia, UK, Health Sciences"
            className="w-full px-3.5 py-2.5 rounded-xl border border-soft-border bg-off-white/40 text-deep-navy text-xs sm:text-sm focus:bg-white focus:outline-none focus:border-gateway-navy transition-colors"
          />
        </div>

        {/* Submit Button */}
        <div className="pt-1">
          <Button
            type="submit"
            variant="primary"
            size="md"
            className="w-full text-xs sm:text-sm font-bold shadow-sm"
            disabled={status === 'submitting'}
            icon={status === 'submitting' ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
          >
            {status === 'submitting' ? 'Submitting Request...' : 'Book My Consultation'}
          </Button>
        </div>

        {/* Trust Footer */}
        <div className="pt-2 border-t border-soft-border/60 flex items-center justify-between text-[10px] text-muted-text">
          <span className="text-institutional-blue font-semibold">Clarity Before Persuasion</span>
          <span>Fast Business Hours Response</span>
        </div>
      </form>
    </div>
  );
};
