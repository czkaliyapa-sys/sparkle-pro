import Link from 'next/link';
import Topbar from '@/components/Topbar';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Preloader from '@/components/Preloader';
import CookieConsent from '@/components/CookieConsent';
import BackToTop from '@/components/BackToTop';
import ScrollReveal from '@/components/ScrollReveal';

export const metadata = {
  title: 'FAQ | Sparkle Pro Maintenance Ltd',
  description: 'Frequently asked questions about our cleaning and property maintenance services in Northamptonshire.',
};

const FAQS = [
  { icon: 'fas fa-map-marker-alt', q: 'What areas do you cover?', a: 'We are based in Corby and operate across Kettering and the wider Northamptonshire area including Wellingborough, Rothwell, Desborough, Burton Latimer, and Northampton. Contact us if you\'re unsure — we\'re happy to check!' },
  { icon: 'fas fa-spray-can', q: 'Do I need to provide cleaning supplies?', a: 'No — we bring all our own professional-grade cleaning products and equipment. However, if you have specific products you\'d prefer us to use, just let us know when booking.' },
  { icon: 'fas fa-calendar-check', q: 'How do I book a service?', a: 'You can book through our website using the "Book a Service" button, contact us via our contact page, call or email us directly, or message us on WhatsApp for a fast response.' },
  { icon: 'fas fa-times-circle', q: 'What is your cancellation policy?', a: 'We kindly ask for at least 24 hours\' notice for cancellations or rescheduling. Cancellations made with less than 24 hours\' notice may be subject to a cancellation fee. We understand life happens — just let us know as early as possible.' },
  { icon: 'fas fa-home', q: 'Do I need to be home during the cleaning?', a: 'Not necessarily. As long as we can access the property, we\'re happy to clean while you\'re out. You can leave access instructions when booking. Many of our clients are out while we work and return to a clean home!' },
  { icon: 'fas fa-clock', q: 'How long will the cleaning take?', a: 'Duration depends on the service booked and the size of your property. Fixed-price services (e.g. end of tenancy) include estimated timeframes in your quote. Hourly services are based on the number of hours you select. We\'ll give you a realistic estimate before we begin.' },
  { icon: 'fas fa-bolt', q: 'Do you offer same-day or emergency cleaning?', a: 'Yes, subject to availability! Please contact us directly via phone or WhatsApp to check for last-minute openings. We\'ll do our best to accommodate urgent requests.' },
  { icon: 'fas fa-sliders-h', q: 'Can I customise what gets cleaned?', a: 'Absolutely. We can tailor our service to focus on specific rooms, areas, or tasks that matter most to you. Just let us know your requirements when booking and we\'ll build a plan around your needs.' },
  { icon: 'fas fa-pound-sign', q: 'How do I get a quote?', a: 'You can request a free quote via our contact form, WhatsApp, phone, or email. For fixed-price services (End of Tenancy, AirBnB, Office Cleaning), you can get an instant estimate using our booking tool on the website.' },
  { icon: 'fas fa-shield-alt', q: 'Are your cleaners vetted and insured?', a: 'Yes — all our team members are vetted, professional, and trained to our high standards. We take pride in being a trustworthy, reliable service that you can confidently invite into your home or business.' },
];

export default function FAQPage() {
  return (
    <>
      <Preloader />
      <Topbar />
      <Navbar />

      <div className="spm-page-header">
        <div className="container">
          <div className="header-content row align-items-center">
            <div className="col-md-7">
              <h1>Frequently Asked Questions</h1>
              <p style={{ color: 'rgba(255,255,255,0.7)', margin: 0, fontSize: '1.05rem' }}>Find quick answers to common questions about our services.</p>
            </div>
            <div className="col-md-5 text-md-end mt-3 mt-md-0">
              <nav className="spm-breadcrumb justify-content-md-end">
                <Link href="/">Home</Link>
                <span><i className="fas fa-chevron-right" style={{ fontSize: '0.7rem' }}></i></span>
                <span className="active">FAQ</span>
              </nav>
            </div>
          </div>
        </div>
      </div>

      <section className="spm-section">
        <div className="container">
          <div className="row g-5 align-items-start">
            <div className="col-lg-8 reveal-left">
              <span className="section-label">Got Questions?</span>
              <h2 className="section-title mb-4">We&apos;ve Got <span>Answers</span></h2>
              <div className="accordion spm-faq-accordion" id="faqAccordion">
                {FAQS.map(({ icon, q, a }, i) => (
                  <div className="accordion-item" key={i}>
                    <h2 className="accordion-header">
                      <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target={`#faq${i}`}>
                        <i className={`${icon} me-3`} style={{ color: 'var(--spm-primary)' }}></i>
                        {q}
                      </button>
                    </h2>
                    <div id={`faq${i}`} className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                      <div className="accordion-body">{a}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="col-lg-4 reveal-right">
              <div style={{ background: 'var(--spm-light)', borderRadius: 'var(--spm-radius-lg)', padding: '36px', border: '2px solid var(--spm-border)', position: 'sticky', top: '100px' }}>
                <i className="fas fa-headset" style={{ fontSize: '2.5rem', color: 'var(--spm-primary)', marginBottom: '16px', display: 'block' }}></i>
                <h4 style={{ fontFamily: 'var(--spm-font-head)', fontWeight: 800, color: 'var(--spm-dark)', marginBottom: '12px' }}>Still Have Questions?</h4>
                <p style={{ color: 'var(--spm-muted)', fontSize: '0.9rem', marginBottom: '24px' }}>Can&apos;t find what you&apos;re looking for? Our friendly team is always happy to help.</p>
                <div className="d-flex flex-column gap-3">
                  <Link href="/contact" className="btn-spm-primary" style={{ justifyContent: 'center' }}><i className="fas fa-envelope"></i> Send Us a Message</Link>
                  <a href="tel:+447577688685" className="btn-spm-dark" style={{ justifyContent: 'center', background: 'var(--spm-dark)', color: '#fff' }}><i className="fas fa-phone"></i> +44 7577 688685</a>
                  <a href="https://wa.me/447577688685" target="_blank" rel="noopener" className="btn" style={{ background: '#25d366', color: '#fff', borderRadius: '50px', padding: '14px', fontFamily: 'var(--spm-font-head)', fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                    <i className="fab fa-whatsapp"></i> WhatsApp Us
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="spm-cta-section spm-section-sm">
        <div className="container">
          <div className="content row align-items-center g-4">
            <div className="col-lg-8">
              <h2 className="mb-2" style={{ color: '#fff', fontWeight: 900 }}>Ready to Book?</h2>
              <p className="mb-0" style={{ color: 'rgba(255,255,255,0.8)' }}>Get your free quote today — no obligation, no pressure.</p>
            </div>
            <div className="col-lg-4 text-lg-end d-flex flex-wrap gap-3 justify-content-lg-end">
              <Link href="/contact" className="btn-spm-outline"><i className="fas fa-file-alt"></i> Free Quote</Link>
              <Link href="/booking" className="btn-spm-outline"><i className="fas fa-calendar-check"></i> Book Now</Link>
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
