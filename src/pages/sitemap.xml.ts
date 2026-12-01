import type { APIRoute } from 'astro';
import { getAbsoluteLocaleUrl } from 'astro:i18n';
import { legalCopy, legalDocuments } from '../content/legal';
import { locales } from '../i18n';

export const GET: APIRoute = () => {
  const urls = locales.flatMap((locale) => [
    getAbsoluteLocaleUrl(locale),
    ...legalDocuments.map((page) => getAbsoluteLocaleUrl(locale, legalCopy[locale].documents[page].slug)),
  ]);
  const entries = urls.map((url) => `  <url><loc>${url.replaceAll('&', '&amp;')}</loc></url>`);
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries,
    '</urlset>',
    '',
  ].join('\n');

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
