import { use } from 'react';
import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import PageIntro from '@/components/shared/PageIntro';
import { pageMetadata } from '@/lib/metadata';

export const generateMetadata = pageMetadata('Resources.guide.title', 'Resources.guide.introduction');

export default function DialogueGuidePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations('Resources.guide');

  return (
    <div className="py-10">
      <div className="max-w-6xl mx-auto px-4">
        {/* Introduction */}
        <PageIntro title={t('title')} text={t('introduction')} printable />

        {/* Dialogue Basics */}
        <section className="mb-16">
          <h2 className="mb-6">{t('basics.title')}</h2>
          <p className="text-muted mb-8">{t('basics.description')}</p>
          
          <div className="grid md:grid-cols-2 gap-6">
            {/* Key Principles */}
            <div className="space-y-6">
              <h3 className="mb-4">{t('basics.principles.title')}</h3>
              <div className="space-y-4">
                {/* Listening */}
                <div className="item">
                  <h4 className="font-medium mb-2">
                    {t('basics.principles.listening.title')}
                  </h4>
                  <p className="text-muted">
                    {t('basics.principles.listening.description')}
                  </p>
                </div>
                {/* Respect */}
                <div className="item">
                  <h4 className="font-medium mb-2">
                    {t('basics.principles.respect.title')}
                  </h4>
                  <p className="text-muted">
                    {t('basics.principles.respect.description')}
                  </p>
                </div>
                {/* Open Mind */}
                <div className="item">
                  <h4 className="font-medium mb-2">
                    {t('basics.principles.openness.title')}
                  </h4>
                  <p className="text-muted">
                    {t('basics.principles.openness.description')}
                  </p>
                </div>
                {/* Authenticity */}
                <div className="item">
                  <h4 className="font-medium mb-2">
                    {t('basics.principles.authenticity.title')}
                  </h4>
                  <p className="text-muted">
                    {t('basics.principles.authenticity.description')}
                  </p>
                </div>
              </div>
            </div>

            {/* Essential Skills */}
            <div className="space-y-6">
              <h3 className="mb-4">{t('skills.title')}</h3>
              <div className="space-y-4">
                {/* Asking Questions */}
                <div className="item">
                  <h4 className="font-medium mb-2">
                    {t('skills.list.askingQuestions.title')}
                  </h4>
                  <p className="text-muted mb-2">
                    {t('skills.list.askingQuestions.description')}
                  </p>
                  <ul className="list-disc ps-5 text-muted">
                    {t.raw('skills.list.askingQuestions.examples').map((example: string, index: number) => (
                      <li key={index}>{example}</li>
                    ))}
                  </ul>
                </div>
                {/* Reflecting Back */}
                <div className="item">
                  <h4 className="font-medium mb-2">
                    {t('skills.list.reflecting.title')}
                  </h4>
                  <p className="text-muted mb-2">
                    {t('skills.list.reflecting.description')}
                  </p>
                  <ul className="list-disc ps-5 text-muted">
                    {t.raw('skills.list.reflecting.examples').map((example: string, index: number) => (
                      <li key={index}>{example}</li>
                    ))}
                  </ul>
                </div>
                {/* Finding Common Ground */}
                <div className="item">
                  <h4 className="font-medium mb-2">
                    {t('skills.list.bridging.title')}
                  </h4>
                  <p className="text-muted mb-2">
                    {t('skills.list.bridging.description')}
                  </p>
                  <ul className="list-disc ps-5 text-muted">
                    {t.raw('skills.list.bridging.examples').map((example: string, index: number) => (
                      <li key={index}>{example}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Common Challenges */}
        <section className="mb-16">
          <h2 className="mb-6">{t('challenges.title')}</h2>
          <p className="text-muted mb-8">{t('challenges.description')}</p>
          
          <div className="grid md:grid-cols-3 gap-6">
            {/* Handling Disagreement */}
            <div className="item">
              <h3 className="mb-3">{t('challenges.list.disagreement.title')}</h3>
              <p className="text-muted">
                {t('challenges.list.disagreement.description')}
              </p>
            </div>
            {/* Managing Emotions */}
            <div className="item">
              <h3 className="mb-3">{t('challenges.list.emotions.title')}</h3>
              <p className="text-muted">
                {t('challenges.list.emotions.description')}
              </p>
            </div>
            {/* Addressing Assumptions */}
            <div className="item">
              <h3 className="mb-3">{t('challenges.list.assumptions.title')}</h3>
              <p className="text-muted">
                {t('challenges.list.assumptions.description')}
              </p>
            </div>
          </div>
        </section>

        {/* Putting It Into Practice */}
        <section className="mb-16">
          <h2 className="mb-6">{t('practice.title')}</h2>
          <p className="text-muted mb-8">{t('practice.description')}</p>
          
          <div className="grid md:grid-cols-3 gap-6">
            {/* Starting Small */}
            <div className="item">
              <h3 className="mb-3">{t('practice.suggestions.start.title')}</h3>
              <p className="text-muted">
                {t('practice.suggestions.start.description')}
              </p>
            </div>
            {/* Group Dialogue */}
            <div className="item">
              <h3 className="mb-3">{t('practice.suggestions.groups.title')}</h3>
              <p className="text-muted">
                {t('practice.suggestions.groups.description')}
              </p>
            </div>
            {/* Following Through */}
            <div className="item">
              <h3 className="mb-3">{t('practice.suggestions.follow.title')}</h3>
              <p className="text-muted">
                {t('practice.suggestions.follow.description')}
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
