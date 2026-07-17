import Link from 'next/link';
import Topbar from '@/components/Topbar';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Preloader from '@/components/Preloader';
import CookieConsent from '@/components/CookieConsent';
import BackToTop from '@/components/BackToTop';
import BookingFlow from '@/components/BookingFlow';

export const metadata = {
  title: 'Book a Service | Sparkle Pro Maintenance Ltd',
  description: 'Book your cleaning or property maintenance service with Sparkle Pro Maintenance Ltd online — instant pricing, choose your slot, and pay securely.',
};

export default async function BookingPage({ searchParams }) {
  const sp = (await searchParams) || {};
  const initialService = typeof sp.service === 'string' ? sp.service : '';
  const initialStatus = typeof sp.status === 'string' ? sp.status : '';

  return (
    <>
      <Preloader />
      <Topbar />
      <Navbar />

      <div className="spm-page-header">
        <div className="container">
          <div className="header-content row align-items-center">
            <div className="col-md-7">
              <h1>Book a Service</h1>
              <p style={{ color: 'rgba(255,255,255,0.7)', margin: 0, fontSize: '1.05rem' }}>Instant pricing, choose your slot, and pay securely online.</p>
            </div>
            <div className="col-md-5 text-md-end mt-3 mt-md-0">
              <nav className="spm-breadcrumb justify-content-md-end">
                <Link href="/">Home</Link>
                <span><i className="fas fa-chevron-right" style={{ fontSize: '0.7rem' }}></i></span>
                <span className="active">Booking</span>
              </nav>
            </div>
          </div>
        </div>
      </div>

      <section className="spm-section" style={{ paddingTop: '36px' }}>
        <div className="container">
          <BookingFlow initialService={initialService} initialStatus={initialStatus} />
        </div>
      </section>

      <Footer />
      <BackToTop />
      <CookieConsent />
    </>
  );
}
