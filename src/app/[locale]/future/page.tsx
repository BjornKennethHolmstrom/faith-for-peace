import { use } from 'react';
import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import Link from 'next/link';
import PageIntro from '@/components/shared/PageIntro';
import { pageMetadata } from '@/lib/metadata';

export const generateMetadata = pageMetadata('Future.title', 'Future.introduction');

export default function FuturePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations('Future');

  return (
    <div className="py-10">
      <div className="max-w-6xl mx-auto px-4">
        {/* Introduction */}
        <PageIntro title={t('title')} text={t('introduction')} />
        <p className="mt-8 text-xl italic">{t('question')}</p>

        {/* Children's Inheritance Section */}
        <section className="mb-16">
          <h2 className="mb-6">{t('inheritance.title')}</h2>
          <div className="space-y-6">
            <p className="text-muted">{t('inheritance.description')}</p>
            <div className="grid md:grid-cols-2 gap-6">
              {/* Sacred Trust */}
              <div className="item">
                <h3 className="mb-4">{t('inheritance.trust.title')}</h3>
                <p className="text-muted mb-4">{t('inheritance.trust.description')}</p>
                <ul className="list-disc ps-5 space-y-2 text-muted">
                  <li>{t('inheritance.trust.peace')}</li>
                  <li>{t('inheritance.trust.environment')}</li>
                  <li>{t('inheritance.trust.wisdom')}</li>
                </ul>
              </div>
              {/* Their Rights */}
              <div className="item">
                <h3 className="mb-4">{t('inheritance.rights.title')}</h3>
                <p className="text-muted mb-4">{t('inheritance.rights.description')}</p>
                <ul className="list-disc ps-5 space-y-2 text-muted">
                  <li>{t('inheritance.rights.stability')}</li>
                  <li>{t('inheritance.rights.nature')}</li>
                  <li>{t('inheritance.rights.opportunities')}</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Indigenous Wisdom Section */}
        <section className="mb-16">
          <h2 className="mb-6">{t('indigenous.title')}</h2>
          <div className="item">
            <p className="text-muted mb-6">{t('indigenous.description')}</p>
            <div className="space-y-4">
              <div>
                <h3 className="mb-3">{t('indigenous.generations.title')}</h3>
                <p className="text-muted">{t('indigenous.generations.description')}</p>
              </div>
              <div>
                <h3 className="mb-3">{t('indigenous.harmony.title')}</h3>
                <p className="text-muted">{t('indigenous.harmony.description')}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Earth and Beyond Section */}
        <section className="mb-16">
          <h2 className="mb-6">{t('cosmic.title')}</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {/* Planetary Stewardship */}
            <div className="item">
              <h3 className="mb-4">{t('cosmic.earth.title')}</h3>
              <p className="text-muted mb-4">{t('cosmic.earth.description')}</p>
              <ul className="list-disc ps-5 space-y-2 text-muted">
                <li>{t('cosmic.earth.climate')}</li>
                <li>{t('cosmic.earth.biodiversity')}</li>
                <li>{t('cosmic.earth.resources')}</li>
              </ul>
            </div>
            {/* Cosmic Potential */}
            <div className="item">
              <h3 className="mb-4">{t('cosmic.space.title')}</h3>
              <p className="text-muted mb-4">{t('cosmic.space.description')}</p>
              <ul className="list-disc ps-5 space-y-2 text-muted">
                <li>{t('cosmic.space.exploration')}</li>
                <li>{t('cosmic.space.challenges')}</li>
                <li>{t('cosmic.space.unity')}</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Building the Future Section */}
        <section className="mb-16">
          <h2 className="mb-6">{t('building.title')}</h2>
          <div className="space-y-6">
            {/* Education and Wisdom */}
            <div className="item">
              <h3 className="mb-4">{t('building.education.title')}</h3>
              <p className="text-muted mb-4">{t('building.education.description')}</p>
              <div className="grid md:grid-cols-2 gap-4">
                <ul className="list-disc ps-5 space-y-2 text-muted">
                  <li>{t('building.education.knowledge')}</li>
                  <li>{t('building.education.values')}</li>
                </ul>
                <ul className="list-disc ps-5 space-y-2 text-muted">
                  <li>{t('building.education.skills')}</li>
                  <li>{t('building.education.wisdom')}</li>
                </ul>
              </div>
            </div>

            {/* Sustainable Peace */}
            <div className="item">
              <h3 className="mb-4">{t('building.peace.title')}</h3>
              <p className="text-muted mb-4">{t('building.peace.description')}</p>
              <div className="grid md:grid-cols-2 gap-4">
                <ul className="list-disc ps-5 space-y-2 text-muted">
                  <li>{t('building.peace.dialogue')}</li>
                  <li>{t('building.peace.systems')}</li>
                </ul>
                <ul className="list-disc ps-5 space-y-2 text-muted">
                  <li>{t('building.peace.cooperation')}</li>
                  <li>{t('building.peace.justice')}</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="callout">
          <h2 className="mb-4">{t('action.title')}</h2>
          <p className="text-muted mb-6">{t('action.description')}</p>
          <div className="flex flex-wrap gap-4">
            <Link
              href={`/${locale}/take-action`}
              className="button"
            >
              {t('action.act')}
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
