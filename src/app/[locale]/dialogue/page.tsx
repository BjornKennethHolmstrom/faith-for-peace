import { use } from 'react';
import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import Link from 'next/link';
import { textLink } from '@/components/shared/TextLink';
import { links } from '@/config/links';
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
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Introduction */}
        <section className="mb-16 text-center">
          <h1 className="text-3xl mb-6">{t('title')}</h1>
          <p className="text-xl text-gray-600">
            {t('introduction')}
          </p>
        </section>

        {/* Principles of Dialogue Section */}
        <section className="mb-16">
          <h2 className="text-2xl mb-6">{t('principles.title')}</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {/* Core Principles */}
            <div className="p-6 border rounded">
              <h3 className="text-xl mb-4">{t('principles.core.title')}</h3>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-start">
                  <span className="me-2">•</span>
                  <span>{t('principles.core.respect')}</span>
                </li>
                <li className="flex items-start">
                  <span className="me-2">•</span>
                  <span>{t('principles.core.listen')}</span>
                </li>
                <li className="flex items-start">
                  <span className="me-2">•</span>
                  <span>{t('principles.core.openMind')}</span>
                </li>
                <li className="flex items-start">
                  <span className="me-2">•</span>
                  <span>{t('principles.core.learn')}</span>
                </li>
              </ul>
            </div>

            {/* Guidelines */}
            <div className="p-6 border rounded">
              <h3 className="text-xl mb-4">{t('principles.guidelines.title')}</h3>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-start">
                  <span className="me-2">•</span>
                  <span>{t('principles.guidelines.speak')}</span>
                </li>
                <li className="flex items-start">
                  <span className="me-2">•</span>
                  <span>{t('principles.guidelines.ask')}</span>
                </li>
                <li className="flex items-start">
                  <span className="me-2">•</span>
                  <span>{t('principles.guidelines.share')}</span>
                </li>
                <li className="flex items-start">
                  <span className="me-2">•</span>
                  <span>{t('principles.guidelines.reflect')}</span>
                </li>
              </ul>
            </div>
          </div>

          {/* When It Gets Difficult */}
          <div className="mt-6 p-6 bg-gray-50 rounded">
            <h3 className="text-xl mb-4">{t('principles.hard.title')}</h3>
            <ul className="list-disc ps-5 space-y-2 text-gray-600">
              {hard.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* Ways to Engage Section */}
        <section className="mb-16">
          <h2 className="text-2xl mb-6">{t('engage.title')}</h2>
          <div className="space-y-6">
            {/* Local Dialogue */}
            <div className="p-6 border rounded">
              <h3 className="text-xl mb-4">{t('engage.local.title')}</h3>
              <p className="text-gray-600 mb-4">{t('engage.local.description')}</p>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-medium mb-2">{t('engage.local.starting.title')}</h4>
                  <ul className="list-disc ps-5 space-y-2 text-gray-600">
                    <li>{t('engage.local.starting.find')}</li>
                    <li>{t('engage.local.starting.invite')}</li>
                    <li>{t('engage.local.starting.space')}</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium mb-2">{t('engage.local.topics.title')}</h4>
                  <ul className="list-disc ps-5 space-y-2 text-gray-600">
                    <li>{t('engage.local.topics.shared')}</li>
                    <li>{t('engage.local.topics.practices')}</li>
                    <li>{t('engage.local.topics.peace')}</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Personal Connections */}
            <div className="p-6 border rounded">
              <h3 className="text-xl mb-4">{t('engage.personal.title')}</h3>
              <p className="text-gray-600 mb-4">{t('engage.personal.description')}</p>
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium mb-2">{t('engage.personal.letters.title')}</h4>
                  <p className="text-gray-600">{t('engage.personal.letters.description')}</p>
                </div>
                <div>
                  <h4 className="font-medium mb-2">{t('engage.personal.virtual.title')}</h4>
                  <p className="text-gray-600">{t('engage.personal.virtual.description')}</p>
                </div>
              </div>
            </div>

            {/* Interfaith Organizations */}
            <div className="p-6 border rounded">
              <h3 className="text-xl mb-4">{t('engage.find.title')}</h3>
              <p className="text-gray-600 mb-4">{t('engage.find.description')}</p>
              <ul className="list-disc ps-5 space-y-2 text-gray-600">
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
          <h2 className="text-2xl mb-4">{t('resources.questions.title')}</h2>
          <p className="text-gray-600 mb-6">{t('resources.questions.description')}</p>
          <ol className="list-decimal ps-6 space-y-3 text-lg">
            {questions.map((question) => (
              <li key={question}>{question}</li>
            ))}
          </ol>
        </section>

        {/* Call to Action */}
        <section className="text-center bg-gray-50 p-8 rounded">
          <h2 className="text-2xl mb-4">{t('cta.title')}</h2>
          <p className="text-gray-600 mb-6">{t('cta.description')}</p>
          <Link
            href={`/${locale}/resources/dialogue-guide`}
            className="inline-block px-6 py-2 border border-black hover:bg-black hover:text-white transition-colors"
          >
            {t('cta.button')}
          </Link>
        </section>
      </div>
    </div>
  );
}
