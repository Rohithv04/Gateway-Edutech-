'use client';

import React, { useState, useEffect, useTransition } from 'react';
import { useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { studentEnquiryIntro } from '@/data/contactData';
import { CheckCircle2, AlertCircle, Send, Loader2 } from 'lucide-react';

export const StudentEnquiryForm: React.FC = () => {
  const searchParams = useSearchParams();

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    nationality: '',
    currentCountry: '',
    highestQualification: '',
    yearCompleted: '',
    enquiryType: 'study-abroad',
    preferredCourse: '',
    preferredDestinations: '',
    preferredIntake: '',
    budget: '',
    englishStatus: 'not-taken',
    ageOrGrade: '',
    enquiryScale: 'Individual',
    message: '',
    consent: false,
    website_trap: '', // honeypot
  });

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [isPending, startTransition] = useTransition();

  // Read URL search params to pre-fill fields
  useEffect(() => {
    const courseParam = searchParams.get('course');
    const destinationParam = searchParams.get('destination');
    const programParam = searchParams.get('program');
    const serviceParam = searchParams.get('service');

    setFormData((prev) => ({
      ...prev,
      preferredCourse: courseParam || (serviceParam ? `Service: ${serviceParam}` : prev.preferredCourse),
      preferredDestinations: destinationParam || prev.preferredDestinations,
      enquiryType: programParam === 'summer' ? 'summer-program' : programParam === 'winter' ? 'winter-program' : prev.enquiryType,
    }));
  }, [searchParams]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData((prev) => ({ ...prev, [name]: checked }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const isYouthProgram = formData.enquiryType === 'summer-program' || formData.enquiryType === 'winter-program';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    setErrorMessage('');

    try {
      const res = await fetch('/api/enquiry/student', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setStatus('error');
        setErrorMessage(data.error || 'Failed to submit enquiry. Please check your details and try again.');
      } else {
        setStatus('success');
      }
    } catch (err) {
      setStatus('error');
      setErrorMessage('Network error. Please try again or email us directly at contact@gatewayedutechsea.com.');
    }
  };

  if (status === 'success') {
    return (
      <div className="rounded-3xl bg-white border border-soft-border p-8 sm:p-12 text-center space-y-6 shadow-sm card-navy-accent">
        <div className="w-16 h-16 rounded-full bg-pale-blue text-gateway-navy flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h3 className="font-heading font-extrabold text-2xl text-deep-navy">
          Enquiry Received
        </h3>
        <p className="text-base text-muted-text max-w-lg mx-auto leading-relaxed">
          {studentEnquiryIntro.successMessage}
        </p>
        <div className="pt-4">
          <Button
            type="button"
            variant="outline"
            size="md"
            onClick={() => {
              setStatus('idle');
              setFormData({
                fullName: '',
                email: '',
                phone: '',
                nationality: '',
                currentCountry: '',
                highestQualification: '',
                yearCompleted: '',
                enquiryType: 'study-abroad',
                preferredCourse: '',
                preferredDestinations: '',
                preferredIntake: '',
                budget: '',
                englishStatus: 'not-taken',
                ageOrGrade: '',
                enquiryScale: 'Individual',
                message: '',
                consent: false,
                website_trap: '',
              });
            }}
          >
            Submit Another Enquiry
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form
      id="student-enquiry"
      onSubmit={handleSubmit}
      className="rounded-3xl bg-white border border-soft-border p-8 sm:p-12 shadow-sm card-navy-accent space-y-8"
      noValidate
    >
      <div className="space-y-2 border-b border-soft-border pb-6">
        <span className="text-xs font-heading font-extrabold uppercase tracking-widest text-institutional-blue">
          STUDENT & PARENT CONSULTATION
        </span>
        <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-deep-navy">
          {studentEnquiryIntro.heading}
        </h3>
        <p className="text-sm text-muted-text leading-relaxed">
          {studentEnquiryIntro.body}
        </p>
      </div>

      {/* Honeypot Spam Trap (Hidden) */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website_trap">Do not fill this field</label>
        <input
          type="text"
          id="website_trap"
          name="website_trap"
          value={formData.website_trap}
          onChange={handleChange}
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      {/* Error Announcement */}
      {status === 'error' && (
        <div role="alert" className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 flex items-start gap-3 text-sm">
          <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Form Fields Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Full Name */}
        <div className="space-y-1.5">
          <label htmlFor="fullName" className="block text-xs font-heading font-bold uppercase tracking-wider text-deep-navy">
            Full Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="fullName"
            name="fullName"
            required
            value={formData.fullName}
            onChange={handleChange}
            placeholder="e.g. Rachel Tan"
            className="w-full px-4 py-3 rounded-xl border border-soft-border bg-off-white/40 text-deep-navy text-sm focus:bg-white focus:outline-none focus:border-gateway-navy transition-colors"
          />
        </div>

        {/* Email */}
        <div className="space-y-1.5">
          <label htmlFor="email" className="block text-xs font-heading font-bold uppercase tracking-wider text-deep-navy">
            Email Address <span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            id="email"
            name="email"
            required
            value={formData.email}
            onChange={handleChange}
            placeholder="e.g. rachel@example.com"
            className="w-full px-4 py-3 rounded-xl border border-soft-border bg-off-white/40 text-deep-navy text-sm focus:bg-white focus:outline-none focus:border-gateway-navy transition-colors"
          />
        </div>

        {/* Phone / WhatsApp */}
        <div className="space-y-1.5">
          <label htmlFor="phone" className="block text-xs font-heading font-bold uppercase tracking-wider text-deep-navy">
            Phone / WhatsApp <span className="text-red-500">*</span>
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            required
            value={formData.phone}
            onChange={handleChange}
            placeholder="e.g. (+65) 9123 4567"
            className="w-full px-4 py-3 rounded-xl border border-soft-border bg-off-white/40 text-deep-navy text-sm focus:bg-white focus:outline-none focus:border-gateway-navy transition-colors"
          />
        </div>

        {/* Nationality */}
        <div className="space-y-1.5">
          <label htmlFor="nationality" className="block text-xs font-heading font-bold uppercase tracking-wider text-deep-navy">
            Nationality <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="nationality"
            name="nationality"
            required
            value={formData.nationality}
            onChange={handleChange}
            placeholder="e.g. Singaporean, Malaysian, Indian"
            className="w-full px-4 py-3 rounded-xl border border-soft-border bg-off-white/40 text-deep-navy text-sm focus:bg-white focus:outline-none focus:border-gateway-navy transition-colors"
          />
        </div>

        {/* Current Country of Residence */}
        <div className="space-y-1.5">
          <label htmlFor="currentCountry" className="block text-xs font-heading font-bold uppercase tracking-wider text-deep-navy">
            Current Country of Residence <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="currentCountry"
            name="currentCountry"
            required
            value={formData.currentCountry}
            onChange={handleChange}
            placeholder="e.g. Singapore, Indonesia, Vietnam"
            className="w-full px-4 py-3 rounded-xl border border-soft-border bg-off-white/40 text-deep-navy text-sm focus:bg-white focus:outline-none focus:border-gateway-navy transition-colors"
          />
        </div>

        {/* Enquiry Type */}
        <div className="space-y-1.5">
          <label htmlFor="enquiryType" className="block text-xs font-heading font-bold uppercase tracking-wider text-deep-navy">
            Enquiry Type <span className="text-red-500">*</span>
          </label>
          <select
            id="enquiryType"
            name="enquiryType"
            required
            value={formData.enquiryType}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-soft-border bg-off-white/40 text-deep-navy text-sm focus:bg-white focus:outline-none focus:border-gateway-navy transition-colors"
          >
            <option value="study-abroad">Study Abroad Guidance</option>
            <option value="summer-program">NUS SCALE Summer Program (AI/ML)</option>
            <option value="winter-program">NUS SCALE Winter Program (AI/ML)</option>
            <option value="immersion-general">General Singapore Immersion</option>
            <option value="progression-pathway">Academic Progression Pathway</option>
            <option value="other">Other Inquiry</option>
          </select>
        </div>

        {/* Highest Qualification */}
        <div className="space-y-1.5">
          <label htmlFor="highestQualification" className="block text-xs font-heading font-bold uppercase tracking-wider text-deep-navy">
            Highest Qualification <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="highestQualification"
            name="highestQualification"
            required
            value={formData.highestQualification}
            onChange={handleChange}
            placeholder="e.g. High School Diploma, IB, Bachelor's"
            className="w-full px-4 py-3 rounded-xl border border-soft-border bg-off-white/40 text-deep-navy text-sm focus:bg-white focus:outline-none focus:border-gateway-navy transition-colors"
          />
        </div>

        {/* Year Completed */}
        <div className="space-y-1.5">
          <label htmlFor="yearCompleted" className="block text-xs font-heading font-bold uppercase tracking-wider text-deep-navy">
            Year Completed / Expected <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="yearCompleted"
            name="yearCompleted"
            required
            value={formData.yearCompleted}
            onChange={handleChange}
            placeholder="e.g. 2024 or 2025"
            className="w-full px-4 py-3 rounded-xl border border-soft-border bg-off-white/40 text-deep-navy text-sm focus:bg-white focus:outline-none focus:border-gateway-navy transition-colors"
          />
        </div>

        {/* Conditional Youth Programme Fields */}
        {isYouthProgram && (
          <>
            <div className="space-y-1.5">
              <label htmlFor="ageOrGrade" className="block text-xs font-heading font-bold uppercase tracking-wider text-deep-navy">
                Participant Age or Grade Level <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="ageOrGrade"
                name="ageOrGrade"
                required={isYouthProgram}
                value={formData.ageOrGrade}
                onChange={handleChange}
                placeholder="e.g. 16 years old / Grade 11"
                className="w-full px-4 py-3 rounded-xl border border-gateway-sky bg-pale-blue/30 text-deep-navy text-sm focus:bg-white focus:outline-none focus:border-gateway-navy transition-colors"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="enquiryScale" className="block text-xs font-heading font-bold uppercase tracking-wider text-deep-navy">
                Enquiry Scale
              </label>
              <select
                id="enquiryScale"
                name="enquiryScale"
                value={formData.enquiryScale}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-gateway-sky bg-pale-blue/30 text-deep-navy text-sm focus:bg-white focus:outline-none focus:border-gateway-navy transition-colors"
              >
                <option value="Individual">Individual Participant</option>
                <option value="Group / School">Group / School Delegation</option>
              </select>
            </div>
          </>
        )}

        {/* Preferred Course Area */}
        <div className="space-y-1.5">
          <label htmlFor="preferredCourse" className="block text-xs font-heading font-bold uppercase tracking-wider text-deep-navy">
            Preferred Course Category
          </label>
          <input
            type="text"
            id="preferredCourse"
            name="preferredCourse"
            value={formData.preferredCourse}
            onChange={handleChange}
            placeholder="e.g. Hospitality, Engineering, Health Sciences"
            className="w-full px-4 py-3 rounded-xl border border-soft-border bg-off-white/40 text-deep-navy text-sm focus:bg-white focus:outline-none focus:border-gateway-navy transition-colors"
          />
        </div>

        {/* Preferred Destinations */}
        <div className="space-y-1.5">
          <label htmlFor="preferredDestinations" className="block text-xs font-heading font-bold uppercase tracking-wider text-deep-navy">
            Preferred Destinations
          </label>
          <input
            type="text"
            id="preferredDestinations"
            name="preferredDestinations"
            value={formData.preferredDestinations}
            onChange={handleChange}
            placeholder="e.g. Singapore, Australia, UK, Germany"
            className="w-full px-4 py-3 rounded-xl border border-soft-border bg-off-white/40 text-deep-navy text-sm focus:bg-white focus:outline-none focus:border-gateway-navy transition-colors"
          />
        </div>

        {/* Preferred Intake */}
        <div className="space-y-1.5">
          <label htmlFor="preferredIntake" className="block text-xs font-heading font-bold uppercase tracking-wider text-deep-navy">
            Target Intake Timeline
          </label>
          <input
            type="text"
            id="preferredIntake"
            name="preferredIntake"
            value={formData.preferredIntake}
            onChange={handleChange}
            placeholder="e.g. Summer 2026, Fall 2026, Spring 2027"
            className="w-full px-4 py-3 rounded-xl border border-soft-border bg-off-white/40 text-deep-navy text-sm focus:bg-white focus:outline-none focus:border-gateway-navy transition-colors"
          />
        </div>

        {/* Approximate Budget */}
        <div className="space-y-1.5">
          <label htmlFor="budget" className="block text-xs font-heading font-bold uppercase tracking-wider text-deep-navy">
            Approximate Annual Budget
          </label>
          <input
            type="text"
            id="budget"
            name="budget"
            value={formData.budget}
            onChange={handleChange}
            placeholder="e.g. SGD 30,000 - 50,000"
            className="w-full px-4 py-3 rounded-xl border border-soft-border bg-off-white/40 text-deep-navy text-sm focus:bg-white focus:outline-none focus:border-gateway-navy transition-colors"
          />
        </div>

        {/* English-Test Status */}
        <div className="space-y-1.5 md:col-span-2">
          <label htmlFor="englishStatus" className="block text-xs font-heading font-bold uppercase tracking-wider text-deep-navy">
            English-Language Test Status
          </label>
          <select
            id="englishStatus"
            name="englishStatus"
            value={formData.englishStatus}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-soft-border bg-off-white/40 text-deep-navy text-sm focus:bg-white focus:outline-none focus:border-gateway-navy transition-colors"
          >
            <option value="not-taken">Not yet taken</option>
            <option value="ielts-completed">IELTS completed</option>
            <option value="toefl-completed">TOEFL completed</option>
            <option value="pte-completed">PTE Academic completed</option>
            <option value="native-medium">Studied in English medium of instruction</option>
          </select>
        </div>

        {/* Additional Message */}
        <div className="space-y-1.5 md:col-span-2">
          <label htmlFor="message" className="block text-xs font-heading font-bold uppercase tracking-wider text-deep-navy">
            Specific Questions or Academic Details
          </label>
          <textarea
            id="message"
            name="message"
            rows={3}
            value={formData.message}
            onChange={handleChange}
            placeholder="Share any specific university preferences, previous study results, or guidance requirements..."
            className="w-full px-4 py-3 rounded-xl border border-soft-border bg-off-white/40 text-deep-navy text-sm focus:bg-white focus:outline-none focus:border-gateway-navy transition-colors"
          />
        </div>

      </div>

      {/* Consent Checkbox */}
      <div className="pt-2 border-t border-soft-border">
        <label className="flex items-start gap-3 cursor-pointer select-none">
          <input
            type="checkbox"
            name="consent"
            required
            checked={formData.consent}
            onChange={handleChange}
            className="w-5 h-5 rounded border-soft-border text-gateway-navy focus:ring-gateway-navy mt-0.5 cursor-pointer"
          />
          <span className="text-xs text-muted-text leading-relaxed">
            I consent to Gateway Edutech SEA processing my details in accordance with applicable data privacy practices to contact me regarding my international education enquiry. <span className="text-red-500">*</span>
          </span>
        </label>
      </div>

      {/* Submit Button */}
      <div className="pt-2">
        <Button
          type="submit"
          variant="primary"
          size="lg"
          disabled={status === 'submitting'}
          icon={status === 'submitting' ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
        >
          {status === 'submitting' ? 'Submitting Enquiry...' : 'Submit Student Enquiry'}
        </Button>
      </div>

    </form>
  );
};
