import { jsPDF } from 'jspdf';
import { BUSINESS } from '@/lib/emailTemplate';

// Logo is fetched once over HTTP and cached as base64 for embedding in the PDF.
let _logo = null;
async function getLogo() {
  if (_logo !== null) return _logo;
  try {
    const res = await fetch(BUSINESS.logo);
    const ab = await res.arrayBuffer();
    _logo = 'data:image/jpeg;base64,' + Buffer.from(ab).toString('base64');
  } catch {
    _logo = '';
  }
  return _logo;
}

// Builds a branded A4 PDF (receipt or quote) and returns a Node Buffer for
// attaching to emails. Server-side, Node runtime.
export async function buildBookingPdf(o) {
  const isReceipt = o.kind === 'receipt';
  const doc = new jsPDF({ unit: 'pt', format: 'a4' });
  const W = doc.internal.pageSize.getWidth();   // ~595
  const H = doc.internal.pageSize.getHeight();  // ~842
  const M = 42;
  const RIGHT = W - M;
  let y = 0;

  const PRIMARY = [68, 110, 211];
  const DARK = [43, 85, 185];
  const INK = [26, 26, 26];
  const MUTED = [110, 116, 128];

  // ── Header band ──
  doc.setFillColor(...DARK); doc.rect(0, 0, W, 92, 'F');
  // Logo on a white badge (the crest is dark-on-white, so it reads cleanly here)
  const logo = await getLogo();
  let textX = M;
  if (logo) {
    doc.setFillColor(255, 255, 255); doc.roundedRect(M, 18, 56, 56, 6, 6, 'F');
    try { doc.addImage(logo, 'JPEG', M + 5, 23, 46, 46); } catch { /* ignore */ }
    textX = M + 70;
  }
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold'); doc.setFontSize(20);
  doc.text('SPARKLE PRO', textX, 44);
  doc.setFont('helvetica', 'normal'); doc.setFontSize(9.5);
  doc.setTextColor(225, 233, 250);
  doc.text('Maintenance Ltd · Clean. Care. Excel.', textX, 62);
  doc.setFontSize(9); doc.setTextColor(210, 222, 248);
  doc.text(isReceipt ? 'BOOKING REF' : 'QUOTE REF', RIGHT, 42, { align: 'right' });
  doc.setFont('helvetica', 'bold'); doc.setFontSize(15); doc.setTextColor(255, 255, 255);
  doc.text(o.ref, RIGHT, 60, { align: 'right' });

  y = 126;
  doc.setTextColor(...DARK); doc.setFont('helvetica', 'bold'); doc.setFontSize(16);
  doc.text(isReceipt ? 'Payment Receipt — Booking Confirmed' : 'Quote Request Received', M, y);
  y += 10;
  doc.setDrawColor(225, 230, 240); doc.setLineWidth(1); doc.line(M, y, RIGHT, y);
  y += 24;

  const heading = (t) => {
    doc.setFont('helvetica', 'bold'); doc.setFontSize(9.5); doc.setTextColor(...PRIMARY);
    doc.text(t.toUpperCase(), M, y); y += 16;
  };
  const kv = (k, v) => {
    const label = String(k);
    const value = (v === undefined || v === null || v === '') ? '—' : String(v);
    doc.setFont('helvetica', 'normal'); doc.setFontSize(10); doc.setTextColor(...MUTED);
    doc.text(label, M, y);
    doc.setFont('helvetica', 'bold'); doc.setTextColor(...INK);
    const lines = doc.splitTextToSize(value, RIGHT - (M + 120));
    doc.text(lines, M + 120, y);
    y += Math.max(16, lines.length * 14);
  };

  // ── Service ──
  heading('Service');
  doc.setFont('helvetica', 'bold'); doc.setFontSize(13); doc.setTextColor(...INK);
  doc.text(String(o.serviceLabel || 'Cleaning Service'), M, y); y += 18;
  kv(isReceipt ? 'Appointment' : 'Preferred', o.appointment);
  y += 8;

  // ── Customer ──
  heading('Customer Details');
  kv('Name', o.customer?.name);
  kv('Email', o.customer?.email);
  kv('Phone', o.customer?.phone);
  kv('Address', o.customer?.address);
  if (o.customer?.notes) kv('Notes', o.customer.notes);
  y += 8;

  // ── Booking details ──
  if (o.detailRows?.length) {
    heading('Booking Details');
    for (const [k, v] of o.detailRows) kv(k, v);
    y += 8;
  }

  // ── Cost breakdown / pricing ──
  heading(isReceipt ? 'Cost Breakdown' : 'Pricing');
  if (isReceipt) {
    doc.setFontSize(10);
    for (const it of (o.lineItems || [])) {
      doc.setFont('helvetica', 'normal'); doc.setTextColor(74, 85, 104);
      doc.text(String(it.label), M, y);
      doc.setFont('helvetica', 'bold'); doc.setTextColor(...INK);
      doc.text('£' + Number(it.amount).toFixed(2), RIGHT, y, { align: 'right' });
      y += 9;
      doc.setDrawColor(232, 236, 244); doc.setLineWidth(0.6); doc.line(M, y, RIGHT, y);
      y += 13;
    }
    doc.setFillColor(229, 248, 255); doc.rect(M, y - 4, RIGHT - M, 28, 'F');
    doc.setTextColor(...DARK); doc.setFont('helvetica', 'bold'); doc.setFontSize(12);
    doc.text('TOTAL PAID', M + 10, y + 14);
    doc.setFontSize(14);
    doc.text('£' + Number(o.total || 0).toFixed(2), RIGHT - 10, y + 14, { align: 'right' });
    y += 38;
  } else {
    doc.setFillColor(247, 250, 255); doc.rect(M, y - 4, RIGHT - M, 40, 'F');
    doc.setFont('helvetica', 'bold'); doc.setFontSize(11); doc.setTextColor(...INK);
    doc.text('Price: To be confirmed by quote', M + 10, y + 12);
    doc.setFont('helvetica', 'normal'); doc.setFontSize(9); doc.setTextColor(...MUTED);
    doc.text('We will review your details and send a firm price with a secure payment link.', M + 10, y + 26);
    y += 50;
  }

  // ── Note ──
  doc.setFont('helvetica', 'normal'); doc.setFontSize(8.5); doc.setTextColor(...MUTED);
  doc.text(doc.splitTextToSize('Please note: your selected date and time is a request. We will confirm the final schedule with you shortly and adjust if necessary to ensure availability.', RIGHT - M), M, y);

  // ── Footer ──
  doc.setDrawColor(220, 224, 230); doc.setLineWidth(1); doc.line(M, H - 60, RIGHT, H - 60);
  doc.setFont('helvetica', 'bold'); doc.setFontSize(10); doc.setTextColor(...INK);
  doc.text(BUSINESS.name, M, H - 44);
  doc.setFont('helvetica', 'normal'); doc.setFontSize(8.5); doc.setTextColor(...MUTED);
  doc.text(`${BUSINESS.area}`, M, H - 32);
  doc.text(`${BUSINESS.phone}  ·  ${BUSINESS.email}  ·  ${BUSINESS.website}`, M, H - 21);

  const ab = doc.output('arraybuffer');
  return Buffer.from(ab);
}
