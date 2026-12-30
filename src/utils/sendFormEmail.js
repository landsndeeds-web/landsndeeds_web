import { siteConfig } from '../config/siteConfig';

/**
 * Generates a branded HTML email template using Lands N Deeds colors
 * (Navy #0D1B2A / #1A335E, Gold #D4AF37 / #F3DA90, Cream #FAF8F2).
 */
export const buildBrandedEmailHtml = (subject, payload) => {
  const rows = Object.entries(payload)
    .map(
      ([key, value]) => `
        <tr>
          <td style="padding:10px 14px;border-bottom:1px solid #e2e8f0;font-weight:700;color:#1A335E;width:38%;background:#FAF8F2;font-size:13px;">
            ${key}
          </td>
          <td style="padding:10px 14px;border-bottom:1px solid #e2e8f0;color:#0D1B2A;font-size:13px;">
            ${String(value ?? '—')}
          </td>
        </tr>
      `
    )
    .join('');

  return `
    <div style="font-family:'Plus Jakarta Sans',Arial,sans-serif;max-width:640px;margin:0 auto;background:#ffffff;border:1px solid #e2e8f0;border-radius:16px;overflow:hidden;">
      <div style="background:linear-gradient(135deg,#0D1B2A,#1A335E);padding:24px 28px;border-bottom:3px solid #D4AF37;">
        <p style="margin:0;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#F3DA90;font-weight:700;">
          Lands N Deeds • Notification
        </p>
        <h2 style="margin:6px 0 0;font-size:20px;color:#ffffff;font-weight:800;">
          ${subject}
        </h2>
      </div>
      <div style="padding:24px 28px;">
        <table style="width:100%;border-collapse:collapse;border:1px solid #e2e8f0;border-radius:10px;overflow:hidden;">
          ${rows}
        </table>
      </div>
      <div style="background:#0D1B2A;padding:14px 28px;text-align:center;color:#cbd5e1;font-size:11px;">
        Lands N Deeds • 42, West Club Road, Race Course, Coimbatore - 641018
      </div>
    </div>
  `;
};

/**
 * Sends form submission data to siteConfig.recipientEmail via FormSubmit.
 * Note: The first submission to a new recipientEmail triggers a one-time
 * confirmation email from FormSubmit to activate that address.
 */
export const sendFormEmail = async (subject, payload) => {
  const response = await fetch(`https://formsubmit.co/ajax/${siteConfig.recipientEmail}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      _subject: subject,
      _template: 'box',
      _captcha: 'false',
      _autoresponse: 'Thank you for contacting Lands N Deeds. We have received your submission and our team will reach out within 24 hours.',
      ...payload,
    }),
  });

  if (!response.ok) {
    throw new Error('Failed to send email. Please try again.');
  }

  return response.json();
};
