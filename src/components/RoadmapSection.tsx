import { Badge } from '@sundae/design-system/components/badge';
import { buttonVariants } from '@sundae/design-system/components/button';
import { cn } from '@sundae/design-system/lib/utils';
import { ArrowRight } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { PageSection } from '@/components/PageSection';
import { siteLinks } from '@/libs/Site';

export function RoadmapSection() {
  const t = useTranslations('HomePage');

  const steps = [
    {
      id: 'design-system',
      badge: t('roadmap_phase_badge', { phase: 1 }),
      title: t('roadmap_design_system_title'),
      body: t('roadmap_design_system_body'),
      release: false,
    },
    {
      id: 'organization',
      badge: t('roadmap_phase_badge', { phase: 2 }),
      title: t('roadmap_organization_title'),
      body: t('roadmap_organization_body'),
      release: false,
    },
    {
      id: 'songs',
      badge: t('roadmap_phase_badge', { phase: 3 }),
      title: t('roadmap_songs_title'),
      body: t('roadmap_songs_body'),
      release: false,
    },
    {
      id: 'services',
      badge: t('roadmap_phase_badge', { phase: 4 }),
      title: t('roadmap_services_title'),
      body: t('roadmap_services_body'),
      release: false,
    },
    {
      id: 'people',
      badge: t('roadmap_phase_badge', { phase: 5 }),
      title: t('roadmap_people_title'),
      body: t('roadmap_people_body'),
      release: false,
    },
    {
      id: 'v1',
      badge: t('roadmap_release_badge'),
      title: t('roadmap_v1_title'),
      body: t('roadmap_v1_body'),
      release: true,
    },
  ];

  return (
    <PageSection id="roadmap" title={t('roadmap_title')} body={t('roadmap_body')}>
      <ol className="max-w-[52rem]">
        {steps.map((step) => (
          <li key={step.id} className="group grid grid-cols-[auto_minmax(0,1fr)] gap-x-4">
            <div aria-hidden="true" className="flex flex-col items-center">
              <span
                className={cn(
                  'mt-2 size-2.5 shrink-0 rounded-full bg-primary',
                  step.release && 'ring-4 ring-brand-pine-soft',
                )}
              />
              <span className="w-px grow bg-border group-last:hidden" />
            </div>

            <div className="pb-8 group-last:pb-0">
              <Badge variant={step.release ? 'success' : 'default'}>{step.badge}</Badge>
              <h3 className="mt-2 text-heading-3 text-heading">{step.title}</h3>
              <p className="mt-1 text-body-sm text-subtle-foreground">{step.body}</p>
            </div>
          </li>
        ))}
      </ol>

      <a
        className={cn(buttonVariants({ variant: 'link' }), 'mt-6 px-0')}
        href={siteLinks.roadmap}
        target="_blank"
        rel="noreferrer"
      >
        {t('roadmap_cta')}
        <ArrowRight />
      </a>
    </PageSection>
  );
}
