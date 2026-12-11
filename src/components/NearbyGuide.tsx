import Link from 'next/link';
import type { ReactNode } from 'react';
import { siteConfig, type AppLocale } from '@/config';
import { nearbyPath, placeMap, placePhoto, type Place } from '@/lib/nearby';
import { nearbyLabels, placeFacts, visitAccess } from '@/lib/nearby/labels';

const cardStyle = {
  background: 'var(--bg-tertiary)',
  border: '1px solid var(--border-color)',
};

export const actionClass = 'inline-flex min-h-11 items-center rounded-lg px-4 py-2 text-sm font-medium underline underline-offset-4';

export function NearbyHero({ locale, title, description, place }: {
  locale: AppLocale; title: string; description?: string; place?: Place;
}) {
  const t = nearbyLabels(locale);
  return (
    <section className="pt-28 pb-12" style={{ background: 'var(--accent)', color: '#fff' }}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <nav className="mb-4 text-sm flex flex-wrap items-center gap-2">
          <Link className="underline" href={`/${locale}`}>Pole Mokotowskie</Link>
          {place && <><span aria-hidden="true">›</span><Link className="underline" href={nearbyPath(locale)}>{t.directory}</Link></>}
        </nav>
        <h1 className="font-display text-3xl sm:text-5xl font-bold leading-tight">{title}</h1>
        {description && <p className="mt-4 max-w-2xl text-base sm:text-lg">{description}</p>}
        {place && <a className={`${actionClass} mt-4 bg-black/20`} href={placeMap(place)}>{t.map}</a>}
      </div>
    </section>
  );
}

export function NearbyCards({ items, locale }: { items: readonly Place[]; locale: AppLocale }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {items.map((place) => {
        const { name } = place.text[locale];
        return (
          <article key={place.slug} className="rounded-xl overflow-hidden" style={cardStyle}>
            {place.photoSource && (
              <img className="aspect-video w-full object-cover" loading="lazy" src={placePhoto(place)} alt={name} />
            )}
            <div className="p-5">
              <h3 className="font-display text-lg font-semibold">
                <Link className="underline underline-offset-4" href={nearbyPath(locale, place.slug)}>{name}</Link>
              </h3>
              <p className="mt-2 text-sm" style={{ color: 'var(--text-muted)' }}>{place.street}</p>
            </div>
          </article>
        );
      })}
    </div>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="rounded-xl p-5 sm:p-7" style={cardStyle}>
      <h2 className="font-display text-xl sm:text-2xl font-semibold mb-3">{title}</h2>
      {children}
    </section>
  );
}

export function PlaceGuide({ place, locale, related }: { place: Place; locale: AppLocale; related: Place[] }) {
  const t = nearbyLabels(locale);
  const copy = place.text[locale];
  const [firstStep, ...rest] = copy.guide.split(/(?<=[.!?。])\s+|(?<=。)(?=[^\s])/u);
  const address = `${place.street}, ${place.district}, ${t.city}`;
  const duration = `${place.minutes} ${t.minutes}`;
  const access = visitAccess(locale, place.kind);
  const facts = placeFacts(locale, place);
  const map = placeMap(place);
  const directions = 'https://www.google.com/maps/dir/?api=1&origin=' +
    encodeURIComponent(siteConfig.name + ', Warszawa') +
    '&destination=' + encodeURIComponent(`${place.localName}, ${place.street}, Warszawa`) +
    '&travelmode=transit';
  const tripPlanner = 'https://www.wtp.waw.pl/';
  const faq = [
    { question: t.whereQ, answer: address, href: map, label: t.map },
    { question: t.lengthQ, answer: duration },
    { question: t.accessQ, answer: facts.hours || access, href: place.source, label: t.source },
    { question: t.transitQ, answer: address, href: tripPlanner, label: t.tripPlanner },
    { question: t.reviewsQ, answer: copy.name, href: map, label: t.map },
  ];

  return (
    <>
      <NearbyHero locale={locale} title={copy.name} description={address} place={place} />
      <div className="section-padding" style={{ background: 'var(--bg-secondary)' }}>
        <div className="max-w-5xl mx-auto space-y-6">
          <Section title={t.about}>
            <p className="leading-relaxed">{copy.guide}</p>
            {place.operator && (
              <p className="mt-3 text-sm"><strong>{t.operator}</strong> · <a className="underline" href={place.source}>{place.operator}</a></p>
            )}
          </Section>
          {place.photoSource && (
            <figure className="rounded-xl overflow-hidden" style={cardStyle}>
              <img className="w-full max-h-[34rem] object-cover" src={placePhoto(place)} alt={copy.name} />
              <figcaption className="px-4 py-3 text-sm">
                {copy.name} · <a className="underline" href={place.photoSource}>{t.photo}</a>
              </figcaption>
            </figure>
          )}
          <Section title={t.basics}>
            <dl className="grid sm:grid-cols-2 gap-4">
              <div><dt className="font-semibold">{t.address}</dt><dd>{address}</dd></div>
              <div><dt className="font-semibold">{t.duration}</dt><dd>{duration}</dd></div>
              {facts.area && <div><dt className="font-semibold">{facts.areaLabel}</dt><dd>{facts.area}</dd></div>}
              {place.opened && <div><dt className="font-semibold">{facts.openedLabel}</dt><dd>{place.opened}</dd></div>}
            </dl>
          </Section>
          <Section title={t.entry}>
            {facts.hours && <p className="font-semibold mb-2">{facts.hours}</p>}
            <p>{access}</p>
            <a className={actionClass} href={place.source}>{t.source}</a>
          </Section>
          <Section title={t.transit}>
            <p>{address}</p>
            <a className={actionClass} href={directions}>Pole Mokotowskie → {copy.name}</a>
            <a className={actionClass} href={tripPlanner}>{t.tripPlanner}</a>
          </Section>
          <Section title={t.route}>
            <ol className="list-decimal pl-6 space-y-2">
              {[firstStep, ...rest].map((step) => <li key={step}>{step}</li>)}
            </ol>
          </Section>
          <Section title={t.stay}><p>{t.stayAdvice}</p></Section>
          <Section title={t.reviews}>
            <a className={actionClass} href={map}>{t.map}</a>
          </Section>
          <Section title={t.faq}>
            <dl className="space-y-4">
              {faq.map(({ question, answer, href, label }) => (
                <div key={question}>
                  <dt className="font-semibold">{question}</dt>
                  <dd className="mt-1">{answer}{href && <> · <a className="underline" href={href}>{label}</a></>}</dd>
                </div>
              ))}
            </dl>
          </Section>
          {related.length > 0 && (
            <section>
              <h2 className="font-display text-2xl font-semibold mb-4">{t.related}</h2>
              <NearbyCards items={related} locale={locale} />
            </section>
          )}
          <Link className={actionClass} href={nearbyPath(locale)}>{t.explore}</Link>
        </div>
      </div>
    </>
  );
}
