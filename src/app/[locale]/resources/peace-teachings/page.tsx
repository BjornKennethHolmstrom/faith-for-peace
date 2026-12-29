import { use } from 'react';
import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { pageMetadata } from '@/lib/metadata';
import { resourceEntries } from '@/lib/resources';

export const generateMetadata = pageMetadata('Resources.peaceTeachings.title', 'Resources.peaceTeachings.introduction');

export default function PeaceTeachingsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations('Resources.peaceTeachings');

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

        {/* Universal Themes */}
        <section className="mb-16">
          <h2 className="text-2xl mb-6">{t('universalThemes.title')}</h2>
          <p className="text-gray-600 mb-8">{t('universalThemes.description')}</p>

          <h3 className="text-xl mb-6">{t('universalThemes.themes.title')}</h3>
          
          <div className="space-y-6">
            {resourceEntries(t.raw('universalThemes.themes'))
              .filter(([key]) => key !== 'title')
              .map(([key, theme]) => (
                <div key={key} className="p-6 border rounded hover:border-black transition-colors">
                  <h4 className="text-lg mb-3">{theme.title}</h4>
                  <p className="text-gray-600 mb-4">{theme.description}</p>
                  <ul className="list-disc ps-5 text-gray-600 space-y-2">
                    {theme.insights?.map((insight: string, index: number) => (
                      <li key={index}>{insight}</li>
                    ))}
                  </ul>
                </div>
            ))}
          </div>
        </section>

        {/* Common Elements */}
        <section className="mb-16">
          <h2 className="text-2xl mb-6">{t('commonElements.title')}</h2>
          <p className="text-gray-600 mb-8">{t('commonElements.description')}</p>

          <h3 className="text-xl mb-6">{t('commonElements.elements.title')}</h3>
          
          <div className="grid md:grid-cols-3 gap-6">
            {resourceEntries(t.raw('commonElements.elements'))
              .filter(([key]) => key !== 'title')
              .map(([key, element]) => (
                <div key={key} className="p-6 border rounded hover:border-black transition-colors">
                  <h4 className="text-lg mb-3">{element.title}</h4>
                  <p className="text-gray-600 mb-4">{element.description}</p>
                  <ul className="list-disc ps-5 text-gray-600 space-y-2">
                    {element.insights?.map((insight: string, index: number) => (
                      <li key={index}>{insight}</li>
                    ))}
                  </ul>
                </div>
            ))}
          </div>
        </section>

        {/* Wisdom Traditions */}
        <section className="mb-16">
          <h2 className="text-2xl mb-6">{t('traditions.title')}</h2>
          <p className="text-gray-600 mb-8">{t('traditions.description')}</p>

          <h3 className="text-xl mb-6">{t('traditions.paths.title')}</h3>
          
          <div className="grid md:grid-cols-2 gap-6">
            {resourceEntries(t.raw('traditions.paths'))
              .filter(([key]) => key !== 'title')
              .map(([key, tradition]) => (
                <div key={key} className="p-6 border rounded hover:border-black transition-colors">
                  <h4 className="text-lg mb-3">{tradition.title}</h4>
                  <p className="text-gray-600 mb-2">{tradition.description}</p>
                  <p className="text-gray-600 mb-4"><strong>Core:</strong> {tradition.core}</p>
                  <h5 className="font-medium mb-2">Practices:</h5>
                  <ul className="list-disc ps-5 text-gray-600 space-y-2">
                    {tradition.practices?.map((practice: string, index: number) => (
                      <li key={index}>{practice}</li>
                    ))}
                  </ul>
                </div>
            ))}
          </div>
        </section>

        {/* Contemporary Application */}
        <section className="mb-16">
          <h2 className="text-2xl mb-6">{t('application.title')}</h2>
          <p className="text-gray-600 mb-8">{t('application.description')}</p>

          <h3 className="text-xl mb-6">{t('application.areas.title')}</h3>
          
          <div className="grid md:grid-cols-2 gap-6">
            {resourceEntries(t.raw('application.areas'))
              .filter(([key]) => key !== 'title')
              .map(([key, area]) => (
                <div key={key} className="p-6 border rounded hover:border-black transition-colors">
                  <h4 className="text-lg mb-3">{area.title}</h4>
                  <p className="text-gray-600 mb-4">{area.description}</p>
                  <ul className="list-disc ps-5 text-gray-600 space-y-2">
                    {area.methods?.map((method: string, index: number) => (
                      <li key={index}>{method}</li>
                    ))}
                  </ul>
                </div>
            ))}
          </div>
        </section>

        {/* Integration and Practice */}
        <section className="mb-16">
          <h2 className="text-2xl mb-6">{t('integration.title')}</h2>
          <p className="text-gray-600 mb-8">{t('integration.description')}</p>

          <h3 className="text-xl mb-6">{t('integration.methods.title')}</h3>
          
          <div className="grid md:grid-cols-3 gap-6">
            {resourceEntries(t.raw('integration.methods'))
              .filter(([key]) => key !== 'title')
              .map(([key, method]) => (
                <div key={key} className="p-6 border rounded hover:border-black transition-colors">
                  <h4 className="text-lg mb-3">{method.title}</h4>
                  <p className="text-gray-600 mb-4">{method.description}</p>
                  <ul className="list-disc ps-5 text-gray-600 space-y-2">
                    {method.practices?.map((practice: string, index: number) => (
                      <li key={index}>{practice}</li>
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
