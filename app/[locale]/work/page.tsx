import { useStaticLocale, type LocalePageProps } from "@/lib/static-locale";
import { useLocale, useTranslations } from "next-intl";
import { categoryLabels, workData } from "@/lib/work-data";

export default function WorkPage({ params }: LocalePageProps) {
  useStaticLocale(params);
  const t = useTranslations();
  const locale = useLocale();
  const isKo = locale === "ko";
  const labels = isKo ? categoryLabels.ko : categoryLabels.en;

  return (
    <section className="container mx-auto px-4 py-20">
      <div className="max-w-3xl">
        <p className="text-mono text-accent-primary">{t("work.title")}</p>
        <h1 className="mt-4 text-display">{t("track.title")}</h1>
        <p className="mt-6 text-body-lg text-muted-foreground">{t("work.subtitle")}</p>
      </div>

      <div className="mt-16">
        <div className="relative border-l border-border pl-8">
          {workData.map((item) => (
            <article key={item.id} className="relative pb-12 last:pb-0">
              <span className="absolute -left-[41px] top-1 h-4 w-4 rounded-full border border-accent-primary bg-background" />
              <p className="text-mono text-accent-primary">{item.period}</p>
              <h2 className="mt-3 text-h3">{isKo ? item.title : item.titleEn}</h2>
              {item.description ? <p className="mt-2 text-body-sm text-muted-foreground">{isKo ? item.description : item.descriptionEn}</p> : null}
              <p className="mt-2 text-body-sm text-muted-foreground">{t("common.role")}: {item.role}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="rounded border border-border bg-card px-3 py-1 text-xs text-muted-foreground">{labels[item.category]}</span>
                {item.technologies?.slice(0, 3).map((technology) => (
                  <span key={technology} className="rounded border border-border bg-card px-3 py-1 text-xs text-muted-foreground">{technology}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
