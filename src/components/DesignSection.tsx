import { buttonVariants } from '@sundae/design-system/components/button';
import { cn } from '@sundae/design-system/lib/utils';
import { Accessibility, Component, MoonStar } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { PageSection } from '@/components/PageSection';
import { siteLinks } from '@/libs/Site';

// The accent palette is the only thing First Light varies per app. See DESIGN.md.
const appAccents = [
  { id: 'organization', className: '[--app-accent:var(--color-app-organization)]' },
  { id: 'songs', className: '[--app-accent:var(--color-app-songs)]' },
  { id: 'services', className: '[--app-accent:var(--color-app-services)]' },
  { id: 'people', className: '[--app-accent:var(--color-app-people)]' },
  { id: 'calendar', className: '[--app-accent:var(--color-app-calendar)]' },
  { id: 'checkins', className: '[--app-accent:var(--color-app-checkins)]' },
];

function AccentRow(props: { className?: string }) {
  return (
    <ul aria-hidden="true" className={cn('flex flex-wrap gap-2', props.className)}>
      {appAccents.map((accent) => (
        <li key={accent.id} className={cn('accent-dot size-7 rounded-full', accent.className)} />
      ))}
    </ul>
  );
}

export function DesignSection() {
  const t = useTranslations('HomePage');

  const points = [
    {
      id: 'accessibility',
      icon: Accessibility,
      title: t('design_accessibility_title'),
      body: t('design_accessibility_body'),
    },
    {
      id: 'stage',
      icon: MoonStar,
      title: t('design_stage_title'),
      body: t('design_stage_body'),
    },
    {
      id: 'shared',
      icon: Component,
      title: t('design_shared_title'),
      body: t('design_shared_body'),
    },
  ];

  return (
    <PageSection id="design" title={t('design_title')} body={t('design_body')}>
      <div className="grid gap-[clamp(32px,5vw,56px)] lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)]">
        <dl className="grid gap-7">
          {points.map((point) => (
            <div key={point.id} className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4">
              <point.icon className="mt-1 size-5 text-primary" aria-hidden="true" />
              <div>
                <dt className="text-heading-4 text-heading">{point.title}</dt>
                <dd className="mt-1 text-body-sm text-subtle-foreground">{point.body}</dd>
              </div>
            </div>
          ))}

          <a
            className={cn(buttonVariants({ variant: 'outline' }), 'justify-self-start')}
            href={siteLinks.designSystem}
            target="_blank"
            rel="noreferrer"
          >
            {t('design_cta')}
          </a>
        </dl>

        <div className="self-start overflow-hidden rounded-xl border border-border shadow-raised">
          <div className="bg-canvas p-6">
            <p className="text-micro-uppercase text-steel uppercase">
              {t('design_palette_day_label')}
            </p>
            <AccentRow className="mt-3" />
          </div>

          <div data-theme="stage" className="bg-background p-6 text-foreground">
            <p className="text-micro-uppercase text-muted-foreground uppercase">
              {t('design_palette_stage_label')}
            </p>
            <AccentRow className="mt-3" />
          </div>
        </div>
      </div>
    </PageSection>
  );
}
