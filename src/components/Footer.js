import Link from 'next/link';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="spm-footer">
      <div className="container">
        <div className="row g-5">
          <div className="col-lg-4 col-md-6">
            <div className="footer-brand mb-4">
              <div className="brand-name"><span>SPARKLE</span> PRO</div>
              <span className="tagline">Clean. Care. Excel.</span>
            </div>
            <p>Professional cleaning and property maintenance services for homes, landlords, and businesses across Corby, Kettering, and Northamptonshire.</p>
            <div className="spm-footer-social">
              <a href="https://www.facebook.com/share/1CkZBJoebF/?mibextid=wwXIfr" target="_blank" rel="noopener" aria-label="Facebook"><i className="fab fa-facebook-f"></i></a>
              <a href="https://www.tiktok.com/@sparklepromaintenance_uk?_r=1&_t=ZN-95rXhtjRYXu" target="_blank" rel="noopener" aria-label="TikTok"><i className="fab fa-tiktok"></i></a>
              <a href="https://www.instagram.com/sparklepromaintenance_uk?igsh=b253aHJleWluZXJz" target="_blank" rel="noopener" aria-label="Instagram"><i className="fab fa-instagram"></i></a>
              <a href="https://wa.me/447577688685" target="_blank" rel="noopener" aria-label="WhatsApp"><i className="fab fa-whatsapp"></i></a>
            </div>
          </div>
          <div className="col-lg-2 col-md-6 col-sm-6">
            <h5>Quick Links</h5>
            <ul className="footer-links">
              {[['/', 'Home'], ['/about', 'About Us'], ['/services', 'Services'], ['/pricing', 'Pricing'], ['/faq', 'FAQ'], ['/contact', 'Contact Us']].map(([href, label]) => (
                <li key={href}><Link href={href}><i className="fas fa-chevron-right"></i> {label}</Link></li>
              ))}
            </ul>
          </div>
          <div className="col-lg-3 col-md-6 col-sm-6">
            <h5>Our Services</h5>
            <ul className="footer-links">
              {[['Standard Home Cleaning', 'standard'], ['Airbnb / BnB Cleaning', 'airbnb'], ['Office Cleaning', 'office'], ['Carpet Wash Cleaning', 'carpet'], ['Appliance Cleaning', 'appliance'], ['Commercial Cleaning', '']].map(([s, key]) => (
                <li key={s}><Link href={key ? `/booking?service=${key}` : '/contact'}><i className="fas fa-chevron-right"></i> {s}</Link></li>
              ))}
            </ul>
          </div>
          <div className="col-lg-3 col-md-6">
            <h5>Get In Touch</h5>
            <div className="footer-contact-item"><i className="fas fa-map-marker-alt"></i><span>Corby/Kettering &amp; surrounding Northamptonshire areas</span></div>
            <div className="footer-contact-item"><i className="fas fa-phone"></i><a href="tel:+447577688685">+44 7577 688685</a></div>
            <div className="footer-contact-item"><i className="fas fa-envelope"></i><a href="mailto:info@sparkle-pro.co.uk">info@sparkle-pro.co.uk</a></div>
            <div className="footer-contact-item"><i className="fab fa-whatsapp"></i><a href="https://wa.me/447577688685" target="_blank" rel="noopener">Message on WhatsApp</a></div>
            <div className="mt-4">
              <Link href="/contact" className="btn-spm-primary" style={{ padding: '12px 24px', fontSize: '0.82rem' }}>Request a Free Quote</Link>
            </div>
          </div>
        </div>
      </div>
      <div className="spm-footer-bottom mt-5">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6 text-center text-md-start">
              <p className="m-0">&copy; {year} <Link href="/">Sparkle Pro Maintenance Ltd</Link>. All Rights Reserved.</p>
            </div>
            <div className="col-md-6 text-center text-md-end mt-2 mt-md-0">
              <Link href="/privacy" className="me-3">Privacy Policy</Link>
              <Link href="/privacy" className="me-3">Terms &amp; Conditions</Link>
              <span className="footer-credit">Designed by <a href="https://apps.xtrapush.space" target="_blank" rel="noopener" className="xtrapush-credit">Xtrapush</a></span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
