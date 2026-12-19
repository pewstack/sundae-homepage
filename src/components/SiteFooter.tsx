import { useTranslations } from 'next-intl';
import { Wordmark } from '@/components/Wordmark';
import { siteLinks } from '@/libs/Site';

const currentYear = new Date().getFullYear();

export function SiteFooter() {
  const t = useTranslations('SiteFooter');

  const columns = [
    {
      id: 'resources',
      heading: t('resources_heading'),
      links: [
        { id: 'documentation', label: t('documentation_link'), href: siteLinks.documentation },
        { id: 'roadmap', label: t('roadmap_link'), href: siteLinks.roadmap },
        { id: 'design-system', label: t('design_system_link'), href: siteLinks.designSystem },
      ],
    },
    {
      id: 'project',
      heading: t('project_heading'),
      links: [
        { id: 'architecture', label: t('architecture_link'), href: siteLinks.architecture },
        { id: 'self-hosting', label: t('self_hosting_link'), href: siteLinks.selfHosting },
        { id: 'repository', label: t('repository_link'), href: siteLinks.repository },
        { id: 'license', label: t('license_link'), href: siteLinks.license },
      ],
    },
  ];

  return (
    <footer className="border-t border-border bg-canvas">
      <div className="page-container grid gap-10 py-[clamp(32px,4vw,56px)] sm:grid-cols-[minmax(0,1.4fr)_repeat(2,minmax(0,1fr))]">
        <div>
          <Wordmark />
          <p className="mt-4 max-w-[26rem] text-body-sm text-subtle-foreground">{t('tagline')}</p>
        </div>

        {columns.map((column) => (
          <nav key={column.id} aria-label={column.heading}>
            <h2 className="text-micro-uppercase text-steel uppercase">{column.heading}</h2>
            <ul className="mt-3 grid gap-1 text-body-sm">
              {column.links.map((link) => (
                <li key={link.id}>
                  <a
                    className="inline-flex min-h-9 items-center text-subtle-foreground hover:text-primary"
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="border-t border-border">
        <div className="page-container py-5 text-caption text-steel">
          {t('copyright', { year: currentYear })}
        </div>
      </div>
    </footer>
  );
}
