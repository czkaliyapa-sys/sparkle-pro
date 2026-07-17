import Stripe from 'stripe';
import { SLOT_HOURS } from '@/lib/booking';

// Server-only helper: reads existing bookings out of Stripe Checkout Sessions.
// A 2-hour block is "taken" when its session is paid (status 'complete') or still
// an open, unexpired reservation. Abandoned/expired sessions free blocks again.

let _stripe;
function stripe() {
  if (!_stripe) _stripe = new Stripe(process.env.STRIPE_SECRET_KEY, { apiVersion: '2023-10-16' });
  return _stripe;
}

function occupies(session, nowSec) {
  if (session.status === 'complete') return true;
  if (session.status === 'open' && session.expires_at && session.expires_at > nowSec) return true;
  return false;
}

// Returns { 'YYYY-MM-DD': [8, 10, ...] } — the occupied block-start hours per date.
export async function getOccupiedByDate(nowSec) {
  const result = {};
  const createdGte = nowSec - 180 * 24 * 60 * 60; // look back 6 months
  let startingAfter;
  for (let page = 0; page < 10; page++) {
    const res = await stripe().checkout.sessions.list({
      limit: 100,
      created: { gte: createdGte },
      ...(startingAfter ? { starting_after: startingAfter } : {}),
    });
    for (const s of res.data) {
      const m = s.metadata || {};
      if (!m.slot_date || m.slot_start === undefined) continue;
      if (!occupies(s, nowSec)) continue;
      const start = parseInt(m.slot_start, 10);
      const blocks = Math.max(1, parseInt(m.slot_blocks || '1', 10));
      const hours = [];
      for (let i = 0; i < blocks; i++) hours.push(start + i * SLOT_HOURS);
      result[m.slot_date] = [...new Set([...(result[m.slot_date] || []), ...hours])].sort((a, b) => a - b);
    }
    if (!res.has_more) break;
    startingAfter = res.data[res.data.length - 1]?.id;
  }
  return result;
}
