import crypto from 'crypto';
import mongoose from 'mongoose';
import { validationResult } from 'express-validator';
import Contact from '../models/Contact.js';
import {
  sendAdminNotificationEmail,
  sendCustomerConfirmationEmail,
} from '../utils/emailService.js';

function generateReferenceId() {
  const timestampPart = Date.now().toString(36).toUpperCase().slice(-5);
  const randomPart = crypto.randomBytes(2).toString('hex').toUpperCase();
  return `VQX-${timestampPart}-${randomPart}`;
}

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

    const referenceId = generateReferenceId();
    const isDbConnected = mongoose.connection.readyState === 1;

    const contactData = {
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
      referenceId,
      adminEmailStatus: 'pending',
      customerEmailStatus: 'pending',
    };

    const contact = isDbConnected ? await Contact.create(contactData) : contactData;

    if (isDbConnected) {
      console.log(
        `[DB] Contact inquiry stored: ${contact._id} (${contact.referenceId} - ${contact.firstName} ${contact.lastName})`
      );
    } else {
      console.warn(`[DB] MongoDB not connected; proceeding with email delivery (${referenceId})`);
    }

    const [adminResult, customerResult] = await Promise.allSettled([
      sendAdminNotificationEmail(contact),
      sendCustomerConfirmationEmail(contact),
    ]);

    if (adminResult.status === 'fulfilled') {
      contact.adminEmailStatus = 'sent';
      contact.adminEmailError = '';
      console.log(`[Email] Admin notification sent (${contact.referenceId})`);
    } else {
      contact.adminEmailStatus = 'failed';
      contact.adminEmailError = adminResult.reason?.message || 'Unknown SMTP error';
      console.error(`[Email] Admin notification failed (${contact.referenceId}):`, contact.adminEmailError);
    }

    if (customerResult.status === 'fulfilled') {
      contact.customerEmailStatus = 'sent';
      contact.customerEmailError = '';
      console.log(`[Email] Customer confirmation sent (${contact.referenceId}) to ${contact.email}`);
    } else {
      contact.customerEmailStatus = 'failed';
      contact.customerEmailError = customerResult.reason?.message || 'Unknown SMTP error';
      console.error(`[Email] Customer confirmation failed (${contact.referenceId}):`, contact.customerEmailError);
    }

    if (isDbConnected) {
      await contact.save();
    }

    return res.status(201).json({
      success: true,
      message: 'Thank you! Your inquiry has been received by VORQIX.',
      data: {
        id: contact._id,
        referenceId: contact.referenceId,
        firstName: contact.firstName,
        lastName: contact.lastName,
        service: contact.service,
        adminEmailStatus: contact.adminEmailStatus,
        customerEmailStatus: contact.customerEmailStatus,
        createdAt: contact.createdAt,
      },
    });
  } catch (error) {
    return next(error);
  }
}
