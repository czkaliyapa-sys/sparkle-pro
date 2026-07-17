import Stripe from 'stripe';
import nodemailer from 'nodemailer';
import { receiptLineItems, answerSummary } from '@/lib/booking';
import { buildBookingEmail, BUSINESS } from '@/lib/emailTemplate';
import { buildBookingPdf } from '@/lib/bookingPdf';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, { apiVersion: '2023-10-16' });

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'mail.deegits.com',
  port: parseInt(process.env.SMTP_PORT || '587'),
  secure: false,
  auth: { user: process.env.SMTP_USER || 'conrad@deegits.com', pass: process.env.SMTP_PASS },
});

function safeParse(s, fallback) {
  try { return JSON.parse(s); } catch { return fallback; }
}

export async function POST(request) {
  const body = await request.text();
  const sig = request.headers.get('stripe-signature');

  let event;
  try {
    event = stripe.webhooks.constructEvent(body, sig, process.env.STRIPE_WEBHOOK_SECRET);
  } catch (err) {
    return Response.json({ error: `Webhook error: ${err.message}` }, { status: 400 });
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object;
    const m = session.metadata || {};
    const customerEmail = session.customer_email || session.customer_details?.email;
    const amount = (session.amount_total || 0) / 100;
    const ref = m.booking_number || session.id;

    const answers = safeParse(m.answers_json, {});
    const addonIds = safeParse(m.addons_json, []);
    const lineItems = receiptLineItems(m.service, answers, addonIds);
    // Fall back to a single total line if we couldn't reconstruct the itemisation.
    const items = lineItems.length ? lineItems : [{ label: m.service_label || 'Service', amount: amount }];
    const detailRows = answerSummary(m.service, answers, addonIds).map((line) => {
      const i = line.indexOf(':');
      return [line.slice(0, i), line.slice(i + 1).trim()];
    });

    const emailArgs = {
      kind: 'receipt',
      ref,
      serviceLabel: m.service_label || m.service || 'Cleaning Service',
      appointment: m.booked_period,
      customer: { name: m.customer_name, email: customerEmail, phone: m.customer_phone, address: m.customer_address, notes: m.more_info },
      lineItems: items,
      detailRows,
      total: amount,
    };
    const html = buildBookingEmail(emailArgs);

    let attachments = [];
    try {
      attachments = [{ filename: `Receipt_${ref}.pdf`, content: await buildBookingPdf(emailArgs), contentType: 'application/pdf' }];
    } catch (err) {
      console.error('Receipt PDF generation failed (sending without attachment):', err);
    }

    try {
      if (customerEmail) {
        await transporter.sendMail({
          from: `"${BUSINESS.name}" <${process.env.SMTP_USER}>`,
          to: customerEmail,
          subject: `Booking Confirmed — ${ref} | ${BUSINESS.name}`,
          html, attachments,
          text: `Booking ${ref} confirmed. Service: ${m.service_label}. Appointment: ${m.booked_period}. Total paid: £${amount.toFixed(2)}.`,
        });
      }
      await transporter.sendMail({
        from: `"Sparkle Pro Booking System" <${process.env.SMTP_USER}>`,
        to: BUSINESS.email,
        replyTo: customerEmail || undefined,
        subject: `NEW BOOKING ${ref} — ${m.service_label || 'Service'} — £${amount.toFixed(2)}`,
        html, attachments,
        text: `New booking ${ref}. Customer: ${m.customer_name} (${customerEmail}). Service: ${m.service_label}. Appointment: ${m.booked_period}. Total: £${amount.toFixed(2)}.`,
      });
    } catch (err) {
      console.error('Webhook email error:', err);
    }
  }

  return Response.json({ received: true });
}
