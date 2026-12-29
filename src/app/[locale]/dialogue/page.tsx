import { use } from 'react';
import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import Link from 'next/link';
import { textLink } from '@/components/shared/TextLink';
import { links } from '@/config/links';
import PageIntro from '@/components/shared/PageIntro';
import { pageMetadata } from '@/lib/metadata';

export const generateMetadata = pageMetadata('Dialogue.title', 'Dialogue.introduction');

export default function DialoguePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations('Dialogue');
  const hard: string[] = t.raw('principles.hard.items');
  const organizations: string[] = t.raw('engage.find.items');
  const questions: string[] = t.raw('resources.questions.items');

  return (
    <div className="py-10">
      <div className="max-w-6xl mx-auto px-4">
        {/* Introduction */}
        <PageIntro title={t('title')} text={t('introduction')} printable />

        {/* Principles of Dialogue Section */}
        <section className="mb-16">
          <h2 className="mb-6">{t('principles.title')}</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {/* Core Principles */}
            <div className="item">
              <h3 className="mb-4">{t('principles.core.title')}</h3>
              <ul className="list-disc ps-5 space-y-2 text-muted">
                <li>{t('principles.core.respect')}</li>
                <li>{t('principles.core.listen')}</li>
                <li>{t('principles.core.openMind')}</li>
                <li>{t('principles.core.learn')}</li>
              </ul>
            </div>

            {/* Guidelines */}
            <div className="item">
              <h3 className="mb-4">{t('principles.guidelines.title')}</h3>
              <ul className="list-disc ps-5 space-y-2 text-muted">
                <li>{t('principles.guidelines.speak')}</li>
                <li>{t('principles.guidelines.ask')}</li>
                <li>{t('principles.guidelines.share')}</li>
                <li>{t('principles.guidelines.reflect')}</li>
              </ul>
            </div>
          </div>

          {/* When It Gets Difficult */}
          <div className="mt-6 callout">
            <h3 className="mb-4">{t('principles.hard.title')}</h3>
            <ul className="list-disc ps-5 space-y-2 text-muted">
              {hard.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* Ways to Engage Section */}
        <section className="mb-16">
          <h2 className="mb-6">{t('engage.title')}</h2>
          <div className="space-y-6">
            {/* Local Dialogue */}
            <div className="item">
              <h3 className="mb-4">{t('engage.local.title')}</h3>
              <p className="text-muted mb-4">{t('engage.local.description')}</p>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-medium mb-2">{t('engage.local.starting.title')}</h4>
                  <ul className="list-disc ps-5 space-y-2 text-muted">
                    <li>{t('engage.local.starting.find')}</li>
                    <li>{t('engage.local.starting.invite')}</li>
                    <li>{t('engage.local.starting.space')}</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium mb-2">{t('engage.local.topics.title')}</h4>
                  <ul className="list-disc ps-5 space-y-2 text-muted">
                    <li>{t('engage.local.topics.shared')}</li>
                    <li>{t('engage.local.topics.practices')}</li>
                    <li>{t('engage.local.topics.peace')}</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Personal Connections */}
            <div className="item">
              <h3 className="mb-4">{t('engage.personal.title')}</h3>
              <p className="text-muted mb-4">{t('engage.personal.description')}</p>
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium mb-2">{t('engage.personal.letters.title')}</h4>
                  <p className="text-muted">{t('engage.personal.letters.description')}</p>
                </div>
                <div>
                  <h4 className="font-medium mb-2">{t('engage.personal.virtual.title')}</h4>
                  <p className="text-muted">{t('engage.personal.virtual.description')}</p>
                </div>
              </div>
            </div>

            {/* Interfaith Organizations */}
            <div className="item">
              <h3 className="mb-4">{t('engage.find.title')}</h3>
              <p className="text-muted mb-4">{t('engage.find.description')}</p>
              <ul className="list-disc ps-5 space-y-2 text-muted">
                {organizations.map((_, index) => (
                  <li key={index}>
                    {t.rich(`engage.find.items.${index}`, {
                      uri: textLink(links.uri),
                      rfp: textLink(links.rfp),
                      pwr: textLink(links.pwr),
                    })}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Questions for Dialogue */}
        <section className="mb-16">
          <h2 className="mb-4">{t('resources.questions.title')}</h2>
          <p className="text-muted mb-6">{t('resources.questions.description')}</p>
          <ol className="break-inside-avoid list-decimal ps-6 space-y-3 text-lg">
            {questions.map((question) => (
              <li key={question}>{question}</li>
            ))}
          </ol>
        </section>

        {/* Call to Action */}
        <section className="callout">
          <h2 className="mb-4">{t('cta.title')}</h2>
          <p className="text-muted mb-6">{t('cta.description')}</p>
          <Link
            href={`/${locale}/resources/dialogue-guide`}
            className="button"
          >
            {t('cta.button')}
          </Link>
        </section>
      </div>
    </div>
  );
}
