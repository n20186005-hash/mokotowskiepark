import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { NearbyCards, NearbyHero } from '@/components/NearbyGuide';
import type { AppLocale } from '@/config';
import { nearbyAlternates, places } from '@/lib/nearby';
import { nearbyLabels } from '@/lib/nearby/labels';

type Props = { params: Promise<{ locale: AppLocale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = nearbyLabels(locale);
  const alternates = nearbyAlternates(locale);
  return {
    title: t.directory,
    description: t.summary,
    alternates,
    openGraph: { title: t.directory, description: t.summary, url: alternates.canonical },
    twitter: { title: t.directory, description: t.summary },
  };
}

export default async function NearbyPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = nearbyLabels(locale);
  const districts = [...new Set(places.map((place) => place.district))];

  return (
    <>
      <NearbyHero locale={locale} title={t.directory} description={t.summary} />
      <div className="section-padding" style={{ background: 'var(--bg-secondary)' }}>
        <div className="max-w-6xl mx-auto space-y-10">
          {districts.map((district) => (
            <section key={district}>
              <h2 className="font-display text-2xl font-semibold mb-5">{district}</h2>
              <NearbyCards items={places.filter((place) => place.district === district)} locale={locale} />
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
