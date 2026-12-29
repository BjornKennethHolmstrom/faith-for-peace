// src/app/[locale]/page.tsx

import { use } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useTranslations } from 'next-intl'
import { setRequestLocale } from 'next-intl/server'
import symbol from '../../../public/faith-for-peace-heart-with-rays.svg';

const cards = [
  { key: 'understandingWisdom', page: 'understanding-wisdom' },
  { key: 'dialogue', page: 'dialogue' },
  { key: 'resources', page: 'resources' },
  { key: 'action', page: 'take-action' },
];

export default function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = use(params);
  setRequestLocale(locale)
  const t = useTranslations('Index')

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-16 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <Image src={symbol} alt="" width={112} height={112} className="mx-auto mb-8" priority />
          <h1 className="text-4xl font-normal mb-6">
            {t('tagline')}
          </h1>
          <p className="text-xl text-gray-600 mb-6">
            {t('subtitle')}
          </p>
          <p className="text-xl">
            {t('welcome')}
          </p>
        </div>
      </section>

      {/* Main Sections */}
      <section className="py-8 px-4">
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
          {cards.map(({ key, page }) => (
            <div key={key} className="p-8 bg-white border rounded hover:border-black transition-colors text-center flex flex-col items-center">
              <h2 className="text-2xl mb-4 font-normal">
                {t(`cards.${key}.title`)}
              </h2>
              <p className="text-gray-600 mb-6 flex-grow">
                {t(`cards.${key}.description`)}
              </p>
              <Link
                href={`/${locale}/${page}`}
                className="inline-block px-6 py-2 border border-black hover:bg-black hover:text-white transition-colors"
              >
                {t(`cards.${key}.button`)}
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Joint Purpose Section */}
      <section className="py-16 px-4 mt-8 bg-gray-50">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl mb-6 font-normal">
            {t('purpose.title')}
          </h2>
          <p className="text-xl text-gray-600">
            {t('purpose.description')}
          </p>
        </div>
      </section>
    </div>
  );
}
