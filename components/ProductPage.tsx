import { useLocale, useTranslations } from 'next-intl';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import type { TemplatedProductKey } from '../lib/site';

type Feature = { title: string; description: string };

// Shared layout for message-driven product pages (Patch as a Service, Delivery, DAG).
export default function ProductPage({ product }: { product: TemplatedProductKey }) {
  const t = useTranslations();
  const locale = useLocale();
  const base = `solutions.${product}`;

  const problems = t.raw(`${base}.problems`) as string[];
  const features = t.raw(`${base}.features`) as Feature[];
  const flow = t.raw(`${base}.flow`) as string[];
  const audience = t.raw(`${base}.audience`) as string[];

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-card">
        <div className="hero-band opacity-70" aria-hidden="true" />
        <div className="relative container mx-auto px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <Link href={`/${locale}/solutions`} className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            {t('solutions.template.allProducts')}
          </Link>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <span className="eyebrow">{t(`${base}.tag`)}</span>
            <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-accent-primary shadow-elevated">
              {t(`${base}.status`)}
            </span>
          </div>
          <h1 className="text-display mt-4 max-w-3xl">{t(`${base}.title`)}</h1>
          <p className="mt-3 text-h3 font-semibold text-foreground/80">{t(`${base}.subtitle`)}</p>
          <p className="mt-6 max-w-2xl text-body-lg text-muted-foreground">{t(`${base}.description`)}</p>
          <Link
            href={`/${locale}/contact`}
            className="mt-9 inline-flex items-center gap-2 rounded-full bg-accent-primary px-6 py-3 font-semibold text-white transition-colors hover:bg-navy"
          >
            {t('common.contactUs')}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* Value + problems */}
      <section className="py-20">
        <div className="container mx-auto grid gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <p className="text-h3 font-semibold leading-relaxed">{t(`${base}.value`)}</p>
          <div>
            <h2 className="eyebrow">{t('solutions.template.problemTitle')}</h2>
            <ul className="mt-5 space-y-3">
              {problems.map((item) => (
                <li key={item} className="rounded-xl border border-border bg-card p-4 text-body-sm text-muted-foreground">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-card py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-h1">{t('solutions.template.featuresTitle')}</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {features.map((f) => (
              <div key={f.title} className="rounded-2xl bg-background p-7 shadow-elevated">
                <Check className="h-5 w-5 text-accent-primary" aria-hidden="true" />
                <h3 className="mt-4 text-lg font-bold tracking-tight">{f.title}</h3>
                <p className="mt-2 text-body-sm text-muted-foreground">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Flow */}
      <section className="bg-navy py-20 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-h1">{t('solutions.template.flowTitle')}</h2>
          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {flow.map((step, index) => (
              <li key={step} className="relative rounded-2xl border border-white/10 bg-white/5 p-6">
                <span className="text-sm font-semibold text-[#a5a0ff]">STEP {index + 1}</span>
                <p className="mt-2 text-xl font-bold">{step}</p>
                <span className="absolute inset-x-6 bottom-0 h-0.5 brand-gradient opacity-70" aria-hidden="true" />
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Audience + CTA */}
      <section className="py-20">
        <div className="container mx-auto grid items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_auto] lg:px-8">
          <div>
            <h2 className="text-h2">{t('solutions.template.audienceTitle')}</h2>
            <ul className="mt-6 flex flex-wrap gap-3">
              {audience.map((a) => (
                <li key={a} className="rounded-full border border-border bg-card px-4 py-2 text-body-sm font-medium">{a}</li>
              ))}
            </ul>
          </div>
          <Link
            href={`/${locale}/contact`}
            className="inline-flex items-center gap-2 justify-self-start rounded-full bg-accent-primary px-7 py-3.5 font-semibold text-white transition-colors hover:bg-navy"
          >
            {t('cta.button')}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
