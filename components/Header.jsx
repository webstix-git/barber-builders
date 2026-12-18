'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

export default function Header() {
  const pathname = usePathname();
  const menuToggle = useRef(null);
  const [servicesOpen, setServicesOpen] = useState(false);

  // The header stays mounted between pages, so close the mobile menu after each navigation as a full page load would.
  useEffect(() => {
    if (menuToggle.current) menuToggle.current.checked = false;
    setServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    const input = menuToggle.current;
    if (!input) return undefined;
    const closeServices = () => {
      if (!input.checked) setServicesOpen(false);
    };
    input.addEventListener('change', closeServices);
    return () => input.removeEventListener('change', closeServices);
  }, []);

  const page = pathname === '/thank-you' ? '/contact' : pathname;
  const current = (href) => (page === href ? 'page' : undefined);

  return (
    <header className="site-header">
      <div className="container">
        <Link className="logo" href="/" aria-label="Barber Builders home">{" "}
          <img className="logo-mark" src="/images/barber-builders-logo.png" alt="Barber Builders logo" width="401" height="470" />{" "}
          <span className="logo-text"><span className="logo-name">Barber Builders</span><span className="logo-tag">Custom Homes</span></span>{" "}
        </Link>{" "}
        <input className="nav-toggle-input" type="checkbox" id="nav-toggle" ref={menuToggle} />{" "}
        <label className="nav-toggle" htmlFor="nav-toggle"><span className="nav-toggle-bars"></span><span className="visually-hidden">Menu</span></label>
        <label className="nav-overlay" htmlFor="nav-toggle" aria-hidden="true"></label>
        <nav className="main-nav" aria-label="Main">
          <ul className="nav-list">
            <li><Link href="/" aria-current={current('/')}>Home</Link></li>
            <li><Link href="/about" aria-current={current('/about')}>About Us</Link></li>
            <li className={servicesOpen ? 'has-dropdown is-open' : 'has-dropdown'}>
              <Link href="/services" aria-current={current('/services')}>Services<svg className="nav-caret" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></Link>
              <button className="nav-dropdown-toggle" type="button" aria-expanded={servicesOpen} aria-controls="services-menu" onClick={() => setServicesOpen((open) => !open)}>
                <span className="visually-hidden">Services menu</span>
                <svg className="nav-caret" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
              </button>
              <ul className="nav-dropdown" id="services-menu">
                <li><Link href="/services#custom-homes">Custom Homes</Link></li>
                <li><Link href="/services#additions">Additions</Link></li>
                <li><Link href="/services#remodels">Remodels</Link></li>
                <li><Link href="/services#kitchens">Kitchens &amp; Baths</Link></li>
              </ul>
            </li>
            <li><Link href="/work" aria-current={current('/work')}>See Our Work</Link></li>
            <li><Link href="/contact" aria-current={current('/contact')}>Contact Us</Link></li>
          </ul>
          <Link className="btn btn--primary" href="/contact">Start Your Project</Link>
        </nav>
      </div>
    </header>
  );
}
