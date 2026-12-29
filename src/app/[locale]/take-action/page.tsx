import { use } from 'react';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { textLink } from '@/components/shared/TextLink';
import { peaceUrl } from '@/config/links';
import PageIntro from '@/components/shared/PageIntro';
import { pageMetadata } from '@/lib/metadata';

type ActionSection = { title: string; items: string[] };

export const generateMetadata = pageMetadata('TakeAction.title', 'TakeAction.introduction');

export default function TakeAction({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations('TakeAction');
  const sections: ActionSection[] = t.raw('sections');

  return (
    <div className="py-10">
      <div className="max-w-6xl mx-auto px-4">
        <PageIntro title={t('title')} text={t('introduction')} />

        <p className="mb-12 callout text-muted">{t('safety')}</p>

        {sections.map((section) => (
          <section key={section.title} className="mb-12">
            <h2 className="mb-4">{section.title}</h2>
            <ul className="list-disc ps-5 space-y-2 text-muted">
              {section.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        ))}

        <section className="mb-12">
          <h2 className="mb-4">{t('world.title')}</h2>
          <p className="text-muted">
            {t.rich('world.text', { peace: textLink(peaceUrl(locale, 'take-action/')) })}
          </p>
        </section>

        <div>
          <Link
            href={`/${locale}/dialogue`}
            className="button"
          >
            {t('dialogue')}
          </Link>
        </div>
      </div>
    </div>
  );
}
