'use client';

import { useTranslations } from 'next-intl';

export default function PrintButton() {
  const t = useTranslations('Navigation');

  return (
    <button type="button" onClick={() => window.print()} className="button">
      {t('print')}
    </button>
  );
}
