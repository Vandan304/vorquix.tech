import mongoose from 'mongoose';

export const INQUIRY_TYPES = ['Individual', 'Company/Business'];

export const SERVICE_OPTIONS = [
  'Website Development',
  'E-commerce Development',
  'Social Media Marketing',
  'Digital Marketing',
  'SEO',
  'Custom Software Development',
  'UI/UX Design',
  'Branding & Graphic Design',
  'Branding and Graphic Design',
  'Other Services',
];

const contactSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: [true, 'First name is required'],
      trim: true,
      minlength: [2, 'First name must be at least 2 characters'],
      maxlength: [80, 'First name cannot exceed 80 characters'],
    },
    lastName: {
      type: String,
      required: [true, 'Last name is required'],
      trim: true,
      minlength: [2, 'Last name must be at least 2 characters'],
      maxlength: [80, 'Last name cannot exceed 80 characters'],
    },
    email: {
      type: String,
      required: [true, 'Email address is required'],
      trim: true,
      lowercase: true,
      maxlength: [160, 'Email cannot exceed 160 characters'],
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Please provide a valid email address'],
    },
    phone: {
      countryCode: {
        type: String,
        required: true,
        trim: true,
        uppercase: true,
        maxlength: 4,
      },
      dialCode: {
        type: String,
        required: true,
        trim: true,
        maxlength: 8,
      },
      nationalNumber: {
        type: String,
        required: true,
        trim: true,
        maxlength: 25,
      },
      e164: {
        type: String,
        required: true,
        trim: true,
        maxlength: 25,
      },
    },
    inquiryType: {
      type: String,
      required: [true, 'Inquiry type is required'],
      enum: {
        values: INQUIRY_TYPES,
        message: 'Inquiry type must be Individual or Company/Business',
      },
    },
    companyName: {
      type: String,
      trim: true,
      maxlength: [140, 'Company name cannot exceed 140 characters'],
      default: '',
      validate: {
        validator: function (value) {
          if (this.inquiryType === 'Company/Business') {
            return Boolean(value && value.trim().length > 0);
          }
          return true;
        },
        message: 'Company name is required for Company/Business inquiries',
      },
    },
    service: {
      type: String,
      required: [true, 'Please select a service'],
      enum: {
        values: SERVICE_OPTIONS,
        message: 'Selected service is not valid',
      },
    },
    projectBudget: {
      type: String,
      trim: true,
      maxlength: [80, 'Project budget cannot exceed 80 characters'],
      default: '',
    },
    projectDetails: {
      type: String,
      trim: true,
      maxlength: [3000, 'Project details cannot exceed 3000 characters'],
      default: '',
    },
    privacyConsent: {
      type: Boolean,
      required: [true, 'Privacy consent is required'],
      validate: {
        validator: (val) => val === true,
        message: 'You must accept the privacy policy to submit an inquiry',
      },
    },
    source: {
      type: String,
      default: 'website-contact-page',
      trim: true,
    },
    referenceId: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    adminEmailStatus: {
      type: String,
      enum: ['pending', 'sent', 'failed'],
      default: 'pending',
    },
    customerEmailStatus: {
      type: String,
      enum: ['pending', 'sent', 'failed'],
      default: 'pending',
    },
    adminEmailError: {
      type: String,
      default: '',
      trim: true,
    },
    customerEmailError: {
      type: String,
      default: '',
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

contactSchema.index({ createdAt: -1 });
contactSchema.index({ email: 1 });

const Contact = mongoose.model('Contact', contactSchema);

export default Contact;
