import { use } from 'react';
import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import PageIntro from '@/components/shared/PageIntro';
import { pageMetadata } from '@/lib/metadata';
import { resourceEntries } from '@/lib/resources';

export const generateMetadata = pageMetadata('Resources.meditationReflection.title', 'Resources.meditationReflection.introduction');

export default function MeditationReflectionPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations('Resources.meditationReflection');

  return (
    <div className="py-10">
      <div className="max-w-6xl mx-auto px-4">
        {/* Introduction */}
        <PageIntro title={t('title')} text={t('introduction')} printable />

        <section className="mb-16 callout">
          <h2 className="mb-3">{t('note.title')}</h2>
          <p className="text-muted">{t('note.text')}</p>
        </section>

        {/* Beginning Practice */}
        <section className="mb-16">
          <h2 className="mb-6">{t('beginningPractice.title')}</h2>
          <p className="text-muted mb-8">{t('beginningPractice.description')}</p>
          
          {/* Add this title for Basic Elements */}
          <h3 className="mb-6">{t('beginningPractice.basics.title')}</h3>
          
          <div className="grid md:grid-cols-3 gap-6">
            {resourceEntries(t.raw('beginningPractice.basics')).filter(([key]) => key !== 'title').map(([key, basic]) => (
              <div key={key} className="item">
                <h3 className="mb-3">{basic.title}</h3>
                <p className="text-muted mb-4">{basic.description}</p>
                {basic.tips && basic.tips.length > 0 && (
                  <ul className="list-disc ps-5 text-muted">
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
          <h2 className="mb-6">{t('practices.title')}</h2>
          <p className="text-muted mb-8">{t('practices.description')}</p>
          
          <div className="space-y-6">
            {resourceEntries(t.raw('practices.types')).map(([key, practice]) => (
              <div key={key} className="item">
                <h3 className="mb-3">{practice.title}</h3>
                <p className="text-muted mb-4">{practice.description}</p>
                {(practice.steps || practice.themes) && (
                  <ul className="list-disc ps-5 text-muted">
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
          <h2 className="mb-6">{t('challenges.title')}</h2>
          <p className="text-muted mb-8">{t('challenges.description')}</p>
          
          <div className="grid md:grid-cols-3 gap-6">
            {resourceEntries(t.raw('challenges.list')).map(([key, challenge]) => (
              <div key={key} className="item">
                <h3 className="mb-3">{challenge.title}</h3>
                <p className="text-muted mb-4">{challenge.description}</p>
                {challenge.suggestions && (
                  <ul className="list-disc ps-5 text-muted">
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
          <h2 className="mb-6">{t('integration.title')}</h2>
          <p className="text-muted mb-8">{t('integration.description')}</p>
          
          <div className="grid md:grid-cols-3 gap-6">
            {resourceEntries(t.raw('integration.aspects')).map(([key, aspect]) => (
              <div key={key} className="item">
                <h3 className="mb-3">{aspect.title}</h3>
                <p className="text-muted mb-4">{aspect.description}</p>
                {(aspect.tips || aspect.suggestions || aspect.practices) && (
                  <ul className="list-disc ps-5 text-muted">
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
