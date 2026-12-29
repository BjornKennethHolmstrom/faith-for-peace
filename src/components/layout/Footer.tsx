import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { links, peaceUrl } from '@/config/links';

export default function Footer() {
  const t = useTranslations();
  const locale = useLocale();
  const linkClass = 'underline hover:text-black';

  return (
    <footer className="bg-white py-8 border-t">
      <div className="container mx-auto px-4 text-center text-gray-600">
        <p>{t('Navigation.message')}</p>
        <p className="mt-3 text-sm flex flex-wrap justify-center gap-x-6 gap-y-2">
          <Link href={`/${locale}/about`} className={linkClass}>{t('Navigation.about')}</Link>
          <a href={links.source} className={linkClass}>{t('Footer.source')}</a>
          <a href={peaceUrl(locale)} className={linkClass}>{t('Footer.sister')}</a>
        </p>
      </div>
    </footer>
  );
}
