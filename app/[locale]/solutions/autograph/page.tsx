import { useStaticLocale, type LocalePageProps } from "@/lib/static-locale";
import { useLocale, useTranslations } from "next-intl";
import Link from "next/link";
import { ArrowRight, BrainCircuit, Database, Network, SearchCheck } from "lucide-react";

const pipelineIcons = [Database, BrainCircuit, Network, SearchCheck];

export default function AutoGraphPage({ params }: LocalePageProps) {
  useStaticLocale(params);
  const t = useTranslations();
  const locale = useLocale();
  const demoUrl = process.env.NEXT_PUBLIC_AUTOGRAPH_DEMO_URL;
  const problems = t.raw("solutions.autograph.problems") as string[];
  const pipeline = t.raw("solutions.autograph.pipeline") as string[];
  const features = t.raw("solutions.autograph.features") as string[];
  const verticals = t.raw("solutions.autograph.verticals") as string[];

  return (
    <section className="container mx-auto px-4 py-20">
      <div className="grid gap-12 lg:grid-cols-[1fr_0.85fr] lg:items-center">
        <div>
          <p className="text-mono text-accent-primary">{t("solutions.autograph.subtitle")}</p>
          <h1 className="mt-4 text-display">{t("solutions.autograph.title")}</h1>
          <p className="mt-6 text-body-lg text-muted-foreground">{t("solutions.autograph.description")}</p>
          <p className="mt-5 text-body text-muted-foreground">{t("solutions.autograph.value")}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            {demoUrl ? (
              <a href={demoUrl} target="_blank" rel="noreferrer" className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-accent-primary px-5 font-medium text-background">
                {t("common.viewDemo")}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : (
              <span className="inline-flex h-12 items-center justify-center rounded-lg border border-border px-5 text-muted-foreground">{t("common.demoPending")}</span>
            )}
            <Link href={`/${locale}/contact`} className="inline-flex h-12 items-center justify-center rounded-lg border border-border px-5 font-medium text-foreground hover:bg-card">
              {t("common.contactUs")}
            </Link>
          </div>
        </div>
        <div className="rounded-lg border border-accent-primary/30 bg-accent-primary/5 p-7">
          <h2 className="text-h3">{t("solutions.autograph.problemTitle")}</h2>
          <div className="mt-6 grid gap-4">
            {problems.map((problem) => (
              <p key={problem} className="rounded-lg border border-border bg-background p-4 text-body-sm text-muted-foreground">{problem}</p>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-20">
        <h2 className="text-h2">{t("solutions.autograph.pipelineTitle")}</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-4">
          {pipeline.map((step, index) => {
            const Icon = pipelineIcons[index];
            return (
              <div key={step} className="rounded-lg border border-border bg-card p-6">
                <Icon className="h-7 w-7 text-accent-primary" aria-hidden="true" />
                <p className="mt-5 text-body font-medium">{step}</p>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-20 grid gap-8 lg:grid-cols-2">
        <div>
          <h2 className="text-h2">{t("solutions.autograph.featuresTitle")}</h2>
          <div className="mt-7 grid gap-3">
            {features.map((feature) => (
              <div key={feature} className="rounded-lg border border-border bg-card p-4 text-body-sm text-muted-foreground">{feature}</div>
            ))}
          </div>
        </div>
        <div>
          <h2 className="text-h2">{t("solutions.autograph.verticalsTitle")}</h2>
          <div className="mt-7 flex flex-wrap gap-3">
            {verticals.map((vertical) => (
              <span key={vertical} className="rounded border border-accent-primary/30 bg-accent-primary/10 px-4 py-2 text-body-sm text-accent-primary">{vertical}</span>
            ))}
          </div>
          {/* 수치가 확정되면 messages/*.json solutions.autograph.metric에 넣는다 (빈 값이면 숨김) */}
          {t("solutions.autograph.metric") && (
            <p className="mt-8 text-mono text-body-sm text-muted-foreground">{t("solutions.autograph.metric")}</p>
          )}
        </div>
      </div>
    </section>
  );
}
