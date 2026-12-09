import { useTranslations, useLocale } from 'next-intl';
import Link from 'next/link';
import { ArrowUpRight, Mail } from 'lucide-react';
import { GAMES_URL, productKeys } from '../lib/site';

export default function Footer() {
  const t = useTranslations();
  const locale = useLocale();

  const products = productKeys.map((key) => ({
    name: t(`solutions.${key}.title`),
    href: `/${locale}/solutions/${key}`,
  }));

  const services = [
    { name: t('footer.services.development'), href: `/${locale}/services/development` },
    { name: t('footer.services.cloud'), href: `/${locale}/services/cloud` },
    { name: t('footer.services.education'), href: `/${locale}/services/education` },
  ];

  const company = [
    { name: t('navigation.about'), href: `/${locale}/about` },
    { name: t('navigation.work'), href: `/${locale}/work` },
    { name: t('navigation.contact'), href: `/${locale}/contact` },
  ];

  const linkClass = 'text-body-sm text-[#adbdcc] hover:text-white transition-colors';

  return (
    <footer className="bg-navy text-white">
      <div className="h-1 brand-gradient" aria-hidden="true" />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-6">
          <div className="col-span-2">
            <Link href={`/${locale}`} className="inline-flex items-center gap-2">
              <span className="grid h-7 w-7 place-items-center rounded-md brand-gradient text-[13px] font-extrabold text-white">N</span>
              <span className="text-[17px] font-bold tracking-tight">NJONE</span>
            </Link>
            <p className="mt-4 max-w-sm text-body-sm text-[#adbdcc]">{t('footer.description')}</p>
            {/* 상호·주소·연락처: 스토어 개발자 정보·D-U-N-S와 같게 유지 (Apple 조직 계정 심사) */}
            <address className="mt-4 not-italic text-body-sm text-[#adbdcc]">
              <span className="block font-semibold text-white">{t('company.legalName')}</span>
              <span className="mt-1 block">{t('company.address')}</span>
              <a href={`mailto:${t('company.email')}`} className="mt-2 inline-flex items-center gap-2 hover:text-white transition-colors">
                <Mail className="h-4 w-4" aria-hidden="true" />
                {t('company.email')}
              </a>
            </address>
          </div>

          <FooterCol title={t('footer.products')}>
            {products.map((item) => (
              <li key={item.href}><Link href={item.href} className={linkClass}>{item.name}</Link></li>
            ))}
          </FooterCol>

          <FooterCol title={t('footer.services.title')}>
            {services.map((item) => (
              <li key={item.href}><Link href={item.href} className={linkClass}>{item.name}</Link></li>
            ))}
          </FooterCol>

          <FooterCol title={t('footer.company')}>
            {company.map((item) => (
              <li key={item.href}><Link href={item.href} className={linkClass}>{item.name}</Link></li>
            ))}
          </FooterCol>

          <FooterCol title={t('navigation.games')}>
            <li>
              <a href={GAMES_URL} className={`${linkClass} inline-flex items-center gap-1`}>
                games.joneconsulting.co.kr
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </li>
          </FooterCol>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-[#8898aa]">{t('footer.copyright')}</p>
          <p className="text-xs text-[#8898aa]">{t('company.tagline')}</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="mb-4 text-sm font-semibold text-white">{title}</h2>
      <ul className="space-y-2.5">{children}</ul>
    </div>
  );
}
