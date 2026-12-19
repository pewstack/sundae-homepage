import { hasLocale } from 'next-intl';
import { getRequestConfig } from 'next-intl/server';
import { locale as rootParamsLocale } from 'next/root-params';
import { loadMessages } from '@/locales';
import { routing } from './I18nRouting';

export default getRequestConfig(async () => {
  // Typically corresponds to the `[locale]` segment
  const requested = await rootParamsLocale();
  const locale = hasLocale(routing.locales, requested) ? requested : routing.defaultLocale;

  return {
    locale,
    messages: await loadMessages(locale),
  };
});
