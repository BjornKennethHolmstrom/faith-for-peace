import { use } from 'react';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { textLink } from '@/components/shared/TextLink';
import { peaceUrl } from '@/config/links';
import { pageMetadata } from '@/lib/metadata';

type ActionSection = { title: string; items: string[] };

export const generateMetadata = pageMetadata('TakeAction.title', 'TakeAction.introduction');

export default function TakeAction({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations('TakeAction');
  const sections: ActionSection[] = t.raw('sections');

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <section className="mb-12 text-center">
          <h1 className="text-3xl mb-6">{t('title')}</h1>
          <p className="text-xl text-gray-600">{t('introduction')}</p>
        </section>

        <p className="mb-12 p-6 bg-gray-50 rounded text-gray-600">{t('safety')}</p>

        {sections.map((section) => (
          <section key={section.title} className="mb-12">
            <h2 className="text-2xl mb-4">{section.title}</h2>
            <ul className="list-disc ps-5 space-y-2 text-gray-600">
              {section.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        ))}

        <section className="mb-12">
          <h2 className="text-2xl mb-4">{t('world.title')}</h2>
          <p className="text-gray-600">
            {t.rich('world.text', { peace: textLink(peaceUrl(locale, 'take-action/')) })}
          </p>
        </section>

        <div className="text-center">
          <Link
            href={`/${locale}/dialogue`}
            className="inline-block px-6 py-2 border border-black hover:bg-black hover:text-white transition-colors"
          >
            {t('dialogue')}
          </Link>
        </div>
      </div>
    </div>
  );
}
