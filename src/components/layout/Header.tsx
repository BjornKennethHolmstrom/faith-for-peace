'use client'
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link'
import { useLocale, useTranslations } from 'next-intl';
import LanguageSwitcher from '@/components/shared/LanguageSwitcher';
import symbol from '../../../public/faith-for-peace-heart-with-rays.svg';

const pages = [
  { key: 'understandingWisdom', page: 'understanding-wisdom' },
  { key: 'dialogue', page: 'dialogue' },
  { key: 'future', page: 'future' },
  { key: 'resources', page: 'resources' },
  { key: 'takeAction', page: 'take-action' },
  { key: 'about', page: 'about' },
];

export default function Header() {
  const t = useTranslations('Navigation');
  const locale = useLocale();
  const [open, setOpen] = useState(false);

  return (
    <header className="print:hidden">
      <div className="max-w-6xl mx-auto px-4 py-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <Link href={`/${locale}`} dir="ltr" onClick={() => setOpen(false)} className="flex items-center gap-2 font-serif text-2xl text-plum">
          <Image src={symbol} alt="" width={32} height={32} />
          faith for peace
        </Link>
        <button
          type="button"
          aria-expanded={open}
          aria-controls="main-menu"
          onClick={() => setOpen(!open)}
          className="lg:hidden px-3 py-1 border border-plum rounded"
        >
          {t('menu')}
        </button>
        <nav
          id="main-menu"
          className={`${open ? 'flex' : 'hidden'} w-full flex-col gap-3 pb-2 lg:flex lg:w-auto lg:flex-row lg:items-center lg:gap-5 lg:pb-0`}
        >
          {pages.map(({ key, page }) => (
            <Link key={key} href={`/${locale}/${page}`} onClick={() => setOpen(false)} className="hover:underline">
              {t(key)}
            </Link>
          ))}
          <LanguageSwitcher />
        </nav>
      </div>
    </header>
  );
}
