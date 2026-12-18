import '../css/styles.css';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ScrollToTop from '../components/ScrollToTop';
import { SITE_URL, SITE_NAME, businessJsonLd, JsonLd } from '../lib/seo';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  robots: { index: true, follow: true },
  appleWebApp: {
    title: 'Barber Builders',
  },
};

export default function RootLayout({ children }) {
  return (
    // data-scroll-behavior lets Next.js turn off the stylesheet's smooth scrolling while it changes pages, so new pages open at the top instantly.
    <html lang="en" data-scroll-behavior="smooth">
      <head>
        <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-KD82K3KH"></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`,
          }}
        />
        <script
          defer
          data-site="7b3ccdad8a3f480b"
          data-endpoint="https://c--35090d08-71c8-4bb1-86cf-86e94c6a308a-prod.lovable.cloud/functions/v1/track-event"
          src="https://midwestfamilyportal.com/track.js"
        ></script>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Plus+Jakarta+Sans:wght@600;700&display=swap" rel="stylesheet" />
      </head>
      <body>
        <JsonLd data={businessJsonLd} />
        <a className="skip-link" href="#main">Skip to content</a>
        <Header />
        {children}
        <Footer />
        <ScrollToTop />
      </body>
    </html>
  );
}
