import { useStaticLocale, type LocalePageProps } from "@/lib/static-locale";
import { useTranslations, useLocale } from 'next-intl';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { GAMES_URL, productKeys } from '../../lib/site';
import PipelineHero from '../../components/PipelineHero';
import HeroField from '../../components/HeroField';
import ProductGlyph from '../../components/ProductGlyph';
import { DomainPictogram, EraChart, ProjectTimeline, ReductionFact } from '../../components/charts';
import type { Domain } from '../../lib/company-data';

type Stat = { value: number; suffix: string; label: string };
type Strategy = { title: string; keyword: string; description: string };
type GameItem = { title: string; path: string };

const container = 'container mx-auto px-4 sm:px-6 lg:px-8';

export default function HomePage({ params }: LocalePageProps) {
  useStaticLocale(params);
  const t = useTranslations();
  const locale = useLocale();

  const stats = t.raw('home.stats') as Stat[];
  const strategy = t.raw('home.strategy') as Strategy[];
  const games = t.raw('home.games') as GameItem[];
  const clients = t.raw('hero.clients') as string[];
  const domainLabels = t.raw('domains') as Record<Domain, string>;

  return (
    <div>
      {/* ───────── Hero: text left, the one moving diagram right ───────── */}
      {/* Dark hero: same copy and diagram, with a 3D word field behind */}
      <section className="relative isolate overflow-hidden bg-navy text-white">
        <HeroField />
        {/* Scrim keeps the text side readable over the moving field */}
        <div
          className="pointer-events-none absolute inset-0 -z-0 bg-[linear-gradient(90deg,#0b1b33_0%,rgba(11,27,51,0.86)_38%,rgba(11,27,51,0.12)_70%,rgba(11,27,51,0.3)_100%)]"
          aria-hidden="true"
        />
        <div className={`${container} relative grid items-center gap-12 pb-16 pt-14 lg:grid-cols-[1.15fr_1fr] lg:gap-14 lg:pb-24 lg:pt-24`}>
          <div>
            <p className="eyebrow !text-on-navy-muted">{t('hero.eyebrow')}</p>
            <h1 className="text-display mt-5 text-white">
              <span className="block text-balance">{t('hero.title')}</span>
              <span className="block text-balance">{t('hero.titleAccent')}</span>
            </h1>
            <span className="mark-rule mt-7" aria-hidden="true" />
            <p className="mt-7 max-w-xl text-body-lg text-on-navy">{t('hero.subtitle')}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                href={`/${locale}/solutions`}
                className="inline-flex items-center gap-2 rounded-[4px] bg-accent-primary px-5 py-3 font-semibold text-white transition-colors hover:bg-white hover:text-navy"
              >
                {t('hero.cta1')}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href={`/${locale}/contact`}
                className="inline-flex items-center gap-2 rounded-[4px] border border-white/60 px-5 py-3 font-semibold text-white transition-colors hover:bg-white hover:text-navy"
              >
                {t('hero.cta2')}
              </Link>
            </div>
          </div>
          <PipelineHero tone="dark" title={t('hero.pipelineTitle')} caption={t('hero.pipelineCaption')} />
        </div>

        {/* Client line */}
        <div className="relative border-t border-white/10 bg-navy/80 backdrop-blur-sm">
          <div className={`${container} flex flex-col gap-3 py-5 lg:flex-row lg:items-center lg:gap-10`}>
            <p className="eyebrow shrink-0 !text-on-navy-muted">{t('hero.trustedBy')}</p>
            <ul className="flex flex-wrap gap-x-7 gap-y-1.5">
              {clients.map((name) => (
                <li key={name} className="text-[15px] font-semibold text-white/70">{name}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ───────── 01 Products: an index, not a card grid ───────── */}
      <section className="py-20 lg:py-28">
        <div className={container}>
          <SplitHeading index="01" label={t('home.productsEyebrow')} title={t('home.productsTitle')} subtitle={t('home.productsSubtitle')} />

          <ol className="mt-14 border-t border-foreground">
            {productKeys.map((key, i) => (
              <li key={key} className="border-b border-border">
                <Link
                  href={`/${locale}/solutions/${key}`}
                  className="group grid items-center gap-x-8 gap-y-3 py-7 transition-colors hover:bg-card md:grid-cols-[3rem_1fr_1.3fr] lg:grid-cols-[3rem_1fr_1.3fr_200px_1.5rem] lg:px-2"
                >
                  <span className="font-mono text-sm text-muted-foreground">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <h3 className="text-[1.375rem] font-semibold tracking-tight">{t(`solutions.${key}.title`)}</h3>
                    <p className="mt-1 font-mono text-[12px] text-accent-primary">{t(`solutions.${key}.tag`)}</p>
                  </div>
                  <p className="text-body-sm text-muted-foreground">
                    <span className="font-medium text-foreground">{t(`solutions.${key}.subtitle`)}</span>
                    {' '}
                    {t(`solutions.${key}.description`)}
                  </p>
                  <div className="hidden lg:block">
                    <ProductGlyph product={key} />
                  </div>
                  <ArrowRight
                    className="hidden h-5 w-5 text-muted-foreground transition-all group-hover:translate-x-1 group-hover:text-accent-primary lg:block"
                    aria-hidden="true"
                  />
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ───────── 02 Numbers: plain figures, then charts separated by rules ───────── */}
      <section className="border-t border-border bg-card py-20 lg:py-28">
        <div className={container}>
          <SplitHeading index="02" label={t('home.numbersEyebrow')} title={t('home.numbersTitle')} subtitle={t('home.numbersSubtitle')} />

          <dl className="mt-14 grid grid-cols-2 border-t border-foreground lg:grid-cols-4">
            {stats.map((s, i) => (
              <div
                key={s.label}
                className={`py-7 pr-4 ${i % 2 === 1 ? 'border-l border-border pl-5' : ''} ${i === 2 ? 'lg:border-l lg:border-border lg:pl-5' : ''}`}
              >
                <dt className="text-body-sm text-muted-foreground">{s.label}</dt>
                <dd className="mt-3 text-5xl font-semibold tracking-tight tabular-nums lg:text-6xl">
                  {s.value}
                  <span className="ml-1 text-2xl font-medium text-muted-foreground">{s.suffix}</span>
                </dd>
              </div>
            ))}
          </dl>

          <div className="grid border-t border-border lg:grid-cols-[1.15fr_1fr]">
            <div className="py-10 lg:pr-10">
              <h3 className="text-lg font-semibold tracking-tight">{t('home.eraTitle')}</h3>
              <div className="mt-6">
                <EraChart countLabel={t('home.eraTitle')} companyEraNote={t('home.eraNote')} />
              </div>
            </div>
            <div className="border-t border-border py-10 lg:border-l lg:border-t-0 lg:pl-10">
              <h3 className="text-lg font-semibold tracking-tight">{t('home.domainTitle')}</h3>
              <div className="mt-6">
                <DomainPictogram labels={domainLabels} unitNote={t('home.domainUnit')} />
              </div>
            </div>
          </div>

          <div className="grid items-center gap-8 border-t border-border pt-10 lg:grid-cols-[0.55fr_1.45fr]">
            <div>
              <p className="eyebrow">DataSpider</p>
              <h3 className="mt-2 text-h2">{t('home.factTitle')}</h3>
            </div>
            <ReductionFact beforeLabel={t('home.factBefore')} afterLabel={t('home.factAfter')} note={t('home.factNote')} />
          </div>
        </div>
      </section>

      {/* ───────── 03 How we work: ink band, principles left, services right ───────── */}
      <section className="bg-navy py-20 text-white lg:py-28">
        <div className={`${container} grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20`}>
          <div>
            <p className="font-mono text-[13px] text-on-navy">03 / {t('home.servicesEyebrow')}</p>
            <h2 className="text-h1 mt-4">{t('services.title')}</h2>
            <p className="mt-5 max-w-md text-body-lg text-on-navy">{t('services.subtitle')}</p>
            <ul className="mt-12 space-y-6 border-t border-white/15 pt-8">
              {strategy.map((item) => (
                <li key={item.title} className="grid grid-cols-[7.5rem_1fr] gap-4">
                  <span className="font-mono text-[13px] text-accent-on-dark">{item.keyword}</span>
                  <div>
                    <p className="font-semibold">{item.title}</p>
                    <p className="mt-1 text-body-sm text-on-navy">{item.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <ol className="border-t border-white/30">
            {(['development', 'cloud', 'education'] as const).map((key, i) => (
              <li key={key} className="border-b border-white/15">
                <Link href={`/${locale}/services/${key}`} className="group block py-8">
                  <div className="flex items-baseline justify-between gap-6">
                    <h3 className="text-h2">
                      <span className="mr-4 font-mono text-sm font-normal text-on-navy">{String(i + 1).padStart(2, '0')}</span>
                      {t(`services.${key}.title`)}
                    </h3>
                    <ArrowRight className="h-5 w-5 shrink-0 text-on-navy transition-all group-hover:translate-x-1 group-hover:text-white" aria-hidden="true" />
                  </div>
                  <p className="mt-3 text-body-sm text-on-navy">{t(`services.${key}.description`)}</p>
                  <p className="mt-3 font-mono text-[12px] leading-relaxed text-white/70">
                    {(t.raw(`services.${key}.features`) as string[]).join('  ·  ')}
                  </p>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ───────── 04 Track record: the Gantt, no card around it ───────── */}
      <section className="py-20 lg:py-28">
        <div className={container}>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SplitHeading index="04" label="Track record" title={t('home.timelineTitle')} subtitle={t('home.timelineSubtitle')} />
            <Link href={`/${locale}/work`} className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-accent-primary hover:text-foreground">
              {t('track.viewAll')}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-12 border-t border-foreground pt-8">
            <ProjectTimeline labels={domainLabels} />
          </div>
        </div>
      </section>

      {/* ───────── Games: one slim row ───────── */}
      <section className="border-y border-border bg-card">
        <div className={`${container} grid gap-6 py-10 lg:grid-cols-[1fr_auto] lg:items-center`}>
          <div>
            <p className="eyebrow">{t('home.gamesEyebrow')}</p>
            <h2 className="mt-2 text-h2">{t('home.gamesTitle')}</h2>
            <p className="mt-2 max-w-2xl text-body-sm text-muted-foreground">{t('home.gamesSubtitle')}</p>
          </div>
          <ul className="flex flex-wrap items-center gap-3">
            {games.map((game) => (
              <li key={game.path}>
                <a
                  href={`${GAMES_URL}${game.path}`}
                  className="inline-flex items-center gap-2 rounded-[4px] border border-border bg-background px-4 py-2.5 font-mono text-sm transition-colors hover:border-foreground"
                >
                  {game.title}
                  <ArrowUpRight className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                </a>
              </li>
            ))}
            <li>
              <a href={GAMES_URL} className="inline-flex items-center gap-2 px-2 py-2.5 text-sm font-semibold text-accent-primary hover:text-foreground">
                {t('home.gamesCta')}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </li>
          </ul>
        </div>
      </section>

      {/* ───────── CTA: left-aligned, not a centered banner ───────── */}
      <section>
        <div className={`${container} grid gap-8 py-20 lg:grid-cols-[1fr_auto] lg:items-end lg:py-24`}>
          <div className="max-w-2xl">
            <span className="mark-rule" aria-hidden="true" />
            <h2 className="text-h1 mt-6">{t('cta.title')}</h2>
            <p className="mt-4 text-body-lg text-muted-foreground">{t('cta.subtitle')}</p>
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

/** Index + label on the left column, title and subtitle beside it on wide screens. */
function SplitHeading({ index, label, title, subtitle }: { index: string; label: string; title: string; subtitle?: string }) {
  return (
    <div className="grid gap-4 lg:grid-cols-[12rem_1fr] lg:gap-8">
      <p className="eyebrow pt-2">
        {index} / {label}
      </p>
      <div className="max-w-2xl">
        <h2 className="text-h1">{title}</h2>
        {subtitle && <p className="mt-4 text-body-lg text-muted-foreground">{subtitle}</p>}
      </div>
    </div>
  );
}
