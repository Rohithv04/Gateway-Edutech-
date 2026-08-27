'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { partnerEnquiryIntro } from '@/data/contactData';
import { CheckCircle2, AlertCircle, UploadCloud, Send, Loader2, FileText, X } from 'lucide-react';

export const PartnerEnquiryForm: React.FC = () => {
  const [formData, setFormData] = useState({
    contactName: '',
    organisationName: '',
    country: '',
    website: '',
    email: '',
    phone: '',
    organisationType: 'Education Agent',
    marketsServed: '',
    studentVolume: '1 - 25 students/year',
    destinationsOfInterest: '',
    enquiryMessage: '',
    consent: false,
    partner_security_trap: '',
  });

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string>('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState<string>('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData((prev) => ({ ...prev, [name]: checked }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFileError('');
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (file.size > 5 * 1024 * 1024) {
        setFileError('File size exceeds 5MB limit.');
        setSelectedFile(null);
        return;
      }
      setSelectedFile(file);
    }
  };

  const removeFile = () => {
    setSelectedFile(null);
    setFileError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    setErrorMessage('');

    try {
      const data = new FormData();
      Object.entries(formData).forEach(([key, value]) => {
        data.append(key, value.toString());
      });

      if (selectedFile) {
        data.append('document', selectedFile);
      }

      const res = await fetch('/api/enquiry/partner', {
        method: 'POST',
        body: data,
      });

      const result = await res.json();

      if (!res.ok || !result.success) {
        setStatus('error');
        setErrorMessage(result.error || 'Failed to submit partnership enquiry. Please check your information.');
      } else {
        setStatus('success');
      }
    } catch (err) {
      setStatus('error');
      setErrorMessage('Network error. Please try again or email admin@gatewayedutechsea.com directly.');
    }
  };

  if (status === 'success') {
    return (
      <div className="rounded-3xl bg-white border border-soft-border p-8 sm:p-12 text-center space-y-6 shadow-sm card-navy-accent">
        <div className="w-16 h-16 rounded-full bg-pale-blue text-gateway-navy flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h3 className="font-heading font-extrabold text-2xl text-deep-navy">
          Partnership Enquiry Received
        </h3>
        <p className="text-base text-muted-text max-w-lg mx-auto leading-relaxed">
          {partnerEnquiryIntro.successMessage}
        </p>
        <div className="pt-4">
          <Button
            type="button"
            variant="outline"
            size="md"
            onClick={() => {
              setStatus('idle');
              setSelectedFile(null);
              setFormData({
                contactName: '',
                organisationName: '',
                country: '',
                website: '',
                email: '',
                phone: '',
                organisationType: 'Education Agent',
                marketsServed: '',
                studentVolume: '1 - 25 students/year',
                destinationsOfInterest: '',
                enquiryMessage: '',
                consent: false,
                partner_security_trap: '',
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
      id="partner-enquiry"
      onSubmit={handleSubmit}
      className="rounded-3xl bg-white border border-soft-border p-8 sm:p-12 shadow-sm card-navy-accent space-y-8"
      noValidate
    >
      <div className="space-y-2 border-b border-soft-border pb-6">
        <span className="text-xs font-heading font-extrabold uppercase tracking-widest text-institutional-blue">
          EDUCATION AGENTS & INSTITUTIONS
        </span>
        <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-deep-navy">
          {partnerEnquiryIntro.heading}
        </h3>
        <p className="text-sm text-muted-text leading-relaxed">
          {partnerEnquiryIntro.body}
        </p>
      </div>

      {/* Honeypot Spam Trap */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="partner_security_trap">Leave blank</label>
        <input
          type="text"
          id="partner_security_trap"
          name="partner_security_trap"
          value={formData.partner_security_trap}
          onChange={handleChange}
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      {/* Error Message */}
      {status === 'error' && (
        <div role="alert" className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 flex items-start gap-3 text-sm">
          <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Form Fields Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Contact Name */}
        <div className="space-y-1.5">
          <label htmlFor="contactName" className="block text-xs font-heading font-bold uppercase tracking-wider text-deep-navy">
            Contact Person Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="contactName"
            name="contactName"
            required
            value={formData.contactName}
            onChange={handleChange}
            placeholder="e.g. David Wong"
            className="w-full px-4 py-3 rounded-xl border border-soft-border bg-off-white/40 text-deep-navy text-sm focus:bg-white focus:outline-none focus:border-gateway-navy transition-colors"
          />
        </div>

        {/* Organisation Name */}
        <div className="space-y-1.5">
          <label htmlFor="organisationName" className="block text-xs font-heading font-bold uppercase tracking-wider text-deep-navy">
            Organisation Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="organisationName"
            name="organisationName"
            required
            value={formData.organisationName}
            onChange={handleChange}
            placeholder="e.g. Global Pathways Agency Ltd"
            className="w-full px-4 py-3 rounded-xl border border-soft-border bg-off-white/40 text-deep-navy text-sm focus:bg-white focus:outline-none focus:border-gateway-navy transition-colors"
          />
        </div>

        {/* Country */}
        <div className="space-y-1.5">
          <label htmlFor="partnerCountry" className="block text-xs font-heading font-bold uppercase tracking-wider text-deep-navy">
            Country of Operation <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="partnerCountry"
            name="country"
            required
            value={formData.country}
            onChange={handleChange}
            placeholder="e.g. Vietnam, India, Indonesia, Malaysia"
            className="w-full px-4 py-3 rounded-xl border border-soft-border bg-off-white/40 text-deep-navy text-sm focus:bg-white focus:outline-none focus:border-gateway-navy transition-colors"
          />
        </div>

        {/* Website */}
        <div className="space-y-1.5">
          <label htmlFor="website" className="block text-xs font-heading font-bold uppercase tracking-wider text-deep-navy">
            Organisation Website
          </label>
          <input
            type="url"
            id="website"
            name="website"
            value={formData.website}
            onChange={handleChange}
            placeholder="https://www.example.com"
            className="w-full px-4 py-3 rounded-xl border border-soft-border bg-off-white/40 text-deep-navy text-sm focus:bg-white focus:outline-none focus:border-gateway-navy transition-colors"
          />
        </div>

        {/* Email */}
        <div className="space-y-1.5">
          <label htmlFor="partnerEmail" className="block text-xs font-heading font-bold uppercase tracking-wider text-deep-navy">
            Official Email <span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            id="partnerEmail"
            name="email"
            required
            value={formData.email}
            onChange={handleChange}
            placeholder="e.g. david@agency.com"
            className="w-full px-4 py-3 rounded-xl border border-soft-border bg-off-white/40 text-deep-navy text-sm focus:bg-white focus:outline-none focus:border-gateway-navy transition-colors"
          />
        </div>

        {/* Phone */}
        <div className="space-y-1.5">
          <label htmlFor="partnerPhone" className="block text-xs font-heading font-bold uppercase tracking-wider text-deep-navy">
            Phone / WhatsApp <span className="text-red-500">*</span>
          </label>
          <input
            type="tel"
            id="partnerPhone"
            name="phone"
            required
            value={formData.phone}
            onChange={handleChange}
            placeholder="e.g. (+84) 912 345 678"
            className="w-full px-4 py-3 rounded-xl border border-soft-border bg-off-white/40 text-deep-navy text-sm focus:bg-white focus:outline-none focus:border-gateway-navy transition-colors"
          />
        </div>

        {/* Organisation Type */}
        <div className="space-y-1.5">
          <label htmlFor="organisationType" className="block text-xs font-heading font-bold uppercase tracking-wider text-deep-navy">
            Organisation Type <span className="text-red-500">*</span>
          </label>
          <select
            id="organisationType"
            name="organisationType"
            required
            value={formData.organisationType}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-soft-border bg-off-white/40 text-deep-navy text-sm focus:bg-white focus:outline-none focus:border-gateway-navy transition-colors"
          >
            <option value="Education Agent">Education Agent / Consultancy</option>
            <option value="School / College">K-12 School / High School</option>
            <option value="University / Institution">University / Higher Education Institution</option>
            <option value="Training Provider">Training Provider / Academy</option>
            <option value="Youth Organisation">Youth Organisation / NGO</option>
            <option value="Other">Other Institutional Partner</option>
          </select>
        </div>

        {/* Student Volume */}
        <div className="space-y-1.5">
          <label htmlFor="studentVolume" className="block text-xs font-heading font-bold uppercase tracking-wider text-deep-navy">
            Average Annual Student Volume
          </label>
          <select
            id="studentVolume"
            name="studentVolume"
            value={formData.studentVolume}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-soft-border bg-off-white/40 text-deep-navy text-sm focus:bg-white focus:outline-none focus:border-gateway-navy transition-colors"
          >
            <option value="1 - 25 students/year">1 - 25 students/year</option>
            <option value="26 - 50 students/year">26 - 50 students/year</option>
            <option value="51 - 100 students/year">51 - 100 students/year</option>
            <option value="100+ students/year">100+ students/year</option>
          </select>
        </div>

        {/* Markets Served */}
        <div className="space-y-1.5">
          <label htmlFor="marketsServed" className="block text-xs font-heading font-bold uppercase tracking-wider text-deep-navy">
            Markets / Regions Served
          </label>
          <input
            type="text"
            id="marketsServed"
            name="marketsServed"
            value={formData.marketsServed}
            onChange={handleChange}
            placeholder="e.g. Southeast Asia, South Asia, East Asia"
            className="w-full px-4 py-3 rounded-xl border border-soft-border bg-off-white/40 text-deep-navy text-sm focus:bg-white focus:outline-none focus:border-gateway-navy transition-colors"
          />
        </div>

        {/* Destinations or Programmes of Interest */}
        <div className="space-y-1.5">
          <label htmlFor="destinationsOfInterest" className="block text-xs font-heading font-bold uppercase tracking-wider text-deep-navy">
            Programmes / Destinations of Interest
          </label>
          <input
            type="text"
            id="destinationsOfInterest"
            name="destinationsOfInterest"
            value={formData.destinationsOfInterest}
            onChange={handleChange}
            placeholder="e.g. NUS SCALE Youth Programmes, Singapore, Australia, UK"
            className="w-full px-4 py-3 rounded-xl border border-soft-border bg-off-white/40 text-deep-navy text-sm focus:bg-white focus:outline-none focus:border-gateway-navy transition-colors"
          />
        </div>

        {/* Partnership Enquiry Message */}
        <div className="space-y-1.5 md:col-span-2">
          <label htmlFor="enquiryMessage" className="block text-xs font-heading font-bold uppercase tracking-wider text-deep-navy">
            Partnership Scope & Requirements <span className="text-red-500">*</span>
          </label>
          <textarea
            id="enquiryMessage"
            name="enquiryMessage"
            rows={4}
            required
            value={formData.enquiryMessage}
            onChange={handleChange}
            placeholder="Describe your student profile, requested collaboration model, immersion dates, or institutional recruitment needs..."
            className="w-full px-4 py-3 rounded-xl border border-soft-border bg-off-white/40 text-deep-navy text-sm focus:bg-white focus:outline-none focus:border-gateway-navy transition-colors"
          />
        </div>

        {/* Supporting Document Upload */}
        <div className="space-y-1.5 md:col-span-2">
          <label className="block text-xs font-heading font-bold uppercase tracking-wider text-deep-navy">
            Supporting Profile or Document (Optional, PDF/DOCX max 5MB)
          </label>
          <div className="p-4 rounded-xl border border-dashed border-soft-border bg-off-white/40 hover:bg-pale-blue/30 transition-colors">
            {selectedFile ? (
              <div className="flex items-center justify-between p-2 rounded-lg bg-white border border-soft-border">
                <div className="flex items-center gap-2 text-xs font-semibold text-deep-navy truncate">
                  <FileText className="w-4 h-4 text-gateway-sky flex-shrink-0" />
                  <span className="truncate">{selectedFile.name}</span>
                  <span className="text-muted-text text-[11px]">({Math.round(selectedFile.size / 1024)} KB)</span>
                </div>
                <button
                  type="button"
                  onClick={removeFile}
                  className="p-1 text-muted-text hover:text-red-600 focus:outline-none"
                  aria-label="Remove attached file"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <label htmlFor="file-upload" className="flex flex-col items-center justify-center cursor-pointer py-3 text-center">
                <UploadCloud className="w-6 h-6 text-institutional-blue mb-1" />
                <span className="text-xs font-bold text-gateway-navy">Click to attach company profile or student summary</span>
                <span className="text-[11px] text-muted-text mt-0.5">PDF, DOC, DOCX up to 5MB</span>
                <input
                  id="file-upload"
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={handleFileChange}
                  className="sr-only"
                />
              </label>
            )}
            {fileError && <p className="text-xs text-red-600 mt-2 font-medium">{fileError}</p>}
          </div>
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
            I confirm that I am an authorised representative of this organisation and consent to Gateway Edutech SEA reviewing our partnership enquiry. <span className="text-red-500">*</span>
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
          {status === 'submitting' ? 'Submitting Partnership Enquiry...' : 'Submit Partnership Enquiry'}
        </Button>
      </div>

    </form>
  );
};
