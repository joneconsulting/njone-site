import { useStaticLocale, type LocalePageProps } from "@/lib/static-locale";
import { useLocale, useTranslations } from "next-intl";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { productKeys } from "../../../lib/site";
import ProductGlyph from "../../../components/ProductGlyph";

export default function SolutionsPage({ params }: LocalePageProps) {
  useStaticLocale(params);
  const t = useTranslations();
  const locale = useLocale();

  return (
    <div>
      <section className="border-b border-border">
        <div className="container mx-auto px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <p className="eyebrow">Products</p>
          <h1 className="text-display mt-4 max-w-3xl">{t("solutions.title")}</h1>
          <span className="mark-rule mt-6" aria-hidden="true" />
          <p className="mt-6 max-w-2xl text-body-lg text-muted-foreground">{t("solutions.subtitle")}</p>
        </div>
      </section>

      <section className="container mx-auto px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <ol className="border-t border-foreground">
          {productKeys.map((key, i) => (
            <li key={key} className="border-b border-border">
              <Link
                href={`/${locale}/solutions/${key}`}
                className="group grid items-center gap-x-8 gap-y-3 py-8 transition-colors hover:bg-card md:grid-cols-[3rem_1fr_1.4fr] lg:grid-cols-[3rem_1fr_1.4fr_220px_1.5rem] lg:px-2"
              >
                <span className="font-mono text-sm text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h2 className="text-h3 font-semibold tracking-tight">{t(`solutions.${key}.title`)}</h2>
                  <p className="mt-1 font-mono text-[12px] text-accent-primary">{t(`solutions.${key}.tag`)}</p>
                </div>
                <p className="text-body-sm text-muted-foreground">
                  <span className="font-medium text-foreground">{t(`solutions.${key}.subtitle`)}</span> {t(`solutions.${key}.description`)}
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
      </section>
    </div>
  );
}
