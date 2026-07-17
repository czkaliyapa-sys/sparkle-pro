import Link from 'next/link';
import Topbar from '@/components/Topbar';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Preloader from '@/components/Preloader';
import CookieConsent from '@/components/CookieConsent';
import BackToTop from '@/components/BackToTop';
import ScrollReveal from '@/components/ScrollReveal';

export const metadata = {
  title: 'About Us | Sparkle Pro Maintenance Ltd',
  description: 'Learn about Sparkle Pro Maintenance Ltd — professional cleaning and property maintenance across Northamptonshire.',
};

export default function AboutPage() {
  return (
    <>
      <Preloader />
      <Topbar />
      <Navbar />

      <div className="spm-page-header">
        <div className="container">
          <div className="header-content row align-items-center">
            <div className="col-md-7">
              <h1>About Us</h1>
              <p style={{ color: 'rgba(255,255,255,0.7)', margin: 0, fontSize: '1.05rem' }}>The team behind Sparkle Pro Maintenance Ltd.</p>
            </div>
            <div className="col-md-5 text-md-end mt-3 mt-md-0">
              <nav className="spm-breadcrumb justify-content-md-end">
                <Link href="/">Home</Link>
                <span><i className="fas fa-chevron-right" style={{ fontSize: '0.7rem' }}></i></span>
                <span className="active">About Us</span>
              </nav>
            </div>
          </div>
        </div>
      </div>

      {/* Main About */}
      <section className="spm-section">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-5 reveal-left">
              <div className="spm-about-img-wrap">
                <img src="/img/newd.webp" alt="Sparkle Pro team" />
                <div className="spm-about-badge"><span className="num">2+</span><span className="lbl">Years<br />Experience</span></div>
              </div>
            </div>
            <div className="col-lg-7 reveal-right">
              <span className="section-label">Who We Are</span>
              <h2 className="section-title">We Clean &amp; <span>Maintain</span> with Purpose</h2>
              <p style={{ color: 'var(--spm-text)' }}>Sparkle Pro Maintenance Ltd is a professional cleaning and property maintenance company committed to delivering high-quality, reliable, and detail-focused services. We help homeowners, landlords, tenants, and businesses maintain clean, safe, and well-presented spaces.</p>
              <p style={{ color: 'var(--spm-text)' }}>Based in Corby, Northamptonshire, we serve the local community with pride. Our approach is simple: show up on time, work to the highest standard, and leave every property sparkling.</p>
              <ul className="spm-check-list mb-5">
                {['Reliable and punctual service every time', 'High attention to detail — no corner is missed', 'Flexible booking options around your schedule', 'Affordable and transparent pricing', 'Friendly, trustworthy, and professional team', 'Customer satisfaction is always our priority'].map((item) => (
                  <li key={item}><i className="fas fa-check"></i> {item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="spm-section" style={{ background: 'var(--spm-bg)' }}>
        <div className="container">
          <div className="text-center mb-5">
            <span className="section-label reveal">Our Values</span>
            <h2 className="section-title reveal">What <span>Drives</span> Us</h2>
          </div>
          <div className="row g-4">
            {[
              { icon: 'fas fa-star', title: 'Excellence', desc: 'We never cut corners. Every service is delivered to the highest possible standard, every time.' },
              { icon: 'fas fa-handshake', title: 'Integrity', desc: 'We are honest, transparent, and trustworthy. You always know exactly what you\'re getting.' },
              { icon: 'fas fa-heart', title: 'Care', desc: 'We treat every property as if it were our own, with genuine care and attention to detail.' },
              { icon: 'fas fa-users', title: 'Community', desc: 'We are proud to serve Corby, Kettering, and the wider Northamptonshire community.' },
            ].map(({ icon, title, desc }, i) => (
              <div key={title} className={`col-md-6 col-lg-3 reveal delay-${i + 1}`}>
                <div style={{ background: '#fff', borderRadius: 'var(--spm-radius-lg)', padding: '36px 28px', textAlign: 'center', border: '1px solid var(--spm-border)', boxShadow: 'var(--spm-shadow)', height: '100%' }}>
                  <div style={{ width: '64px', height: '64px', background: 'var(--spm-primary)', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', fontSize: '1.6rem', color: '#fff' }}>
                    <i className={icon}></i>
                  </div>
                  <h5 style={{ fontFamily: 'var(--spm-font-head)', fontWeight: 700, marginBottom: '10px' }}>{title}</h5>
                  <p style={{ fontSize: '0.9rem', color: 'var(--spm-muted)', margin: 0 }}>{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="spm-section-sm" style={{ background: 'var(--spm-primary)' }}>
        <div className="container">
          <div className="row g-4 justify-content-center text-center">
            {[['2+', 'Years in Business'], ['6+', 'Services Offered'], ['100%', 'Satisfaction Focus'], ['5★', 'Service Rating']].map(([num, label]) => (
              <div key={label} className="col-6 col-md-3">
                <div style={{ color: '#fff' }}>
                  <div style={{ fontFamily: 'var(--spm-font-head)', fontSize: '3rem', fontWeight: 900, lineHeight: 1 }}>{num}</div>
                  <div style={{ fontSize: '0.85rem', opacity: 0.85, fontWeight: 600, marginTop: '8px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why us */}
      <section className="spm-section">
        <div className="container">
          <div className="row g-5 align-items-center">
            <div className="col-lg-6 reveal-left">
              <span className="section-label">Why Choose Us</span>
              <h2 className="section-title mb-4">The <span>Sparkle Pro</span> Difference</h2>
              <div className="d-flex flex-column gap-3">
                {[
                  { icon: 'fas fa-check-circle', title: 'Professional Equipment', desc: 'We use only professional-grade, eco-friendly cleaning products.' },
                  { icon: 'fas fa-check-circle', title: 'Flexible Scheduling', desc: 'Morning, afternoon, or evening — we work around your timetable.' },
                  { icon: 'fas fa-check-circle', title: 'No Hidden Costs', desc: 'What we quote is what you pay. No surprises.' },
                  { icon: 'fas fa-check-circle', title: 'Satisfaction Guarantee', desc: "Not happy? We'll come back and fix it — that's our promise." },
                ].map(({ icon, title, desc }) => (
                  <div key={title} className="spm-value-item">
                    <i className={icon} style={{ color: 'var(--spm-primary)', fontSize: '1.2rem', marginTop: '2px', flexShrink: 0 }}></i>
                    <div>
                      <h6 style={{ fontFamily: 'var(--spm-font-head)', fontWeight: 700, marginBottom: '4px' }}>{title}</h6>
                      <p style={{ fontSize: '0.88rem', color: 'var(--spm-muted)', margin: 0 }}>{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="col-lg-6 reveal-right">
              <img src="/img/newa.webp" alt="Sparkle Pro cleaning service" style={{ borderRadius: 'var(--spm-radius-lg)', width: '100%', height: '420px', objectFit: 'cover', boxShadow: 'var(--spm-shadow-lg)' }} />
            </div>
          </div>
        </div>
      </section>

      <section className="spm-cta-section spm-section-sm">
        <div className="container">
          <div className="content row align-items-center g-4">
            <div className="col-lg-8">
              <h2 className="mb-2" style={{ color: '#fff', fontWeight: 900 }}>Ready to Work With Us?</h2>
              <p className="mb-0" style={{ color: 'rgba(255,255,255,0.8)' }}>Get your free quote today — no obligation, no pressure.</p>
            </div>
            <div className="col-lg-4 text-lg-end d-flex flex-wrap gap-3 justify-content-lg-end">
              <Link href="/contact" className="btn-spm-outline"><i className="fas fa-file-alt"></i> Free Quote</Link>
              <Link href="/services" className="btn-spm-outline"><i className="fas fa-list"></i> Our Services</Link>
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
