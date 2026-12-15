import { body } from 'express-validator';
import { parsePhoneNumberFromString } from 'libphonenumber-js';
import { INQUIRY_TYPES, SERVICE_OPTIONS } from '../models/Contact.js';

const stripTags = (value = '') => String(value).replace(/<[^>]*>/g, '').trim();

export const contactValidationRules = [
  body('firstName')
    .customSanitizer(stripTags)
    .notEmpty()
    .withMessage('First name is required')
    .isLength({ min: 1, max: 80 })
    .withMessage('First name must be between 1 and 80 characters'),

  body('lastName')
    .customSanitizer(stripTags)
    .notEmpty()
    .withMessage('Last name is required')
    .isLength({ min: 1, max: 80 })
    .withMessage('Last name must be between 1 and 80 characters'),

  body('email')
    .trim()
    .notEmpty()
    .withMessage('Email address is required')
    .isEmail()
    .withMessage('Please enter a valid email address')
    .normalizeEmail()
    .isLength({ max: 160 })
    .withMessage('Email cannot exceed 160 characters'),

  body('countryCode')
    .trim()
    .toUpperCase()
    .notEmpty()
    .withMessage('Country code is required')
    .isLength({ min: 2, max: 3 })
    .withMessage('Invalid country code'),

  body('dialCode')
    .trim()
    .notEmpty()
    .withMessage('Dialing code is required')
    .matches(/^\+\d{1,5}$/)
    .withMessage('Invalid dialing code format'),

  body('phoneNumber')
    .trim()
    .notEmpty()
    .withMessage('Contact number is required')
    .custom((value, { req }) => {
      const countryCode = String(req.body.countryCode || 'IN').toUpperCase();
      const dialCode = String(req.body.dialCode || '+91').trim();
      const raw = String(value).trim();
      const combined = raw.startsWith('+') ? raw : `${dialCode}${raw.replace(/[\s\-().]/g, '')}`;
      const parsed = parsePhoneNumberFromString(combined, countryCode);

      if (!parsed || !parsed.isValid()) {
        throw new Error('Please enter a valid contact number for the selected country');
      }

      req.validatedPhone = {
        countryCode: parsed.country || countryCode,
        dialCode: `+${parsed.countryCallingCode}`,
        nationalNumber: parsed.nationalNumber,
        e164: parsed.number,
      };
      return true;
    }),

  body('inquiryType')
    .trim()
    .notEmpty()
    .withMessage('Inquiry type is required')
    .isIn(INQUIRY_TYPES)
    .withMessage('Inquiry type must be Individual or Company/Business'),

  body('companyName')
    .customSanitizer(stripTags)
    .custom((value, { req }) => {
      if (req.body.inquiryType === 'Company/Business') {
        if (!value || value.trim().length === 0) {
          throw new Error('Company name is required for Company/Business inquiries');
        }
        if (value.trim().length > 140) {
          throw new Error('Company name cannot exceed 140 characters');
        }
      }
      return true;
    }),

  body('service')
    .trim()
    .notEmpty()
    .withMessage('Please select a service')
    .isIn(SERVICE_OPTIONS)
    .withMessage('Please select a valid service option'),

  body('projectBudget')
    .optional({ values: 'falsy' })
    .customSanitizer(stripTags)
    .isLength({ max: 80 })
    .withMessage('Project budget cannot exceed 80 characters'),

  body('projectDetails')
    .optional({ values: 'falsy' })
    .customSanitizer(stripTags)
    .isLength({ max: 3000 })
    .withMessage('Project details cannot exceed 3000 characters'),

  body('privacyConsent')
    .custom((value) => {
      if (value !== true && value !== 'true') {
        throw new Error('You must agree to the privacy policy before submitting');
      }
      return true;
    }),
];
