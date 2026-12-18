import Link from 'next/link';
import { pageMetadata, breadcrumbJsonLd, JsonLd } from '../../lib/seo';

export const metadata = pageMetadata({
  title: "Site Map | Barber Builders",
  description: "A complete list of pages on the Barber Builders website, including custom home, addition, remodel, kitchen, bath, porch, and deck services.",
  path: '/sitemap',
  image: '/images/exterior-ranch-front.jpg',
});

export default function SitemapPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Site Map', path: '/sitemap' }])} />
      <main id="main">
        <section className="page-hero page-hero--simple">
          <img src="/images/exterior-ranch-front.jpg" alt="" fetchPriority="high" />
          <div className="container">
            <h1>Site Map</h1>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="prose">
              <h2>Main pages</h2>
              <ul className="link-list">
                <li><Link href="/">Home</Link></li>
                <li><Link href="/about">About Us</Link></li>
                <li><Link href="/services">Services</Link></li>
                <li><Link href="/work">Our Work</Link></li>
                <li><Link href="/testimonials">Testimonials</Link></li>
                <li><Link href="/contact">Contact</Link></li>
              </ul>

              <h2>Services</h2>
              <ul className="link-list">
                <li><Link href="/services#custom-homes">Custom Homes</Link></li>
                <li><Link href="/services#additions">Additions</Link></li>
                <li><Link href="/services#remodels">Remodels</Link></li>
                <li><Link href="/services#kitchens">Kitchens</Link></li>
                <li><Link href="/services#baths">Bathrooms</Link></li>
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
