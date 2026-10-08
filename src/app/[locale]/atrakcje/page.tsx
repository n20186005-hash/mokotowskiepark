import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';
import TopicView from '@/components/TopicView';
import { TOPICS, type TopicSlug } from '@/lib/topics';
import { siteConfig } from '@/config';

const SLUG: TopicSlug = 'atrakcje';
const LOCALE = 'pl';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (locale !== LOCALE) return {};
  const c = TOPICS[SLUG];
  const url = `${siteConfig.baseUrl}/${LOCALE}/${SLUG}`;
  return {
    title: c.metaTitle,
    description: c.metaDescription,
    alternates: { canonical: url, languages: { 'pl-PL': url, 'x-default': url } },
    openGraph: {
      title: c.metaTitle,
      description: c.metaDescription,
      url,
      locale: 'pl-PL',
      type: 'article',
    },
    twitter: { card: 'summary_large_image', title: c.metaTitle, description: c.metaDescription },
    robots: { index: true, follow: true },
  };
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (locale !== LOCALE) notFound();
  setRequestLocale(locale);
  return <TopicView slug={SLUG} locale={locale} />;
}
