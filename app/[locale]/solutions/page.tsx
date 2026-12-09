import { useStaticLocale, type LocalePageProps } from "@/lib/static-locale";
import { useLocale, useTranslations } from "next-intl";
import Link from "next/link";
import { ArrowRight, DatabaseZap, GitBranch, Network, Rocket, ShieldCheck, type LucideIcon } from "lucide-react";
import { productKeys, type ProductKey } from "../../../lib/site";

const icons: Record<ProductKey, LucideIcon> = {
  patch: ShieldCheck,
  delivery: Rocket,
  dag: GitBranch,
  dataspider: DatabaseZap,
  autograph: Network,
};

export default function SolutionsPage({ params }: LocalePageProps) {
  useStaticLocale(params);
  const t = useTranslations();
  const locale = useLocale();

  return (
    <div>
      <section className="relative overflow-hidden bg-card">
        <div className="hero-band opacity-70" aria-hidden="true" />
        <div className="relative container mx-auto px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <p className="eyebrow">Products</p>
          <h1 className="text-display mt-4 max-w-3xl">{t("solutions.title")}</h1>
          <p className="mt-6 max-w-2xl text-body-lg text-muted-foreground">{t("solutions.subtitle")}</p>
        </div>
      </section>

      <section className="container mx-auto px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {productKeys.map((key) => {
            const Icon = icons[key];
            return (
              <Link
                key={key}
                href={`/${locale}/solutions/${key}`}
                className="group flex flex-col rounded-2xl border border-border bg-background p-8 shadow-elevated shadow-elevated-hover"
              >
                <div className="flex items-center justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent-primary/10 text-accent-primary">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-accent-primary">{t(`solutions.${key}.tag`)}</span>
                </div>
                <h2 className="mt-6 text-h3 font-bold tracking-tight">{t(`solutions.${key}.title`)}</h2>
                <p className="mt-1 text-body-sm font-medium text-foreground/80">{t(`solutions.${key}.subtitle`)}</p>
                <p className="mt-4 flex-1 text-body-sm text-muted-foreground">{t(`solutions.${key}.description`)}</p>
                <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-accent-primary">
                  {t("common.learnMore")}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
