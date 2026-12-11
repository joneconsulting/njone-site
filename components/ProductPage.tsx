import { useLocale, useTranslations } from 'next-intl';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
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
  const models = t.raw('solutions.template.models') as string[];

  return (
    <div>
      {/* Hero */}
      <section className="border-b border-border">
        <div className="container mx-auto px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <Link href={`/${locale}/solutions`} className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            {t('solutions.template.allProducts')}
          </Link>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <span className="eyebrow">{t(`${base}.tag`)}</span>
            <span className="rounded-[3px] border border-accent-primary/40 bg-accent-tint px-2 py-0.5 font-mono text-[12px] text-accent-primary">
              {t(`${base}.status`)}
            </span>
          </div>
          <h1 className="text-display mt-4 max-w-3xl">{t(`${base}.title`)}</h1>
          <span className="mark-rule mt-6" aria-hidden="true" />
          <p className="mt-6 text-h3 font-semibold text-foreground/80">{t(`${base}.subtitle`)}</p>
          <p className="mt-6 max-w-2xl text-body-lg text-muted-foreground">{t(`${base}.description`)}</p>
          <dl className="mt-8 grid max-w-xl grid-cols-[6rem_1fr] border-t border-border text-body-sm">
            <dt className="border-b border-border py-3 font-mono text-[12px] text-muted-foreground">{t('solutions.template.modelLabel')}</dt>
            <dd className="border-b border-border py-3 font-medium">{models.join(' · ')}</dd>
            <dt className="border-b border-border py-3 font-mono text-[12px] text-muted-foreground">{t('solutions.template.priceLabel')}</dt>
            <dd className="border-b border-border py-3 font-medium">{t('solutions.template.priceValue')}</dd>
          </dl>
          <Link
            href={`/${locale}/contact`}
            className="mt-9 inline-flex items-center gap-2 rounded-[4px] bg-accent-primary px-5 py-3 font-semibold text-white transition-colors hover:bg-navy"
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
            <ul className="mt-5 border-t border-foreground">
              {problems.map((item, i) => (
                <li key={item} className="grid grid-cols-[2.5rem_1fr] border-b border-border py-4 text-body-sm text-muted-foreground">
                  <span className="font-mono text-[12px] text-accent-primary">{String(i + 1).padStart(2, '0')}</span>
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
          <div className="mt-10 grid border-t border-foreground md:grid-cols-2">
            {features.map((f, i) => (
              <div key={f.title} className={`border-b border-border py-7 md:pr-10 ${i % 2 === 1 ? 'md:border-l md:pl-10' : ''}`}>
                <span className="font-mono text-[12px] text-muted-foreground">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-2 text-lg font-semibold tracking-tight">{f.title}</h3>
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
          <ol className="mt-10 grid border-t border-white/30 sm:grid-cols-2 lg:grid-cols-4">
            {flow.map((step, index) => (
              <li key={step} className="border-b border-white/15 py-6 pr-6 lg:border-b-0 lg:border-r lg:pl-6 lg:first:pl-0 lg:last:border-r-0">
                <span className="font-mono text-[12px] text-accent-on-dark">STEP {String(index + 1).padStart(2, '0')}</span>
                <p className="mt-2 text-xl font-semibold">{step}</p>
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
                <li key={a} className="rounded-[4px] border border-border px-3 py-1.5 text-body-sm font-medium">{a}</li>
              ))}
            </ul>
          </div>
          <Link
            href={`/${locale}/contact`}
            className="inline-flex items-center gap-2 justify-self-start rounded-[4px] bg-accent-primary px-6 py-3.5 font-semibold text-white transition-colors hover:bg-navy"
          >
            {t('cta.button')}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
