import { use } from 'react';
import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { textLink } from '@/components/shared/TextLink';
import { links, peaceUrl } from '@/config/links';
import { pageMetadata } from '@/lib/metadata';

export const generateMetadata = pageMetadata('About.title', 'About.description');

export default function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations('About');

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-3xl mx-auto space-y-12">
        <section>
          <h1 className="text-3xl mb-6">{t('title')}</h1>
          <p className="text-xl text-gray-600">{t.rich('intro', { peace: textLink(peaceUrl(locale)) })}</p>
        </section>

        <section className="space-y-4 text-gray-600">
          <h2 className="text-2xl text-black">{t('ai.title')}</h2>
          <p>{t('ai.p1')}</p>
          <p>{t('ai.p2')}</p>
        </section>

        <section className="space-y-4 text-gray-600">
          <h2 className="text-2xl text-black">{t('limits.title')}</h2>
          <p>{t('limits.p1')}</p>
          <p>{t('limits.p2')}</p>
        </section>

        <section className="space-y-4 text-gray-600">
          <h2 className="text-2xl text-black">{t('contact.title')}</h2>
          <p>
            {t('contact.text')}{' '}
            <a href={links.contact} className="underline hover:text-black">{t('contact.link')}</a>
          </p>
        </section>
      </div>
    </div>
  );
}
