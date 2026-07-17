// Shared, branded email document used by BOTH payment receipts and quote requests.
// Table-based with inline styles for maximum email-client compatibility.

export const BUSINESS = {
  name: 'Sparkle Pro Maintenance Ltd',
  tagline: 'Clean. Care. Excel.',
  area: 'Corby, Kettering & surrounding Northamptonshire',
  phone: '+44 7577 688685',
  email: 'info@sparkle-pro.co.uk',
  website: 'www.sparkle-pro.co.uk',
  logo: 'https://www.sparkle-pro.co.uk/img/newlogo.jpg',
};

const C = { primary: '#446ed3', dark: '#2b55b9', light: '#e5f8ff', ink: '#1a1a1a', muted: '#6b7280', bg: '#f4f7fb', border: '#e2e8f0' };

function row(label, value) {
  if (value === undefined || value === null || value === '') return '';
  return `<tr>
    <td style="padding:7px 0;font-size:13px;color:${C.muted};width:130px;vertical-align:top;">${label}</td>
    <td style="padding:7px 0;font-size:13px;font-weight:600;color:${C.ink};">${value}</td></tr>`;
}

function section(title, inner) {
  return `<tr><td style="padding:18px 32px 0;">
    <div style="font-size:11px;font-weight:700;color:${C.primary};text-transform:uppercase;letter-spacing:.1em;margin-bottom:8px;">${title}</div>
    ${inner}</td></tr>`;
}

/**
 * @param {object} o
 * @param {'receipt'|'quote'} o.kind
 * @param {string} o.ref
 * @param {string} o.serviceLabel
 * @param {string} o.appointment
 * @param {{name,email,phone,address,notes}} o.customer
 * @param {Array<{label,amount}>} [o.lineItems]   priced rows (receipt)
 * @param {Array<[string,string]>} [o.detailRows] property selections (both)
 * @param {number|null} [o.total]
 */
export function buildBookingEmail(o) {
  const isReceipt = o.kind === 'receipt';
  const banner = isReceipt
    ? { bg: C.light, color: C.dark, title: 'Payment Confirmed — Booking Secured', sub: 'A copy of this receipt has been sent to our team.' }
    : { bg: '#fff7ed', color: '#9a3412', title: 'Quote Request Received', sub: "We'll review your request and reply with a firm price and payment link." };

  const detailRows = (o.detailRows || []).map(([k, v]) => row(k, v)).join('');

  const totalsTable = isReceipt
    ? `<table width="100%" cellpadding="0" cellspacing="0" style="border:1px solid ${C.border};border-radius:10px;overflow:hidden;margin-top:4px;">
        <tr style="background:${C.bg};">
          <th align="left" style="padding:9px 12px;font-size:11px;text-transform:uppercase;letter-spacing:.06em;color:${C.muted};">Item</th>
          <th align="right" style="padding:9px 12px;font-size:11px;text-transform:uppercase;letter-spacing:.06em;color:${C.muted};">Amount</th>
        </tr>
        ${(o.lineItems || []).map((i) => `<tr>
          <td style="padding:9px 12px;font-size:13px;color:#4a5568;border-top:1px solid ${C.border};">${i.label}</td>
          <td align="right" style="padding:9px 12px;font-size:13px;font-weight:600;color:${C.ink};border-top:1px solid ${C.border};">£${Number(i.amount).toFixed(2)}</td>
        </tr>`).join('')}
        <tr style="background:${C.light};border-top:2px solid ${C.primary};">
          <td style="padding:13px 12px;font-size:14px;font-weight:800;color:${C.dark};">TOTAL PAID</td>
          <td align="right" style="padding:13px 12px;font-size:18px;font-weight:900;color:${C.dark};">£${Number(o.total || 0).toFixed(2)}</td>
        </tr>
      </table>`
    : `<div style="background:${C.bg};border:1px dashed ${C.primary};border-radius:10px;padding:14px 16px;">
        <div style="font-size:13px;color:${C.ink};font-weight:700;">Price: To be confirmed by quote</div>
        <div style="font-size:12px;color:${C.muted};margin-top:3px;">This service is customised. We'll review your details and send a firm price with a secure payment link.</div>
      </div>`;

  return `
  <table width="100%" cellpadding="0" cellspacing="0" style="background:${C.bg};padding:28px 0;font-family:'Helvetica Neue',Arial,sans-serif;">
    <tr><td align="center">
      <table width="600" cellpadding="0" cellspacing="0" style="background:#fff;border-radius:16px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,.08);">

        <!-- Header with logo -->
        <tr><td style="background:linear-gradient(135deg,${C.dark},${C.primary});padding:24px 32px;">
          <table width="100%" cellpadding="0" cellspacing="0"><tr>
            <td style="vertical-align:middle;">
              <table cellpadding="0" cellspacing="0"><tr>
                <td style="background:#fff;border-radius:9px;padding:5px;vertical-align:middle;">
                  <img src="${BUSINESS.logo}" width="44" height="44" alt="Sparkle Pro" style="display:block;border-radius:5px;">
                </td>
                <td style="vertical-align:middle;padding-left:12px;">
                  <span style="font-size:20px;font-weight:900;color:#fff;letter-spacing:.04em;display:block;line-height:1.1;">SPARKLE&nbsp;PRO</span>
                  <span style="font-size:11px;color:rgba(255,255,255,.82);">Maintenance Ltd · ${BUSINESS.tagline}</span>
                </td>
              </tr></table>
            </td>
            <td align="right" style="vertical-align:middle;">
              <div style="background:rgba(255,255,255,.15);border-radius:8px;padding:6px 14px;display:inline-block;">
                <div style="font-size:10px;color:rgba(255,255,255,.75);text-transform:uppercase;letter-spacing:.08em;">${isReceipt ? 'Booking' : 'Quote'}</div>
                <div style="font-size:15px;font-weight:800;color:#fff;">${o.ref}</div>
              </div>
            </td>
          </tr></table>
        </td></tr>

        <!-- Status banner -->
        <tr><td style="background:${banner.bg};padding:15px 32px;border-bottom:1px solid ${C.border};">
          <div style="font-size:16px;font-weight:800;color:${banner.color};">${banner.title}</div>
          <div style="font-size:12px;color:${banner.color};opacity:.85;margin-top:1px;">${banner.sub}</div>
        </td></tr>

        <!-- Service + appointment -->
        ${section('Service', `
          <div style="font-size:18px;font-weight:900;color:${C.ink};">${o.serviceLabel}</div>
          <div style="margin-top:10px;background:${C.bg};border-radius:8px;padding:11px 15px;display:inline-block;">
            <div style="font-size:11px;color:${C.muted};text-transform:uppercase;letter-spacing:.06em;">${isReceipt ? 'Appointment' : 'Preferred appointment'}</div>
            <div style="font-size:14px;font-weight:700;color:${C.ink};margin-top:2px;">${o.appointment || '—'}</div>
          </div>`)}

        <!-- Customer -->
        ${section('Customer Details', `<table width="100%" cellpadding="0" cellspacing="0">
          ${row('Name', o.customer?.name)}
          ${row('Email', o.customer?.email)}
          ${row('Phone', o.customer?.phone)}
          ${row('Address', o.customer?.address)}
          ${o.customer?.notes ? row('Notes', o.customer.notes) : ''}
        </table>`)}

        <!-- Booking details -->
        ${detailRows ? section('Booking Details', `<table width="100%" cellpadding="0" cellspacing="0">${detailRows}</table>`) : ''}

        <!-- Totals -->
        ${section(isReceipt ? 'Cost Breakdown' : 'Pricing', totalsTable)}

        <tr><td style="padding:14px 32px 22px;">
          <p style="color:${C.muted};font-size:12px;margin:8px 0 0;">Please note: your selected date and time is a request. We will confirm the final schedule with you shortly and adjust if necessary to ensure availability.</p>
        </td></tr>

        <!-- Footer / business info -->
        <tr><td style="background:${C.bg};padding:20px 32px;border-top:1px solid ${C.border};">
          <table width="100%" cellpadding="0" cellspacing="0"><tr>
            <td style="vertical-align:top;">
              <div style="font-size:13px;font-weight:800;color:${C.ink};">${BUSINESS.name}</div>
              <div style="font-size:12px;color:${C.muted};margin-top:3px;line-height:1.6;">
                ${BUSINESS.area}<br/>
                <a href="tel:+447577688685" style="color:${C.primary};text-decoration:none;">${BUSINESS.phone}</a> ·
                <a href="mailto:${BUSINESS.email}" style="color:${C.primary};text-decoration:none;">${BUSINESS.email}</a><br/>
                <a href="https://${BUSINESS.website}" style="color:${C.primary};text-decoration:none;">${BUSINESS.website}</a>
              </div>
            </td>
            <td align="right" style="vertical-align:top;">
              <span style="font-size:15px;font-weight:900;color:${C.primary};letter-spacing:.03em;">SPARKLE PRO</span>
            </td>
          </tr></table>
        </td></tr>
      </table>
    </td></tr>
  </table>`;
}
