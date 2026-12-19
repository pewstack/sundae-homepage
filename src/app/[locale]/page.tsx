import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { ApproachSection } from '@/components/ApproachSection';
import { AppsSection } from '@/components/AppsSection';
import { ContributeSection } from '@/components/ContributeSection';
import { DesignSection } from '@/components/DesignSection';
import { HeroSection } from '@/components/HeroSection';
import { RoadmapSection } from '@/components/RoadmapSection';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';
import { getBaseUrl, getLocaleAlternates, getLocaleUrl } from '@/utils/Helpers';

export async function generateMetadata(props: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await props.params;
  // The locale reaches `I18n.ts` through `next/root-params`, which keeps the page static.
  const t = await getTranslations('HomePage');
  const title = t('meta_title');
  const description = t('meta_description');

  return {
    metadataBase: new URL(getBaseUrl()),
    title,
    description,
    alternates: {
      canonical: getLocaleUrl(locale),
      languages: getLocaleAlternates(),
    },
    openGraph: {
      type: 'website',
      locale,
      siteName: 'Sundae',
      url: getLocaleUrl(locale),
      title,
      description,
    },
  };
}

export default function HomePage() {
  return (
    <>
      <SiteHeader />

      <main id="content">
        <HeroSection />
        <ApproachSection />
        <AppsSection />
        <RoadmapSection />
        <DesignSection />
        <ContributeSection />
      </main>

      <SiteFooter />
    </>
  );
}
