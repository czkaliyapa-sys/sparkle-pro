// Shared booking configuration — single source of truth for the booking flow.
// Imported by the client UI AND the server (checkout/availability) so prices and
// durations are always recomputed/validated server-side (customers can't tamper).
//
// PRICING follows the "Our Services & Pricing" sheet (anchors: Airbnb from £25/room,
// Office from £40, add-ons £20, Oven Deep Clean £30). Per-unit rates build on those
// anchors and live here so they're easy to adjust.
//
// SCHEDULING uses a 2-hour base grid (08:00–20:00 = six blocks). Every booking has a
// duration in whole 2-hour blocks (default/min one block = 2h), auto-estimated from
// the answers and adjustable by the customer. A booking occupies that many consecutive
// blocks; the calendar only offers start times where enough consecutive blocks are free.

export const ADDON_PRICE = 20;       // standard add-on (£20)
export const OVEN_DEEP_PRICE = 30;   // Oven Deep Clean (£30)

// ── 2-hour grid ──────────────────────────────────────────────
export const SLOT_HOURS = 2;
export const DAY_START_HOUR = 8;
export const DAY_END_HOUR = 20;
export const SLOT_START_HOURS = [8, 10, 12, 14, 16, 18]; // valid block start hours
export const MAX_DURATION_HOURS = 12; // a single booking may span at most the full day
export const RESERVATION_MINUTES = 31; // soft hold while the customer pays

// mode: 'pay' = priced from the sheet, pays online · 'quote' = no fixed price in the
// sheet, sends a quote request instead of taking payment.
export const SERVICES = {
  standard: {
    label: 'Standard Home Cleaning', icon: 'fas fa-home', rateLabel: 'Customised · quote',
    mode: 'quote',
    blurb: 'Dusting, mopping, vacuuming, kitchen & bathroom surfaces, and full bedroom care — customised to your property. We confirm an accurate price by quote.',
    questions: [
      { id: 'bedrooms', label: 'Bedrooms', type: 'number', min: 0, default: 2 },
      { id: 'bathrooms', label: 'Bathrooms', type: 'number', min: 0, default: 1 },
      { id: 'toilets', label: 'Separate toilets', type: 'number', min: 0, default: 0 },
      { id: 'living', label: 'Living rooms', type: 'number', min: 0, default: 1 },
      { id: 'extra', label: 'Additional rooms (office, conservatory, utility…)', type: 'number', min: 0, default: 0 },
    ],
    price: () => null,
    estHours: (a) => 2 + n(a.bedrooms) * 0.5 + n(a.bathrooms) * 0.5,
  },

  airbnb: {
    label: 'Airbnb / BnB Cleaning', icon: 'fas fa-bed', rateLabel: 'From £25 / room',
    mode: 'pay',
    blurb: 'Fast, reliable turnaround cleaning between guest stays. Priced at £25 per bedroom; bathrooms and condition are noted and confirmed with you.',
    questions: [
      { id: 'bedrooms', label: 'Bedrooms', type: 'number', min: 1, default: 1 },
      { id: 'bathrooms', label: 'Bathrooms / toilets', type: 'number', min: 1, default: 1 },
      {
        id: 'condition', label: 'Current condition', type: 'select', default: 'good',
        options: [
          { value: 'good', label: 'Good — light turnaround' },
          { value: 'fair', label: 'Fair — needs extra attention' },
          { value: 'poor', label: 'Heavily used — deep turnaround' },
        ],
      },
    ],
    // £25 per bedroom ("per room"). Bathrooms & condition are captured as notes for
    // the team to adjust on discussion — they are NOT auto-charged (not in the sheet).
    price: (a) => n(a.bedrooms) * 25,
    estHours: (a) => 2 + n(a.bedrooms) * 0.5,
  },

  office: {
    label: 'Office Cleaning', icon: 'fas fa-briefcase', rateLabel: 'From £40 · quote',
    mode: 'quote',
    blurb: 'Keep your workspace professional and hygienic, with flexible scheduling. Priced from £40 and confirmed by quote.',
    questions: [
      { id: 'rooms', label: 'Rooms / offices', type: 'number', min: 1, default: 1 },
      {
        id: 'openplan', label: 'Open-plan space?', type: 'select', default: 'no',
        options: [{ value: 'no', label: 'No' }, { value: 'yes', label: 'Yes' }],
      },
      {
        id: 'frequency', label: 'Cleaning frequency', type: 'select', default: 'oneoff',
        options: [
          { value: 'oneoff', label: 'One-off' },
          { value: 'weekly', label: 'Weekly' },
          { value: 'biweekly', label: 'Fortnightly' },
          { value: 'monthly', label: 'Monthly' },
        ],
      },
    ],
    price: () => null,
    estHours: (a) => 2 + n(a.rooms) * 0.5,
  },

  carpet: {
    label: 'Carpet Wash Cleaning', icon: 'fas fa-stream', rateLabel: 'Per room · quote',
    mode: 'quote',
    blurb: 'Professional carpet washing for homes, lets, and offices. Priced by room, condition and area, confirmed by quote.',
    questions: [
      { id: 'rooms', label: 'Carpeted rooms', type: 'number', min: 1, default: 1 },
      {
        id: 'condition', label: 'Carpet condition', type: 'select', default: 'good',
        options: [
          { value: 'good', label: 'Good' },
          { value: 'fair', label: 'Fair — some staining' },
          { value: 'poor', label: 'Heavily soiled' },
        ],
      },
    ],
    price: () => null,
    estHours: (a) => 1 + n(a.rooms) * 0.5,
  },

  appliance: {
    label: 'Appliance Cleaning', icon: 'fas fa-blender', rateLabel: '£20 each · Oven £30',
    mode: 'pay',
    blurb: 'Individual appliance deep-cleaning. Standard appliances £20 each; Oven Deep Clean from £30.',
    questions: [
      {
        id: 'appliances', label: 'Select the appliances to clean', type: 'multi', default: [],
        options: [
          { value: 'oven_single', label: 'Oven Deep Clean — Single', price: 30 },
          { value: 'oven_double', label: 'Oven Deep Clean — Double', price: 35 },
          { value: 'oven_aga', label: 'AGA Oven', price: 40 },
          { value: 'hob', label: 'Hob / Cooker', price: 20 },
          { value: 'extractor', label: 'Extractor Fan', price: 20 },
          { value: 'microwave', label: 'Microwave', price: 20 },
          { value: 'fridge', label: 'Fridge', price: 20 },
          { value: 'freezer', label: 'Freezer', price: 20 },
          { value: 'dishwasher', label: 'Dishwasher', price: 20 },
          { value: 'washing', label: 'Washing Machine', price: 20 },
          { value: 'dryer', label: 'Dryer', price: 20 },
        ],
      },
    ],
    price: (a, svc) => sumOptions(svc.questions[0].options, a.appliances),
    estHours: (a) => Math.max(2, (a.appliances?.length || 0) * 0.5),
  },
};

// Add-ons per service (Oven Deep Clean £30, everything else £20).
export const ADDONS = {
  standard: [
    { id: 'oven', label: 'Oven Deep Clean', price: OVEN_DEEP_PRICE },
    { id: 'windows', label: 'Inside Windows', price: ADDON_PRICE },
    { id: 'fridge', label: 'Fridge Clean', price: ADDON_PRICE },
    { id: 'ironing', label: 'Ironing', price: ADDON_PRICE },
  ],
  airbnb: [
    { id: 'oven', label: 'Oven Deep Clean', price: OVEN_DEEP_PRICE },
    { id: 'cupboards', label: 'Inside Cupboards', price: ADDON_PRICE },
    { id: 'fridge', label: 'Fridge & Freezer', price: ADDON_PRICE },
  ],
  office: [
    { id: 'windows', label: 'Inside Window Cleaning', price: ADDON_PRICE },
    { id: 'carpet', label: 'Carpet Shampoo', price: ADDON_PRICE },
    { id: 'fridge', label: 'Staff Kitchen / Fridge', price: ADDON_PRICE },
  ],
  carpet: [],
  appliance: [],
};

// ── helpers ──────────────────────────────────────────────────
function n(v) { const x = parseInt(v, 10); return Number.isFinite(x) && x > 0 ? x : 0; }
function sumOptions(options, selected) {
  if (!Array.isArray(selected)) return 0;
  return options.reduce((s, o) => (selected.includes(o.value) ? s + o.price : s), 0);
}
function addonTotal(serviceKey, ids) {
  const list = ADDONS[serviceKey] || [];
  if (!Array.isArray(ids)) return 0;
  return list.reduce((s, a) => (ids.includes(a.id) ? s + a.price : s), 0);
}

export function isPayService(serviceKey) {
  return SERVICES[serviceKey]?.mode === 'pay';
}

// Canonical price — used by UI and server. Returns null for quote-based services.
export function calcTotal(serviceKey, answers = {}, addonIds = []) {
  const svc = SERVICES[serviceKey];
  if (!svc || svc.mode !== 'pay') return null;
  const base = svc.price(answers, svc) || 0;
  return Math.max(0, Math.round(base + addonTotal(serviceKey, addonIds)));
}

// Auto-estimated on-site time, rounded up to whole 2-hour blocks (min one block).
export function estDurationHours(serviceKey, answers = {}) {
  const svc = SERVICES[serviceKey];
  if (!svc) return SLOT_HOURS;
  const raw = Math.max(SLOT_HOURS, svc.estHours(answers) || SLOT_HOURS);
  return Math.min(MAX_DURATION_HOURS, Math.ceil(raw / SLOT_HOURS) * SLOT_HOURS);
}

// Normalise any requested duration to a valid whole-block value in range.
export function normalizeDuration(hours) {
  const h = Math.round((parseInt(hours, 10) || SLOT_HOURS) / SLOT_HOURS) * SLOT_HOURS;
  return Math.max(SLOT_HOURS, Math.min(MAX_DURATION_HOURS, h));
}

export function blocksForHours(hours) { return normalizeDuration(hours) / SLOT_HOURS; }

export function formatHour(h) {
  const period = h >= 12 ? 'PM' : 'AM';
  const display = h % 12 === 0 ? 12 : h % 12;
  return `${display}:00 ${period}`;
}
export function formatRange(startHour, durationHours) {
  return `${formatHour(startHour)} – ${formatHour(startHour + normalizeDuration(durationHours))}`;
}

// Valid start hours for a booking of `durationHours`, given the day's occupied
// block-start hours. A start is valid only if every block it needs is free and the
// booking ends by 20:00.
export function availableStartHours(durationHours, occupiedHours = []) {
  const blocks = blocksForHours(durationHours);
  const occupied = new Set(occupiedHours);
  const starts = [];
  for (const start of SLOT_START_HOURS) {
    const end = start + blocks * SLOT_HOURS;
    if (end > DAY_END_HOUR) continue;
    let free = true;
    for (let h = start; h < end; h += SLOT_HOURS) if (occupied.has(h)) { free = false; break; }
    if (free) starts.push(start);
  }
  return starts;
}

// The block-start hours a booking occupies (for storing/collision).
export function occupiedHoursFor(startHour, durationHours) {
  const blocks = blocksForHours(durationHours);
  const hours = [];
  for (let i = 0; i < blocks; i++) hours.push(startHour + i * SLOT_HOURS);
  return hours;
}

// Cost breakdown lines for the on-page summary (pay services only).
export function costBreakdown(serviceKey, answers = {}, addonIds = []) {
  return receiptLineItems(serviceKey, answers, addonIds).map((i) => [i.label, i.amount]);
}

// Itemised, human-readable priced line items for receipts/summary (pay services).
export function receiptLineItems(serviceKey, answers = {}, addonIds = []) {
  const svc = SERVICES[serviceKey];
  if (!svc || svc.mode !== 'pay') return [];
  const items = [];
  if (serviceKey === 'airbnb') {
    const beds = n(answers.bedrooms);
    items.push({ label: `${beds} bedroom${beds === 1 ? '' : 's'} × £25`, amount: beds * 25 });
  } else if (serviceKey === 'appliance') {
    for (const o of svc.questions[0].options) {
      if ((answers.appliances || []).includes(o.value)) items.push({ label: o.label, amount: o.price });
    }
  } else {
    items.push({ label: svc.label, amount: svc.price(answers, svc) || 0 });
  }
  for (const a of (ADDONS[serviceKey] || [])) {
    if ((addonIds || []).includes(a.id)) items.push({ label: `Add-on — ${a.label}`, amount: a.price });
  }
  return items;
}

// Human-readable selection lines for receipts/summary.
export function answerSummary(serviceKey, answers = {}, addonIds = []) {
  const svc = SERVICES[serviceKey];
  if (!svc) return [];
  const lines = [];
  for (const q of svc.questions) {
    const val = answers[q.id];
    if (q.type === 'multi') {
      const labels = (q.options || []).filter((o) => (val || []).includes(o.value)).map((o) => o.label);
      if (labels.length) lines.push(`${q.label}: ${labels.join(', ')}`);
    } else if (q.type === 'select') {
      const opt = (q.options || []).find((o) => o.value === val);
      if (opt) lines.push(`${q.label}: ${opt.label}`);
    } else if (val !== undefined && val !== '' && n(val) >= 0) {
      lines.push(`${q.label}: ${val}`);
    }
  }
  const addonList = (ADDONS[serviceKey] || []).filter((a) => (addonIds || []).includes(a.id)).map((a) => a.label);
  if (addonList.length) lines.push(`Add-ons: ${addonList.join(', ')}`);
  return lines;
}
