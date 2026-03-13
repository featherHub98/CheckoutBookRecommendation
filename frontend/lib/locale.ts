export const locales = ['en', 'fr', 'ar'] as const;

export type AppLocale = (typeof locales)[number];

export const isRtlLocale = (locale: string) => locale === 'ar';
