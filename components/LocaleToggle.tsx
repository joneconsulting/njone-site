'use client';

import { useLocale, useTranslations } from 'next-intl';
import { useRouter, usePathname } from 'next/navigation';
import { locales } from '../i18n';
import { Globe } from 'lucide-react';

export default function LocaleToggle() {
  const t = useTranslations('navigation');
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const switchLocale = (newLocale: string) => {
    const newPathname = pathname.replace(`/${locale}`, `/${newLocale}`);
    router.push(newPathname);
  };

  const otherLocale = locales.find((l) => l !== locale) || 'en';
  const otherLocaleLabel = otherLocale === 'ko' ? '한국어' : 'English';

  return (
    <button
      onClick={() => switchLocale(otherLocale)}
      className="flex items-center gap-2 px-3 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
      aria-label={t('languageToggle')}
    >
      <Globe className="w-4 h-4" aria-hidden="true" />
      <span className="text-en">{otherLocaleLabel}</span>
    </button>
  );
}
