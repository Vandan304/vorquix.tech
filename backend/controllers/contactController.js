import mongoose from 'mongoose';
import { validationResult } from 'express-validator';
import Contact from '../models/Contact.js';

export async function createContact(req, res, next) {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      const fieldErrors = {};
      for (const err of errors.array()) {
        if (err.path && !fieldErrors[err.path]) {
          fieldErrors[err.path] = err.msg;
        }
      }
      return res.status(400).json({
        success: false,
        message: 'Please correct the highlighted fields and try again.',
        errors: fieldErrors,
      });
    }

    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({
        success: false,
        message:
          'Database is currently unavailable. Please configure MONGODB_URI in backend/.env and try again.',
      });
    }

    const {
      firstName,
      lastName,
      email,
      inquiryType,
      companyName,
      service,
      projectBudget,
      projectDetails,
      privacyConsent,
    } = req.body;

    const contact = await Contact.create({
      firstName,
      lastName,
      email,
      phone: req.validatedPhone,
      inquiryType,
      companyName: inquiryType === 'Company/Business' ? companyName : '',
      service,
      projectBudget: projectBudget || '',
      projectDetails: projectDetails || '',
      privacyConsent: Boolean(privacyConsent),
    });

    console.log(
      `[DB] Contact inquiry stored: ${contact._id} (${contact.firstName} ${contact.lastName} - ${contact.service})`
    );

    return res.status(201).json({
      success: true,
      message: 'Thank you! Your inquiry has been received by VORQIX.',
      data: {
        id: contact._id,
        firstName: contact.firstName,
        lastName: contact.lastName,
        service: contact.service,
        createdAt: contact.createdAt,
      },
    });
  } catch (error) {
    return next(error);
  }
}
