import { useStaticLocale, type LocalePageProps } from "@/lib/static-locale";
import { useLocale, useTranslations } from "next-intl";
import Link from "next/link";
import { ArrowRight, Boxes, CloudCog, GraduationCap } from "lucide-react";

const serviceKeys = ["development", "cloud", "education"] as const;
const icons = {
  development: Boxes,
  cloud: CloudCog,
  education: GraduationCap,
};

export default function ServicesPage({ params }: LocalePageProps) {
  useStaticLocale(params);
  const t = useTranslations();
  const locale = useLocale();

  return (
    <section className="container mx-auto px-4 py-20">
      <div className="max-w-3xl">
        <p className="text-mono text-accent-primary">{t("hero.eyebrow")}</p>
        <h1 className="mt-4 text-display">{t("services.title")}</h1>
        <p className="mt-6 text-body-lg text-muted-foreground">{t("services.overview")}</p>
      </div>

      <div className="mt-14 grid gap-6 lg:grid-cols-3">
        {serviceKeys.map((key) => {
          const Icon = icons[key];

          return (
            <Link key={key} href={`/${locale}/services/${key}`} className="group rounded-lg border border-border bg-card p-7 transition-colors hover:border-accent-primary">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent-primary/10 text-accent-primary">
                <Icon className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2 className="mt-6 text-h3">{t(`services.${key}.title`)}</h2>
              <p className="mt-3 text-body-sm text-muted-foreground">{t(`services.${key}.description`)}</p>
              <span className="mt-7 inline-flex items-center gap-2 text-body-sm font-medium text-accent-primary">
                {t("common.learnMore")}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
