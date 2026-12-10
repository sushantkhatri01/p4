import copy from '@data/i18n/nova.json';

export type NovaLocale = 'ne' | 'en';

export function getNovaCopy(locale: NovaLocale = 'ne') {
  return copy[locale] ?? copy.ne;
}

export function getNovaSectionCopy(locale: NovaLocale, dataKey?: string) {
  if (!dataKey) return undefined;
  return getNovaCopy(locale).sections[dataKey as keyof typeof copy.ne.sections];
}

function withNovaBase(path: string): string {
  const configuredBase = process.env.PUBLIC_BASE_PATH || import.meta.env.BASE_URL;
  const base = configuredBase === '/'
    ? ''
    : `/${configuredBase.replace(/^\/+|\/+$/g, '')}`;
  return `${base}${path}` || '/';
}

export function getNovaLocalePath(locale: NovaLocale): string {
  return withNovaBase(locale === 'en' ? '/' : '/ne/');
}

export function getNovaNavigationPath(href: string, locale: NovaLocale): string {
  if (href.startsWith('#') || href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('tel:')) {
    return href;
  }

  const normalized = href.startsWith('/') ? href : `/${href}`;
  if (
    locale === 'en'
    || normalized === '/cookies/'
    || normalized === '/polityka-prywatnosci/'
  ) return withNovaBase(normalized);
  return withNovaBase(normalized === '/' ? '/ne/' : `/ne${normalized}`);
}
