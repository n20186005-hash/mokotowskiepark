import Link from 'next/link';
import { siteConfig, type AppLocale } from '@/config';
import { TOPICS, TOPIC_LINKS, type TopicSlug } from '@/lib/topics';
import { nearbyPath } from '@/lib/nearby';
import { nearbyLabels } from '@/lib/nearby/labels';

export default function TopicView({
  slug,
  locale,
}: {
  slug: TopicSlug;
  locale: string;
}) {
  const c = TOPICS[slug];
  const appLocale = locale as AppLocale;
  const baseUrl = siteConfig.baseUrl;
  const selfUrl = `${baseUrl}/${locale}/${slug}`;
  const t = nearbyLabels(appLocale);
  const managerUrl = 'https://zzw.waw.pl/nasze-tereny/parki/park-pole-mokotowskie/';
  const homeUrl = `${baseUrl}/${locale}`;

  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: c.faq.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };

  const crumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Pole Mokotowskie',
        item: homeUrl,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: c.h1,
        item: selfUrl,
      },
    ],
  };

  const links = TOPIC_LINKS[appLocale] ?? [];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbLd) }}
      />

      {/* Top band — dark so the transparent fixed header stays legible */}
      <section
        className="pt-28 pb-12"
        style={{ background: 'var(--accent)', color: '#fff' }}
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <nav aria-label="Breadcrumb" className="text-sm opacity-80 mb-4">
            <Link href={homeUrl} className="hover:underline">
              Pole Mokotowskie
            </Link>
            <span className="mx-2">›</span>
            <span>{c.h1}</span>
          </nav>
          <h1
            className="font-display text-3xl sm:text-4xl md:text-5xl font-bold leading-tight mb-4"
          >
            {c.h1}
          </h1>
          <p className="text-base sm:text-lg opacity-90 max-w-2xl font-light">
            {c.metaDescription}
          </p>
        </div>
      </section>

      {/* Intro */}
      <section className="section-padding" style={{ background: 'var(--bg-primary)' }}>
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <p
            className="text-base sm:text-lg leading-relaxed"
            style={{ color: 'var(--text-secondary)' }}
          >
            {c.intro}
          </p>
          <div className="mt-6 rounded-xl p-5" style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)' }}>
            <h2 className="font-display text-xl font-semibold mb-3">{t.basics}</h2>
            <dl className="space-y-3 text-sm">
              <div><dt className="font-semibold">{t.operator}</dt><dd><a className="underline" href={managerUrl}>Zarząd Zieleni m.st. Warszawy</a></dd></div>
              <div><dt className="font-semibold">{t.address}</dt><dd>{siteConfig.streetAddress}, {t.city}</dd></div>
              <div><dt className="font-semibold">{t.transit}</dt><dd><a className="underline" href="https://www.wtp.waw.pl/">{t.tripPlanner}</a> · Metro Pole Mokotowskie</dd></div>
              <div><dt className="font-semibold">{t.reviews}</dt><dd><a className="underline" href={siteConfig.mapsUrl}>{t.map}</a></dd></div>
            </dl>
          </div>
        </div>
      </section>

      {/* Sections */}
      <section className="section-padding" style={{ background: 'var(--bg-secondary)' }}>
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-5">
            {c.sections.map((s, i) => (
              <div
                key={i}
                className="rounded-xl p-6"
                style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)' }}
              >
                <h2
                  className="font-display text-xl font-semibold mb-2"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {s.title}
                </h2>
                <p
                  className="text-sm sm:text-base leading-relaxed"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {s.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding" style={{ background: 'var(--bg-primary)' }}>
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <h2
            className="font-display text-2xl sm:text-3xl font-semibold mb-6 text-center"
            style={{ color: 'var(--text-primary)' }}
          >
            {locale === 'pl' ? 'Najczęściej zadawane pytania' : 'Frequently asked questions'}
          </h2>
          <div className="grid grid-cols-1 gap-4">
            {c.faq.map((f, i) => (
              <div
                key={i}
                className="rounded-xl p-5"
                style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)' }}
              >
                <h3
                  className="font-semibold mb-1.5"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {f.q}
                </h3>
                <p
                  className="text-sm sm:text-base leading-relaxed"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {f.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related internal links */}
      {links.length > 0 && (
        <section className="section-padding" style={{ background: 'var(--bg-secondary)' }}>
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <h2
              className="font-display text-xl sm:text-2xl font-semibold mb-5"
              style={{ color: 'var(--text-primary)' }}
            >
              {locale === 'pl' ? 'Przewodnik po Polu Mokotowskim' : 'Pole Mokotowskie guide'}
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {links.map((l) => (
                <Link
                  key={l.slug}
                  href={`/${locale}/${l.slug}`}
                  className="rounded-xl p-4 text-center text-sm font-medium transition-opacity hover:opacity-80"
                  style={{
                    background: 'var(--bg-tertiary)',
                    border: '1px solid var(--border-color)',
                    color: 'var(--accent)',
                  }}
                >
                  {l.label}
                </Link>
              ))}
              <Link
                href={nearbyPath(locale)}
                className="rounded-xl p-4 text-center text-sm font-medium underline"
                style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)', color: 'var(--accent)' }}
              >
                {t.explore}
              </Link>
              <Link
                href={homeUrl}
                className="rounded-xl p-4 text-center text-sm font-medium transition-opacity hover:opacity-80"
                style={{
                  background: 'var(--bg-tertiary)',
                  border: '1px solid var(--border-color)',
                  color: 'var(--text-primary)',
                }}
              >
                {locale === 'pl' ? 'Strona główna' : 'Home'}
              </Link>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
