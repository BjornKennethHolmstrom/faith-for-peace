import { use } from 'react';
import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { pageMetadata } from '@/lib/metadata';
import { resourceEntries } from '@/lib/resources';

export const generateMetadata = pageMetadata('Resources.meditationReflection.title', 'Resources.meditationReflection.introduction');

export default function MeditationReflectionPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations('Resources.meditationReflection');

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

        <section className="mb-16 p-6 bg-gray-50 rounded">
          <h2 className="text-xl mb-3">{t('note.title')}</h2>
          <p className="text-gray-600">{t('note.text')}</p>
        </section>

        {/* Beginning Practice */}
        <section className="mb-16">
          <h2 className="text-2xl mb-6">{t('beginningPractice.title')}</h2>
          <p className="text-gray-600 mb-8">{t('beginningPractice.description')}</p>
          
          {/* Add this title for Basic Elements */}
          <h3 className="text-xl mb-6">{t('beginningPractice.basics.title')}</h3>
          
          <div className="grid md:grid-cols-3 gap-6">
            {resourceEntries(t.raw('beginningPractice.basics')).filter(([key]) => key !== 'title').map(([key, basic]) => (
              <div key={key} className="p-6 border rounded">
                <h3 className="text-xl mb-3">{basic.title}</h3>
                <p className="text-gray-600 mb-4">{basic.description}</p>
                {basic.tips && basic.tips.length > 0 && (
                  <ul className="list-disc ps-5 text-gray-600">
                    {basic.tips.map((tip: string, index: number) => (
                      <li key={index}>{tip}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Core Practices */}
        <section className="mb-16">
          <h2 className="text-2xl mb-6">{t('practices.title')}</h2>
          <p className="text-gray-600 mb-8">{t('practices.description')}</p>
          
          <div className="space-y-6">
            {resourceEntries(t.raw('practices.types')).map(([key, practice]) => (
              <div key={key} className="p-6 border rounded">
                <h3 className="text-xl mb-3">{practice.title}</h3>
                <p className="text-gray-600 mb-4">{practice.description}</p>
                {(practice.steps || practice.themes) && (
                  <ul className="list-disc ps-5 text-gray-600">
                    {(practice.steps || practice.themes)?.map((item: string, index: number) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Common Challenges */}
        <section className="mb-16">
          <h2 className="text-2xl mb-6">{t('challenges.title')}</h2>
          <p className="text-gray-600 mb-8">{t('challenges.description')}</p>
          
          <div className="grid md:grid-cols-3 gap-6">
            {resourceEntries(t.raw('challenges.list')).map(([key, challenge]) => (
              <div key={key} className="p-6 border rounded">
                <h3 className="text-xl mb-3">{challenge.title}</h3>
                <p className="text-gray-600 mb-4">{challenge.description}</p>
                {challenge.suggestions && (
                  <ul className="list-disc ps-5 text-gray-600">
                    {challenge.suggestions.map((suggestion: string, index: number) => (
                      <li key={index}>{suggestion}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Daily Integration */}
        <section className="mb-16">
          <h2 className="text-2xl mb-6">{t('integration.title')}</h2>
          <p className="text-gray-600 mb-8">{t('integration.description')}</p>
          
          <div className="grid md:grid-cols-3 gap-6">
            {resourceEntries(t.raw('integration.aspects')).map(([key, aspect]) => (
              <div key={key} className="p-6 border rounded">
                <h3 className="text-xl mb-3">{aspect.title}</h3>
                <p className="text-gray-600 mb-4">{aspect.description}</p>
                {(aspect.tips || aspect.suggestions || aspect.practices) && (
                  <ul className="list-disc ps-5 text-gray-600">
                    {(aspect.tips || aspect.suggestions || aspect.practices)?.map((item: string, index: number) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
