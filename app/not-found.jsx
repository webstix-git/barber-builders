import Link from 'next/link';

export const metadata = {
  title: "Page Not Found | Barber Builders",
  description: "The page you requested is unavailable or may have moved. Browse Barber Builders pages to continue.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <>
      <main id="main">
        <section className="page-hero page-hero--inner">
          <img src="/images/exterior-ranch-front.jpg" alt="" fetchPriority="high" />
          <div className="container page-hero-body">
            <h1>Page Not Found</h1>
            <p>The page you requested is unavailable or may have moved. Browse the site pages below to continue.</p>
          </div>
        </section>

        <nav className="breadcrumb-bar" aria-label="Breadcrumb">
          <div className="container">
            <ol className="breadcrumb">
              <li><Link href="/">Home</Link></li>
              <li aria-current="page">Page Not Found</li>
            </ol>
          </div>
        </nav>

        <section className="section">
          <div className="container">
            <div className="prose">
              <h2>Main Pages</h2>
              <ul className="link-list">
                <li><Link href="/">Home</Link></li>
                <li><Link href="/about">About Us</Link></li>
                <li><Link href="/services">Services</Link></li>
                <li><Link href="/work">Our Work</Link></li>
                <li><Link href="/testimonials">Testimonials</Link></li>
                <li><Link href="/contact">Contact Us</Link></li>
              </ul>

              <h2>Services</h2>
              <ul className="link-list">
                <li><Link href="/services#custom-homes">Custom Homes</Link></li>
                <li><Link href="/services#additions">Additions</Link></li>
                <li><Link href="/services#remodels">Remodels</Link></li>
                <li><Link href="/services#kitchens">Kitchens &amp; Baths</Link></li>
                <li><Link href="/services#screen-porches">Screen Porches</Link></li>
                <li><Link href="/services#decks">Decks</Link></li>
              </ul>
            </div>
            <div className="btn-row">
              <Link className="btn btn--outline" href="/">Back to Home</Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
