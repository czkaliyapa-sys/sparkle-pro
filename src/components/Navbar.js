'use client';
import { useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const pathname = usePathname();

  useEffect(() => {
    const nav = document.getElementById('mainNav');
    if (!nav) return;
    const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isActive = (href) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  return (
    <nav className="navbar navbar-expand-lg spm-navbar" id="mainNav">
      <div className="container">
        <Link className="navbar-brand spm-logo-brand" href="/">
          <img src="/img/newlogo.jpg" alt="Sparkle Pro Maintenance Ltd" />
          <div className="brand-name-block">
            <span className="bn-top"><span>SPARKLE</span> PRO</span>
            <span className="bn-bottom">Maintenance Ltd &mdash; Clean. Care. Excel.</span>
          </div>
        </Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarMain" aria-controls="navbarMain" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarMain">
          <ul className="navbar-nav ms-auto align-items-lg-center">
            {[
              { href: '/', label: 'Home' },
              { href: '/about', label: 'About Us' },
              { href: '/services', label: 'Services' },
              { href: '/pricing', label: 'Pricing' },
              { href: '/faq', label: 'FAQ' },
              { href: '/contact', label: 'Contact' },
            ].map(({ href, label }) => (
              <li className="nav-item" key={href}>
                <Link className={`nav-link ${isActive(href) ? 'active' : ''}`} href={href}>{label}</Link>
              </li>
            ))}
            <li className="nav-item">
              <Link className="nav-link nav-cta" href="/contact">Get a Free Quote</Link>
            </li>
            <li className="nav-item ms-2">
              <Link className="nav-link nav-cta" href="/booking" style={{ background: 'var(--spm-primary-dark)', borderColor: 'var(--spm-primary-dark)' }}>
                <i className="fas fa-calendar-check" style={{ marginRight: '5px' }}></i>Book a Service
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
