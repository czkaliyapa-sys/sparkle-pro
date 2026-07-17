'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  SERVICES, ADDONS, calcTotal, estDurationHours, normalizeDuration,
  availableStartHours, formatRange, answerSummary, costBreakdown,
  SLOT_HOURS, MAX_DURATION_HOURS,
} from '@/lib/booking';

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const DOW = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

const fmt = (n) => '£' + Number(n).toFixed(2);
const ymd = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

function defaultAnswers(serviceKey) {
  const svc = SERVICES[serviceKey];
  if (!svc) return {};
  const a = {};
  for (const q of svc.questions) a[q.id] = q.default;
  return a;
}

export default function BookingFlow({ initialService = '', initialStatus = '' }) {
  const startSvc = SERVICES[initialService] ? initialService : '';
  const [step, setStep] = useState(1);
  const [service, setService] = useState(startSvc);
  const [answers, setAnswers] = useState(startSvc ? defaultAnswers(startSvc) : {});
  const [addonIds, setAddonIds] = useState([]);
  const [duration, setDuration] = useState(2);
  const [durTouched, setDurTouched] = useState(false);
  const [details, setDetails] = useState({ name: '', phone: '', email: '', address: '', notes: '' });
  const [errors, setErrors] = useState({});
  const [slot, setSlot] = useState(null); // { date, startHour }
  const [agreed, setAgreed] = useState(false);
  const [paying, setPaying] = useState(false);
  const [payError, setPayError] = useState('');
  const [quoteDone, setQuoteDone] = useState(null); // quote ref once submitted

  const svc = service ? SERVICES[service] : null;
  const isPay = svc?.mode === 'pay';
  const total = isPay ? calcTotal(service, answers, addonIds) : null;
  const priceText = isPay ? fmt(total) : (svc ? 'Custom quote' : '£0.00');
  const serviceAddons = service ? (ADDONS[service] || []) : [];
  const est = service ? estDurationHours(service, answers) : SLOT_HOURS;

  // Keep duration synced to the estimate until the customer adjusts it.
  useEffect(() => { if (!durTouched) setDuration(est); }, [est, durTouched]);

  if (initialStatus === 'success') return <SuccessCard />;
  if (quoteDone) return <QuoteSuccessCard quoteRef={quoteDone} />;

  const pickService = (key) => {
    setService(key);
    setAnswers(defaultAnswers(key));
    setAddonIds([]);
    setDurTouched(false);
    setSlot(null);
  };
  const setAnswer = (id, v) => setAnswers((a) => ({ ...a, [id]: v }));
  const setField = (k, v) => setDetails((d) => ({ ...d, [k]: v }));

  // Steps are dynamic: skip the Add-ons step when a service has none.
  const steps = ['service', 'details', ...(serviceAddons.length ? ['addons'] : []), 'you', 'datetime', 'review'];
  const stepKey = steps[step - 1];
  const labels = ['Service', 'Details', ...(serviceAddons.length ? ['Add-ons'] : []), 'You', 'Date & Time', 'Review'];

  const validate = () => {
    if (stepKey === 'service') return !!service;
    if (stepKey === 'you') {
      const e = {};
      if (details.name.trim().length < 2) e.name = 'Please enter your full name.';
      if (details.phone.replace(/\s/g, '').length < 7) e.phone = 'Please enter a valid phone number.';
      if (!/\S+@\S+\.\S+/.test(details.email.trim())) e.email = 'Please enter a valid email address.';
      if (details.address.trim().length < 5) e.address = 'Please enter your property address.';
      setErrors(e);
      return Object.keys(e).length === 0;
    }
    if (stepKey === 'datetime') return !!slot;
    return true;
  };

  const next = () => { if (validate() && step < steps.length) { setStep(step + 1); scrollTop(); } };
  const back = () => { if (step > 1) { setStep(step - 1); scrollTop(); } };
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const submit = async () => {
    if (!agreed) return;
    setPaying(true); setPayError('');
    const payload = {
      service, answers, addonIds, durationHours: duration,
      customer: { name: details.name.trim(), email: details.email.trim(), phone: details.phone.trim(), address: details.address.trim() },
      notes: details.notes.trim(),
      slot: { date: slot.date, startHour: slot.startHour },
    };
    try {
      const res = await fetch(isPay ? '/api/stripe/checkout' : '/api/quote', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (isPay && json.success && json.url) { window.location.href = json.url; return; }
      if (!isPay && json.success) { setPaying(false); setQuoteDone(json.ref || 'received'); scrollTop(); return; }
      setPaying(false);
      setPayError(json.error || 'Something went wrong. Please try again.');
      if (json.code === 'SLOT_TAKEN') { setSlot(null); setStep(steps.indexOf('datetime') + 1); }
    } catch {
      setPaying(false);
      setPayError('Network error — please try again.');
    }
  };

  return (
    <div className="bf">
      <div className="bf-progress">
        <div className="bf-track">
          {labels.map((s, i) => {
            const n = i + 1;
            const cls = n < step ? 'done' : n === step ? 'active' : '';
            return (
              <div key={s} className={`bf-node ${cls}`}>
                <div className="bf-circle">{n < step ? <i className="fas fa-check" /> : n}</div>
                <div className="bf-lbl">{s}</div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="bf-main">
        {/* STEP — Service */}
        {stepKey === 'service' && (
          <div className="bf-panel">
            <h2 className="bf-title">What service do you need?</h2>
            <p className="bf-sub">Select the service that best fits your property. You can add extras later.</p>
            <div className="bf-svc-grid">
              {Object.entries(SERVICES).map(([key, v]) => (
                <button key={key} type="button" className={`bf-svc ${service === key ? 'sel' : ''}`} onClick={() => pickService(key)}>
                  <span className="bf-svc-ico"><i className={v.icon} /></span>
                  <span className="bf-svc-name">{v.label}</span>
                  <span className="bf-svc-rate">{v.rateLabel}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* STEP — Details (dynamic questions) */}
        {stepKey === 'details' && svc && (
          <div className="bf-panel">
            <h2 className="bf-title">Tell us about the job</h2>
            <p className="bf-sub">{svc.blurb}</p>
            {svc.questions.map((q) => (
              <QuestionField key={q.id} q={q} value={answers[q.id]} onChange={(v) => setAnswer(q.id, v)} />
            ))}
            <div className="bf-price-preview">
              <div className="bf-pp-lbl">{isPay ? 'ESTIMATED TOTAL (before add-ons)' : 'PRICING'}</div>
              <div className="bf-pp-amt">{priceText}</div>
              <div className="bf-pp-note">
                {isPay
                  ? `Final price confirmed at checkout · Estimated time on site ~${est} hours`
                  : `This service is priced on a custom quote — we'll confirm your price after you request it. Estimated time on site ~${est} hours`}
              </div>
            </div>
          </div>
        )}

        {/* STEP — Add-ons */}
        {stepKey === 'addons' && (
          <div className="bf-panel">
            <h2 className="bf-title">Enhance your clean</h2>
            <p className="bf-sub">Select any extras you'd like — or skip if none apply.</p>
            <div className="bf-addon-grid">
              {serviceAddons.map((a) => {
                const on = addonIds.includes(a.id);
                return (
                  <button key={a.id} type="button" className={`bf-addon ${on ? 'on' : ''}`}
                    onClick={() => setAddonIds((p) => on ? p.filter((x) => x !== a.id) : [...p, a.id])}>
                    <span className="bf-addon-box"><i className="fas fa-check" /></span>
                    <span className="bf-addon-name">{a.label}</span>
                    <span className="bf-addon-tag">+{fmt(a.price)}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* STEP — Your details */}
        {stepKey === 'you' && (
          <div className="bf-panel">
            <h2 className="bf-title">Your details</h2>
            <p className="bf-sub">We need a few details to confirm your booking and stay in touch.</p>
            <div className="bf-field-row">
              <Field label="Full Name" req error={errors.name}>
                <input className={`bf-input ${errors.name ? 'err' : ''}`} value={details.name} placeholder="Jane Smith" onChange={(e) => setField('name', e.target.value)} />
              </Field>
              <Field label="Phone Number" req error={errors.phone}>
                <input className={`bf-input ${errors.phone ? 'err' : ''}`} type="tel" value={details.phone} placeholder="07700 000000" onChange={(e) => setField('phone', e.target.value)} />
              </Field>
            </div>
            <Field label="Email Address" req error={errors.email}>
              <input className={`bf-input ${errors.email ? 'err' : ''}`} type="email" value={details.email} placeholder="you@example.com" onChange={(e) => setField('email', e.target.value)} />
            </Field>
            <Field label="Property Address" req error={errors.address}>
              <AddressAutocomplete value={details.address} onChange={(v) => setField('address', v)} error={errors.address} />
            </Field>
            <Field label="Additional Notes" optional>
              <textarea className="bf-input" rows={3} value={details.notes} placeholder="Anything we should know — access codes, pets, fragile items…" onChange={(e) => setField('notes', e.target.value)} />
            </Field>
          </div>
        )}

        {/* STEP — Date & Time */}
        {stepKey === 'datetime' && (
          <div className="bf-panel">
            <h2 className="bf-title">Choose your date &amp; time</h2>
            <p className="bf-sub">Set how long you need, then pick a start time. We reserve consecutive 2-hour slots and never double-book.</p>

            <div className="bf-duration">
              <div>
                <div className="bf-dur-lbl">Time on site</div>
                <div className="bf-dur-note">Default 2 hours · estimated ~{est}h for this job · adjust if needed</div>
              </div>
              <div className="bf-qty">
                <button type="button" className="bf-qty-btn" disabled={duration <= SLOT_HOURS}
                  onClick={() => { setDurTouched(true); setDuration((d) => normalizeDuration(d - SLOT_HOURS)); setSlot(null); }}><i className="fas fa-minus" /></button>
                <div className="bf-qty-val">{duration}h</div>
                <button type="button" className="bf-qty-btn" disabled={duration >= MAX_DURATION_HOURS}
                  onClick={() => { setDurTouched(true); setDuration((d) => normalizeDuration(d + SLOT_HOURS)); setSlot(null); }}><i className="fas fa-plus" /></button>
              </div>
            </div>

            <Calendar duration={duration} slot={slot} onPick={setSlot} />
          </div>
        )}

        {/* STEP — Review & Pay */}
        {stepKey === 'review' && (
          <div className="bf-panel">
            <h2 className="bf-title">Review &amp; Pay</h2>
            <p className="bf-sub">Check your details, read our terms carefully, then proceed to secure payment.</p>

            <div className="bf-summary">
              <div className="bf-sum-head">
                <div>
                  <div className="bf-sum-svc">{svc?.label}</div>
                  <div className="bf-sum-ref">Secure Stripe checkout</div>
                </div>
              </div>
              <div className="bf-sum-body">
                {[
                  ['Customer', details.name],
                  ['Email', details.email],
                  ['Phone', details.phone],
                  ['Address', details.address],
                  ['Appointment', slot ? `${slot.date} · ${formatRange(slot.startHour, duration)}` : '—'],
                  ...answerSummary(service, answers, addonIds).map((line) => {
                    const i = line.indexOf(':');
                    return [line.slice(0, i), line.slice(i + 1).trim()];
                  }),
                  ...(details.notes ? [['Notes', details.notes]] : []),
                ].map(([l, v], idx) => (
                  <div key={`${l}-${idx}`} className="bf-sum-row"><span className="bf-sum-l">{l}</span><span className="bf-sum-v">{v}</span></div>
                ))}
                {isPay && (
                  <div className="bf-breakdown">
                    {costBreakdown(service, answers, addonIds).map(([l, a], i) => (
                      <div key={`${l}-${i}`} className="bf-bd-row"><span>{l}</span><span>{fmt(a)}</span></div>
                    ))}
                  </div>
                )}
              </div>
              <div className="bf-sum-total">
                <span className="bf-st-l">{isPay ? 'TOTAL PAYABLE TODAY' : 'PRICE'}</span>
                <span className="bf-st-a">{priceText}</span>
              </div>
            </div>

            <div className="bf-policy">
              <div className="bf-policy-hdr">
                <div className="bf-policy-ico"><i className="fas fa-file-contract" /></div>
                <div>
                  <div className="bf-policy-title">You must read and accept our Terms before {isPay ? 'paying' : 'requesting'}</div>
                  <div className="bf-policy-hsub">Scroll through the full policy below — ticking the box is mandatory.</div>
                </div>
              </div>
              <div className="bf-policy-scroll">
                <div className="bf-policy-doc-head">
                  <strong>Sparkle-Pro Cleaning Services</strong><br />
                  Terms &amp; Conditions and Privacy Policy<br />
                  <span className="bf-policy-updated">Last Updated: 24/04/25</span>
                </div>

                <strong>1. Booking and Quotations</strong>
                <ul>
                  <li>All bookings must be confirmed at least 24 hours in advance.</li>
                  <li>Booking is only secured upon full payment or written confirmation.</li>
                  <li>Bookings can be made via phone call or through any one of our social media platforms.</li>
                  <li>Final pricing may be adjusted if the scope of work changes.</li>
                </ul>

                <strong>2. Payment</strong>
                <ul>
                  <li>Payment is due prior to the issuance of an invoice.</li>
                  <li>Our services include fixed pricing and hourly services, which will be clearly communicated before booking confirmation. No hidden charges.</li>
                  <li>Late payments without reasonable communication will incur 10% interest on the original invoice if unpaid within 7 days of service date, and an additional £5 per day thereafter.</li>
                  <li>After an additional 7 days of non-payment, the company reserves the right to send a formal Letter Before Action and begin legal proceedings to recover the debt. This may result in additional legal and court costs.</li>
                  <li>Deposits are non-refundable once paid, as this payment reserves our time and resources for your service.</li>
                  <li>Continued failure to pay may lead to the suspension of future services.</li>
                </ul>

                <strong>3. Disputes</strong>
                <ul>
                  <li>Any concerns about services should be raised 24hrs after the services being completed.</li>
                  <li>We aim to resolve all complaints fairly and professionally.</li>
                </ul>

                <strong>4. Booking and Cancellation Policy</strong>
                <ul>
                  <li>Cancellations must be made at least 24 hours in advance of the scheduled appointment.</li>
                  <li>Cancellations made after this period may result in a partial or full charge. This payment is payable immediately upon request or by invoice.</li>
                  <li>Repeated cancellations or no-shows may result in termination of services. In this case, full payment of the services booked will be required.</li>
                </ul>

                <strong>5. Property Access</strong>
                <ul>
                  <li>Clients must ensure safe and legal access to the property.</li>
                  <li>Our staff will not enter any property that appears unsafe, locked without prior notice, or poses a health risk.</li>
                </ul>

                <strong>6. Damage &amp; Liability</strong>
                <ul>
                  <li>We do not accept liability for any pre-existing damage that may be worsened by the state of the property.</li>
                  <li>Our team is committed to handling your space with care and professionalism at all times.</li>
                </ul>

                <strong>7. Client-Supplied Products or Special Requirements</strong>
                <ul>
                  <li>If a client has special requirements or requests the use of particular products, this must be communicated in advance.</li>
                  <li>We are happy to accommodate but cannot be liable for issues resulting from client-supplied products.</li>
                </ul>

                <strong>8. Health &amp; Safety</strong>
                <ul>
                  <li>We reserve the right to refuse service if the environment is deemed: hazardous, unsanitary, life-threatening, or containing biohazards etc.</li>
                  <li>This policy ensures the safety and well-being of our team.</li>
                </ul>

                <strong>9. Force Majeure</strong>
                <ul>
                  <li>We are not liable for any failure or delay in performance due to events outside our reasonable control. This includes, but is not limited to, extreme weather, natural disasters, road closures, strikes, illness, pandemics, or accidents.</li>
                  <li>In such cases, the service may be postponed or rescheduled at the earliest convenient time without liability.</li>
                </ul>

                <strong>10. Changes to Terms</strong>
                <ul>
                  <li>Sparkle-Pro Cleaning Services may update these terms and policies at any time.</li>
                  <li>Clients are encouraged to review this page regularly.</li>
                </ul>

                <strong>11. Privacy Policy</strong>
                <ul>
                  <li>Information We Collect: We may collect information such as your name, contact number, email address, and booking details.</li>
                  <li>How We Use Your Data: to process bookings and provide services; to contact you regarding appointments, changes, or offers.</li>
                  <li>We will never sell or share your data with third parties.</li>
                </ul>

                <strong>12. Cookies</strong>
                <ul>
                  <li>Our website uses cookies to enhance your browsing experience.</li>
                  <li>Cookies help us understand how visitors interact with the website and allow us to improve its functionality.</li>
                </ul>

                <strong>13. Contact Us</strong>
                <ul>
                  <li>If you have any questions about these Terms &amp; Conditions or Privacy Policy, please contact us directly at:</li>
                  <li>Email: info@sparkle-pro.co.uk</li>
                  <li>Business Hours: 08:00hrs – 18:00hrs</li>
                  <li>Phone: +44 7596157324</li>
                </ul>
              </div>
              <button type="button" className={`bf-tick ${agreed ? 'agreed' : ''}`} onClick={() => setAgreed((a) => !a)}>
                <span className="bf-tick-box"><i className="fas fa-check" /></span>
                <span className="bf-tick-text">
                  I confirm that I have read, understood, and fully agree to the Sparkle-Pro Cleaning Services <strong>Terms &amp; Conditions and Privacy Policy</strong> shown above. I understand that deposits are <strong>non-refundable</strong> once paid and that cancellations made within 24 hours of my appointment may be charged.
                </span>
              </button>
            </div>

            {payError && <div className="bf-pay-error"><i className="fas fa-circle-exclamation" /> {payError}</div>}

            <button type="button" className="bf-pay-btn" onClick={submit} disabled={!agreed || paying}>
              <i className={`fas ${paying ? 'fa-circle-notch fa-spin' : isPay ? 'fa-lock' : 'fa-paper-plane'}`} />
              {paying
                ? (isPay ? 'Preparing secure checkout…' : 'Sending your request…')
                : isPay ? <>Pay Securely — {priceText}</> : 'Request Your Quote'}
            </button>
            <p className="bf-stripe-note">
              {isPay
                ? <><i className="fas fa-shield-halved" /> Payments processed securely by Stripe — your card details are never stored on our servers.</>
                : <><i className="fas fa-circle-info" /> No payment is taken now. We'll review your request and reply with a firm price and payment link.</>}
            </p>
          </div>
        )}
      </div>

      {stepKey !== 'review' && (
        <div className="bf-nav">
          <div className="bf-nav-inner">
            <button type="button" className="bf-btn-back" style={{ visibility: step === 1 ? 'hidden' : 'visible' }} onClick={back}>
              <i className="fas fa-arrow-left" /> Back
            </button>
            <span className="bf-badge">{!svc ? 'Select a service' : isPay ? `Est. Total: ${priceText}` : 'Custom quote'}</span>
            <button type="button" className="bf-btn-next" onClick={next} disabled={stepKey === 'service' && !service}>
              {stepKey === 'datetime' ? 'Review' : 'Continue'} <i className="fas fa-arrow-right" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ── Dynamic question field ────────────────────────────────────
function QuestionField({ q, value, onChange }) {
  if (q.type === 'number') {
    const v = parseInt(value, 10) || 0;
    return (
      <div className="bf-field">
        <label>{q.label}</label>
        <div className="bf-qty">
          <button type="button" className="bf-qty-btn" onClick={() => onChange(Math.max(q.min, v - 1))}><i className="fas fa-minus" /></button>
          <div className="bf-qty-val">{v}</div>
          <button type="button" className="bf-qty-btn" onClick={() => onChange(v + 1)}><i className="fas fa-plus" /></button>
        </div>
      </div>
    );
  }
  if (q.type === 'select') {
    return (
      <div className="bf-field">
        <label>{q.label}</label>
        <div className="bf-pills">
          {q.options.map((o) => (
            <button key={o.value} type="button" className={`bf-pill ${value === o.value ? 'on' : ''}`} onClick={() => onChange(o.value)}>{o.label}</button>
          ))}
        </div>
      </div>
    );
  }
  if (q.type === 'multi') {
    const selected = Array.isArray(value) ? value : [];
    return (
      <div className="bf-field">
        <label>{q.label}</label>
        <div className="bf-addon-grid">
          {q.options.map((o) => {
            const on = selected.includes(o.value);
            return (
              <button key={o.value} type="button" className={`bf-addon ${on ? 'on' : ''}`}
                onClick={() => onChange(on ? selected.filter((x) => x !== o.value) : [...selected, o.value])}>
                <span className="bf-addon-box"><i className="fas fa-check" /></span>
                <span className="bf-addon-name">{o.label}</span>
                <span className="bf-addon-tag">£{o.price}</span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }
  return null;
}

function Field({ label, req, optional, error, children }) {
  return (
    <div className="bf-field">
      <label>{label}{req && <span className="bf-req">*</span>}{optional && <span className="bf-opt"> optional</span>}</label>
      {children}
      {error && <div className="bf-field-err">{error}</div>}
    </div>
  );
}

// ── Calendar + start-time picker (duration-aware) ─────────────
function Calendar({ duration, slot, onPick }) {
  const today = useMemo(() => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; }, []);
  const [view, setView] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1));
  const [occupied, setOccupied] = useState({});
  const [loading, setLoading] = useState(false);
  const [openDate, setOpenDate] = useState(slot?.date || null);

  const monthKey = `${view.getFullYear()}-${String(view.getMonth() + 1).padStart(2, '0')}`;

  useEffect(() => {
    let active = true;
    setLoading(true);
    fetch(`/api/availability?month=${monthKey}`)
      .then((r) => r.json())
      .then((d) => { if (active) setOccupied(d.occupied || {}); })
      .catch(() => { if (active) setOccupied({}); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [monthKey]);

  const firstDow = new Date(view.getFullYear(), view.getMonth(), 1).getDay();
  const daysInMonth = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate();
  const cells = [];
  for (let i = 0; i < firstDow; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(new Date(view.getFullYear(), view.getMonth(), d));
  const canPrev = view > new Date(today.getFullYear(), today.getMonth(), 1);

  const startsFor = (ds) => availableStartHours(duration, occupied[ds] || []);

  return (
    <div className="bf-cal-wrap">
      <div className="bf-cal-head">
        <button type="button" className="bf-cal-arrow" disabled={!canPrev} onClick={() => canPrev && setView(new Date(view.getFullYear(), view.getMonth() - 1, 1))}><i className="fas fa-chevron-left" /></button>
        <div className="bf-cal-title">{MONTHS[view.getMonth()]} {view.getFullYear()}</div>
        <button type="button" className="bf-cal-arrow" onClick={() => setView(new Date(view.getFullYear(), view.getMonth() + 1, 1))}><i className="fas fa-chevron-right" /></button>
      </div>

      <div className="bf-cal-grid bf-cal-dow">{DOW.map((d) => <div key={d} className="bf-cal-dowcell">{d}</div>)}</div>
      <div className="bf-cal-grid">
        {cells.map((d, i) => {
          if (!d) return <div key={`e${i}`} className="bf-cal-cell empty" />;
          const ds = ymd(d);
          const past = d < today;
          const noRoom = !past && startsFor(ds).length === 0;
          const selected = openDate === ds;
          return (
            <button key={ds} type="button" disabled={past || noRoom}
              className={`bf-cal-cell ${past ? 'past' : ''} ${noRoom ? 'full' : ''} ${selected ? 'sel' : ''} ${slot?.date === ds ? 'booked' : ''}`}
              onClick={() => setOpenDate(ds)}>
              <span className="bf-cal-num">{d.getDate()}</span>
              {!past && !noRoom && (occupied[ds] || []).length > 0 && <span className="bf-cal-dot" />}
            </button>
          );
        })}
      </div>
      {loading && <div className="bf-cal-loading"><i className="fas fa-circle-notch fa-spin" /> Loading availability…</div>}

      {openDate && (
        <div className="bf-periods">
          <div className="bf-periods-title">Start times for a {duration}-hour booking — {openDate}</div>
          {startsFor(openDate).length === 0 ? (
            <p className="bf-empty">No availability for a {duration}-hour booking on this day. Try another day or shorten the time.</p>
          ) : startsFor(openDate).map((startHour) => {
            const active = slot?.date === openDate && slot?.startHour === startHour;
            return (
              <button key={startHour} type="button" className={`bf-period ${active ? 'active' : ''}`} onClick={() => onPick({ date: openDate, startHour })}>
                <i className={`fas ${active ? 'fa-circle-check' : 'fa-clock'}`} />
                {formatRange(startHour, duration)}
              </button>
            );
          })}
        </div>
      )}

      {slot && (
        <div className="bf-slot-confirmed">
          <i className="fas fa-calendar-check" /> Selected: {slot.date} · {formatRange(slot.startHour, duration)}
        </div>
      )}
    </div>
  );
}

// ── Address autocomplete (Nominatim / OpenStreetMap, no API key) ──
function AddressAutocomplete({ value, onChange, error }) {
  const [results, setResults] = useState([]);
  const [open, setOpen] = useState(false);
  const [searching, setSearching] = useState(false);
  const timer = useRef(null);
  const boxRef = useRef(null);

  useEffect(() => {
    const onDoc = (e) => { if (boxRef.current && !boxRef.current.contains(e.target)) setOpen(false); };
    document.addEventListener('click', onDoc);
    return () => document.removeEventListener('click', onDoc);
  }, []);

  const fmtPlace = (p) => {
    const a = p.address || {};
    const parts = [];
    if (a.house_number && a.road) parts.push(`${a.house_number} ${a.road}`);
    else if (a.road) parts.push(a.road);
    const town = a.suburb || a.village || a.town || a.city;
    if (town) parts.push(town);
    if (a.county) parts.push(a.county);
    if (a.postcode) parts.push(a.postcode.toUpperCase());
    return parts.length ? parts.join(', ') : p.display_name;
  };

  const onInput = (v) => {
    onChange(v);
    clearTimeout(timer.current);
    if (v.trim().length < 3) { setOpen(false); return; }
    timer.current = setTimeout(() => {
      setSearching(true); setOpen(true);
      fetch('https://nominatim.openstreetmap.org/search?' + new URLSearchParams({ q: v, countrycodes: 'gb', format: 'json', addressdetails: '1', limit: '6' }), { headers: { 'Accept-Language': 'en' } })
        .then((r) => r.json()).then((d) => setResults(d || [])).catch(() => setResults([])).finally(() => setSearching(false));
    }, 400);
  };

  return (
    <div className="bf-ac" ref={boxRef}>
      <input className={`bf-input ${error ? 'err' : ''}`} value={value} autoComplete="off"
        placeholder="Start typing your address or postcode…" onChange={(e) => onInput(e.target.value)} onFocus={() => value.length >= 3 && results.length && setOpen(true)} />
      {open && (
        <div className="bf-ac-drop">
          {searching && <div className="bf-ac-msg"><i className="fas fa-circle-notch fa-spin" /> Searching…</div>}
          {!searching && results.length === 0 && <div className="bf-ac-msg">No matches — type your address manually.</div>}
          {!searching && results.map((p, i) => {
            const label = fmtPlace(p);
            return (
              <div key={i} className="bf-ac-item" onMouseDown={(e) => { e.preventDefault(); onChange(label); setOpen(false); }}>
                <i className="fas fa-location-dot" /><span>{label}</span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function SuccessCard() {
  return (
    <div className="bf-success">
      <div className="bf-success-card">
        <div className="bf-success-ico"><i className="fas fa-check" /></div>
        <h1>Payment Confirmed</h1>
        <p>Your booking with Sparkle Pro Maintenance Ltd is confirmed. A receipt with your full cost breakdown has been emailed to you, and our team has been notified. We will confirm the final schedule with you shortly.</p>
        <a href="/" className="bf-success-btn"><i className="fas fa-house" /> Return to Homepage</a>
      </div>
    </div>
  );
}

function QuoteSuccessCard({ quoteRef }) {
  return (
    <div className="bf-success">
      <div className="bf-success-card">
        <div className="bf-success-ico"><i className="fas fa-paper-plane" /></div>
        <h1>Quote Requested</h1>
        <p>Thank you — your request {quoteRef && quoteRef !== 'received' ? <>(ref <strong>{quoteRef}</strong>) </> : ''}has been sent to our team and a confirmation is on its way to your email. We'll review the details and reply shortly with a firm price and a secure payment link.</p>
        <a href="/" className="bf-success-btn"><i className="fas fa-house" /> Return to Homepage</a>
      </div>
    </div>
  );
}
