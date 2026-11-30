export const defaultLocale = 'en';
export const locales = [defaultLocale, 'es'] as const;
export type Locale = (typeof locales)[number];

export const localePreferenceKey = 'importa:locale';
