import nodemailer from 'nodemailer';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const LOGO_PATH = path.resolve(
  __dirname,
  '../../frontend/src/assets/brand/vorqix-logo-horizontal.png'
);

const VORQUIX_SERVICES = [
  { name: 'Website Development', desc: 'High-converting, responsive web platforms' },
  { name: 'E-commerce Development', desc: 'Scalable online stores & checkout flows' },
  { name: 'Custom Software Development', desc: 'Tailored web apps, APIs & cloud systems' },
  { name: 'UI/UX Design', desc: 'Intuitive interfaces & design systems' },
  { name: 'Digital Marketing & SEO', desc: 'Data-driven growth & search visibility' },
  { name: 'Branding & Graphic Design', desc: 'Memorable visual identities' },
];

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function createTransporter() {
  const user = process.env.EMAIL_USER;
  const pass = process.env.EMAIL_PASS;

  if (!user || !pass) {
    throw new Error('EMAIL_USER or EMAIL_PASS is not configured in backend/.env');
  }

  return nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 465,
    secure: true,
    auth: {
      user,
      pass,
    },
  });
}

function getLogoAttachment() {
  if (fs.existsSync(LOGO_PATH)) {
    return [
      {
        filename: 'vorqix-logo.png',
        path: LOGO_PATH,
        cid: 'vorqix-logo',
      },
    ];
  }
  return [];
}

function buildAwsStyleLayout({ title, subtitle, referenceId, badgeText, bodyHtml, footerNote }) {
  const hasLogo = fs.existsSync(LOGO_PATH);
  const logoHtml = hasLogo
    ? `<img src="cid:vorqix-logo" alt="VORQUIX" width="140" style="display:block;height:auto;border:0;outline:none;" />`
    : `<span style="font-size:20px;font-weight:800;letter-spacing:0.06em;color:#02123B;">VORQUIX</span>`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(title)}</title>
</head>
<body style="margin:0;padding:0;background-color:#F2F4F8;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#0F172A;-webkit-font-smoothing:antialiased;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#F2F4F8;padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellspacing="0" cellpadding="0" border="0" style="max-width:600px;width:100%;background-color:#FFFFFF;border:1px solid #D5DBDB;border-radius:8px;overflow:hidden;box-shadow:0 2px 8px rgba(2,18,59,0.06);">
          <!-- Top Navy & Electric Blue Accent -->
          <tr>
            <td style="height:4px;background:linear-gradient(90deg,#02123B 0%,#1D4ED8 100%);font-size:0;line-height:0;">&nbsp;</td>
          </tr>
          <!-- Header -->
          <tr>
            <td style="padding:24px 32px;border-bottom:1px solid #EAEDED;background-color:#FFFFFF;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                <tr>
                  <td align="left" valign="middle">
                    ${logoHtml}
                  </td>
                  <td align="right" valign="middle">
                    <span style="display:inline-block;padding:4px 10px;background-color:#EFF6FF;border:1px solid #BFDBFE;border-radius:4px;font-size:11px;font-weight:700;color:#1D4ED8;letter-spacing:0.04em;text-transform:uppercase;">
                      ${escapeHtml(badgeText)}
                    </span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <!-- Title Banner -->
          <tr>
            <td style="padding:24px 32px 16px 32px;background-color:#FAFBFC;border-bottom:1px solid #EAEDED;">
              <h1 style="margin:0 0 6px 0;font-size:20px;line-height:28px;font-weight:700;color:#02123B;">
                ${escapeHtml(title)}
              </h1>
              <p style="margin:0;font-size:14px;line-height:20px;color:#475569;">
                ${escapeHtml(subtitle)}
              </p>
              <div style="margin-top:12px;font-size:12px;color:#64748B;">
                Reference ID: <strong style="color:#02123B;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;">${escapeHtml(referenceId)}</strong>
              </div>
            </td>
          </tr>
          <!-- Body -->
          <tr>
            <td style="padding:24px 32px;">
              ${bodyHtml}
            </td>
          </tr>
          <!-- Footer -->
          <tr>
            <td style="padding:20px 32px;background-color:#F8FAFC;border-top:1px solid #EAEDED;font-size:12px;line-height:18px;color:#64748B;">
              <p style="margin:0 0 6px 0;">${escapeHtml(footerNote)}</p>
              <p style="margin:0;color:#94A3B8;">
                &copy; ${new Date().getFullYear()} VORQUIX. All rights reserved.
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function buildKeyValueTable(rows) {
  const rowsHtml = rows
    .map(
      ([label, value]) => `
      <tr>
        <td style="padding:10px 14px;border-bottom:1px solid #EAEDED;width:36%;font-size:13px;font-weight:600;color:#475569;background-color:#FAFBFC;vertical-align:top;">
          ${escapeHtml(label)}
        </td>
        <td style="padding:10px 14px;border-bottom:1px solid #EAEDED;font-size:13px;color:#0F172A;vertical-align:top;word-break:break-word;">
          ${value}
        </td>
      </tr>`
    )
    .join('');

  return `
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="border:1px solid #D5DBDB;border-radius:6px;overflow:hidden;border-collapse:separate;border-spacing:0;">
      ${rowsHtml}
    </table>`;
}

export async function sendAdminNotificationEmail(contact) {
  const adminEmail = process.env.ADMIN_EMAIL || process.env.EMAIL_USER;
  if (!adminEmail) {
    throw new Error('ADMIN_EMAIL is not configured in backend/.env');
  }

  const transporter = createTransporter();
  const fullName = `${contact.firstName} ${contact.lastName}`.trim();
  const phoneDisplay = contact.phone?.e164
    ? `${contact.phone.e164} (${contact.phone.countryCode})`
    : 'N/A';

  const rows = [
    ['Reference ID', `<strong>${escapeHtml(contact.referenceId)}</strong>`],
    ['Full Name', escapeHtml(fullName)],
    [
      'Email Address',
      `<a href="mailto:${escapeHtml(contact.email)}" style="color:#1D4ED8;text-decoration:none;">${escapeHtml(contact.email)}</a>`,
    ],
    ['Contact Number', escapeHtml(phoneDisplay)],
    ['Inquiry Type', escapeHtml(contact.inquiryType)],
  ];

  if (contact.inquiryType === 'Company/Business' && contact.companyName) {
    rows.push(['Company / Business', escapeHtml(contact.companyName)]);
  }

  rows.push(['Regarding Service', `<strong>${escapeHtml(contact.service)}</strong>`]);
  rows.push([
    'Project Details',
    contact.projectDetails
      ? escapeHtml(contact.projectDetails).replace(/\n/g, '<br/>')
      : '<span style="color:#94A3B8;">No additional details provided</span>',
  ]);
  rows.push(['Privacy Consent', contact.privacyConsent ? 'Accepted' : 'Not Accepted']);
  rows.push(['Submitted At', new Date(contact.createdAt || Date.now()).toUTCString()]);

  const bodyHtml = `
    <p style="margin:0 0 16px 0;font-size:14px;line-height:22px;color:#334155;">
      A new project inquiry has been submitted via the VORQUIX Contact page. Review the details below:
    </p>
    ${buildKeyValueTable(rows)}
  `;

  const html = buildAwsStyleLayout({
    title: `New Inquiry: ${contact.service}`,
    subtitle: `Submitted by ${fullName} (${contact.inquiryType})`,
    referenceId: contact.referenceId,
    badgeText: 'Admin Notification',
    bodyHtml,
    footerNote: 'This is an automated notification from the VORQUIX Contact API.',
  });

  await transporter.sendMail({
    from: `"VORQUIX Notifications" <${process.env.EMAIL_USER}>`,
    to: adminEmail,
    replyTo: contact.email,
    subject: `[VORQUIX Inquiry ${contact.referenceId}] ${contact.service} - ${fullName}`,
    html,
    attachments: getLogoAttachment(),
  });
}

export async function sendCustomerConfirmationEmail(contact) {
  const transporter = createTransporter();
  const fullName = `${contact.firstName} ${contact.lastName}`.trim();

  const summaryRows = [
    ['Reference ID', `<strong>${escapeHtml(contact.referenceId)}</strong>`],
    ['Selected Service', `<strong>${escapeHtml(contact.service)}</strong>`],
    ['Inquiry Type', escapeHtml(contact.inquiryType)],
  ];

  if (contact.inquiryType === 'Company/Business' && contact.companyName) {
    summaryRows.push(['Company / Business', escapeHtml(contact.companyName)]);
  }

  if (contact.projectDetails) {
    summaryRows.push([
      'Your Message',
      escapeHtml(contact.projectDetails).replace(/\n/g, '<br/>'),
    ]);
  }

  const servicesHtml = VORQUIX_SERVICES.map(
    (s) => `
      <tr>
        <td style="padding:6px 0;font-size:13px;line-height:18px;color:#0F172A;">
          <strong style="color:#02123B;">${escapeHtml(s.name)}</strong>
          <span style="color:#64748B;"> &mdash; ${escapeHtml(s.desc)}</span>
        </td>
      </tr>`
  ).join('');

  const bodyHtml = `
    <p style="margin:0 0 14px 0;font-size:15px;line-height:22px;color:#0F172A;">
      Hello <strong>${escapeHtml(contact.firstName)}</strong>,
    </p>
    <p style="margin:0 0 18px 0;font-size:14px;line-height:22px;color:#334155;">
      Thank you for reaching out to <strong>VORQUIX</strong>. We have received your inquiry and our team will review your requirements and get back to you within 24 business hours.
    </p>
    <h2 style="margin:0 0 10px 0;font-size:13px;font-weight:700;text-transform:uppercase;letter-spacing:0.05em;color:#475569;">
      Inquiry Summary
    </h2>
    ${buildKeyValueTable(summaryRows)}
    <div style="margin-top:24px;padding:16px 18px;background-color:#F8FAFC;border:1px solid #E2E8F0;border-radius:6px;">
      <h3 style="margin:0 0 8px 0;font-size:13px;font-weight:700;text-transform:uppercase;letter-spacing:0.05em;color:#02123B;">
        What We Do at VORQUIX
      </h3>
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
        ${servicesHtml}
      </table>
    </div>
    <p style="margin:20px 0 0 0;font-size:14px;line-height:22px;color:#334155;">
      Best regards,<br />
      <strong style="color:#02123B;">The VORQUIX Team</strong>
    </p>
  `;

  const html = buildAwsStyleLayout({
    title: 'We Received Your Inquiry',
    subtitle: `Thank you for contacting VORQUIX, ${fullName}.`,
    referenceId: contact.referenceId,
    badgeText: 'Confirmation',
    bodyHtml,
    footerNote: `If you need to add anything to your inquiry, reply to this email and include your Reference ID (${contact.referenceId}).`,
  });

  await transporter.sendMail({
    from: `"VORQUIX" <${process.env.EMAIL_USER}>`,
    to: contact.email,
    subject: `Thank you for contacting VORQUIX [${contact.referenceId}]`,
    html,
    attachments: getLogoAttachment(),
  });
}
