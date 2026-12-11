import Link from 'next/link';
import type { ReactNode } from 'react';
import { siteConfig, type AppLocale } from '@/config';
import { nearbyPath, placeMap, placePhoto, type Place } from '@/lib/nearby';
import { nearbyLabels, placeFacts, visitAccess } from '@/lib/nearby/labels';
import { managementStatement, placeIntroLabels } from '@/lib/nearby/placeIntro';
import { detailLabels, visitDetail, visitNotice, visitSchedule } from '@/lib/nearby/visitDetails';

const outdoorAdmission = {
  pl: 'Wstęp do ogrodu jest bezpłatny. Bilety dotyczą wnętrz lub wystaw.',
  en: 'Garden admission is free. Tickets cover interiors or exhibitions.',
  zh: '花园免费开放。室内场馆或展览另行购票。',
  ru: 'Вход в сад бесплатный. Билеты нужны для посещения залов или выставок.',
  de: 'Der Garteneintritt ist kostenlos. Tickets gelten für Innenräume oder Ausstellungen.',
};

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
        {place && <a className={`${actionClass} mt-4 bg-black/20`} href={placeMap(place)}>{placeIntroLabels(locale).map(title)}</a>}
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
  const d = detailLabels(locale);
  const detail = visitDetail(place);
  const expanded = detail.text[locale];
  const notice = visitNotice(locale, detail);
  const copy = place.text[locale];
  const guideSteps = copy.guide.split(/(?<=[.!?。])\s+|(?<=。)(?=[^\s])/u);
  const address = `${place.street}, ${place.district}, ${t.city}`;
  const duration = `${place.minutes} ${t.minutes}`;
  const access = visitAccess(locale, place.kind);
  const facts = placeFacts(locale, place);
  const map = placeMap(place);
  const directions = 'https://www.google.com/maps/dir/?api=1&origin=' +
    encodeURIComponent(siteConfig.name + ', Warszawa') +
    '&destination=' + encodeURIComponent(`${place.localName}, ${place.street}, Warszawa`) +
    '&travelmode=transit';
  const fromStop = 'https://www.google.com/maps/dir/?api=1&origin=' +
    encodeURIComponent(`${detail.stop}, Warszawa`) +
    '&destination=' + encodeURIComponent(`${place.localName}, ${place.street}, Warszawa`) +
    '&travelmode=walking';
  const schedule = visitSchedule(locale, detail);
  const hoursUrl = detail.hoursUrl ?? place.source;
  const ticketsUrl = detail.ticketsUrl ?? hoursUrl;
  const format = new Intl.NumberFormat(locale);
  const tickets = detail.adult === undefined ? undefined : [
    `${d.adult} ${format.format(detail.adult)} PLN`,
    detail.reduced === undefined ? '' : `${d.reduced} ${format.format(detail.reduced)} PLN`,
  ].filter(Boolean).join(' · ');
  const intro = placeIntroLabels(locale);
  const manager = managementStatement(place, detail, locale);
  const rating = detail.rating;
  const tripPlanner = 'https://www.wtp.waw.pl/';
  const faq = [
    { question: t.whereQ, answer: address, href: map, label: t.map },
    { question: t.lengthQ, answer: duration },
    { question: t.accessQ, answer: notice ?? (schedule?.join(' · ') || facts.hours), href: hoursUrl, label: d.hoursLink },
    { question: d.ticketQ, answer: detail.ticketFree ? d.free : tickets ?? access, href: ticketsUrl, label: d.ticketsLink },
    { question: t.transitQ, answer: `${d.stop} · ${detail.stop}`, href: fromStop, label: d.walk },
    { question: d.shortQ, answer: notice ?? guideSteps[0] },
    { question: d.photoQ, answer: undefined, href: '#photo-viewpoints', label: d.photo },
    { question: d.returnQ, answer: d.returnA, href: tripPlanner, label: t.tripPlanner },
    { question: t.reviewsQ, answer: copy.name, href: map, label: d.mapReviews },
  ];

  return (
    <>
      <NearbyHero locale={locale} title={copy.name} description={address} place={place} />
      <div className="section-padding" style={{ background: 'var(--bg-secondary)' }}>
        <div className="max-w-5xl mx-auto space-y-6">
          <Section title={intro.about(copy.name)}>
            <p className="leading-relaxed">
              {manager.reason}{' '}<a className="font-semibold underline" href={manager.url}>{manager.name}</a>.
            </p>
            <h3 className="mt-4 mb-2 font-semibold">{d.history}</h3>
            <p className="leading-relaxed">{expanded.history}</p>
          </Section>
          {notice && <Section title={d.notice}>
            <p>{notice}</p>
            <a className={actionClass} href={hoursUrl}>{d.hoursLink}</a>
          </Section>}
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
          <Section title={d.hours}>
            {schedule && <ul className="space-y-1">{schedule.map((line) => <li key={line}>{line}</li>)}</ul>}
            {facts.hours && <p className="font-semibold">{facts.hours}</p>}
            <a className={actionClass} href={hoursUrl}>{d.hoursLink}</a>
          </Section>
          <Section title={d.tickets}>
            {tickets && <p className="font-semibold mb-2">{tickets}</p>}
            {detail.outdoorFree && <p className="font-semibold mb-2">{outdoorAdmission[locale]}</p>}
            <p>{access}</p>
            <a className={actionClass} href={ticketsUrl}>{d.ticketsLink}</a>
          </Section>
          <Section title={t.transit}>
            <p><strong>{d.stop}</strong> · {detail.stop}</p>
            <p>{address}</p>
            <a className={actionClass} href={fromStop}>{d.walk}</a>
            <a className={actionClass} href={directions}>{intro.transit(copy.name)}</a>
            <a className={actionClass} href={tripPlanner}>{t.tripPlanner}</a>
          </Section>
          <Section title={d.route}>
            <ol className="list-decimal pl-6 space-y-2">
              <li><a className="underline" href={fromStop}>{detail.stop} → {place.street}</a></li>
              {(detail.notice === 'chopin' || detail.notice === 'botanic' ? [notice] : guideSteps).map((step) =>
                <li key={step}>{step}</li>
              )}
              <li><a className="underline" href={tripPlanner}>{d.returnA}</a></li>
            </ol>
            {(detail.notice === 'chopin' || detail.notice === 'botanic') && (
              <details className="mt-4">
                <summary className="cursor-pointer font-semibold">{t.visit}</summary>
                <p className="mt-2">{copy.guide}</p>
              </details>
            )}
          </Section>
          <div id="photo-viewpoints" className="scroll-mt-24"><Section title={d.photo}><p>{expanded.photo}</p></Section></div>
          <Section title={t.stay}><p>{t.stayAdvice}</p></Section>
          <Section title={t.reviews}>
            {rating && (
              <>
                <p className="text-xl font-semibold">{format.format(rating.value)} / 5 ({format.format(rating.total)})</p>
                <p className="text-sm mt-2">
                  Google Maps · <a className="underline" href={rating.url}>{rating.provider}</a> · {' '}
                  <time dateTime={rating.date}>{rating.date}</time>
                </p>
              </>
            )}
            <a className={actionClass} href={map}>{d.mapReviews}</a>
          </Section>
          <Section title={t.faq}>
            <dl className="space-y-4">
              {faq.map(({ question, answer, href, label }) => (
                <div key={question}>
                  <dt className="font-semibold">{question}</dt>
                  <dd className="mt-1">{answer}{href && <>{answer && ' · '}<a className="underline" href={href}>{label}</a></>}</dd>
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
