import type { APIRoute } from 'astro';

const SITE_URL = 'https://toledopolebarns.com';
const LAST_MOD = '2026-12-17';

const ROUTES = [
  { path: '/', priority: '1.0', changefreq: 'weekly' },
  { path: '/services/', priority: '0.9', changefreq: 'monthly' },
  { path: '/residential-structures/', priority: '0.9', changefreq: 'monthly' },
  { path: '/commercial-structures/', priority: '0.9', changefreq: 'monthly' },
  { path: '/agricultural-and-equestrian-structures/', priority: '0.9', changefreq: 'monthly' },
  { path: '/material-packages/', priority: '0.85', changefreq: 'monthly' },
  { path: '/concrete/', priority: '0.85', changefreq: 'monthly' },
  { path: '/gallery/', priority: '0.9', changefreq: 'weekly' },
  { path: '/about/', priority: '0.8', changefreq: 'monthly' },
  { path: '/financing/', priority: '0.8', changefreq: 'monthly' },
  { path: '/contact/', priority: '0.85', changefreq: 'monthly' },
  { path: '/privacy-policy/', priority: '0.3', changefreq: 'yearly' },
];

export const GET: APIRoute = () => {
  const urls = ROUTES.map(
    (r) => `  <url>
    <loc>${SITE_URL}${r.path}</loc>
    <lastmod>${LAST_MOD}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
  </url>`
  ).join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
