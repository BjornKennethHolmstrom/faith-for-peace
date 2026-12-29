import { use } from 'react';
import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { textLink } from '@/components/shared/TextLink';
import { links, peaceUrl } from '@/config/links';
import PageIntro from '@/components/shared/PageIntro';
import { pageMetadata } from '@/lib/metadata';

export const generateMetadata = pageMetadata('About.title', 'About.description');

export default function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations('About');

  return (
    <div className="py-10">
      <div className="max-w-6xl mx-auto px-4 space-y-12">
        <PageIntro title={t('title')} text={t.rich('intro', { peace: textLink(peaceUrl(locale)) })} />

        <section className="space-y-4">
          <h2>{t('ai.title')}</h2>
          <p>{t('ai.p1')}</p>
          <p>{t('ai.p2')}</p>
        </section>

        <section className="space-y-4">
          <h2>{t('limits.title')}</h2>
          <p>{t('limits.p1')}</p>
          <p>{t('limits.p2')}</p>
        </section>

        <section className="space-y-4">
          <h2>{t('license.title')}</h2>
          <p>{t('license.p1')}</p>
          <p>{t.rich('license.p2', { license: textLink(links.license) })}</p>
        </section>

        <section className="space-y-4">
          <h2>{t('contact.title')}</h2>
          <p>
            {t('contact.text')}{' '}
            <a href={links.contact} className="link">{t('contact.link')}</a>
          </p>
        </section>
      </div>
    </div>
  );
}
