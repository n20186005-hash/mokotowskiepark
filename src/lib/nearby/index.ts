import { localeTags, locales, siteConfig, type AppLocale } from '@/config';
import data from './places.json';

export type VisitType = 'park' | 'ticket' | 'public' | 'exterior' | 'market';
export type Place = {
  slug: string;
  kind: VisitType;
  localName: string;
  street: string;
  district: string;
  minutes: string;
  source: string;
  operator: string;
  photoSource?: string;
  hours?: '24h' | 'dreszer' | 'ujazdowski';
  ha?: number;
  opened?: string;
  text: Record<AppLocale, { name: string; guide: string }>;
};

export const places: readonly Place[] = data as Place[];
export const nearbyPath = (locale: string, slug?: string) =>
  `/${locale}/nearby${slug ? `/${slug}` : ''}`;

export function nearbyAlternates(locale: AppLocale, slug?: string) {
  const url = (language: AppLocale) => siteConfig.baseUrl + nearbyPath(language, slug);
  return {
    canonical: url(locale),
    languages: {
      ...Object.fromEntries(locales.map((language) => [localeTags[language], url(language)])),
      'x-default': url('pl'),
    },
  };
}

export function placeMap(place: Place) {
  return 'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent(`${place.localName}, ${place.street}, Warszawa`);
}

export function placePhoto(place: Place) {
  return `/nearby/${place.slug}.webp`;
}
