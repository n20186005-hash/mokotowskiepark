import type { MetadataRoute } from 'next';
import { siteConfig, locales, localeTags } from '@/config';

import { nearbyAlternates, places } from '@/lib/nearby';

const paths = ['', '/privacy', '/terms', '/cookies'];

/** Single-locale topic pages (each exists in exactly one language). */
const topicPages: { locale: string; slug: string; tag: string }[] = [
  { locale: 'pl', slug: 'mapa', tag: 'pl-PL' },
  { locale: 'pl', slug: 'dojazd', tag: 'pl-PL' },
  { locale: 'pl', slug: 'parking', tag: 'pl-PL' },
  { locale: 'pl', slug: 'atrakcje', tag: 'pl-PL' },
  { locale: 'en', slug: 'things-to-do', tag: 'en' },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const main = paths.flatMap((path) =>
    locales.map((locale) => ({
      url: `${siteConfig.baseUrl}/${locale}${path}`,
      lastModified: new Date(siteConfig.lastUpdated),
      changeFrequency: 'monthly' as const,
      priority: path === '' ? 1 : 0.4,
      alternates: {
        languages: {
          ...Object.fromEntries(
            locales.map((loc) => [localeTags[loc], `${siteConfig.baseUrl}/${loc}${path}`])
          ),
          'x-default': `${siteConfig.baseUrl}/pl${path}`,
        },
      },
    }))
  );

  const topics = topicPages.map((t) => {
    const url = `${siteConfig.baseUrl}/${t.locale}/${t.slug}`;
    return {
      url,
      lastModified: new Date(siteConfig.lastUpdated),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
      alternates: {
        languages: {
          [t.tag]: url,
          'x-default': url,
        },
      },
    };
  });

  const nearby = locales.flatMap((locale) =>
    [undefined, ...places.map((place) => place.slug)].map((slug) => {
      const { canonical, languages } = nearbyAlternates(locale, slug);
      return { url: canonical, alternates: { languages } };
    })
  );

  return [...main, ...topics, ...nearby];
}
