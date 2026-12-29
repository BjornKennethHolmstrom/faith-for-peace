'use client';

import { useLocale } from 'next-intl';
import { usePathname, useRouter } from 'next/navigation';
import { localeNames, locales } from '@/config/i18n';

export default function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  return (
    <select
      value={locale}
      onChange={(e) => {
        // Swap the language and stay on the same page: /en/dialogue -> /sv/dialogue
        const [, , ...page] = pathname.split('/');
        router.push(['', e.target.value, ...page].join('/'));
      }}
      className="px-2 py-1 rounded border"
    >
      {locales.map((l) => (
        <option key={l} value={l}>
          {localeNames[l]}
        </option>
      ))}
    </select>
  );
}
