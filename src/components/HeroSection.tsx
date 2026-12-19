import { buttonVariants } from '@sundae/design-system/components/button';
import { ArrowRight, Blocks, Scale, Server } from 'lucide-react';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { siteLinks } from '@/libs/Site';
import { getAssetPath } from '@/utils/Helpers';

export function HeroSection() {
  const t = useTranslations('HomePage');

  const facts = [
    { id: 'license', icon: Scale, label: t('hero_fact_license') },
    { id: 'hosting', icon: Server, label: t('hero_fact_hosting') },
    { id: 'scope', icon: Blocks, label: t('hero_fact_scope') },
  ];

  return (
    <section className="page-container py-[clamp(40px,6vw,80px)]">
      <div className="grid items-center gap-[clamp(32px,5vw,64px)] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
        <div>
          <p className="text-micro-uppercase text-primary uppercase">{t('hero_eyebrow')}</p>

          <h1 className="mt-3 text-display-lg text-balance text-heading">{t('hero_title')}</h1>

          <p className="mt-5 max-w-[38rem] text-body-lg text-subtle-foreground">{t('hero_body')}</p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a className={buttonVariants({ size: 'lg' })} href={siteLinks.roadmap}>
              {t('hero_primary_cta')}
              <ArrowRight />
            </a>
            <a
              className={buttonVariants({ variant: 'outline', size: 'lg' })}
              href={siteLinks.repository}
              target="_blank"
              rel="noreferrer"
            >
              {t('hero_secondary_cta')}
            </a>
          </div>

          <ul className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-caption text-steel">
            {facts.map((fact) => (
              <li key={fact.id} className="inline-flex items-center gap-1.5">
                <fact.icon className="size-4 text-primary" aria-hidden="true" />
                {fact.label}
              </li>
            ))}
          </ul>
        </div>

        <div className="overflow-hidden rounded-xl bg-workspace p-[clamp(12px,2vw,24px)] shadow-raised">
          <Image
            src={getAssetPath('/brand/first-light/hillside.svg')}
            alt={t('hero_illustration_label')}
            width={256}
            height={148}
            preload
            className="h-auto w-full rounded-lg"
          />
        </div>
      </div>
    </section>
  );
}
