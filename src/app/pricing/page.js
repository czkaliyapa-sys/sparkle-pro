import Link from 'next/link';
import Topbar from '@/components/Topbar';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Preloader from '@/components/Preloader';
import CookieConsent from '@/components/CookieConsent';
import BackToTop from '@/components/BackToTop';
import ScrollReveal from '@/components/ScrollReveal';

export const metadata = {
  title: 'Pricing | Sparkle Pro Maintenance Ltd',
  description: 'Transparent, affordable pricing for all our cleaning and property maintenance services. Get a free, no-obligation quote today.',
};

const ADDONS = [
  { icon: 'fas fa-box-open', label: 'Inside Cupboards & Wardrobes', price: 20 },
  { icon: 'fas fa-fire', label: 'Oven Deep Clean', price: 30 },
  { icon: 'fas fa-snowflake', label: 'Fridge & Freezer Clean', price: 20 },
  { icon: 'fas fa-window-maximize', label: 'Inside Window Cleaning', price: 20 },
  { icon: 'fas fa-tshirt', label: 'Extra Ironing', price: 20 },
  { icon: 'fas fa-couch', label: 'Carpet Shampooing', price: 20 },
];

export default function PricingPage() {
  return (
    <>
      <Preloader />
      <Topbar />
      <Navbar />

      <div className="spm-page-header">
        <div className="container">
          <div className="header-content row align-items-center">
            <div className="col-md-7">
              <h1>Transparent Pricing</h1>
              <p style={{ color: 'rgba(255,255,255,0.7)', margin: 0, fontSize: '1.05rem' }}>Affordable, fair pricing — no hidden fees, ever.</p>
            </div>
            <div className="col-md-5 text-md-end mt-3 mt-md-0">
              <nav className="spm-breadcrumb justify-content-md-end">
                <Link href="/">Home</Link>
                <span><i className="fas fa-chevron-right" style={{ fontSize: '0.7rem' }}></i></span>
                <span className="active">Pricing</span>
              </nav>
            </div>
          </div>
        </div>
      </div>

      {/* Intro */}
      <section className="spm-section-sm" style={{ background: 'var(--spm-light)' }}>
        <div className="container">
          <div className="row align-items-center g-4">
            <div className="col-lg-7 reveal-left">
              <span className="section-label">Our Pricing</span>
              <h2 className="section-title">Clear &amp; <span>Flexible</span> Pricing</h2>
              <p style={{ color: 'var(--spm-text)' }}>We offer flexible and affordable pricing based on your property and service needs. Our pricing is transparent — you know exactly what you&apos;re paying before we begin.</p>
              <ul className="spm-check-list mt-2">
                {['Property size and number of rooms', 'Type of service required', 'Frequency of cleaning visits', 'Level of detail and any add-ons'].map((item) => (
                  <li key={item}><i className="fas fa-check"></i> {item}</li>
                ))}
              </ul>
            </div>
            <div className="col-lg-5 reveal-right">
              <div style={{ background: '#fff', borderRadius: 'var(--spm-radius-lg)', padding: '32px', border: '2px solid var(--spm-border)', boxShadow: 'var(--spm-shadow)' }}>
                <div style={{ textAlign: 'center', marginBottom: '20px' }}>
                  <div style={{ width: '64px', height: '64px', background: 'var(--spm-primary)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 14px', fontSize: '1.6rem', color: '#fff' }}>
                    <i className="fas fa-tags"></i>
                  </div>
                  <h5 style={{ fontFamily: 'var(--spm-font-head)', fontWeight: 800, color: 'var(--spm-dark)' }}>Free No-Obligation Quote</h5>
                  <p style={{ color: 'var(--spm-muted)', fontSize: '0.9rem', margin: 0 }}>Not sure of the cost? Contact us and we&apos;ll provide a personalised quote for free.</p>
                </div>
                <Link href="/contact" className="btn-spm-primary w-100" style={{ justifyContent: 'center' }}>
                  <i className="fas fa-file-alt"></i> Request a Free Quote
                </Link>
                <div className="text-center mt-3">
                  <a href="https://wa.me/447577688685" target="_blank" rel="noopener" style={{ fontFamily: 'var(--spm-font-head)', fontSize: '0.85rem', fontWeight: 600, color: 'var(--spm-primary)', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                    <i className="fab fa-whatsapp"></i> Or message us on WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="spm-section">
        <div className="container">
          <div className="text-center mb-5">
            <span className="section-label reveal">Service Rates</span>
            <h2 className="section-title reveal">Our Standard <span>Rates</span></h2>
            <p className="section-subtitle mx-auto reveal">Starting prices. Final quotes provided after discussing your specific requirements.</p>
          </div>
          <div className="row g-4">
            <div className="col-md-6 col-lg-4 reveal delay-1">
              <div className="spm-pricing-card">
                <div className="spm-pricing-tag">Customised</div>
                <h4>Standard Home Cleaning</h4>
                <div className="price-tag" style={{ fontSize: '1.4rem', margin: '12px 0 8px' }}>Custom<span className="per"> quote</span></div>
                <p style={{ fontSize: '0.88rem', color: 'var(--spm-muted)' }}>Tailored to your property layout, rooms &amp; requirements.</p>
                <ul>
                  {['Dusting & vacuuming', 'Kitchen & bathroom surfaces', 'Mopping floors', 'Bedroom cleaning', 'Weekly, bi-weekly or one-off'].map((f) => <li key={f}><i className="fas fa-check-circle"></i> {f}</li>)}
                </ul>
                <Link href="/contact" className="btn-spm-primary" style={{ width: '100%', justifyContent: 'center' }}>Get a Quote</Link>
              </div>
            </div>

            <div className="col-md-6 col-lg-4 reveal delay-2">
              <div className="spm-pricing-card featured">
                <div className="spm-pricing-tag">Per Bedroom</div>
                <h4>End of Tenancy Cleaning</h4>
                <div className="price-tag"><span className="currency">£</span>50<span className="per">/bedroom</span></div>
                <p style={{ fontSize: '0.88rem', opacity: 0.85 }}>Full property clean meeting landlord &amp; letting agent standards.</p>
                <ul>
                  {['All rooms cleaned thoroughly', 'Kitchen deep clean', 'Bathroom sanitisation', 'Skirting boards & doors', 'Move-in/move-out ready'].map((f) => <li key={f}><i className="fas fa-check-circle"></i> {f}</li>)}
                </ul>
                <Link href="/contact" className="btn-spm-outline" style={{ width: '100%', justifyContent: 'center', borderColor: '#fff' }}>Get a Quote</Link>
              </div>
            </div>

            <div className="col-md-6 col-lg-4 reveal delay-3">
              <div className="spm-pricing-card">
                <div className="spm-pricing-tag">Hourly Rate</div>
                <h4>Office Cleaning</h4>
                <div className="price-tag"><span className="currency">£</span>40<span className="per">/hr</span></div>
                <p style={{ fontSize: '0.88rem', color: 'var(--spm-muted)' }}>Maintain a clean, professional and hygienic workspace.</p>
                <ul>
                  {['Desk & surface cleaning', 'Communal areas', 'Kitchen/staff areas', 'Toilets & washrooms', 'Scheduled slots available'].map((f) => <li key={f}><i className="fas fa-check-circle"></i> {f}</li>)}
                </ul>
                <Link href="/contact" className="btn-spm-primary" style={{ width: '100%', justifyContent: 'center' }}>Get a Quote</Link>
              </div>
            </div>

            <div className="col-md-6 col-lg-4 reveal delay-1">
              <div className="spm-pricing-card">
                <div className="spm-pricing-tag">Per Room</div>
                <h4>AirBnB / BnB Cleaning</h4>
                <div className="price-tag"><span className="currency">£</span>25<span className="per">/room</span></div>
                <p style={{ fontSize: '0.88rem', color: 'var(--spm-muted)' }}>Quick, efficient turnaround cleaning for short-let properties.</p>
                <ul>
                  {['Guest-ready presentation', 'Linen change (if provided)', 'Kitchen & bathroom reset', 'Fast turnaround', 'Add-ons available'].map((f) => <li key={f}><i className="fas fa-check-circle"></i> {f}</li>)}
                </ul>
                <Link href="/contact" className="btn-spm-primary" style={{ width: '100%', justifyContent: 'center' }}>Get a Quote</Link>
              </div>
            </div>

            <div className="col-md-6 col-lg-4 reveal delay-2">
              <div className="spm-pricing-card">
                <div className="spm-pricing-tag">Quote-Based</div>
                <h4>Deep Cleaning</h4>
                <div className="price-tag" style={{ fontSize: '1.4rem', margin: '12px 0 8px' }}>Custom<span className="per"> price</span></div>
                <p style={{ fontSize: '0.88rem', color: 'var(--spm-muted)' }}>Intensive cleaning tailored to the size and condition of your property.</p>
                <ul>
                  {['Top-to-bottom clean', 'Inside appliances', 'Hard-to-reach areas', 'Full refresh & reset', 'Personalised quote'].map((f) => <li key={f}><i className="fas fa-check-circle"></i> {f}</li>)}
                </ul>
                <Link href="/contact" className="btn-spm-primary" style={{ width: '100%', justifyContent: 'center' }}>Get a Quote</Link>
              </div>
            </div>

            <div className="col-md-6 col-lg-4 reveal delay-3">
              <div className="spm-pricing-card">
                <div className="spm-pricing-tag">Quote-Based</div>
                <h4>Property Maintenance</h4>
                <div className="price-tag" style={{ fontSize: '1.4rem', margin: '12px 0 8px' }}>Custom<span className="per"> price</span></div>
                <p style={{ fontSize: '0.88rem', color: 'var(--spm-muted)' }}>General upkeep and light repairs — priced per job or on a contract basis.</p>
                <ul>
                  {['General upkeep', 'Light repairs', 'Ongoing property care', 'Landlord-friendly', 'Personalised quote'].map((f) => <li key={f}><i className="fas fa-check-circle"></i> {f}</li>)}
                </ul>
                <Link href="/contact" className="btn-spm-primary" style={{ width: '100%', justifyContent: 'center' }}>Get a Quote</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Add-ons */}
      <section className="spm-section" style={{ background: 'var(--spm-bg)' }}>
        <div className="container">
          <div className="text-center mb-5">
            <span className="section-label reveal">Extras</span>
            <h2 className="section-title reveal">Add-Ons — <span>From £20</span></h2>
            <p className="section-subtitle mx-auto reveal">Enhance your clean with any of our popular extras. Standard add-ons £20 — Oven Deep Clean £30.</p>
          </div>
          <div className="row justify-content-center g-3">
            {ADDONS.map(({ icon, label, price }, i) => (
              <div key={label} className={`col-6 col-sm-4 col-md-3 col-lg-2 reveal delay-${i + 1}`}>
                <div style={{ background: '#fff', borderRadius: 'var(--spm-radius)', border: '1px solid var(--spm-border)', padding: '24px 16px', textAlign: 'center', height: '100%' }}>
                  <div style={{ width: '52px', height: '52px', background: 'var(--spm-light)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px', fontSize: '1.2rem', color: 'var(--spm-primary)' }}>
                    <i className={icon}></i>
                  </div>
                  <p style={{ fontFamily: 'var(--spm-font-head)', fontSize: '0.8rem', fontWeight: 700, color: 'var(--spm-dark)', marginBottom: '6px' }}>{label}</p>
                  <span style={{ fontFamily: 'var(--spm-font-head)', fontSize: '1rem', fontWeight: 900, color: 'var(--spm-primary)' }}>+ £{price}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Commercial note */}
      <section className="spm-section-sm">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <div style={{ background: 'var(--spm-light)', borderRadius: 'var(--spm-radius-lg)', padding: '44px', textAlign: 'center', border: '2px solid var(--spm-border)' }} className="reveal">
                <i className="fas fa-building" style={{ fontSize: '2.5rem', color: 'var(--spm-primary)', marginBottom: '16px', display: 'block' }}></i>
                <h3 style={{ fontFamily: 'var(--spm-font-head)', fontWeight: 800, color: 'var(--spm-dark)', marginBottom: '12px' }}>Commercial &amp; Custom Packages</h3>
                <p style={{ color: 'var(--spm-text)', fontSize: '1rem', marginBottom: '24px' }}>For commercial cleaning, large properties, and bespoke packages, we provide personalised quotes based on your specific needs.</p>
                <div className="d-flex flex-wrap gap-3 justify-content-center">
                  <Link href="/contact" className="btn-spm-primary"><i className="fas fa-file-alt"></i> Request a Quote</Link>
                  <a href="https://wa.me/447577688685" target="_blank" rel="noopener" className="btn-spm-dark"><i className="fab fa-whatsapp"></i> WhatsApp Us</a>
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
              <h2 className="mb-2" style={{ color: '#fff', fontWeight: 900 }}>Ready to Book Your Clean?</h2>
              <p className="mb-0" style={{ color: 'rgba(255,255,255,0.8)' }}>Contact us today for your free, personalised quote — no obligation.</p>
            </div>
            <div className="col-lg-4 text-lg-end d-flex flex-wrap gap-3 justify-content-lg-end">
              <Link href="/contact" className="btn-spm-outline"><i className="fas fa-file-alt"></i> Free Quote</Link>
              <a href="tel:+447577688685" className="btn-spm-outline"><i className="fas fa-phone"></i> Call Us</a>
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
