import type { APIRoute } from 'astro';

export const GET: APIRoute = async () => {
  const siteUrl = 'https://limasync.com';
  const lastMod = new Date().toISOString().split('T')[0];

  const localeAlternates = [
    { lang: 'es', url: `${siteUrl}/` },
    { lang: 'en', url: `${siteUrl}/en/` },
    { lang: 'pt', url: `${siteUrl}/pt/` },
    { lang: 'fr', url: `${siteUrl}/fr/` },
    { lang: 'de', url: `${siteUrl}/de/` },
    { lang: 'it', url: `${siteUrl}/it/` },
    { lang: 'x-default', url: `${siteUrl}/` },
  ];

  const pages = [
    { loc: `${siteUrl}/`, changefreq: 'weekly', priority: '1.0', translations: localeAlternates },
    { loc: `${siteUrl}/servicios`, changefreq: 'weekly', priority: '0.9', translations: [] },
    { loc: `${siteUrl}/faq`, changefreq: 'monthly', priority: '0.8', translations: [] },
    { loc: `${siteUrl}/en/`, changefreq: 'weekly', priority: '0.8', translations: localeAlternates },
    { loc: `${siteUrl}/pt/`, changefreq: 'weekly', priority: '0.7', translations: localeAlternates },
    { loc: `${siteUrl}/fr/`, changefreq: 'weekly', priority: '0.7', translations: localeAlternates },
    { loc: `${siteUrl}/de/`, changefreq: 'weekly', priority: '0.7', translations: localeAlternates },
    { loc: `${siteUrl}/it/`, changefreq: 'weekly', priority: '0.7', translations: localeAlternates },
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${pages
  .map(
    (page) => `  <url>
    <loc>${page.loc}</loc>
    <lastmod>${lastMod}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>${
      page.translations.length
        ? '\n' +
          page.translations
            .map((t) => `    <xhtml:link rel="alternate" hreflang="${t.lang}" href="${t.url}"/>`)
            .join('\n')
        : ''
    }
  </url>`
  )
  .join('\n')}
</urlset>`;

  return new Response(xml.trim(), {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'X-Content-Type-Options': 'nosniff',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  });
};
