import { cn } from '@sundae/design-system/lib/utils';
import { useLocale, useTranslations } from 'next-intl';
import { getLocalePath } from '@/utils/Helpers';

export function LocaleSwitcher() {
  const t = useTranslations('LocaleSwitcher');
  const current = useLocale();

  // Each locale is named in its own language, so the labels are not translated per catalogue.
  const locales = [
    { locale: 'en', name: t('en') },
    { locale: 'sv', name: t('sv') },
  ] as const;

  return (
    <nav aria-label={t('label')}>
      <ul className="flex items-center text-button-sm">
        {locales.map((item) => (
          <li key={item.locale}>
            <a
              href={getLocalePath(item.locale)}
              hrefLang={item.locale}
              aria-current={item.locale === current ? 'true' : undefined}
              className={cn(
                'inline-flex min-h-11 items-center rounded-sm px-2 text-subtle-foreground hover:text-primary',
                item.locale === current && 'font-[600] text-primary',
              )}
            >
              {item.name}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
