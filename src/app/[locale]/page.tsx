// src/app/[locale]/page.tsx

import { use } from 'react';
import Link from 'next/link';
import { useTranslations } from 'next-intl'
import { setRequestLocale } from 'next-intl/server'
import HeartRays from '@/components/shared/HeartRays';

const cards = [
  { key: 'understandingWisdom', page: 'understanding-wisdom', color: 'border-marigold' },
  { key: 'dialogue', page: 'dialogue', color: 'border-rose' },
  { key: 'resources', page: 'resources', color: 'border-lapis' },
  { key: 'action', page: 'take-action', color: 'border-leaf' },
];

export default function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = use(params);
  setRequestLocale(locale)
  const t = useTranslations('Index')

  return (
    <>
      {/* Hero Section */}
      <section className="bg-plum text-white grid md:grid-cols-2 md:items-center">
        <HeartRays className="w-full h-64 md:h-[30rem] md:order-last" />
        <div className="px-4 py-12 md:ps-[max(1rem,calc(50vw-35rem))] md:pe-12">
          <h1 className="text-white mb-6 whitespace-pre-line">{t('tagline')}</h1>
          <p className="text-xl mb-6">{t('subtitle')}</p>
          <p className="text-xl">{t('welcome')}</p>
        </div>
      </section>

      {/* Main Sections */}
      <section className="max-w-6xl mx-auto px-4 py-16 grid sm:grid-cols-2 gap-x-12 gap-y-12">
        {cards.map(({ key, page, color }) => (
          <div key={key} className={`border-t-4 pt-4 ${color}`}>
            <h2 className="mb-2">{t(`cards.${key}.title`)}</h2>
            <p className="mb-4">{t(`cards.${key}.description`)}</p>
            <Link href={`/${locale}/${page}`} className="link">
              {t(`cards.${key}.button`)}
            </Link>
          </div>
        ))}
      </section>

      {/* Joint Purpose Section */}
      <section className="max-w-6xl mx-auto px-4 pb-8">
        <h2 className="mb-4">{t('purpose.title')}</h2>
        <p className="text-xl">{t('purpose.description')}</p>
      </section>
    </>
  );
}
