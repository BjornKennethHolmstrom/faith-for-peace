import { use } from 'react';
import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import Link from 'next/link';
import { pageMetadata } from '@/lib/metadata';

export const generateMetadata = pageMetadata('Resources.title', 'Resources.introduction');

export default function ResourcesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations('Resources');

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

        {/* Resource Sections */}
        <section className="grid md:grid-cols-2 gap-6">
          {/* Peace Dialogue Guide */}
          <div className="p-6 border rounded hover:border-black transition-colors">
            <h2 className="text-2xl mb-4">{t('sections.dialogueGuide.title')}</h2>
            <p className="text-gray-600 mb-6">
              {t('sections.dialogueGuide.description')}
            </p>
            <Link
              href={`/${locale}/resources/dialogue-guide`}
              className="inline-block px-6 py-2 border border-black hover:bg-black hover:text-white transition-colors"
            >
              {t('sections.dialogueGuide.button')}
            </Link>
          </div>

          {/* Conflict Resolution */}
          <div className="p-6 border rounded hover:border-black transition-colors">
            <h2 className="text-2xl mb-4">{t('sections.conflictResolution.title')}</h2>
            <p className="text-gray-600 mb-6">
              {t('sections.conflictResolution.description')}
            </p>
            <Link
              href={`/${locale}/resources/conflict-resolution`}
              className="inline-block px-6 py-2 border border-black hover:bg-black hover:text-white transition-colors"
            >
              {t('sections.conflictResolution.button')}
            </Link>
          </div>

          {/* Meditation & Reflection */}
          <div className="p-6 border rounded hover:border-black transition-colors">
            <h2 className="text-2xl mb-4">{t('sections.meditationReflection.title')}</h2>
            <p className="text-gray-600 mb-6">
              {t('sections.meditationReflection.description')}
            </p>
            <Link
              href={`/${locale}/resources/meditation-reflection`}
              className="inline-block px-6 py-2 border border-black hover:bg-black hover:text-white transition-colors"
            >
              {t('sections.meditationReflection.button')}
            </Link>
          </div>

          {/* Peace Studies */}
          <div className="p-6 border rounded hover:border-black transition-colors">
            <h2 className="text-2xl mb-4">{t('sections.peaceStudies.title')}</h2>
            <p className="text-gray-600 mb-6">
              {t('sections.peaceStudies.description')}
            </p>
            <Link
              href={`/${locale}/resources/peace-studies`}
              className="inline-block px-6 py-2 border border-black hover:bg-black hover:text-white transition-colors"
            >
              {t('sections.peaceStudies.button')}
            </Link>
          </div>

          {/* Peace Teachings */}
          <div className="p-6 border rounded hover:border-black transition-colors">
            <h2 className="text-2xl mb-4">{t('sections.peaceTeachings.title')}</h2>
            <p className="text-gray-600 mb-6">
              {t('sections.peaceTeachings.description')}
            </p>
            <Link
              href={`/${locale}/resources/peace-teachings`}
              className="inline-block px-6 py-2 border border-black hover:bg-black hover:text-white transition-colors"
            >
              {t('sections.peaceTeachings.button')}
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
