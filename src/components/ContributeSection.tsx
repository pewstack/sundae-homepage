import { buttonVariants } from '@sundae/design-system/components/button';
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@sundae/design-system/components/card';
import { ArrowRight, GitPullRequestArrow, Layers } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { PageSection } from '@/components/PageSection';
import { siteLinks } from '@/libs/Site';

export function ContributeSection() {
  const t = useTranslations('HomePage');

  const points = [
    {
      id: 'stack',
      icon: Layers,
      title: t('contribute_stack_title'),
      body: t('contribute_stack_body'),
    },
    {
      id: 'scope',
      icon: GitPullRequestArrow,
      title: t('contribute_scope_title'),
      body: t('contribute_scope_body'),
    },
  ];

  return (
    <PageSection id="contribute" title={t('contribute_title')} body={t('contribute_body')}>
      <ul className="grid gap-x-8 gap-y-10 sm:grid-cols-2">
        {points.map((point) => (
          <li key={point.id}>
            <Card>
              <CardHeader>
                <point.icon className="size-5 text-primary" aria-hidden="true" />
                <CardTitle className="text-heading-3">{point.title}</CardTitle>
              </CardHeader>
              <CardDescription>{point.body}</CardDescription>
            </Card>
          </li>
        ))}
      </ul>

      <div className="mt-10 flex flex-wrap items-center gap-3">
        <a
          className={buttonVariants({ size: 'lg' })}
          href={siteLinks.repository}
          target="_blank"
          rel="noreferrer"
        >
          {t('contribute_repository_cta')}
          <ArrowRight />
        </a>
        <a
          className={buttonVariants({ variant: 'outline', size: 'lg' })}
          href={siteLinks.documentation}
          target="_blank"
          rel="noreferrer"
        >
          {t('contribute_documentation_cta')}
        </a>
      </div>
    </PageSection>
  );
}
