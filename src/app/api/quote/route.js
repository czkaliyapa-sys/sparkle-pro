import nodemailer from 'nodemailer';
import { SERVICES, answerSummary, formatRange, normalizeDuration } from '@/lib/booking';
import { buildBookingEmail, BUSINESS } from '@/lib/emailTemplate';
import { buildBookingPdf } from '@/lib/bookingPdf';

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'mail.deegits.com',
  port: parseInt(process.env.SMTP_PORT || '587'),
  secure: false,
  auth: { user: process.env.SMTP_USER || 'conrad@deegits.com', pass: process.env.SMTP_PASS },
});

function quoteRef() {
  let s = '';
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const bytes = new Uint8Array(6);
  globalThis.crypto.getRandomValues(bytes);
  for (const b of bytes) s += chars[b % chars.length];
  return `QR-${s}`;
}

export async function POST(request) {
  try {
    const { service, answers = {}, addonIds = [], durationHours, customer = {}, notes = '', slot = {} } = await request.json();
    const svc = SERVICES[service];
    if (!svc || svc.mode !== 'quote') {
      return Response.json({ error: 'This service is not a quote-based service.' }, { status: 400 });
    }
    const { name, email, phone, address } = customer;
    if (!name || !email || !phone || !address) {
      return Response.json({ error: 'Name, email, phone and address are all required.' }, { status: 400 });
    }

    const ref = quoteRef();
    const appointment = slot?.date && slot?.startHour !== undefined
      ? `${slot.date} · ${formatRange(parseInt(slot.startHour, 10), normalizeDuration(durationHours))}`
      : 'No preference given';
    const detailRows = answerSummary(service, answers, addonIds).map((line) => {
      const i = line.indexOf(':');
      return [line.slice(0, i), line.slice(i + 1).trim()];
    });

    const emailArgs = {
      kind: 'quote',
      ref,
      serviceLabel: svc.label,
      appointment,
      customer: { name, email, phone, address, notes },
      detailRows,
    };
    const html = buildBookingEmail(emailArgs);

    let attachments = [];
    try {
      attachments = [{ filename: `Quote_${ref}.pdf`, content: await buildBookingPdf(emailArgs), contentType: 'application/pdf' }];
    } catch (err) {
      console.error('Quote PDF generation failed (sending without attachment):', err);
    }

    await transporter.sendMail({
      from: `"Sparkle Pro Quotes" <${process.env.SMTP_USER}>`,
      to: BUSINESS.email,
      replyTo: email,
      subject: `Quote Request ${ref} — ${svc.label} — ${name}`,
      html, attachments,
      text: `Quote request ${ref} for ${svc.label} from ${name} (${email}, ${phone}). Preferred: ${appointment}.`,
    });
    await transporter.sendMail({
      from: `"${BUSINESS.name}" <${process.env.SMTP_USER}>`,
      to: email,
      subject: `We received your quote request — ${ref} | Sparkle Pro`,
      html, attachments,
      text: `Thank you ${name}. We received your quote request ${ref} for ${svc.label} and will confirm a price shortly.`,
    });

    return Response.json({ success: true, ref });
  } catch (error) {
    console.error('Quote request error:', error);
    return Response.json({ error: error.message || 'Could not send your request.' }, { status: 500 });
  }
}
