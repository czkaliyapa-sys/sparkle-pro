import Stripe from 'stripe';
import {
  SERVICES, ADDONS, SLOT_START_HOURS, RESERVATION_MINUTES,
  calcTotal, normalizeDuration, blocksForHours, availableStartHours,
  occupiedHoursFor, answerSummary, formatRange,
} from '@/lib/booking';
import { getOccupiedByDate } from '@/lib/stripeBookings';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, { apiVersion: '2023-10-16' });

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

function bookingRef() {
  let s = '';
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const bytes = new Uint8Array(8);
  globalThis.crypto.getRandomValues(bytes);
  for (const b of bytes) s += chars[b % chars.length];
  return `BK-${s}`;
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { service, answers = {}, addonIds = [], durationHours, customer = {}, slot = {}, notes = '' } = body;

    // ── Validate service & customer ──────────────────────────────
    const svc = SERVICES[service];
    if (!svc) return Response.json({ error: 'Unknown service selected.' }, { status: 400 });
    if (svc.mode !== 'pay') return Response.json({ error: 'This service is quote-based — please request a quote instead.' }, { status: 400 });
    const { name, email, phone, address } = customer;
    if (!name || !email || !phone || !address) {
      return Response.json({ error: 'Name, email, phone and address are all required.' }, { status: 400 });
    }

    // ── Recompute price server-side (never trust the client) ─────
    const validAddons = (Array.isArray(addonIds) ? addonIds : []).filter((a) => (ADDONS[service] || []).some((x) => x.id === a));
    const total = calcTotal(service, answers, validAddons);
    if (!total || total <= 0) {
      return Response.json({ error: 'Invalid total. Please complete your service selections.' }, { status: 400 });
    }

    // ── Duration in whole 2-hour blocks ──────────────────────────
    const duration = normalizeDuration(durationHours);
    const blocks = blocksForHours(duration);

    // ── Validate the chosen slot ─────────────────────────────────
    const { date, startHour } = slot;
    const start = parseInt(startHour, 10);
    if (!DATE_RE.test(date || '') || !SLOT_START_HOURS.includes(start)) {
      return Response.json({ error: 'Please choose a valid date and start time.' }, { status: 400 });
    }
    const todayStr = new Date().toISOString().slice(0, 10);
    if (date < todayStr) return Response.json({ error: 'The selected date is in the past.' }, { status: 400 });

    // ── Collision check (every needed block must be free) ────────
    const nowSec = Math.floor(Date.now() / 1000);
    const occupied = await getOccupiedByDate(nowSec);
    if (!availableStartHours(duration, occupied[date] || []).includes(start)) {
      return Response.json(
        { error: 'Sorry, that time has just been taken or no longer fits your booking length. Please pick another slot.', code: 'SLOT_TAKEN' },
        { status: 409 },
      );
    }

    const ref = bookingRef();
    const timeRange = formatRange(start, duration);
    const apptLabel = `${date} · ${timeRange}`;
    const summaryLines = answerSummary(service, answers, validAddons);
    const descParts = [`Ref ${ref}`, timeRange, ...summaryLines];

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      mode: 'payment',
      customer_email: email,
      client_reference_id: ref,
      payment_intent_data: { receipt_email: email },
      expires_at: nowSec + RESERVATION_MINUTES * 60,
      line_items: [{
        price_data: {
          currency: 'gbp',
          product_data: {
            name: `Sparkle Pro — ${svc.label}`,
            description: descParts.join(' | ').slice(0, 480),
          },
          unit_amount: total * 100,
        },
        quantity: 1,
      }],
      metadata: {
        booking_number: ref,
        service,
        service_label: svc.label,
        answers_summary: summaryLines.join(' | ').slice(0, 480),
        answers_json: JSON.stringify(answers).slice(0, 480),
        addons_json: JSON.stringify(validAddons).slice(0, 480),
        addons: validAddons.join(', '),
        more_info: String(notes || '').slice(0, 480),
        slot_date: date,
        slot_start: String(start),
        slot_blocks: String(blocks),
        slot_duration_hours: String(duration),
        time_range: timeRange,
        booked_period: apptLabel,
        customer_name: String(name).slice(0, 200),
        customer_phone: String(phone).slice(0, 60),
        customer_address: String(address).slice(0, 300),
        total_amount: String(total),
        occupied_hours: occupiedHoursFor(start, duration).join(','),
      },
      success_url: `${process.env.NEXT_PUBLIC_SITE_URL}/booking?status=success&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXT_PUBLIC_SITE_URL}/booking?status=cancelled`,
    });

    return Response.json({ success: true, url: session.url, sessionId: session.id, ref });
  } catch (error) {
    console.error('Stripe checkout error:', error);
    return Response.json({ error: error.message || 'Could not start checkout.' }, { status: 500 });
  }
}
