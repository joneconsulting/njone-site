'use client';

import { useTranslations, useLocale } from 'next-intl';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Boxes,
  Cloud,
  DatabaseZap,
  GitBranch,
  GraduationCap,
  Code2,
  Network,
  Rocket,
  ShieldCheck,
  Gamepad2,
  type LucideIcon,
} from 'lucide-react';
import { GAMES_URL, productKeys, type ProductKey } from '../../lib/site';
import MatrixRain from '../../components/MatrixRain';
import KeywordDecoder from '../../components/KeywordDecoder';
import CountUp from '../../components/CountUp';
import ProductGlyph from '../../components/ProductGlyph';
import { DomainPictogram, EraChart, ProjectTimeline, ReductionFact } from '../../components/charts';
import type { Domain } from '../../lib/company-data';

type Stat = { value: number; suffix: string; label: string };
type DecoderItem = { k: string; d: string };
type Strategy = { title: string; keyword: string; description: string };
type GameItem = { title: string; path: string };

const productIcons: Record<ProductKey, LucideIcon> = {
  patch: ShieldCheck,
  delivery: Rocket,
  dag: GitBranch,
  dataspider: DatabaseZap,
  autograph: Network,
};

const serviceIcons: Record<'development' | 'cloud' | 'education', LucideIcon> = {
  development: Code2,
  cloud: Cloud,
  education: GraduationCap,
};

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
};

export default function HomePage() {
  const t = useTranslations();
  const locale = useLocale();

  const stats = t.raw('home.stats') as Stat[];
  const strategy = t.raw('home.strategy') as Strategy[];
  const games = t.raw('home.games') as GameItem[];
  const clients = t.raw('hero.clients') as string[];
  const decoder = t.raw('hero.decoder') as DecoderItem[];
  const domainLabels = t.raw('domains') as Record<Domain, string>;

  return (
    <div>
      {/* ───────── Hero ───────── */}
      <section className="relative overflow-hidden bg-card">
        <div className="hero-band" aria-hidden="true" />
        <MatrixRain className="[mask-image:linear-gradient(90deg,transparent_38%,#000_62%)]" />
        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 pb-20 pt-16 lg:pb-28 lg:pt-28">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }}>
            <KeywordDecoder items={decoder} prompt={t('hero.decoderPrompt')} />
          </motion.div>
          <motion.h1
            className="text-display mt-5 max-w-3xl"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            {t('hero.title')}
            <br />
            <span className="brand-gradient-text">{t('hero.titleAccent')}</span>
          </motion.h1>
          <motion.p
            className="mt-6 max-w-xl text-body-lg text-muted-foreground"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
          >
            {t('hero.subtitle')}
          </motion.p>
          <motion.div
            className="mt-9 flex flex-wrap gap-3"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            <Link
              href={`/${locale}/solutions`}
              className="inline-flex items-center gap-2 rounded-full bg-accent-primary px-6 py-3 font-semibold text-white transition-colors hover:bg-navy"
            >
              {t('hero.cta1')}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href={`/${locale}/contact`}
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-accent-primary shadow-elevated transition-colors hover:text-navy"
            >
              {t('hero.cta2')}
            </Link>
          </motion.div>
        </div>

        {/* Client strip */}
        <div className="relative border-t border-border bg-background/70 backdrop-blur">
          <div className="container mx-auto flex flex-col gap-4 px-4 py-6 sm:px-6 lg:flex-row lg:items-center lg:gap-10 lg:px-8">
            <p className="shrink-0 text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">{t('hero.trustedBy')}</p>
            <ul className="flex flex-wrap gap-x-8 gap-y-2">
              {clients.map((name) => (
                <li key={name} className="text-[15px] font-bold tracking-tight text-[#8898aa]">{name}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ───────── Products ───────── */}
      <section className="py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow={t('home.productsEyebrow')} title={t('home.productsTitle')} subtitle={t('home.productsSubtitle')} />

          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {productKeys.map((key, index) => {
              const Icon = productIcons[key];
              return (
                <motion.div key={key} {...fadeUp} transition={{ duration: 0.5, delay: index * 0.06 }}>
                  <Link
                    href={`/${locale}/solutions/${key}`}
                    className="group flex h-full flex-col rounded-2xl border border-border bg-background p-7 shadow-elevated shadow-elevated-hover"
                  >
                    <div className="flex items-center justify-between">
                      <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent-primary/10 text-accent-primary">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-accent-primary">
                        {t(`solutions.${key}.tag`)}
                      </span>
                    </div>
                    <div className="mt-5 rounded-xl bg-card px-3 py-2">
                      <ProductGlyph product={key} />
                    </div>
                    <h3 className="mt-5 text-xl font-bold tracking-tight">{t(`solutions.${key}.title`)}</h3>
                    <p className="mt-1 text-body-sm font-medium text-foreground/80">{t(`solutions.${key}.subtitle`)}</p>
                    <p className="mt-3 flex-1 text-body-sm text-muted-foreground">{t(`solutions.${key}.description`)}</p>
                    <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-primary">
                      {t('common.learnMore')}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </span>
                  </Link>
                </motion.div>
              );
            })}

            {/* Games teaser card */}
            <motion.div {...fadeUp} transition={{ duration: 0.5, delay: productKeys.length * 0.06 }}>
              <a
                href={GAMES_URL}
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl bg-navy p-7 text-white shadow-elevated shadow-elevated-hover"
              >
                <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full brand-gradient opacity-60 blur-2xl" aria-hidden="true" />
                <div className="relative flex items-center justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-white/10">
                    <Gamepad2 className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#ff9ccf]">{t('home.gamesEyebrow')}</span>
                </div>
                <h3 className="relative mt-6 text-xl font-bold tracking-tight">{t('home.gamesTitle')}</h3>
                <p className="relative mt-3 flex-1 text-body-sm text-[#adbdcc]">{t('home.gamesSubtitle')}</p>
                <span className="relative mt-6 inline-flex items-center gap-1.5 text-sm font-semibold">
                  {t('home.gamesCta')}
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ───────── Stats band ───────── */}
      <section className="relative overflow-hidden bg-navy text-white">
        <div className="absolute inset-x-0 top-0 h-px brand-gradient" aria-hidden="true" />
        <div className="container mx-auto grid grid-cols-2 gap-y-10 px-4 py-16 sm:px-6 lg:grid-cols-4 lg:px-8">
          {stats.map((s) => (
            <div key={s.label} className="border-l border-white/15 pl-5">
              <p className="text-4xl font-bold tracking-tight lg:text-5xl">
                <CountUp value={s.value} />
                <span className="ml-1 text-2xl font-semibold text-[#adbdcc] lg:text-3xl">{s.suffix}</span>
              </p>
              <p className="mt-2 text-sm text-[#adbdcc]">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ───────── By the numbers ───────── */}
      <section className="py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow={t('home.numbersEyebrow')} title={t('home.numbersTitle')} subtitle={t('home.numbersSubtitle')} />
          <div className="mt-14 grid gap-5 lg:grid-cols-[1.15fr_1fr]">
            <motion.div {...fadeUp} transition={{ duration: 0.5 }} className="rounded-2xl border border-border bg-background p-7 shadow-elevated">
              <h3 className="text-lg font-bold tracking-tight">{t('home.eraTitle')}</h3>
              <div className="mt-6">
                <EraChart countLabel={t('home.eraTitle')} companyEraNote={t('home.eraNote')} />
              </div>
            </motion.div>
            <motion.div {...fadeUp} transition={{ duration: 0.5, delay: 0.08 }} className="rounded-2xl border border-border bg-background p-7 shadow-elevated">
              <h3 className="text-lg font-bold tracking-tight">{t('home.domainTitle')}</h3>
              <div className="mt-6">
                <DomainPictogram labels={domainLabels} unitNote={t('home.domainUnit')} />
              </div>
            </motion.div>
            <motion.div {...fadeUp} transition={{ duration: 0.5, delay: 0.12 }} className="rounded-2xl border border-border bg-background p-7 shadow-elevated lg:col-span-2">
              <div className="grid items-center gap-8 lg:grid-cols-[0.6fr_1.4fr]">
                <div>
                  <p className="eyebrow">DataSpider</p>
                  <h3 className="mt-2 text-h2">{t('home.factTitle')}</h3>
                </div>
                <ReductionFact beforeLabel={t('home.factBefore')} afterLabel={t('home.factAfter')} note={t('home.factNote')} />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ───────── Strategy ───────── */}
      <section className="bg-card py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow={t('home.strategyEyebrow')} title={t('home.strategyTitle')} subtitle={t('company.tagline')} />
          <div className="mt-14 grid gap-5 lg:grid-cols-3">
            {strategy.map((item, index) => (
              <motion.div
                key={item.title}
                {...fadeUp}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="rounded-2xl bg-background p-8 shadow-elevated"
              >
                <p className="text-5xl font-bold tracking-tight text-accent-primary/15">0{index + 1}</p>
                <h3 className="mt-4 text-xl font-bold tracking-tight">{item.title}</h3>
                <p className="mt-1 text-sm font-semibold text-accent-primary">{item.keyword}</p>
                <p className="mt-4 text-body-sm text-muted-foreground">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── Services ───────── */}
      <section className="py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow={t('home.servicesEyebrow')} title={t('services.title')} subtitle={t('services.subtitle')} />
          <div className="mt-14 grid gap-5 lg:grid-cols-3">
            {(['development', 'cloud', 'education'] as const).map((key, index) => {
              const Icon = serviceIcons[key];
              return (
                <motion.div key={key} {...fadeUp} transition={{ duration: 0.5, delay: index * 0.08 }}>
                  <Link
                    href={`/${locale}/services/${key}`}
                    className="group flex h-full flex-col rounded-2xl border border-border p-8 transition-colors hover:border-accent-primary/40 hover:bg-card"
                  >
                    <Icon className="h-6 w-6 text-accent-primary" aria-hidden="true" />
                    <h3 className="mt-5 text-lg font-bold tracking-tight">{t(`services.${key}.title`)}</h3>
                    <p className="mt-3 text-body-sm text-muted-foreground">{t(`services.${key}.description`)}</p>
                    <ul className="mt-5 flex-1 space-y-2">
                      {(t.raw(`services.${key}.features`) as string[]).map((feature) => (
                        <li key={feature} className="flex items-center gap-2.5 text-body-sm text-foreground/80">
                          <span className="h-1.5 w-1.5 rounded-full bg-accent-primary" aria-hidden="true" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-primary">
                      {t('common.learnMore')}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </span>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ───────── Recent work ───────── */}
      <section className="bg-card py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading eyebrow="Track record" title={t('home.timelineTitle')} subtitle={t('home.timelineSubtitle')} />
            <Link href={`/${locale}/work`} className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-accent-primary">
              {t('track.viewAll')}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <motion.div {...fadeUp} transition={{ duration: 0.5 }} className="mt-12 rounded-2xl bg-background p-7 shadow-elevated">
            <ProjectTimeline labels={domainLabels} />
          </motion.div>
        </div>
      </section>

      {/* ───────── Games ───────── */}
      <section className="py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-navy px-8 py-14 text-white sm:px-12 lg:px-16">
            <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full brand-gradient opacity-50 blur-3xl" aria-hidden="true" />
            <div className="relative grid items-center gap-10 lg:grid-cols-[1.2fr_1fr]">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#ff9ccf]">{t('home.gamesEyebrow')}</p>
                <h2 className="text-h1 mt-3">{t('home.gamesTitle')}</h2>
                <p className="mt-4 max-w-lg text-body text-[#adbdcc]">{t('home.gamesSubtitle')}</p>
                <a
                  href={GAMES_URL}
                  className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-navy transition-colors hover:bg-[#ffd6ea]"
                >
                  {t('home.gamesCta')}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
              <ul className="grid gap-3 sm:grid-cols-2">
                {games.map((game) => (
                  <li key={game.path}>
                    <a
                      href={`${GAMES_URL}${game.path}`}
                      className="group flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 p-5 transition-colors hover:bg-white/10"
                    >
                      <span className="flex items-center gap-3">
                        <Boxes className="h-5 w-5 text-[#ff9ccf]" aria-hidden="true" />
                        <span className="font-semibold">{game.title}</span>
                      </span>
                      <ArrowUpRight className="h-4 w-4 opacity-60 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ───────── CTA ───────── */}
      <section className="relative overflow-hidden border-t border-border bg-card">
        <div className="container mx-auto px-4 py-24 text-center sm:px-6 lg:px-8">
          <motion.div {...fadeUp} transition={{ duration: 0.6 }} className="mx-auto max-w-2xl">
            <h2 className="text-h1">{t('cta.title')}</h2>
            <p className="mt-4 text-body-lg text-muted-foreground">{t('cta.subtitle')}</p>
            <Link
              href={`/${locale}/contact`}
              className="mt-9 inline-flex items-center gap-2 rounded-full bg-accent-primary px-7 py-3.5 font-semibold text-white transition-colors hover:bg-navy"
            >
              {t('cta.button')}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

function SectionHeading({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle?: string }) {
  return (
    <div className="max-w-2xl">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="text-h1 mt-3">{title}</h2>
      {subtitle && <p className="mt-4 text-body-lg text-muted-foreground">{subtitle}</p>}
    </div>
  );
}
