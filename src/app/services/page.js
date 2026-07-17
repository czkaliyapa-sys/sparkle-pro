import Link from 'next/link';
import Topbar from '@/components/Topbar';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Preloader from '@/components/Preloader';
import CookieConsent from '@/components/CookieConsent';
import BackToTop from '@/components/BackToTop';
import ScrollReveal from '@/components/ScrollReveal';

export const metadata = {
  title: 'Our Services | Sparkle Pro Maintenance Ltd',
  description: 'Explore the full range of cleaning and property maintenance services offered by Sparkle Pro Maintenance Ltd across Northamptonshire.',
};

const SERVICES = [
  { img: '/img/home.png', badge: 'Customised by rooms', icon: 'fas fa-home', title: 'Standard Home Cleaning', desc: 'Dusting, mopping, vacuuming, kitchen and bathroom surfaces, and full bedroom care — customised to your property layout and requirements.', cta: 'book', svc: 'standard' },
  { img: '/img/res.jpg', badge: 'From £25 / room', icon: 'fas fa-bed', title: 'Airbnb / BnB Cleaning', desc: 'Fast, reliable turnaround cleaning between guest stays — beds, bathrooms, kitchens and living spaces reset to a high standard.', cta: 'book', svc: 'airbnb' },
  { img: '/img/off.jpg', badge: 'From £40', icon: 'fas fa-briefcase', title: 'Office Cleaning', desc: 'Office and business cleaning to maintain a professional, hygienic workspace. Flexible scheduling to minimise disruption to your operations.', cta: 'book', svc: 'office' },
  { img: '/img/deep.jpg', badge: 'Per carpeted room', icon: 'fas fa-stream', title: 'Carpet Wash Cleaning', desc: 'Professional carpet washing for homes, Airbnb properties, offices, and end-of-tenancy cleans — priced by room and condition.', cta: 'book', svc: 'carpet' },
  { img: '/img/comm.jpg', badge: '£20 each · Oven £30', icon: 'fas fa-blender', title: 'Appliance Cleaning', desc: 'Individual appliance deep-cleaning — ovens, hobs, extractors, fridges, freezers, dishwashers, washing machines and more.', cta: 'book', svc: 'appliance' },
  { img: '/img/comm.jpg', badge: 'Quote-Based', icon: 'fas fa-building', title: 'Commercial Cleaning', desc: 'Larger or bespoke contracts to maintain a professional, hygienic workspace. Priced on a custom quote to suit your operations.', cta: 'quote' },
];

export default function ServicesPage() {
  return (
    <>
      <Preloader />
      <Topbar />
      <Navbar />

      <div className="spm-page-header">
        <div className="container">
          <div className="header-content row align-items-center">
            <div className="col-md-7">
              <h1>Our Services</h1>
              <p style={{ color: 'rgba(255,255,255,0.7)', margin: 0, fontSize: '1.05rem' }}>A full range of cleaning &amp; property maintenance solutions.</p>
            </div>
            <div className="col-md-5 text-md-end mt-3 mt-md-0">
              <nav className="spm-breadcrumb justify-content-md-end">
                <Link href="/">Home</Link>
                <span><i className="fas fa-chevron-right" style={{ fontSize: '0.7rem' }}></i></span>
                <span className="active">Services</span>
              </nav>
            </div>
          </div>
        </div>
      </div>

      <section className="spm-section">
        <div className="container">
          <div className="text-center mb-5">
            <span className="section-label reveal">What We Offer</span>
            <h2 className="section-title reveal">Comprehensive Cleaning &amp; <span>Maintenance</span></h2>
            <p className="section-subtitle mx-auto reveal">We provide a wide range of professional services tailored to meet the needs of homeowners, landlords, and businesses.</p>
          </div>
          <div className="row g-4">
            {SERVICES.map(({ img, badge, icon, title, desc, cta, svc }, i) => (
              <div key={title} className={`col-md-6 col-lg-4 reveal delay-${(i % 3) + 1}`}>
                <div className="spm-service-img-card">
                  <div className="card-img-wrap">
                    <img loading="lazy" src={img} alt={title} />
                    <span className="card-badge">{badge}</span>
                  </div>
                  <div className="card-body">
                    <div className="spm-service-icon mb-3" style={{ width: '48px', height: '48px', fontSize: '1.2rem' }}><i className={icon}></i></div>
                    <h5>{title}</h5>
                    <p>{desc}</p>
                    {cta === 'book' ? (
                      <Link href={`/booking?service=${svc}`} className="btn-spm-primary" style={{ fontSize: '0.83rem', padding: '11px 22px' }}>
                        <i className="fas fa-calendar-check me-1"></i> Book Now
                      </Link>
                    ) : (
                      <Link href="/contact" className="btn-spm-primary" style={{ fontSize: '0.83rem', padding: '11px 22px' }}>
                        <i className="fas fa-file-alt me-1"></i> Get a Quote
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            ))}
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
