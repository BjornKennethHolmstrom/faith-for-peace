import { use } from 'react';
import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import Link from 'next/link';
import { textLink } from '@/components/shared/TextLink';
import { links } from '@/config/links';
import PageIntro from '@/components/shared/PageIntro';
import { pageMetadata } from '@/lib/metadata';

type Quote = { text: string; source: string };
type Tradition = { title: string; insight: string; quotes: Quote[] };
type Region = { title: string; description: string; items: Tradition[] };

export const generateMetadata = pageMetadata('UnderstandingWisdom.title', 'UnderstandingWisdom.introduction');

function QuoteBlock({ text, source }: Quote) {
  return (
    <blockquote className="mt-4 border-s-2 border-marigold ps-4">
      <p className="font-serif">{text}</p>
      <cite className="text-base text-muted">{source}</cite>
    </blockquote>
  );
}

export default function UnderstandingWisdom({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations('UnderstandingWisdom');
  const divides: { title: string; description: string }[] = t.raw('divides.items');
  const quotes: Quote[] = t.raw('quotes.items');
  const regions: Region[] = t.raw('traditions.regions');

  return (
    <div className="py-10">
      <div className="max-w-6xl mx-auto px-4">
        {/* Introduction Section */}
        <PageIntro title={t('title')} text={t('introduction')} />
        {/* Quotes Section */}
        <section className="mb-16">
          <div className="grid md:grid-cols-2 gap-x-10 gap-y-8">
            {quotes.map((quote) => (
              <QuoteBlock key={quote.source} {...quote} />
            ))}
          </div>
          <p className="mt-8 text-base text-muted">{t('quotes.note')}</p>
        </section>

        {/* Unity in Diversity Section */}
        <section className="mb-16">
          <h2 className="mb-6">{t('unity.title')}</h2>
          <div className="space-y-6">
            <p className="text-muted">{t('unity.description')}</p>
            <div className="grid md:grid-cols-2 gap-6">
              {/* Common Ground Card */}
              <div className="item">
                <h3 className="mb-3">{t('unity.commonGround.title')}</h3>
                <p className="text-muted">{t('unity.commonGround.description')}</p>
              </div>
              {/* Unique Perspectives Card */}
              <div className="item">
                <h3 className="mb-3">{t('unity.uniquePerspectives.title')}</h3>
                <p className="text-muted">{t('unity.uniquePerspectives.description')}</p>
              </div>
            </div>
          </div>
        </section>

        {/* When Faith Divides Us Section */}
        <section className="mb-16">
          <h2 className="mb-6">{t('divides.title')}</h2>
          <p className="text-muted mb-6">{t('divides.description')}</p>
          <dl className="space-y-6">
            {divides.map((item) => (
              <div key={item.title} className="ps-4 border-s-2 border-marigold">
                <dt className="text-xl mb-1">{item.title}</dt>
                <dd className="text-muted">{item.description}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Wisdom Traditions */}
        <section className="mb-16">
          <h2 className="mb-6">{t('traditions.title')}</h2>
          <p className="text-muted mb-8">
            {t.rich('traditions.note', { report: textLink(links.contact) })}
          </p>

          <div className="space-y-14">
            {regions.map((region) => (
              <div key={region.title}>
                <h3 className="mb-3">{region.title}</h3>
                <p className="mb-8">{region.description}</p>
                <div className="grid md:grid-cols-2 gap-x-10 gap-y-10">
                  {region.items.map((tradition) => (
                    <div key={tradition.title} className="item">
                      <h4 className="font-serif text-xl text-plum mb-2">{tradition.title}</h4>
                      <p>{tradition.insight}</p>
                      {tradition.quotes.map((quote) => (
                        <QuoteBlock key={quote.source} {...quote} />
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            ))}

            {/* Indigenous Wisdom */}
            <div className="item">
              <h3 className="mb-4">{t('traditions.indigenous.title')}</h3>
              <p className="text-muted mb-4">{t('traditions.indigenous.description')}</p>
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium mb-2">{t('traditions.indigenous.connection.title')}</h4>
                  <p className="text-base text-muted">{t('traditions.indigenous.connection.insight')}</p>
                </div>
              </div>
            </div>

            {/* Modern Perspectives */}
            <div className="item">
              <h3 className="mb-4">{t('traditions.modern.title')}</h3>
              <div className="space-y-4">
                <p className="text-muted">{t('traditions.modern.description')}</p>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-medium mb-2">{t('traditions.modern.humanism.title')}</h4>
                    <p className="text-base text-muted">{t('traditions.modern.humanism.insight')}</p>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">{t('traditions.modern.science.title')}</h4>
                    <p className="text-base text-muted">{t('traditions.modern.science.insight')}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Shared Ethical Aspirations Section */}
        <section className="mb-16">
          <h2 className="mb-6">{t('principles.title')}</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="item">
              <h3 className="mb-3">{t('principles.interconnectedness.title')}</h3>
              <p className="text-muted">{t('principles.interconnectedness.description')}</p>
            </div>
            <div className="item">
              <h3 className="mb-3">{t('principles.compassion.title')}</h3>
              <p className="text-muted">{t('principles.compassion.description')}</p>
            </div>
            <div className="item">
              <h3 className="mb-3">{t('principles.justice.title')}</h3>
              <p className="text-muted">{t('principles.justice.description')}</p>
            </div>
            <div className="item">
              <h3 className="mb-3">{t('principles.transformation.title')}</h3>
              <p className="text-muted">{t('principles.transformation.description')}</p>
            </div>
          </div>
        </section>

        {/* Contemplative Practices Section */}
        <section className="mb-16">
          <h2 className="mb-6">{t('practices.title')}</h2>
          <div className="space-y-6">
            <p className="text-muted">{t('practices.description')}</p>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="item">
                <h3 className="mb-3">{t('practices.meditation.title')}</h3>
                <p className="text-muted">{t('practices.meditation.description')}</p>
              </div>
              <div className="item">
                <h3 className="mb-3">{t('practices.prayer.title')}</h3>
                <p className="text-muted">{t('practices.prayer.description')}</p>
              </div>
              <div className="item">
                <h3 className="mb-3">{t('practices.service.title')}</h3>
                <p className="text-muted">{t('practices.service.description')}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Call to Action Section */}
        <section className="callout">
          <h2 className="mb-4">{t('action.title')}</h2>
          <p className="text-muted mb-6">{t('action.description')}</p>
          <div className="flex flex-wrap gap-4">
            <Link href={`/${locale}/dialogue`} className="button">
              {t('action.dialogue')}
            </Link>
            <Link href={`/${locale}/take-action`} className="button">
              {t('action.join')}
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
