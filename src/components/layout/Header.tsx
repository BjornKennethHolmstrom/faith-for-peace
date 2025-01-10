// src/components/layout/Header.tsx
'use client'
import Link from 'next/link'
import { useTranslations } from 'next-intl';
import { useParams } from 'next/navigation';
import LanguageSwitcher from '@/components/shared/LanguageSwitcher';
import { isRtlLocale } from '@/config/i18n';

export default function Header() {
  const t = useTranslations('Navigation');
  const params = useParams();
  const locale = params.locale as string;
  const isRtl = isRtlLocale(locale);

  return (
    <>
      <header className="w-full py-4 bg-white border-b">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <Link href={`/${locale}`} className="text-2xl">
                faith for peace
              </Link>
              <p className={`text-sm text-gray-600 hidden md:block ${isRtl ? 'mr-12' : 'ml-8'}`}>
                {t('message')}
              </p>
            </div>
            <div className="flex items-center">
              <nav className={`flex items-center ${isRtl ? 'space-x-8 space-x-reverse' : 'space-x-6'}`}>
                <Link href={`/${locale}/understanding-wisdom`} className="hover:text-gray-600">
                  {t('understandingWisdom')}
                </Link>
                <Link href={`/${locale}/dialogue`} className="hover:text-gray-600">
                  {t('dialogue')}
                </Link>
                <Link href={`/${locale}/future`} className="hover:text-gray-600">
                  {t('future')}
                </Link>
                <Link href={`/${locale}/resources`} className="hover:text-gray-600">
                  {t('resources')}
                </Link>
                <Link 
                  href={`/${locale}/take-action`}
                  className="px-4 py-1 border border-black hover:bg-black hover:text-white transition-colors"
                >
                  {t('takeAction')}
                </Link>
                <a 
                  href="https://discord.gg/ABDUpp7sdN"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-1 border border-black hover:bg-black hover:text-white transition-colors flex items-center"
                >
                  <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515a.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0a12.64 12.64 0 0 0-.617-1.25a.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057a19.9 19.9 0 0 0 5.993 3.03a.078.078 0 0 0 .084-.028a14.09 14.09 0 0 0 1.226-1.994a.076.076 0 0 0-.041-.106a13.107 13.107 0 0 1-1.872-.892a.077.077 0 0 1-.008-.128a10.2 10.2 0 0 0 .372-.292a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127a12.299 12.299 0 0 1-1.873.892a.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028a19.839 19.839 0 0 0 6.002-3.03a.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z"/>
                  </svg>
                  {t('joinDiscord')}
                </a>
                <span className={isRtl ? 'mr-2' : 'ml-2'}>
                  <LanguageSwitcher />
                </span>
              </nav>
            </div>
          </div>
        </div>
      </header>
      <div className="w-full bg-gray-50 md:hidden">
        <div className="container mx-auto px-4 py-3">
          <p className="text-sm text-gray-600 text-center">
            {t('message')}
          </p>
        </div>
      </div>
    </>
  );
}
