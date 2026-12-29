import { use } from 'react';
import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { pageMetadata } from '@/lib/metadata';
import { resourceEntries } from '@/lib/resources';

export const generateMetadata = pageMetadata('Resources.conflictResolution.title', 'Resources.conflictResolution.introduction');

export default function ConflictResolutionPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations('Resources.conflictResolution');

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
          <h2 className="text-xl mb-3">{t('safety.title')}</h2>
          <p className="text-gray-600">{t('safety.text')}</p>
        </section>

        {/* Understanding Conflict */}
        <section className="mb-16">
          <h2 className="text-2xl mb-6">{t('understanding.title')}</h2>
          <p className="text-gray-600 mb-8">{t('understanding.description')}</p>
          
          {/* Add the Key Elements title */}
          <h3 className="text-xl mb-6">{t('understanding.elements.title')}</h3>
          
          <div className="grid md:grid-cols-2 gap-6">
            {resourceEntries(t.raw('understanding.elements'))
              .filter(([key]) => !['title'].includes(key))
              .map(([key, element]) => (
                <div key={key} className="p-6 border rounded">
                  <h3 className="text-xl mb-3">{element.title}</h3>
                  <p className="text-gray-600">
                    {element.description}
                  </p>
                </div>
            ))}
          </div>
        </section>

        {/* Resolution Approaches */}
        <section className="mb-16">
          <h2 className="text-2xl mb-6">{t('approaches.title')}</h2>
          <p className="text-gray-600 mb-8">{t('approaches.description')}</p>
          
          <div className="space-y-6">
            {resourceEntries(t.raw('approaches.methods')).map(([key, method]) => (
              <div key={key} className="p-6 border rounded">
                <h3 className="text-xl mb-3">{method.title}</h3>
                <p className="text-gray-600 mb-4">{method.description}</p>
                <ul className="list-disc ps-5 text-gray-600">
                  {method.steps?.map((step: string, index: number) => (
                    <li key={index}>{step}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Essential Skills */}
        <section className="mb-16">
          <h2 className="text-2xl mb-6">{t('skills.title')}</h2>
          <p className="text-gray-600 mb-8">{t('skills.description')}</p>
          
          <div className="space-y-6">
            {resourceEntries(t.raw('skills.list')).map(([key, skill]) => (
              <div key={key} className="p-6 border rounded">
                <h3 className="text-xl mb-3">{skill.title}</h3>
                <p className="text-gray-600 mb-4">{skill.description}</p>
                <ul className="list-disc ps-5 text-gray-600">
                  {skill.tips?.map((tip: string, index: number) => (
                    <li key={index}>{tip}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Putting It Into Practice */}
        <section className="mb-16">
          <h2 className="text-2xl mb-6">{t('practice.title')}</h2>
          <p className="text-gray-600 mb-8">{t('practice.description')}</p>
          
          <div className="grid md:grid-cols-3 gap-6">
            {resourceEntries(t.raw('practice.steps')).map(([key, step]) => (
              <div key={key} className="p-6 border rounded">
                <h3 className="text-xl mb-3">{step.title}</h3>
                <p className="text-gray-600 mb-4">{step.description}</p>
                <ul className="list-disc ps-5 text-gray-600">
                  {step.list?.map((item: string, index: number) => (
                    <li key={index}>{item}</li>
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
