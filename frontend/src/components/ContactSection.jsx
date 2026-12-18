import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  Loader2,
  Building2,
  User,
  Mail,
  Phone,
  MapPin,
  Clock,
  ShieldCheck,
  X,
} from 'lucide-react';
import { parsePhoneNumberFromString } from 'libphonenumber-js';
import { toast as sonnerToast } from 'sonner';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const COUNTRIES = [
  { code: 'IN', dialCode: '+91', flag: '🇮🇳', name: 'India' },
  { code: 'US', dialCode: '+1', flag: '🇺🇸', name: 'United States' },
  { code: 'GB', dialCode: '+44', flag: '🇬🇧', name: 'United Kingdom' },
  { code: 'AE', dialCode: '+971', flag: '🇦🇪', name: 'United Arab Emirates' },
  { code: 'AU', dialCode: '+61', flag: '🇦🇺', name: 'Australia' },
  { code: 'CA', dialCode: '+1', flag: '🇨🇦', name: 'Canada' },
  { code: 'SG', dialCode: '+65', flag: '🇸🇬', name: 'Singapore' },
  { code: 'DE', dialCode: '+49', flag: '🇩🇪', name: 'Germany' },
  { code: 'FR', dialCode: '+33', flag: '🇫🇷', name: 'France' },
  { code: 'JP', dialCode: '+81', flag: '🇯🇵', name: 'Japan' },
];

const SERVICE_OPTIONS = [
  'Website Development',
  'E-commerce Development',
  'Social Media Marketing',
  'Digital Marketing',
  'SEO',
  'Custom Software Development',
  'UI/UX Design',
  'Branding & Graphic Design',
  'Other Services',
];

const INITIAL_FORM = {
  firstName: '',
  lastName: '',
  email: '',
  countryCode: 'IN',
  dialCode: '+91',
  phoneNumber: '',
  inquiryType: 'Individual',
  companyName: '',
  service: '',
  projectDetails: '',
  privacyConsent: false,
};

export default function ContactSection({ preselectedService = '' }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submittedData, setSubmittedData] = useState(null);
  const [privacyOpen, setPrivacyOpen] = useState(false);

  useEffect(() => {
    if (preselectedService && SERVICE_OPTIONS.includes(preselectedService)) {
      setForm((prev) => ({ ...prev, service: preselectedService }));
    }
  }, [preselectedService]);

  const selectedCountry =
    COUNTRIES.find((c) => c.code === form.countryCode) || COUNTRIES[0];

  const handleChange = (field, value) => {
    setForm((prev) => {
      const next = { ...prev, [field]: value };
      if (field === 'inquiryType' && value === 'Individual') {
        next.companyName = '';
      }
      return next;
    });
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (submitError) setSubmitError('');
  };

  const handleCountryChange = (code) => {
    const country = COUNTRIES.find((c) => c.code === code) || COUNTRIES[0];
    setForm((prev) => ({
      ...prev,
      countryCode: country.code,
      dialCode: country.dialCode,
    }));
    if (errors.phoneNumber) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next.phoneNumber;
        return next;
      });
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!form.firstName.trim() || form.firstName.trim().length < 2) {
      newErrors.firstName = 'First name must be at least 2 characters.';
    }
    if (!form.lastName.trim() || form.lastName.trim().length < 2) {
      newErrors.lastName = 'Last name must be at least 2 characters.';
    }
    if (!form.email.trim()) {
      newErrors.email = 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      newErrors.email = 'Please enter a valid email address.';
    }

    if (!form.phoneNumber.trim()) {
      newErrors.phoneNumber = 'Contact number is required.';
    } else {
      const combined = form.phoneNumber.trim().startsWith('+')
        ? form.phoneNumber.trim()
        : `${form.dialCode}${form.phoneNumber.replace(/[\s\-().]/g, '')}`;
      const parsed = parsePhoneNumberFromString(combined, form.countryCode);
      if (!parsed || !parsed.isValid()) {
        newErrors.phoneNumber = `Please enter a valid ${selectedCountry.name} phone number.`;
      }
    }

    if (!['Individual', 'Company/Business'].includes(form.inquiryType)) {
      newErrors.inquiryType = 'Please select an inquiry type.';
    }

    if (form.inquiryType === 'Company/Business' && !form.companyName.trim()) {
      newErrors.companyName = 'Company / Business name is required.';
    }

    if (!form.service) {
      newErrors.service = 'Please select a service.';
    }

    if (!form.privacyConsent) {
      newErrors.privacyConsent =
        'You must agree to the Privacy Policy to submit your inquiry.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    setSubmitError('');
    if (!validateForm()) {
      sonnerToast.error('Please fix the highlighted fields before submitting.');
      return;
    }

    setIsSubmitting(true);
    try {
      const payload = {
        firstName: form.firstName.trim(),
        lastName: form.lastName.trim(),
        email: form.email.trim(),
        countryCode: form.countryCode,
        dialCode: form.dialCode,
        phoneNumber: form.phoneNumber.trim(),
        inquiryType: form.inquiryType,
        service: form.service,
        projectDetails: form.projectDetails.trim(),
        privacyConsent: form.privacyConsent,
      };

      if (form.inquiryType === 'Company/Business') {
        payload.companyName = form.companyName.trim();
      }

      const response = await fetch(`${API_URL}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        if (data.errors && typeof data.errors === 'object') {
          setErrors(data.errors);
        }
        throw new Error(data.message || 'Failed to submit inquiry. Please try again.');
      }

      setSubmittedData(data.data);
      setForm(INITIAL_FORM);
      setErrors({});
      sonnerToast.success('Inquiry submitted! Confirmation email sent.');
      setTimeout(() => {
        setSubmittedData(null);
      }, 4000);
    } catch (err) {
      const msg = err.message || 'Something went wrong. Please try again.';
      setSubmitError(msg);
      sonnerToast.error(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative py-20 lg:py-28 bg-[#F8FAFC] border-t border-slate-200/80 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mb-12"
        >
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-[#1D4ED8] text-xs font-semibold uppercase tracking-wider mb-4">
            <Mail className="w-3.5 h-3.5" />
            Contact VORQUIX
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#02123B] tracking-tight mb-4">
            Let&apos;s Build Something{' '}
            <span className="text-[#1D4ED8]">Extraordinary</span>
          </h2>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            Tell us about your project, timeline, and goals. Our engineering and design team will respond within 24 business hours.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Info Column */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-4 space-y-6"
          >
            <div className="bg-[#02123B] text-white rounded-2xl p-7 shadow-xl shadow-slate-900/10">
              <h3 className="text-xl font-semibold mb-2">Direct Channels</h3>
              <p className="text-slate-300 text-sm mb-6 leading-relaxed">
                Prefer to reach out directly? Connect with our team through any of the channels below.
              </p>

              <div className="space-y-5 text-sm">
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-lg bg-blue-500/20 border border-blue-400/30 flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4 text-blue-300" />
                  </div>
                  <div>
                    <div className="text-slate-400 text-xs uppercase tracking-wider">Email</div>
                    <a
                      href="mailto:vorqix.tech@gmail.com"
                      className="font-medium text-white hover:text-blue-300 transition-colors"
                    >
                      vorqix.tech@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-lg bg-blue-500/20 border border-blue-400/30 flex items-center justify-center shrink-0">
                    <Clock className="w-4 h-4 text-blue-300" />
                  </div>
                  <div>
                    <div className="text-slate-400 text-xs uppercase tracking-wider">Response Time</div>
                    <div className="font-medium text-white">Within 24 Business Hours</div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-lg bg-blue-500/20 border border-blue-400/30 flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4 text-blue-300" />
                  </div>
                  <div>
                    <div className="text-slate-400 text-xs uppercase tracking-wider">Global Delivery</div>
                    <div className="font-medium text-white">India &bull; Worldwide Remote</div>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-white/10 flex items-center gap-2.5 text-xs text-slate-300">
                <ShieldCheck className="w-4 h-4 text-blue-400 shrink-0" />
                <span>NDA-ready &bull; Secure end-to-end inquiry handling</span>
              </div>
            </div>
          </motion.div>

          {/* Right Form Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 lg:p-10"
          >
            <AnimatePresence mode="wait">
              {submittedData ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="py-10 text-center"
                >
                  <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center mx-auto mb-5">
                    <CheckCircle2 className="w-8 h-8 text-emerald-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#02123B] mb-2">
                    Inquiry Received!
                  </h3>
                  <p className="text-slate-600 max-w-md mx-auto mb-6 text-sm sm:text-base">
                    Thank you, <span className="font-semibold text-[#02123B]">{submittedData.firstName}</span>. We&apos;ve sent a confirmation email with your inquiry summary.
                  </p>
                  <div className="inline-block bg-slate-50 border border-slate-200 rounded-xl px-5 py-3 mb-8">
                    <div className="text-xs uppercase tracking-wider text-slate-500 mb-0.5">
                      Reference ID
                    </div>
                    <div className="font-mono font-bold text-[#1D4ED8] text-base">
                      {submittedData.referenceId}
                    </div>
                  </div>
                  <div>
                    <button
                      type="button"
                      onClick={() => setSubmittedData(null)}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#02123B] text-white text-sm font-semibold hover:bg-[#1D4ED8] transition-colors cursor-pointer"
                    >
                      Send Another Inquiry
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-6"
                >
                  {submitError && (
                    <div className="flex items-start gap-3 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
                      <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                      <span>{submitError}</span>
                    </div>
                  )}

                  {/* 1. First Name & 2. Last Name */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-firstName"
                        className="block text-sm font-semibold text-[#02123B] mb-1.5"
                      >
                        First Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="contact-firstName"
                        type="text"
                        value={form.firstName}
                        onChange={(e) => handleChange('firstName', e.target.value)}
                        placeholder="e.g. Aarav"
                        className={`w-full px-4 py-3 rounded-xl border text-sm bg-white text-[#02123B] placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-all ${
                          errors.firstName
                            ? 'border-red-400 focus:ring-red-200'
                            : 'border-slate-200 focus:border-[#1D4ED8] focus:ring-blue-100'
                        }`}
                      />
                      {errors.firstName && (
                        <p className="mt-1.5 text-xs text-red-600">{errors.firstName}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-lastName"
                        className="block text-sm font-semibold text-[#02123B] mb-1.5"
                      >
                        Last Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="contact-lastName"
                        type="text"
                        value={form.lastName}
                        onChange={(e) => handleChange('lastName', e.target.value)}
                        placeholder="e.g. Sharma"
                        className={`w-full px-4 py-3 rounded-xl border text-sm bg-white text-[#02123B] placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-all ${
                          errors.lastName
                            ? 'border-red-400 focus:ring-red-200'
                            : 'border-slate-200 focus:border-[#1D4ED8] focus:ring-blue-100'
                        }`}
                      />
                      {errors.lastName && (
                        <p className="mt-1.5 text-xs text-red-600">{errors.lastName}</p>
                      )}
                    </div>
                  </div>

                  {/* 3. Email Address */}
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-semibold text-[#02123B] mb-1.5"
                    >
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      placeholder="you@example.com"
                      className={`w-full px-4 py-3 rounded-xl border text-sm bg-white text-[#02123B] placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-all ${
                        errors.email
                          ? 'border-red-400 focus:ring-red-200'
                          : 'border-slate-200 focus:border-[#1D4ED8] focus:ring-blue-100'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-red-600">{errors.email}</p>
                    )}
                  </div>

                  {/* 4. Contact Number */}
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-sm font-semibold text-[#02123B] mb-1.5"
                    >
                      Contact Number <span className="text-red-500">*</span>
                    </label>
                    <div className="flex gap-2.5">
                      <select
                        aria-label="Country dialing code"
                        value={form.countryCode}
                        onChange={(e) => handleCountryChange(e.target.value)}
                        className="px-3 py-3 rounded-xl border border-slate-200 bg-slate-50 text-sm font-medium text-[#02123B] focus:outline-none focus:border-[#1D4ED8] focus:ring-2 focus:ring-blue-100 cursor-pointer"
                      >
                        {COUNTRIES.map((c) => (
                          <option key={c.code} value={c.code}>
                            {c.flag} {c.dialCode} ({c.code})
                          </option>
                        ))}
                      </select>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={form.phoneNumber}
                        onChange={(e) => handleChange('phoneNumber', e.target.value)}
                        placeholder="98765 43210"
                        className={`flex-1 px-4 py-3 rounded-xl border text-sm bg-white text-[#02123B] placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-all ${
                          errors.phoneNumber
                            ? 'border-red-400 focus:ring-red-200'
                            : 'border-slate-200 focus:border-[#1D4ED8] focus:ring-blue-100'
                        }`}
                      />
                    </div>
                    {errors.phoneNumber && (
                      <p className="mt-1.5 text-xs text-red-600">{errors.phoneNumber}</p>
                    )}
                  </div>

                  {/* 5. Inquiry Type */}
                  <div>
                    <span className="block text-sm font-semibold text-[#02123B] mb-2">
                      Inquiry Type <span className="text-red-500">*</span>
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      {[
                        {
                          value: 'Individual',
                          label: 'Individual',
                          desc: 'Personal or freelance project',
                          icon: User,
                        },
                        {
                          value: 'Company/Business',
                          label: 'Company / Business',
                          desc: 'Startup, agency, or enterprise',
                          icon: Building2,
                        },
                      ].map((option) => {
                        const Icon = option.icon;
                        const active = form.inquiryType === option.value;
                        return (
                          <button
                            key={option.value}
                            type="button"
                            onClick={() => handleChange('inquiryType', option.value)}
                            className={`flex items-center gap-3.5 p-4 rounded-xl border text-left transition-all cursor-pointer ${
                              active
                                ? 'border-[#1D4ED8] bg-blue-50/60 ring-2 ring-blue-100'
                                : 'border-slate-200 bg-white hover:border-slate-300'
                            }`}
                          >
                            <div
                              className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                                active
                                  ? 'bg-[#1D4ED8] text-white'
                                  : 'bg-slate-100 text-slate-600'
                              }`}
                            >
                              <Icon className="w-5 h-5" />
                            </div>
                            <div>
                              <div className="text-sm font-semibold text-[#02123B]">
                                {option.label}
                              </div>
                              <div className="text-xs text-slate-500">{option.desc}</div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* 6. Company / Business Name (conditional) */}
                  <AnimatePresence initial={false}>
                    {form.inquiryType === 'Company/Business' && (
                      <motion.div
                        key="company-field"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="pt-1">
                          <label
                            htmlFor="contact-companyName"
                            className="block text-sm font-semibold text-[#02123B] mb-1.5"
                          >
                            Company / Business Name <span className="text-red-500">*</span>
                          </label>
                          <input
                            id="contact-companyName"
                            type="text"
                            value={form.companyName}
                            onChange={(e) => handleChange('companyName', e.target.value)}
                            placeholder="e.g. Acme Technologies Pvt. Ltd."
                            className={`w-full px-4 py-3 rounded-xl border text-sm bg-white text-[#02123B] placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-all ${
                              errors.companyName
                                ? 'border-red-400 focus:ring-red-200'
                                : 'border-slate-200 focus:border-[#1D4ED8] focus:ring-blue-100'
                            }`}
                          />
                          {errors.companyName && (
                            <p className="mt-1.5 text-xs text-red-600">{errors.companyName}</p>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* 7. Regarding Service */}
                  <div>
                    <label
                      htmlFor="contact-service"
                      className="block text-sm font-semibold text-[#02123B] mb-1.5"
                    >
                      Regarding Service <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="contact-service"
                      value={form.service}
                      onChange={(e) => handleChange('service', e.target.value)}
                      className={`w-full px-4 py-3 rounded-xl border text-sm bg-white text-[#02123B] focus:outline-none focus:ring-2 transition-all cursor-pointer ${
                        errors.service
                          ? 'border-red-400 focus:ring-red-200'
                          : 'border-slate-200 focus:border-[#1D4ED8] focus:ring-blue-100'
                      }`}
                    >
                      <option value="">Select a service...</option>
                      {SERVICE_OPTIONS.map((svc) => (
                        <option key={svc} value={svc}>
                          {svc}
                        </option>
                      ))}
                    </select>
                    {errors.service && (
                      <p className="mt-1.5 text-xs text-red-600">{errors.service}</p>
                    )}
                  </div>

                  {/* 8. Project Details */}
                  <div>
                    <label
                      htmlFor="contact-details"
                      className="block text-sm font-semibold text-[#02123B] mb-1.5"
                    >
                      Project Details <span className="text-slate-400 font-normal">(Optional)</span>
                    </label>
                    <textarea
                      id="contact-details"
                      rows={4}
                      value={form.projectDetails}
                      onChange={(e) => handleChange('projectDetails', e.target.value)}
                      placeholder="Share your project goals, timeline, or any specific requirements..."
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm bg-white text-[#02123B] placeholder:text-slate-400 focus:outline-none focus:border-[#1D4ED8] focus:ring-2 focus:ring-blue-100 transition-all resize-y"
                    />
                  </div>

                  {/* 9. Privacy Policy Consent */}
                  <div>
                    <label className="flex items-start gap-3 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={form.privacyConsent}
                        onChange={(e) => handleChange('privacyConsent', e.target.checked)}
                        className="mt-1 w-4 h-4 rounded border-slate-300 text-[#1D4ED8] focus:ring-[#1D4ED8] cursor-pointer"
                      />
                      <span className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        I agree to the{' '}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.preventDefault();
                            setPrivacyOpen(true);
                          }}
                          className="text-[#1D4ED8] font-semibold underline hover:text-[#02123B] cursor-pointer"
                        >
                          Privacy Policy
                        </button>{' '}
                        and consent to Vorquix contacting me regarding my inquiry.{' '}
                        <span className="text-red-500">*</span>
                      </span>
                    </label>
                    {errors.privacyConsent && (
                      <p className="mt-1.5 text-xs text-red-600">{errors.privacyConsent}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-xl bg-[#02123B] hover:bg-[#1D4ED8] disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold text-sm transition-colors shadow-lg shadow-slate-900/10 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Submitting Inquiry...
                      </>
                    ) : (
                      <>
                        Submit Inquiry
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>

      {/* Privacy Policy Modal */}
      <AnimatePresence>
        {privacyOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={() => setPrivacyOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-[#02123B]">VORQUIX Privacy Policy</h3>
                <button
                  type="button"
                  onClick={() => setPrivacyOpen(false)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="space-y-3 text-sm text-slate-600 leading-relaxed max-h-[60vh] overflow-y-auto pr-1">
                <p>
                  VORQUIX collects the contact details you submit (name, email address, phone number, company name if applicable, and project details) solely to respond to your inquiry and provide requested services.
                </p>
                <p>
                  We never sell, rent, or trade your personal information with third parties. Your data is stored securely in our database and used only for project communication.
                </p>
                <p>
                  You may request deletion or modification of your inquiry data at any time by emailing{' '}
                  <a href="mailto:vorqix.tech@gmail.com" className="text-[#1D4ED8] underline">
                    vorqix.tech@gmail.com
                  </a>.
                </p>
              </div>
              <div className="mt-6 flex justify-end">
                <button
                  type="button"
                  onClick={() => setPrivacyOpen(false)}
                  className="px-5 py-2.5 rounded-xl bg-[#02123B] text-white text-sm font-semibold hover:bg-[#1D4ED8] transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
