import { Badge } from '@sundae/design-system/components/badge';
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@sundae/design-system/components/card';
import { Boxes, CalendarCheck, Music, Settings2, Users } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { PageSection } from '@/components/PageSection';

export function AppsSection() {
  const t = useTranslations('HomePage');

  // The accent is the app's own theme token, exactly as the workspace switcher reads it.
  const apps = [
    {
      id: 'organization',
      accent: '[--app-accent:var(--color-app-organization)]',
      icon: Settings2,
      name: t('app_organization_name'),
      body: t('app_organization_body'),
      badge: t('app_phase_badge', { phase: 2 }),
    },
    {
      id: 'songs',
      accent: '[--app-accent:var(--color-app-songs)]',
      icon: Music,
      name: t('app_songs_name'),
      body: t('app_songs_body'),
      badge: t('app_phase_badge', { phase: 3 }),
    },
    {
      id: 'services',
      accent: '[--app-accent:var(--color-app-services)]',
      icon: CalendarCheck,
      name: t('app_services_name'),
      body: t('app_services_body'),
      badge: t('app_phase_badge', { phase: 4 }),
    },
    {
      id: 'people',
      accent: '[--app-accent:var(--color-app-people)]',
      icon: Users,
      name: t('app_people_name'),
      body: t('app_people_body'),
      badge: t('app_phase_badge', { phase: 5 }),
    },
    {
      id: 'more',
      accent: '[--app-accent:var(--color-app-calendar)]',
      icon: Boxes,
      name: t('app_more_name'),
      body: t('app_more_body'),
      badge: t('app_planned_badge'),
    },
  ];

  return (
    <PageSection id="apps" title={t('apps_title')} body={t('apps_body')}>
      <ul className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {apps.map((app) => (
          <li key={app.id}>
            <Card className={app.accent}>
              <CardHeader>
                <span className="accent-tile inline-flex size-10 items-center justify-center rounded-lg">
                  <app.icon className="size-5" aria-hidden="true" />
                </span>
                <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1">
                  <CardTitle className="text-heading-3">{app.name}</CardTitle>
                  <Badge variant="outline">{app.badge}</Badge>
                </div>
              </CardHeader>
              <CardDescription>{app.body}</CardDescription>
            </Card>
          </li>
        ))}
      </ul>
    </PageSection>
  );
}
