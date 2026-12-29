export const locales = ['en', 'sv', 'uk', 'ru', 'zh', 'ar', 'es', 'fr', 'de', 'he'] as const;
export type Locale = (typeof locales)[number];

export const localeNames: Record<Locale, string> = {
  en: 'English',
  sv: 'Svenska',
  uk: 'Українська',
  ru: 'Русский',
  zh: '中文',
  ar: 'العربية',
  es: 'Español',
  fr: 'Français',
  de: 'Deutsch',
  he: 'עברית',
};

export const defaultLocale = 'en' as const;

export function isValidLocale(locale: string): locale is Locale {
  return locales.includes(locale as Locale);
}

// Add languages with right-to-left writing
export const rtlLocales = ['he', 'ar'] as const;
export function isRtlLocale(locale: string): boolean {
  return rtlLocales.includes(locale as typeof rtlLocales[number]);
}
