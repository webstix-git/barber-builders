export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.barberbuildersinc.com').replace(/\/+$/, '');
export const SITE_NAME = 'Barber Builders';

export const BUSINESS_ID = `${SITE_URL}/#business`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export const SERVICES = [
  { name: 'Custom Homes', anchor: 'custom-homes', description: 'Design-build custom homes planned and built around the way you live.' },
  { name: 'Additions', anchor: 'additions', description: 'Sunrooms, primary suites, garages, and living space additions matched to your existing home.' },
  { name: 'Remodels', anchor: 'remodels', description: 'Whole-home and room remodels, open-concept layouts, and finish upgrades.' },
  { name: 'Kitchens', anchor: 'kitchens', description: 'Custom kitchen layouts, islands, cabinetry, and countertops.' },
  { name: 'Bathrooms', anchor: 'baths', description: 'Primary suites, family baths, tile showers, and vanities.' },
  { name: 'Screen Porches', anchor: 'screen-porches', description: 'Screened and three-season porches with wood ceilings, fans, and lighting.' },
  { name: 'Decks', anchor: 'decks', description: 'Wood and composite decks with custom railings, stairs, and pergolas.' },
];

export function pageMetadata({ title, description, path, image, imageAlt, noindex = false }) {
  const images = image ? [{ url: image, alt: imageAlt || title }] : undefined;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      siteName: SITE_NAME,
      locale: 'en_US',
      url: path,
      title,
      description,
      images,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: image ? [image] : undefined,
    },
    ...(noindex && { robots: { index: false, follow: true } }),
  };
}

export function breadcrumbJsonLd(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

export const businessJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'HomeAndConstructionBusiness',
      '@id': BUSINESS_ID,
      name: 'Barber Builders Inc.',
      alternateName: SITE_NAME,
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/images/barber-builders-logo.png`,
      image: `${SITE_URL}/images/great-room-fireplace.jpg`,
      description: 'Custom home builder in Eau Claire, WI building custom homes, additions, remodels, kitchens, bathrooms, screen porches, and decks across the Chippewa Valley.',
      foundingDate: '2014',
      telephone: '+1-715-828-7780',
      email: 'barberbuilders@icloud.com',
      areaServed: [
        { '@type': 'City', name: 'Eau Claire, WI' },
        { '@type': 'AdministrativeArea', name: 'Chippewa Valley, WI' },
        { '@type': 'AdministrativeArea', name: 'Western Wisconsin' },
      ],
      sameAs: ['https://www.facebook.com/profile.php?id=100063575473506'],
      memberOf: {
        '@type': 'Organization',
        name: 'Chippewa Valley Home Builders Association',
        url: 'https://cvhomebuilders.com/',
      },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Building services',
        itemListElement: SERVICES.map((s) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: s.name, url: `${SITE_URL}/services#${s.anchor}` },
        })),
      },
    },
    {
      '@type': 'WebSite',
      '@id': WEBSITE_ID,
      url: `${SITE_URL}/`,
      name: SITE_NAME,
      inLanguage: 'en-US',
      publisher: { '@id': BUSINESS_ID },
    },
  ],
};

export function JsonLd({ data }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}
