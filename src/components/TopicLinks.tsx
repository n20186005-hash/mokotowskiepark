import Link from 'next/link';
import { TOPIC_LINKS } from '@/lib/topics';
import type { AppLocale } from '@/config';

export default function TopicLinks({ locale }: { locale: string }) {
  const links = TOPIC_LINKS[locale as AppLocale] ?? [];
  if (links.length === 0) return null;

  const heading = locale === 'pl' ? 'Przewodnik tematyczny' : 'Explore the guide';
  const sub =
    locale === 'pl'
      ? 'Praktyczne strony z mapą, dojazdem, parkingiem i atrakcjami Pola Mokotowskiego.'
      : 'Practical pages with the map, transport, parking and things to do at Pole Mokotowskie.';

  return (
    <section className="section-padding" style={{ background: 'var(--bg-secondary)' }}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8">
          <h2
            className="font-display text-3xl sm:text-4xl font-semibold mb-3"
            style={{ color: 'var(--text-primary)' }}
          >
            {heading}
          </h2>
          <div className="w-12 h-0.5 mx-auto mb-4" style={{ background: 'var(--accent)' }} />
          <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
            {sub}
          </p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {links.map((l) => (
            <Link
              key={l.slug}
              href={`/${locale}/${l.slug}`}
              className="rounded-xl p-5 text-center font-medium transition-transform hover:-translate-y-0.5"
              style={{
                background: 'var(--bg-tertiary)',
                border: '1px solid var(--border-color)',
                color: 'var(--accent)',
              }}
            >
              {l.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
