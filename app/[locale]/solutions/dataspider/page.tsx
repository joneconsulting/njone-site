import { useStaticLocale, type LocalePageProps } from "@/lib/static-locale";
import { useLocale, useTranslations } from "next-intl";
import Link from "next/link";
import { ArrowRight, Cable, DatabaseZap, Workflow } from "lucide-react";

export default function DataSpiderPage({ params }: LocalePageProps) {
  useStaticLocale(params);
  const t = useTranslations();
  const locale = useLocale();
  const scenarios = t.raw("solutions.dataspider.scenarios") as string[];
  const services = t.raw("solutions.dataspider.services") as string[];
  const effects = t.raw("solutions.dataspider.effects") as string[];

  return (
    <section className="container mx-auto px-4 py-20">
      <div className="grid gap-12 lg:grid-cols-[1fr_0.85fr]">
        <div>
          <p className="text-mono text-accent-primary">{t("solutions.dataspider.subtitle")}</p>
          <h1 className="mt-4 text-display">{t("solutions.dataspider.title")}</h1>
          <p className="mt-6 text-body-lg text-muted-foreground">{t("solutions.dataspider.description")}</p>
          <p className="mt-5 text-body text-muted-foreground">{t("solutions.dataspider.experience")}</p>
          {/* 파트너십 표기가 확정되면 messages/*.json solutions.dataspider.partnership에 넣는다 (빈 값이면 숨김) */}
          {t("solutions.dataspider.partnership") && (
            <p className="mt-5 text-mono text-body-sm text-accent-warning">{t("solutions.dataspider.partnership")}</p>
          )}
          <Link href={`/${locale}/contact`} className="mt-8 inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-accent-primary px-5 font-medium text-background">
            {t("common.contactUs")}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <div className="grid gap-4">
          {[Cable, Workflow, DatabaseZap].map((Icon, index) => (
            <div key={scenarios[index]} className="rounded-lg border border-border bg-card p-6">
              <Icon className="h-7 w-7 text-accent-primary" aria-hidden="true" />
              <p className="mt-4 text-body font-medium">{scenarios[index]}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-20 grid gap-8 lg:grid-cols-2">
        <div>
          <h2 className="text-h2">{t("solutions.dataspider.servicesTitle")}</h2>
          <div className="mt-7 grid gap-3">
            {services.map((item) => (
              <div key={item} className="rounded-lg border border-border bg-card p-4 text-body-sm text-muted-foreground">{item}</div>
            ))}
          </div>
        </div>
        <div>
          <h2 className="text-h2">{t("solutions.dataspider.effectsTitle")}</h2>
          <div className="mt-7 grid gap-3">
            {effects.map((item) => (
              <div key={item} className="rounded-lg border border-border bg-card p-4 text-body-sm text-muted-foreground">{item}</div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
