import { use } from 'react';
import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { pageMetadata } from '@/lib/metadata';
import { resourceEntries } from '@/lib/resources';

export const generateMetadata = pageMetadata('Resources.peaceStudies.title', 'Resources.peaceStudies.introduction');

export default function PeaceStudiesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations('Resources.peaceStudies');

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

        {/* Foundations */}
        <section className="mb-16">
          <h2 className="text-2xl mb-6">{t('foundations.title')}</h2>
          <p className="text-gray-600 mb-8">{t('foundations.description')}</p>
          
          <div className="grid md:grid-cols-2 gap-6">
            {resourceEntries(t.raw('foundations.concepts')).map(([key, concept]) => (
              <div key={key} className="p-6 border rounded">
                <h3 className="text-xl mb-3">{concept.title}</h3>
                <p className="text-gray-600">
                  {concept.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Historical Examples */}
        <section className="mb-16">
          <h2 className="text-2xl mb-6">{t('historicalExamples.title')}</h2>
          <p className="text-gray-600 mb-8">{t('historicalExamples.description')}</p>
          
          <div className="space-y-6">
            {resourceEntries(t.raw('historicalExamples.cases')).map(([key, case_study]) => (
              <div key={key} className="p-6 border rounded">
                <h3 className="text-xl mb-3">{case_study.title}</h3>
                <p className="text-gray-600 mb-4">{case_study.description}</p>
                <ul className="list-disc ps-5 text-gray-600">
                  {case_study.lessons?.map((lesson: string, index: number) => (
                    <li key={index}>{lesson}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Contemporary Approaches */}
        <section className="mb-16">
          <h2 className="text-2xl mb-6">{t('contemporary.title')}</h2>
          <p className="text-gray-600 mb-8">{t('contemporary.description')}</p>
          
          <div className="grid md:grid-cols-3 gap-6">
            {resourceEntries(t.raw('contemporary.approaches')).map(([key, approach]) => (
              <div key={key} className="p-6 border rounded">
                <h3 className="text-xl mb-3">{approach.title}</h3>
                <p className="text-gray-600 mb-4">{approach.description}</p>
                <ul className="list-disc ps-5 text-gray-600">
                  {approach.methods?.map((method: string, index: number) => (
                    <li key={index}>{method}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Peace Research */}
        <section className="mb-16">
          <h2 className="text-2xl mb-6">{t('research.title')}</h2>
          <p className="text-gray-600 mb-8">{t('research.description')}</p>
          
          <div className="grid md:grid-cols-3 gap-6">
            {resourceEntries(t.raw('research.areas')).map(([key, area]) => (
              <div key={key} className="p-6 border rounded">
                <h3 className="text-xl mb-3">{area.title}</h3>
                <p className="text-gray-600 mb-4">{area.description}</p>
                <ul className="list-disc ps-5 text-gray-600">
                  {area.topics?.map((topic: string, index: number) => (
                    <li key={index}>{topic}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Practical Applications */}
        <section className="mb-16">
          <h2 className="text-2xl mb-6">{t('application.title')}</h2>
          <p className="text-gray-600 mb-8">{t('application.description')}</p>
          
          <div className="grid md:grid-cols-3 gap-6">
            {resourceEntries(t.raw('application.contexts')).map(([key, context]) => (
              <div key={key} className="p-6 border rounded">
                <h3 className="text-xl mb-3">{context.title}</h3>
                <p className="text-gray-600 mb-4">{context.description}</p>
                <ul className="list-disc ps-5 text-gray-600">
                  {context.methods?.map((method: string, index: number) => (
                    <li key={index}>{method}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
