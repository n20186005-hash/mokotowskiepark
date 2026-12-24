import { getTranslations } from 'next-intl/server';

const forecastUrl = 'https://ikm.imgw.pl/Warszawa/';

export default async function WeatherSection() {
  const t = await getTranslations('weather');
  return (
    <section id="weather" className="section-padding" style={{ background: 'var(--bg-secondary)' }}>
      <div className="max-w-5xl mx-auto">
        <h2 className="font-display text-3xl sm:text-4xl font-semibold mb-4" style={{ color: 'var(--text-primary)' }}>{t('title')}</h2>
        <p className="mb-8" style={{ color: 'var(--text-secondary)' }}>{t('subtitle')}</p>
        <div className="rounded-xl border p-6" style={{ background: 'var(--bg-primary)', color: 'var(--text-secondary)' }}>
          <p><a href={forecastUrl} rel="noreferrer" className="font-semibold underline">{t('officialForecast')}</a></p>
          <p className="mt-3"><a href="https://meteo.imgw.pl/" rel="noreferrer" className="underline">Meteo IMGW</a></p>
          <p className="mt-4 text-sm">{t('source')}</p>
        </div>
      </div>
    </section>
  );
}
