import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  Loader2,
  Building2,
  User,
} from 'lucide-react';
import { parsePhoneNumberFromString } from 'libphonenumber-js';
import { toast as sonnerToast } from 'sonner';

const API_URL = import.meta.env.VITE_API_URL || 'https://vorquix-tech.onrender.com';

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
  'Branding and Graphic Design',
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

export default function ProjectInquiryModal({ isOpen, initialService, onClose }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toast, setToast] = useState(null); // { type: 'success' | 'error', message: string }
  const submitLockRef = useRef(false);

  useEffect(() => {
    if (initialService) {
      const matched = SERVICE_OPTIONS.find(
        (opt) => opt.toLowerCase() === initialService.toLowerCase()
      );
      if (matched) {
        setForm((prev) => ({ ...prev, service: matched }));
      }
    }
  }, [initialService]);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 5000);
    return () => clearTimeout(timer);
  }, [toast]);

  const validateField = (name, value, currentForm = form) => {
    switch (name) {
      case 'firstName':
        if (!value.trim()) return 'First name is required';
        if (value.trim().length > 80) return 'First name cannot exceed 80 characters';
        return '';
      case 'lastName':
        if (!value.trim()) return 'Last name is required';
        if (value.trim().length > 80) return 'Last name cannot exceed 80 characters';
        return '';
      case 'email':
        if (!value.trim()) return 'Email address is required';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())) {
          return 'Please enter a valid email address';
        }
        return '';
      case 'phoneNumber': {
        if (!value.trim()) return 'Contact number is required';
        const raw = value.trim();
        const combined = raw.startsWith('+')
          ? raw
          : `${currentForm.dialCode}${raw.replace(/[\s\-().]/g, '')}`;
        const parsed = parsePhoneNumberFromString(combined, currentForm.countryCode);
        if (!parsed || !parsed.isValid()) {
          return 'Please enter a valid contact number for the selected country';
        }
        return '';
      }
      case 'companyName':
        if (currentForm.inquiryType === 'Company/Business' && !value.trim()) {
          return 'Company name is required for Company/Business inquiries';
        }
        if (value.trim().length > 140) return 'Company name cannot exceed 140 characters';
        return '';
      case 'service':
        if (!value) return 'Please select a service';
        return '';
      case 'privacyConsent':
        if (!value) return 'You must agree to the privacy policy';
        return '';
      default:
        return '';
    }
  };

  const validateAll = () => {
    const newErrors = {};
    const fields = [
      'firstName',
      'lastName',
      'email',
      'phoneNumber',
      'companyName',
      'service',
      'privacyConsent',
    ];
    for (const field of fields) {
      const err = validateField(field, form[field], form);
      if (err) newErrors[field] = err;
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const nextValue = type === 'checkbox' ? checked : value;
    const updatedForm = { ...form, [name]: nextValue };

    if (name === 'inquiryType' && nextValue === 'Individual') {
      updatedForm.companyName = '';
      setErrors((prev) => ({ ...prev, companyName: '' }));
    }

    setForm(updatedForm);

    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: validateField(name, nextValue, updatedForm),
      }));
    }
  };

  const handleCountryChange = (e) => {
    const selected = COUNTRIES.find((c) => c.code === e.target.value);
    if (!selected) return;
    const updatedForm = {
      ...form,
      countryCode: selected.code,
      dialCode: selected.dialCode,
    };
    setForm(updatedForm);
    if (form.phoneNumber) {
      setErrors((prev) => ({
        ...prev,
        phoneNumber: validateField('phoneNumber', updatedForm.phoneNumber, updatedForm),
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitLockRef.current || isSubmitting) return;

    if (!validateAll()) {
      const msg = 'Please fix the highlighted fields before submitting.';
      setToast({
        type: 'error',
        message: msg,
      });
      sonnerToast.error(msg);
      return;
    }

    submitLockRef.current = true;
    setIsSubmitting(true);
    setToast(null);

    try {
      const response = await fetch(`${API_URL}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName: form.firstName.trim(),
          lastName: form.lastName.trim(),
          email: form.email.trim(),
          countryCode: form.countryCode,
          dialCode: form.dialCode,
          phoneNumber: form.phoneNumber.trim(),
          inquiryType: form.inquiryType,
          companyName: form.inquiryType === 'Company/Business' ? form.companyName.trim() : '',
          service: form.service,
          projectDetails: form.projectDetails.trim(),
          privacyConsent: form.privacyConsent,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        if (Array.isArray(data.errors)) {
          const serverErrors = {};
          for (const err of data.errors) {
            if (err.field && !serverErrors[err.field]) {
              serverErrors[err.field] = err.message;
            }
          }
          setErrors((prev) => ({ ...prev, ...serverErrors }));
        }
        throw new Error(data.message || 'Unable to submit your inquiry. Please try again.');
      }

      const successMsg = data.message || 'Thank you! Your inquiry has been received.';
      setForm(INITIAL_FORM);
      setErrors({});
      setToast({
        type: 'success',
        message: successMsg,
      });
      sonnerToast.success(successMsg);
    } catch (err) {
      const errMsg =
        err.message || 'Network error. Please check your connection and try again.';
      setToast({
        type: 'error',
        message: errMsg,
      });
      sonnerToast.error(errMsg);
    } finally {
      setIsSubmitting(false);
      submitLockRef.current = false;
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#02123B]/55 p-4 backdrop-blur-sm overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="inquiry-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 18 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative my-8 w-full max-w-2xl rounded-3xl bg-white p-6 sm:p-8 shadow-2xl border border-[#02123B]/[0.07] max-h-[90vh] overflow-y-auto"
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute right-5 top-5 rounded-full p-2 text-[#52607A] transition hover:bg-[#F2F7FF] hover:text-[#02123B] cursor-pointer"
              aria-label="Close project brief modal"
            >
              <X className="h-5 w-5" />
            </button>

            <span className="text-xs font-bold tracking-[0.18em] text-[#0060FF] uppercase">
              START A PROJECT
            </span>
            <h3
              id="inquiry-modal-title"
              className="mt-1.5 font-display text-2xl font-extrabold text-[#02123B]"
            >
              Tell Us About Your Vision
            </h3>
            <p className="mt-1.5 text-sm text-[#52607A]">
              Fill out the form below and our team will get back to you within 24 hours.
            </p>

            {toast && (
              <div
                role="alert"
                className={`mt-4 flex items-start gap-2.5 rounded-xl border px-4 py-3 text-sm ${
                  toast.type === 'success'
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                    : 'border-red-200 bg-red-50 text-red-700'
                }`}
              >
                {toast.type === 'success' ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                ) : (
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                )}
                <span>{toast.message}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
              {/* First Name & Last Name */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold tracking-wide text-[#02123B] uppercase">
                    First Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="firstName"
                    value={form.firstName}
                    onChange={handleChange}
                    className={`mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm text-[#02123B] outline-none transition ${
                      errors.firstName
                        ? 'border-red-400 focus:border-red-500'
                        : 'border-[#02123B]/15 focus:border-[#0060FF]'
                    }`}
                  />
                  {errors.firstName && (
                    <p className="mt-1 text-xs text-red-600">{errors.firstName}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold tracking-wide text-[#02123B] uppercase">
                    Last Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="lastName"
                    value={form.lastName}
                    onChange={handleChange}
                    className={`mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm text-[#02123B] outline-none transition ${
                      errors.lastName
                        ? 'border-red-400 focus:border-red-500'
                        : 'border-[#02123B]/15 focus:border-[#0060FF]'
                    }`}
                  />
                  {errors.lastName && (
                    <p className="mt-1 text-xs text-red-600">{errors.lastName}</p>
                  )}
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block text-xs font-semibold tracking-wide text-[#02123B] uppercase">
                  Email Address <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  className={`mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm text-[#02123B] outline-none transition ${
                    errors.email
                      ? 'border-red-400 focus:border-red-500'
                      : 'border-[#02123B]/15 focus:border-[#0060FF]'
                  }`}
                />
                {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
              </div>

              {/* Contact Number with Country Flag & Dialing Code */}
              <div>
                <label className="block text-xs font-semibold tracking-wide text-[#02123B] uppercase">
                  Contact Number <span className="text-red-500">*</span>
                </label>
                <div className="mt-1.5 flex gap-2">
                  <select
                    aria-label="Country dialing code"
                    value={form.countryCode}
                    onChange={handleCountryChange}
                    className="w-32 shrink-0 rounded-xl border border-[#02123B]/15 bg-[#F8FAFF] px-2.5 py-2.5 text-sm text-[#02123B] outline-none focus:border-[#0060FF]"
                  >
                    {COUNTRIES.map((c) => (
                      <option key={c.code} value={c.code}>
                        {c.flag} {c.dialCode} ({c.code})
                      </option>
                    ))}
                  </select>
                  <input
                    type="tel"
                    name="phoneNumber"
                    value={form.phoneNumber}
                    onChange={handleChange}
                    className={`w-full rounded-xl border px-3.5 py-2.5 text-sm text-[#02123B] outline-none transition ${
                      errors.phoneNumber
                        ? 'border-red-400 focus:border-red-500'
                        : 'border-[#02123B]/15 focus:border-[#0060FF]'
                    }`}
                  />
                </div>
                {errors.phoneNumber && (
                  <p className="mt-1 text-xs text-red-600">{errors.phoneNumber}</p>
                )}
              </div>

              {/* Inquiry Type */}
              <div>
                <label className="block text-xs font-semibold tracking-wide text-[#02123B] uppercase">
                  Inquiry Type <span className="text-red-500">*</span>
                </label>
                <div className="mt-1.5 grid grid-cols-2 gap-3">
                  {[
                    { value: 'Individual', label: 'Individual', Icon: User },
                    { value: 'Company/Business', label: 'Company / Business', Icon: Building2 },
                  ].map(({ value, label, Icon }) => {
                    const active = form.inquiryType === value;
                    return (
                      <button
                        key={value}
                        type="button"
                        onClick={() =>
                          handleChange({
                            target: { name: 'inquiryType', value, type: 'button' },
                          })
                        }
                        className={`flex items-center justify-center gap-2 rounded-xl border px-3.5 py-2.5 text-sm font-semibold transition cursor-pointer ${
                          active
                            ? 'border-[#0060FF] bg-[#0060FF]/8 text-[#0060FF]'
                            : 'border-[#02123B]/15 text-[#52607A] hover:border-[#02123B]/30'
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                        <span>{label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Conditional Company Name */}
              {form.inquiryType === 'Company/Business' && (
                <div>
                  <label className="block text-xs font-semibold tracking-wide text-[#02123B] uppercase">
                    Company Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="companyName"
                    value={form.companyName}
                    onChange={handleChange}
                    className={`mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm text-[#02123B] outline-none transition ${
                      errors.companyName
                        ? 'border-red-400 focus:border-red-500'
                        : 'border-[#02123B]/15 focus:border-[#0060FF]'
                    }`}
                  />
                  {errors.companyName && (
                    <p className="mt-1 text-xs text-red-600">{errors.companyName}</p>
                  )}
                </div>
              )}

              {/* Service Dropdown */}
              <div>
                <label className="block text-xs font-semibold tracking-wide text-[#02123B] uppercase">
                  Service Needed <span className="text-red-500">*</span>
                </label>
                <select
                  name="service"
                  value={form.service}
                  onChange={handleChange}
                  className={`mt-1.5 w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-[#02123B] outline-none transition ${
                    errors.service
                      ? 'border-red-400 focus:border-red-500'
                      : 'border-[#02123B]/15 focus:border-[#0060FF]'
                  }`}
                >
                  <option value="">Select a service...</option>
                  {SERVICE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
                {errors.service && (
                  <p className="mt-1 text-xs text-red-600">{errors.service}</p>
                )}
              </div>

              {/* Project Details */}
              <div>
                <label className="block text-xs font-semibold tracking-wide text-[#02123B] uppercase">
                  Project Details <span className="text-[#52607A] font-normal">(Optional)</span>
                </label>
                <textarea
                  name="projectDetails"
                  rows={3}
                  value={form.projectDetails}
                  onChange={handleChange}
                  className="mt-1.5 w-full rounded-xl border border-[#02123B]/15 px-3.5 py-2.5 text-sm text-[#02123B] outline-none transition focus:border-[#0060FF]"
                />
              </div>

              {/* Privacy Consent */}
              <div>
                <label className="flex items-start gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    name="privacyConsent"
                    checked={form.privacyConsent}
                    onChange={handleChange}
                    className="mt-0.5 h-4 w-4 rounded border-[#02123B]/30 text-[#0060FF] focus:ring-[#0060FF]"
                  />
                  <span className="text-xs text-[#52607A] leading-relaxed">
                    I agree to the processing of my personal data for this inquiry in accordance
                    with the Privacy Policy. <span className="text-red-500">*</span>
                  </span>
                </label>
                {errors.privacyConsent && (
                  <p className="mt-1 text-xs text-red-600">{errors.privacyConsent}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0060FF] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#0060FF]/25 transition hover:bg-[#004FD6] disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Sending Inquiry...</span>
                  </>
                ) : (
                  <>
                    <span>Submit Project Inquiry</span>
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
