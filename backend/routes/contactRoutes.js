import express from 'express';
import rateLimit from 'express-rate-limit';
import { createContact } from '../controllers/contactController.js';
import { contactValidationRules } from '../utils/validators.js';

const router = express.Router();

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 15,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many inquiries submitted from this IP. Please wait 15 minutes and try again.',
  },
});

router.post('/', contactLimiter, contactValidationRules, createContact);

export default router;
