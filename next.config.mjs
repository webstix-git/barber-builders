/** @type {import('next').NextConfig} */
const nextConfig = {
  // Keeps links and bookmarks to the old site and .html page addresses working.
  async redirects() {
    return [
      { source: '/index.html', destination: '/', permanent: true },
      { source: '/:page.html', destination: '/:page', permanent: true },
      { source: '/contact-us', destination: '/contact', permanent: true },
      { source: '/see-our-work', destination: '/work', permanent: true },
      { source: '/copy-of-see-our-work', destination: '/work', permanent: true },
      { source: '/lotsforsale', destination: '/', permanent: true },
      { source: '/copy-of-finished-work', destination: '/', permanent: true },
    ];
  },
};

export default nextConfig;
