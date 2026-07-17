import Link from 'next/link';
import Topbar from '@/components/Topbar';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Preloader from '@/components/Preloader';
import CookieConsent from '@/components/CookieConsent';
import BackToTop from '@/components/BackToTop';
import ScrollReveal from '@/components/ScrollReveal';
import SparkleCanvas from '@/components/SparkleCanvas';
import BeforeAfterSlider from '@/components/BeforeAfterSlider';

export const metadata = {
  title: 'Sparkle Pro Maintenance Ltd | Clean. Care. Excel.',
  description: 'Professional cleaning and property maintenance services for homes, landlords, and businesses across Corby, Kettering and Northamptonshire.',
};

export default function Home() {
  return (
    <>
      <Preloader />
      <Topbar />
      <Navbar />

      {/* Hero */}
      <section className="spm-hero-v2" id="hero" style={{ position: 'relative', overflow: 'hidden' }}>
        <SparkleCanvas id="heroSparkleCanvas" maxCount={120} density={6000} maxAlpha={0.55} />
        <div className="hero-angle-divider"></div>
        <div className="hero-left">
          <div className="hero-left-line"></div>
          <h1 className="h-title">
            Professional
            <span className="t-blue">Cleaning &amp;</span>
            <span className="t-ghost">Maintenance</span>
          </h1>
          <p className="h-sub">Sparkle Pro Maintenance Ltd delivers reliable, detail-focused cleaning and property care for homes, landlords, tenants, and businesses across Northamptonshire.</p>
          <div className="h-actions">
            <Link href="/contact" className="btn-spm-primary"><i className="fas fa-file-alt"></i> Get a Free Quote</Link>
            <Link href="/booking" className="btn-spm-outline">
              <i className="fas fa-calendar-check"></i> Book a Service
            </Link>
          </div>
          <div className="h-divider"></div>
          <div className="h-stats">
            <div className="h-stat"><div className="n">2<em>+</em></div><div className="l">Years Experience</div></div>
            <div className="h-stat"><div className="n">100<em>%</em></div><div className="l">Satisfaction Focus</div></div>
            <div className="h-stat"><div className="n">6<em>+</em></div><div className="l">Services</div></div>
          </div>
          <div className="hero-scroll-hint"><span className="scroll-line"></span>Scroll to explore</div>
        </div>
        <div className="hero-right">
          <div className="hero-bg-glow"></div>
          <div className="hero-dot-grid"></div>
          <div className="hero-dot-grid-2"></div>
          <div className="hero-dual-cards">
            <div className="hero-svc-card hero-svc-card--left"><div className="hero-svc-img"><img src="/img/newa.webp" alt="Professional cleaning service" /></div></div>
            <div className="hero-svc-card hero-svc-card--right"><div className="hero-svc-img"><img src="/img/suit.png" alt="Property maintenance service" /></div></div>
          </div>
        </div>
      </section>

      {/* Contact Strip */}
      <div className="spm-contact-strip">
        <div className="container-fluid px-0">
          <div className="row g-0">
            <div className="col-md-4">
              <div className="strip-item"><div className="strip-icon"><i className="fas fa-map-marker-alt"></i></div><div className="strip-text"><strong>Service Area</strong><span>Around Northamptonshire</span></div></div>
            </div>
            <div className="col-md-4">
              <a href="mailto:info@sparkle-pro.co.uk" className="text-decoration-none">
                <div className="strip-item"><div className="strip-icon"><i className="fas fa-envelope"></i></div><div className="strip-text"><strong>Email Us</strong><span>info@sparkle-pro.co.uk</span></div></div>
              </a>
            </div>
            <div className="col-md-4">
              <a href="tel:+447577688685" className="text-decoration-none">
                <div className="strip-item"><div className="strip-icon"><i className="fas fa-phone"></i></div><div className="strip-text"><strong>Call Us</strong><span>+44 7577 688685</span></div></div>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* About */}
      <section className="spm-section" id="about">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-5 reveal-left">
              <div className="spm-about-img-wrap">
                <img src="/img/newd.webp" alt="Sparkle Pro team cleaning a property" />
                <div className="spm-about-badge"><span className="num">2+</span><span className="lbl">Years<br />Experience</span></div>
              </div>
            </div>
            <div className="col-lg-7 reveal-right">
              <span className="section-label">About Us</span>
              <h2 className="section-title">We Clean &amp; <span>Maintain</span> with Purpose</h2>
              <p className="mb-4" style={{ color: 'var(--spm-text)' }}>Sparkle Pro Maintenance Ltd is a professional cleaning and property maintenance company committed to delivering high-quality, reliable, and detail-focused services. We help homeowners, landlords, tenants, and businesses maintain clean, safe, and well-presented spaces.</p>
              <ul className="spm-check-list mb-5">
                {['Reliable and punctual service every time', 'High attention to detail — no corner is missed', 'Flexible booking options around your schedule', 'Affordable and transparent pricing', 'Friendly, trustworthy, and professional team', 'Customer satisfaction is always our priority'].map((item) => (
                  <li key={item}><i className="fas fa-check"></i> {item}</li>
                ))}
              </ul>
              <div className="d-flex flex-wrap gap-3">
                <Link href="/about" className="btn-spm-primary">Learn More About Us</Link>
                <Link href="/contact" className="btn-spm-dark">Contact Us</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="spm-section" id="services" style={{ background: 'var(--spm-bg)' }}>
        <div className="container">
          <div className="text-center mb-5">
            <span className="section-label reveal">Our Services</span>
            <h2 className="section-title reveal">Everything Your Property Needs</h2>
            <p className="section-subtitle mx-auto reveal">From regular domestic cleaning to full property maintenance — we cover it all.</p>
          </div>
          <div className="row g-4">
            {[
              { icon: 'fas fa-home', title: 'Domestic Cleaning', desc: 'Regular and one-off home cleaning tailored to your schedule and specific needs. Weekly, bi-weekly, or monthly.' },
              { icon: 'fas fa-spray-can', title: 'Deep Cleaning', desc: 'Thorough top-to-bottom cleaning for a complete refresh — kitchens, bathrooms, floors, and hard-to-reach areas.' },
              { icon: 'fas fa-key', title: 'End of Tenancy', desc: 'Detailed cleaning designed to meet landlord and letting agent standards. Perfect for moving in or moving out.' },
              { icon: 'fas fa-building', title: 'Commercial Cleaning', desc: 'Professional cleaning for offices and business environments — maintaining a hygienic, productive workspace.' },
              { icon: 'fas fa-tools', title: 'Property Maintenance', desc: 'General upkeep, light repairs, and ongoing property care — keeping your property safe and well-presented.' },
              { icon: 'fas fa-sliders-h', title: 'Custom Packages', desc: 'Flexible solutions built around your specific requirements — tailored cleaning plans for any property size.' },
            ].map(({ icon, title, desc }, i) => (
              <div key={title} className={`col-md-6 col-lg-4 reveal delay-${(i % 4) + 1}`}>
                <div className="spm-service-card">
                  <div className="spm-service-icon"><i className={icon}></i></div>
                  <h5>{title}</h5>
                  <p>{desc}</p>
                  <Link href="/services" className="spm-service-link">View Details <i className="fas fa-arrow-right"></i></Link>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-5 reveal">
            <Link href="/services" className="btn-spm-primary">View All Services <i className="fas fa-arrow-right ms-1"></i></Link>
          </div>
        </div>
      </section>

      {/* Before & After */}
      <section className="spm-ba-section spm-section" style={{ position: 'relative', overflow: 'hidden' }}>
        <SparkleCanvas id="sparkleCanvas" />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="text-center mb-5">
            <span className="section-label" style={{ color: 'var(--spm-primary-mid)' }}>Our Work</span>
            <h2 className="section-title" style={{ color: '#fff' }}>See the <span>Sparkle</span> Difference</h2>
            <p className="section-subtitle mx-auto" style={{ color: 'rgba(255,255,255,0.6)' }}>Drag the slider to reveal the before &amp; after transformation.</p>
          </div>
          <div className="row g-4">
            <div className="col-md-4 reveal delay-1"><BeforeAfterSlider before="/img/phase1b.jpg" after="/img/phase1.jpg" /></div>
            <div className="col-md-4 reveal delay-2"><BeforeAfterSlider before="/img/phase2b.jpg" after="/img/phase2.jpg" /></div>
            <div className="col-md-4 reveal delay-3"><BeforeAfterSlider before="/img/phase3b.jpg" after="/img/phase3.jpg" /></div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="spm-section">
        <div className="container">
          <div className="row g-5 align-items-center">
            <div className="col-lg-5 reveal-left">
              <div className="spm-years-card">
                <span className="cert-icon"><i className="fas fa-certificate"></i></span>
                <span className="big-num">2+</span>
                <span className="big-label">Years of Excellence</span>
                <p className="mt-3 mb-0" style={{ fontSize: '0.9rem', opacity: 0.8 }}>Trusted by homeowners, landlords &amp; businesses across Northamptonshire.</p>
              </div>
            </div>
            <div className="col-lg-7 reveal-right">
              <span className="section-label">Why Choose Us</span>
              <h2 className="section-title mb-4">We Go the Extra <span>Mile</span></h2>
              <div className="row g-2">
                {[
                  { icon: 'fas fa-clock', title: 'Reliable & Punctual', desc: 'We show up on time, every time — no excuses.' },
                  { icon: 'fas fa-search', title: 'Attention to Detail', desc: 'We clean every corner — nothing is overlooked.' },
                  { icon: 'fas fa-calendar-alt', title: 'Flexible Booking', desc: 'Schedule around your life — we fit your timetable.' },
                  { icon: 'fas fa-pound-sign', title: 'Transparent Pricing', desc: 'Clear, upfront pricing — no hidden surprises.' },
                  { icon: 'fas fa-shield-alt', title: 'Trustworthy Team', desc: 'Professional, vetted staff you can trust in your home.' },
                  { icon: 'fas fa-star', title: 'Satisfaction Focused', desc: "We're not done until you're completely satisfied." },
                ].map(({ icon, title, desc }) => (
                  <div key={title} className="col-md-6">
                    <div className="spm-why-item">
                      <div className="spm-why-icon"><i className={icon}></i></div>
                      <div><h6>{title}</h6><p>{desc}</p></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="spm-process-section spm-section">
        <div className="container">
          <div className="text-center mb-5">
            <span className="section-label reveal">How It Works</span>
            <h2 className="section-title reveal">Simple <span>4-Step</span> Process</h2>
          </div>
          <div className="row g-0">
            {[
              { n: 1, title: 'Request a Quote', desc: 'Contact us online, by phone, or WhatsApp for a free, no-obligation quote.' },
              { n: 2, title: 'Confirm Booking', desc: 'We confirm your appointment and discuss any specific requirements.' },
              { n: 3, title: 'We Deliver', desc: 'Our professional team arrives on time and delivers exceptional results.' },
              { n: 4, title: "You're Satisfied", desc: "We ensure you're happy with the result — your peace of mind matters." },
            ].map(({ n, title, desc }, i) => (
              <div key={n} className={`col-6 col-lg-3 reveal delay-${i + 1}`}>
                <div className="spm-step position-relative">
                  <div className="spm-step-num">{n}</div>
                  <h5>{title}</h5>
                  <p>{desc}</p>
                  {i < 3 && <div className="spm-step-connector d-none d-lg-block"></div>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="spm-cta-section spm-section-sm">
        <div className="container">
          <div className="content row align-items-center g-4">
            <div className="col-lg-8">
              <h2 className="mb-2" style={{ color: '#fff', fontSize: 'clamp(1.6rem,3vw,2.4rem)', fontWeight: 900 }}>Need a Clean You Can Trust?</h2>
              <p className="mb-0" style={{ color: 'rgba(255,255,255,0.8)', fontSize: '1.05rem' }}>Sparkle Pro Maintenance Ltd — <em>Clean. Care. Excel.</em> Request your free quote today.</p>
            </div>
            <div className="col-lg-4 text-lg-end d-flex flex-wrap gap-3 justify-content-lg-end">
              <Link href="/contact" className="btn-spm-outline"><i className="fas fa-file-alt"></i> Free Quote</Link>
              <a href="https://wa.me/447577688685" target="_blank" rel="noopener" className="btn-spm-outline"><i className="fab fa-whatsapp"></i> WhatsApp</a>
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
