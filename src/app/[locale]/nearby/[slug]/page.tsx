import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { PlaceGuide } from '@/components/NearbyGuide';
import { localeTags, siteConfig, type AppLocale } from '@/config';
import { nearbyAlternates, nearbyPath, placeMap, placePhoto, places } from '@/lib/nearby';
import { nearbyLabels } from '@/lib/nearby/labels';

type Props = { params: Promise<{ locale: AppLocale; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return places.map(({ slug }) => ({ slug }));
}

function findPlace(slug: string) {
  const place = places.find((item) => item.slug === slug);
  if (!place) notFound();
  return place;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const place = findPlace(slug);
  const t = nearbyLabels(locale);
  const copy = place.text[locale];
  const title = `${copy.name} · ${t.city}`;
  const alternates = nearbyAlternates(locale, slug);
  const images = place.photoSource ? [placePhoto(place)] : [];
  return {
    title,
    description: copy.guide,
    alternates,
    openGraph: { title, description: copy.guide, url: alternates.canonical, locale: localeTags[locale], images },
    twitter: { title, description: copy.guide, images },
  };
}

export default async function NearbyPlacePage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const place = findPlace(slug);
  const t = nearbyLabels(locale);
  const copy = place.text[locale];
  const url = nearbyAlternates(locale, slug).canonical;
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': place.kind === 'park' ? ['TouristAttraction', 'Park'] : 'TouristAttraction',
        '@id': url + '#place',
        url,
        name: copy.name,
        alternateName: place.localName,
        description: copy.guide,
        hasMap: placeMap(place),
        address: {
          '@type': 'PostalAddress',
          streetAddress: place.street,
          addressLocality: siteConfig.cityLocal,
          addressCountry: siteConfig.countryCode,
        },
        ...(place.photoSource && { image: siteConfig.baseUrl + placePhoto(place) }),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { name: siteConfig.name, item: `${siteConfig.baseUrl}/${locale}` },
          { name: t.directory, item: siteConfig.baseUrl + nearbyPath(locale) },
          { name: copy.name, item: url },
        ].map((item, index) => ({ '@type': 'ListItem', position: index + 1, ...item })),
      },
    ],
  };
  const related = places.filter((item) => item.slug !== slug && item.district === place.district).slice(0, 3);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, '\\u003c') }} />
      <PlaceGuide place={place} locale={locale} related={related} />
    </>
  );
}
