import { use } from 'react';
import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import Link from 'next/link';
import PageIntro from '@/components/shared/PageIntro';
import { pageMetadata } from '@/lib/metadata';

export const generateMetadata = pageMetadata('Resources.title', 'Resources.introduction');

export default function ResourcesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations('Resources');

  return (
    <div className="py-10">
      <div className="max-w-6xl mx-auto px-4">
        {/* Introduction */}
        <PageIntro title={t('title')} text={t('introduction')} />

        {/* Resource Sections */}
        <section className="grid md:grid-cols-2 gap-6">
          {/* Peace Dialogue Guide */}
          <div className="item">
            <h2 className="mb-4">{t('sections.dialogueGuide.title')}</h2>
            <p className="text-muted mb-6">
              {t('sections.dialogueGuide.description')}
            </p>
            <Link
              href={`/${locale}/resources/dialogue-guide`}
              className="button"
            >
              {t('sections.dialogueGuide.button')}
            </Link>
          </div>

          {/* Conflict Resolution */}
          <div className="item">
            <h2 className="mb-4">{t('sections.conflictResolution.title')}</h2>
            <p className="text-muted mb-6">
              {t('sections.conflictResolution.description')}
            </p>
            <Link
              href={`/${locale}/resources/conflict-resolution`}
              className="button"
            >
              {t('sections.conflictResolution.button')}
            </Link>
          </div>

          {/* Meditation & Reflection */}
          <div className="item">
            <h2 className="mb-4">{t('sections.meditationReflection.title')}</h2>
            <p className="text-muted mb-6">
              {t('sections.meditationReflection.description')}
            </p>
            <Link
              href={`/${locale}/resources/meditation-reflection`}
              className="button"
            >
              {t('sections.meditationReflection.button')}
            </Link>
          </div>

          {/* Peace Studies */}
          <div className="item">
            <h2 className="mb-4">{t('sections.peaceStudies.title')}</h2>
            <p className="text-muted mb-6">
              {t('sections.peaceStudies.description')}
            </p>
            <Link
              href={`/${locale}/resources/peace-studies`}
              className="button"
            >
              {t('sections.peaceStudies.button')}
            </Link>
          </div>

          {/* Peace Teachings */}
          <div className="item">
            <h2 className="mb-4">{t('sections.peaceTeachings.title')}</h2>
            <p className="text-muted mb-6">
              {t('sections.peaceTeachings.description')}
            </p>
            <Link
              href={`/${locale}/resources/peace-teachings`}
              className="button"
            >
              {t('sections.peaceTeachings.button')}
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
