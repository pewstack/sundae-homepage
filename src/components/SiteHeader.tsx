import { buttonVariants } from '@sundae/design-system/components/button';
import { useTranslations } from 'next-intl';
import { LocaleSwitcher } from '@/components/LocaleSwitcher';
import { Wordmark } from '@/components/Wordmark';
import { siteLinks } from '@/libs/Site';

export function SiteHeader() {
  const t = useTranslations('SiteHeader');

  const navigation = [
    { section: 'approach', label: t('approach_link') },
    { section: 'apps', label: t('apps_link') },
    { section: 'roadmap', label: t('roadmap_link') },
    { section: 'design', label: t('design_link') },
    { section: 'contribute', label: t('contribute_link') },
  ] as const;

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-sm">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-10 focus:rounded-sm focus:bg-primary focus:px-3 focus:py-2 focus:text-button-sm focus:text-primary-foreground"
      >
        {t('skip_to_content')}
      </a>

      <div className="page-container flex min-h-[61px] items-center justify-between gap-x-4">
        <Wordmark />

        <nav aria-label={t('main_navigation_label')} className="hidden md:block">
          <ul className="view-tabs">
            {navigation.map((item) => (
              <li key={item.section}>
                <a className="view-tab" href={`#${item.section}`}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          <LocaleSwitcher />
          <a
            className={buttonVariants({ variant: 'outline', size: 'sm' })}
            href={siteLinks.repository}
            target="_blank"
            rel="noreferrer"
          >
            {t('repository_link')}
          </a>
        </div>
      </div>
    </header>
  );
}
