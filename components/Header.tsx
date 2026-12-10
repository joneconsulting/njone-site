'use client';

import { useState } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import LocaleToggle from './LocaleToggle';
import { GAMES_URL } from '../lib/site';

export default function Header() {
  const t = useTranslations();
  const locale = useLocale();
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navigation = [
    { name: t('navigation.solutions'), href: `/${locale}/solutions` },
    { name: t('navigation.services'), href: `/${locale}/services` },
    { name: t('navigation.work'), href: `/${locale}/work` },
    { name: t('navigation.about'), href: `/${locale}/about` },
  ];

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href={`/${locale}`} className="flex items-center gap-2" aria-label={t('company.nameEn')}>
            <span className="grid h-7 w-7 place-items-center rounded-md brand-gradient text-[13px] font-extrabold text-white">N</span>
            <span className="text-[17px] font-bold tracking-tight text-foreground">NJONE</span>
          </Link>

          <nav className="hidden md:flex items-center gap-8" aria-label="Main">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? 'page' : undefined}
                className={`text-[15px] font-medium transition-colors ${
                  isActive(item.href) ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {item.name}
              </Link>
            ))}
            <a
              href={GAMES_URL}
              className="inline-flex items-center gap-1 text-[15px] font-medium text-muted-foreground hover:text-accent-games transition-colors"
            >
              {t('navigation.games')}
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <LocaleToggle />
            <Link
              href={`/${locale}/contact`}
              className="hidden sm:inline-flex items-center rounded-full bg-accent-primary px-4 py-2 text-sm font-semibold text-white hover:bg-navy transition-colors"
            >
              {t('navigation.contact')} →
            </Link>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label={isMobileMenuOpen ? t('navigation.closeMenu') : t('navigation.openMenu')}
              aria-expanded={isMobileMenuOpen}
              className="md:hidden p-2 text-muted-foreground hover:text-foreground"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <nav className="flex flex-col gap-4" aria-label="Mobile">
              {navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-body text-muted-foreground hover:text-foreground transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <a href={GAMES_URL} className="inline-flex items-center gap-1 text-body text-muted-foreground hover:text-accent-games">
                {t('navigation.games')}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <Link
                href={`/${locale}/contact`}
                className="w-fit rounded-full bg-accent-primary px-4 py-2 text-sm font-semibold text-white"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {t('navigation.contact')} →
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
