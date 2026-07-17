'use client';
import { useState } from 'react';
import Link from 'next/link';
import Topbar from '@/components/Topbar';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Preloader from '@/components/Preloader';
import CookieConsent from '@/components/CookieConsent';
import BackToTop from '@/components/BackToTop';
import ScrollReveal from '@/components/ScrollReveal';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', service: '', subject: '', message: '' });
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);
    try {
      const res = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
      const data = await res.json();
      setStatus(data);
      if (data.success) setForm({ name: '', email: '', phone: '', service: '', subject: '', message: '' });
    } catch {
      setStatus({ success: false, message: 'Something went wrong. Please try again or contact us directly.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Preloader />
      <Topbar />
      <Navbar />

      <div className="spm-page-header">
        <div className="container">
          <div className="header-content row align-items-center">
            <div className="col-md-7">
              <h1>Get In Touch</h1>
              <p style={{ color: 'rgba(255,255,255,0.7)', margin: 0, fontSize: '1.05rem' }}>We&apos;d love to hear from you — request a quote or book a service today.</p>
            </div>
            <div className="col-md-5 text-md-end mt-3 mt-md-0">
              <nav className="spm-breadcrumb justify-content-md-end">
                <Link href="/">Home</Link>
                <span><i className="fas fa-chevron-right" style={{ fontSize: '0.7rem' }}></i></span>
                <span className="active">Contact Us</span>
              </nav>
            </div>
          </div>
        </div>
      </div>

      {/* Contact info strip */}
      <section className="spm-section-sm" style={{ background: 'var(--spm-bg)' }}>
        <div className="container">
          <div className="row g-4 justify-content-center">
            {[
              { icon: 'fas fa-phone', title: 'Call Us', value: '+44 7577 688685', href: 'tel:+447577688685', note: 'Mon–Sat: 8am–7pm' },
              { icon: 'fas fa-envelope', title: 'Email Us', value: 'info@sparkle-pro.co.uk', href: 'mailto:info@sparkle-pro.co.uk', note: 'We reply within 24 hours' },
              { icon: 'fas fa-map-marker-alt', title: 'Service Area', value: 'Corby & Kettering', href: null, note: '+ surrounding Northamptonshire areas' },
            ].map(({ icon, title, value, href, note }) => (
              <div key={title} className="col-md-4 reveal delay-1">
                <div style={{ background: '#fff', borderRadius: 'var(--spm-radius-lg)', padding: '32px 24px', textAlign: 'center', border: '1px solid var(--spm-border)', boxShadow: 'var(--spm-shadow)', height: '100%' }}>
                  <div style={{ width: '60px', height: '60px', background: 'var(--spm-light)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px', fontSize: '1.4rem', color: 'var(--spm-primary)' }}>
                    <i className={icon}></i>
                  </div>
                  <h6 style={{ fontFamily: 'var(--spm-font-head)', fontWeight: 700, marginBottom: '8px', color: 'var(--spm-dark)' }}>{title}</h6>
                  {href ? (
                    <a href={href} style={{ color: 'var(--spm-primary)', fontWeight: 700, fontFamily: 'var(--spm-font-head)', fontSize: '1rem' }}>{value}</a>
                  ) : (
                    <span style={{ color: 'var(--spm-primary)', fontWeight: 700, fontFamily: 'var(--spm-font-head)' }}>{value}</span>
                  )}
                  <p style={{ fontSize: '0.83rem', color: 'var(--spm-muted)', marginTop: '6px', marginBottom: 0 }}>{note}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main contact */}
      <section className="spm-section">
        <div className="container">
          <div className="row g-5 align-items-start">
            <div className="col-lg-7 reveal-left">
              <span className="section-label">Send a Message</span>
              <h2 className="section-title mb-2">Request a <span>Free Quote</span></h2>
              <p className="mb-4" style={{ color: 'var(--spm-muted)' }}>Fill in the form below and we&apos;ll get back to you with a personalised, no-obligation quote.</p>
              <div className="spm-contact-card">
                <form id="contactForm" className="spm-form" onSubmit={handleSubmit} noValidate>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label>Your Name <span style={{ color: '#e53e3e' }}>*</span></label>
                      <input type="text" name="name" className="form-control" placeholder="e.g. John Smith" required value={form.name} onChange={handleChange} />
                    </div>
                    <div className="col-md-6">
                      <label>Email Address <span style={{ color: '#e53e3e' }}>*</span></label>
                      <input type="email" name="email" className="form-control" placeholder="john@email.com" required value={form.email} onChange={handleChange} />
                    </div>
                    <div className="col-md-6">
                      <label>Phone Number</label>
                      <input type="tel" name="phone" className="form-control" placeholder="+44 7700 000000" value={form.phone} onChange={handleChange} />
                    </div>
                    <div className="col-md-6">
                      <label>Service Required <span style={{ color: '#e53e3e' }}>*</span></label>
                      <select name="service" className="form-select" required value={form.service} onChange={handleChange}>
                        <option value="">— Select a service —</option>
                        {['Standard Home Cleaning', 'Airbnb / BnB Cleaning', 'Office Cleaning', 'Carpet Wash Cleaning', 'Appliance Cleaning', 'Commercial Cleaning', 'Other'].map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </div>
                    <div className="col-12">
                      <label>Subject <span style={{ color: '#e53e3e' }}>*</span></label>
                      <input type="text" name="subject" className="form-control" placeholder="e.g. Quote for 3-bedroom end of tenancy clean" required value={form.subject} onChange={handleChange} />
                    </div>
                    <div className="col-12">
                      <label>Your Message <span style={{ color: '#e53e3e' }}>*</span></label>
                      <textarea name="message" className="form-control" rows="5" placeholder="Tell us about your property, location, and what you need..." required value={form.message} onChange={handleChange}></textarea>
                    </div>
                    <div className="col-12">
                      <button type="submit" className="btn-spm-primary" style={{ width: '100%', justifyContent: 'center', padding: '15px' }} disabled={loading}>
                        {loading ? <><i className="fas fa-spinner fa-spin me-2"></i>Sending...</> : <><i className="fas fa-paper-plane"></i> Send Message</>}
                      </button>
                    </div>
                  </div>
                  {status && (
                    <div className={`alert alert-${status.success ? 'success' : 'danger'} mt-3`} style={{ borderRadius: '10px' }}>
                      {status.message}
                    </div>
                  )}
                </form>
              </div>
            </div>

            <div className="col-lg-5 reveal-right">
              <span className="section-label">Quick Contact</span>
              <h2 className="section-title mb-4">Other Ways to <span>Reach Us</span></h2>
              <a href="https://wa.me/447577688685" target="_blank" rel="noopener" style={{ display: 'block', textDecoration: 'none', marginBottom: '20px' }}>
                <div style={{ background: 'linear-gradient(135deg,#25d366,#128c7e)', borderRadius: 'var(--spm-radius-lg)', padding: '24px', display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <i className="fab fa-whatsapp" style={{ fontSize: '2.2rem', color: '#fff', flexShrink: 0 }}></i>
                  <div>
                    <strong style={{ display: 'block', color: '#fff', fontFamily: 'var(--spm-font-head)', fontSize: '0.95rem', fontWeight: 700 }}>Message Us on WhatsApp</strong>
                    <span style={{ color: 'rgba(255,255,255,0.85)', fontSize: '0.85rem' }}>Fastest way to get a quick booking or quote</span>
                  </div>
                </div>
              </a>

              <div style={{ background: '#fff', borderRadius: 'var(--spm-radius-lg)', padding: '28px', border: '1px solid var(--spm-border)', marginBottom: '20px' }}>
                <h6 style={{ fontFamily: 'var(--spm-font-head)', fontWeight: 700, color: 'var(--spm-dark)', marginBottom: '16px' }}>Follow Us on Social Media</h6>
                <p style={{ fontSize: '0.9rem', color: 'var(--spm-muted)', marginBottom: '16px' }}>Stay updated with our latest work, tips, and special offers.</p>
                <div className="spm-social-contact">
                  <a href="https://www.facebook.com/share/1JSYQUomTC/?mibextid=wwXIfr" target="_blank" rel="noopener" title="Facebook"><i className="fab fa-facebook-f"></i></a>
                  <a href="https://www.instagram.com/sparkle_coo?igsh=cmxoYXUzaGRiY3I3&utm_source=qr" target="_blank" rel="noopener" title="Instagram"><i className="fab fa-instagram"></i></a>
                  <a href="https://www.tiktok.com/@sparkleprocleaning0?_t=ZN-8wtp8C2fSWE&_r=1" target="_blank" rel="noopener" title="TikTok"><i className="fab fa-tiktok"></i></a>
                </div>
              </div>

              <div className="spm-area-map">
                <i className="fas fa-map-marker-alt"></i>
                <h6 style={{ fontFamily: 'var(--spm-font-head)', fontWeight: 700, color: 'var(--spm-dark)', marginBottom: '8px' }}>Our Service Area</h6>
                <p style={{ color: 'var(--spm-muted)', fontSize: '0.88rem', marginBottom: '12px' }}>We operate across Corby, Kettering, and surrounding Northamptonshire areas.</p>
                <div className="area-chips">
                  {['Corby', 'Kettering', 'Wellingborough', 'Northampton', 'Desborough', 'Rothwell', 'Burton Latimer'].map((a) => (
                    <span key={a} className="area-chip">{a}</span>
                  ))}
                </div>
                <p style={{ fontSize: '0.8rem', color: 'var(--spm-muted)', marginTop: '12px', marginBottom: 0 }}>
                  Not sure if we cover your area? <a href="tel:+447577688685" style={{ color: 'var(--spm-primary)', fontWeight: 600 }}>Just call us.</a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="spm-cta-section spm-section-sm">
        <div className="container">
          <div className="content row align-items-center g-4">
            <div className="col-lg-8">
              <h2 className="mb-2" style={{ color: '#fff', fontWeight: 900 }}>Sparkle Pro Maintenance Ltd</h2>
              <p className="mb-0" style={{ color: 'rgba(255,255,255,0.8)' }}>Clean. Care. Excel. — Professional cleaning &amp; property maintenance you can trust.</p>
            </div>
            <div className="col-lg-4 text-lg-end d-flex flex-wrap gap-3 justify-content-lg-end">
              <Link href="/services" className="btn-spm-outline"><i className="fas fa-list"></i> Our Services</Link>
              <Link href="/pricing" className="btn-spm-outline"><i className="fas fa-tags"></i> View Pricing</Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <BackToTop />
      <CookieConsent />
      <ScrollReveal />
    </>
  );
}
