import Link from 'next/link';
import Topbar from '@/components/Topbar';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Preloader from '@/components/Preloader';
import CookieConsent from '@/components/CookieConsent';
import BackToTop from '@/components/BackToTop';

export const metadata = {
  title: 'Privacy Policy & Terms | Sparkle Pro Maintenance Ltd',
  description: 'Privacy policy and terms and conditions for Sparkle Pro Maintenance Ltd.',
};

export default function PrivacyPage() {
  return (
    <>
      <Preloader />
      <Topbar />
      <Navbar />

      <div className="spm-page-header">
        <div className="container">
          <div className="header-content row align-items-center">
            <div className="col-md-7">
              <h1>Privacy Policy &amp; Terms</h1>
              <p style={{ color: 'rgba(255,255,255,0.7)', margin: 0, fontSize: '1.05rem' }}>How we collect, use, and protect your information.</p>
            </div>
            <div className="col-md-5 text-md-end mt-3 mt-md-0">
              <nav className="spm-breadcrumb justify-content-md-end">
                <Link href="/">Home</Link>
                <span><i className="fas fa-chevron-right" style={{ fontSize: '0.7rem' }}></i></span>
                <span className="active">Privacy</span>
              </nav>
            </div>
          </div>
        </div>
      </div>

      <section className="spm-section">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-9">
              <div style={{ background: '#fff', borderRadius: 'var(--spm-radius-lg)', padding: '48px', border: '1px solid var(--spm-border)', boxShadow: 'var(--spm-shadow)' }}>
                <h2 style={{ fontFamily: 'var(--spm-font-head)', fontWeight: 800, color: 'var(--spm-dark)', marginBottom: '8px' }}>Privacy Policy</h2>
                <p style={{ color: 'var(--spm-muted)', fontSize: '0.85rem', marginBottom: '32px' }}>Last updated: 2025</p>

                {[
                  { title: '1. Information We Collect', body: 'We collect information you provide directly to us, such as your name, email address, phone number, and service requirements when you submit a contact form or booking request. We may also collect information automatically when you visit our website, such as your IP address and browser type.' },
                  { title: '2. How We Use Your Information', body: 'We use the information we collect to: respond to your enquiries and booking requests; send you confirmations and updates about your service; improve our website and services; comply with legal obligations.' },
                  { title: '3. Information Sharing', body: 'We do not sell, trade, or otherwise transfer your personal information to third parties. We may share your information with trusted service providers who assist us in operating our website and conducting our business, provided they agree to keep this information confidential.' },
                  { title: '4. Cookies', body: 'Our website uses cookies to enhance your browsing experience. You can choose to accept or decline cookies. Most web browsers automatically accept cookies, but you can usually modify your browser setting to decline cookies if you prefer.' },
                  { title: '5. Data Security', body: 'We implement appropriate security measures to protect your personal information against unauthorised access, alteration, disclosure, or destruction. However, no method of transmission over the Internet is 100% secure.' },
                  { title: '6. Your Rights', body: 'You have the right to access, correct, or delete your personal information. To exercise these rights, please contact us at info@sparkle-pro.co.uk.' },
                  { title: '7. Contact Us', body: 'If you have questions about this Privacy Policy, please contact us at: Sparkle Pro Maintenance Ltd, Corby, Northamptonshire. Email: info@sparkle-pro.co.uk | Phone: +44 7577 688685.' },
                ].map(({ title, body }) => (
                  <div key={title} style={{ marginBottom: '28px' }}>
                    <h5 style={{ fontFamily: 'var(--spm-font-head)', fontWeight: 700, color: 'var(--spm-dark)', marginBottom: '10px' }}>{title}</h5>
                    <p style={{ color: 'var(--spm-text)', lineHeight: 1.8, margin: 0 }}>{body}</p>
                  </div>
                ))}

                <hr style={{ borderColor: 'var(--spm-border)', margin: '40px 0' }} />

                <h2 style={{ fontFamily: 'var(--spm-font-head)', fontWeight: 800, color: 'var(--spm-dark)', marginBottom: '8px' }}>Terms &amp; Conditions</h2>
                <p style={{ color: 'var(--spm-muted)', fontSize: '0.85rem', marginBottom: '32px' }}>Last updated: 2025</p>

                {[
                  { title: '1. Services', body: 'Sparkle Pro Maintenance Ltd provides professional cleaning and property maintenance services. All services are subject to availability and prior agreement.' },
                  { title: '2. Bookings & Cancellations', body: 'Bookings can be made via our website, phone, email, or WhatsApp. We require at least 24 hours\' notice for cancellations or rescheduling. Cancellations made with less than 24 hours\' notice may be subject to a cancellation fee.' },
                  { title: '3. Payment', body: 'Payment terms will be agreed upon booking. We accept bank transfer and online payments via our secure payment system. All prices are in GBP and include VAT where applicable.' },
                  { title: '4. Liability', body: 'Sparkle Pro Maintenance Ltd takes care to provide excellent service, but we cannot be held liable for pre-existing damage or wear. Any concerns should be reported immediately after the service.' },
                  { title: '5. Changes to Terms', body: 'We reserve the right to modify these terms at any time. Changes will be effective upon posting to our website. Continued use of our services constitutes acceptance of the updated terms.' },
                ].map(({ title, body }) => (
                  <div key={title} style={{ marginBottom: '28px' }}>
                    <h5 style={{ fontFamily: 'var(--spm-font-head)', fontWeight: 700, color: 'var(--spm-dark)', marginBottom: '10px' }}>{title}</h5>
                    <p style={{ color: 'var(--spm-text)', lineHeight: 1.8, margin: 0 }}>{body}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <BackToTop />
      <CookieConsent />
    </>
  );
}
