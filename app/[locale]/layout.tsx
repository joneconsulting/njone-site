import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { IBM_Plex_Mono, IBM_Plex_Sans_KR } from "next/font/google";
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server';
import { isLocale, locales } from '../../i18n';
import Header from '../../components/Header';
import Footer from '../../components/Footer';

// IBM Plex: one engineered family for Korean, Latin and code (replaces Noto/Inter/JetBrains).
const plexSansKr = IBM_Plex_Sans_KR({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-kr",
  display: 'swap',
  preload: true,
});

const plexMono = IBM_Plex_Mono({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-mono-plex",
  display: 'swap',
  preload: false,
});

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "seo" });
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.joneconsulting.co.kr";

  return {
    metadataBase: new URL(siteUrl),
    title: t("title"),
    description: t("description"),
    keywords: locale === 'ko'
      ? 'IT 컨설팅, 클라우드, MSA, 데이터 통합, AutoGraph, DataSpider, 엔제이원컴퍼니'
      : 'IT Consulting, Cloud, MSA, Data Integration, AutoGraph, DataSpider, NJONE company',
    authors: [{ name: 'NJONE company' }],
    creator: 'NJONE company',
    publisher: 'NJONE company',
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      title: t("title"),
      description: t("description"),
      type: 'website',
      locale: locale === 'ko' ? 'ko_KR' : 'en_US',
      siteName: locale === 'ko' ? '엔제이원컴퍼니' : 'NJONE company',
    },
    twitter: {
      card: 'summary_large_image',
      title: t("title"),
      description: t("description"),
    },
    alternates: {
      canonical: `/${locale}`,
      languages: {
        ko: '/ko',
        en: '/en',
      },
    },
  };
}

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: Props) {
  const { locale } = await params;

  if (!isLocale(locale)) notFound();
  setRequestLocale(locale);

  const messages = await getMessages();

  return (
    <html lang={locale} className={`${plexSansKr.variable} ${plexMono.variable} h-full`}>
      <body className="min-h-full bg-background text-foreground font-sans antialiased flex flex-col">
        {/* Skip to main content link for accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-accent-primary focus:text-background focus:rounded focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-accent-primary focus:ring-offset-2"
        >
          Skip to main content
        </a>
        <NextIntlClientProvider messages={messages}>
          <Header />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
