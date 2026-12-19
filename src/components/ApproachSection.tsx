import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@sundae/design-system/components/card';
import { Blocks, HeartHandshake, Server } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { PageSection } from '@/components/PageSection';

export function ApproachSection() {
  const t = useTranslations('HomePage');

  const principles = [
    {
      id: 'craft',
      icon: HeartHandshake,
      title: t('approach_craft_title'),
      body: t('approach_craft_body'),
    },
    {
      id: 'modular',
      icon: Blocks,
      title: t('approach_modular_title'),
      body: t('approach_modular_body'),
    },
    {
      id: 'ownership',
      icon: Server,
      title: t('approach_ownership_title'),
      body: t('approach_ownership_body'),
    },
  ];

  return (
    <PageSection id="approach" title={t('approach_title')} body={t('approach_body')}>
      <ul className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {principles.map((principle) => (
          <li key={principle.id}>
            <Card>
              <CardHeader>
                <principle.icon className="size-5 text-primary" aria-hidden="true" />
                <CardTitle className="text-heading-3">{principle.title}</CardTitle>
              </CardHeader>
              <CardDescription>{principle.body}</CardDescription>
            </Card>
          </li>
        ))}
      </ul>
    </PageSection>
  );
}
