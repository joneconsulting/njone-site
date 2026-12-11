import { useStaticLocale, type LocalePageProps } from "@/lib/static-locale";
import { useLocale, useTranslations } from "next-intl";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Cable, DatabaseZap, Plus, Workflow } from "lucide-react";

type Stat = { value: string; label: string };
type Feature = { title: string; description: string; items: string[] };
type AdapterGroup = { title: string; items: string[] };
type Faq = { q: string; a: string };

// Illustrative Java lines for the "code vs icons" comparison (not real product code).
const CODE_LINES = [
  "BufferedReader in = new BufferedReader(",
  "    new InputStreamReader(new FileInputStream(path), \"MS932\"));",
  "while ((line = in.readLine()) != null) {",
  "  String[] cols = parseFixed(line, LAYOUT);",
  "  try (PreparedStatement ps = conn.prepareStatement(SQL_MASTER)) {",
  "    ps.setString(1, cols[2]);",
  "    if (!ps.executeQuery().next()) { skip(line); continue; }",
  "  }",
  "  Order o = mapper.toOrder(cols);",
  "  insert.setString(1, o.no()); insert.addBatch();",
  "}",
  "insert.executeBatch(); conn.commit();",
  "mailer.send(admin, \"orders loaded\", count);",
];

export default function DataSpiderPage({ params }: LocalePageProps) {
  useStaticLocale(params);
  const t = useTranslations();
  const locale = useLocale();
  const base = "solutions.dataspider";
  const scenarios = t.raw(`${base}.scenarios`) as string[];
  const services = t.raw(`${base}.services`) as string[];
  const effects = t.raw(`${base}.effects`) as string[];
  // Vendor figures stay empty until confirmed: an empty list hides the band.
  const stats = t.raw(`${base}.stats`) as Stat[];
  const steps = t.raw(`${base}.compareSteps`) as string[];
  const features = t.raw(`${base}.features`) as Feature[];
  const adapterGroups = t.raw(`${base}.adapterGroups`) as AdapterGroup[];
  const faq = t.raw(`${base}.faq`) as Faq[];

  return (
    <div>
      {/* Hero */}
      <section className="border-b border-border">
        <div className="container mx-auto grid gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_0.8fr] lg:px-8 lg:py-24">
          <div>
            <Link href={`/${locale}/solutions`} className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              {t("solutions.template.allProducts")}
            </Link>
            <p className="eyebrow mt-8">{t(`${base}.tag`)}</p>
            <h1 className="text-display mt-4">{t(`${base}.title`)}</h1>
            <span className="mark-rule mt-6" aria-hidden="true" />
            <p className="mt-6 text-h3 font-semibold text-foreground/80">{t(`${base}.subtitle`)}</p>
            <p className="mt-6 max-w-2xl text-body-lg text-muted-foreground">{t(`${base}.description`)}</p>
            <p className="mt-4 max-w-2xl text-body text-muted-foreground">{t(`${base}.experience`)}</p>
            {/* 파트너십 표기가 확정되면 messages/*.json solutions.dataspider.partnership에 넣는다 (빈 값이면 숨김) */}
            {t(`${base}.partnership`) && (
              <p className="mt-4 font-mono text-body-sm text-accent-warning">{t(`${base}.partnership`)}</p>
            )}
            <Link
              href={`/${locale}/contact`}
              className="mt-9 inline-flex items-center gap-2 rounded-[4px] bg-accent-primary px-5 py-3 font-semibold text-white transition-colors hover:bg-navy"
            >
              {t("common.contactUs")}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="self-end">
            <h2 className="eyebrow">{t(`${base}.scenariosTitle`)}</h2>
            <ul className="mt-5 border-t border-foreground">
              {[Cable, Workflow, DatabaseZap].map((Icon, i) => (
                <li key={scenarios[i]} className="flex items-center gap-4 border-b border-border py-5">
                  <Icon className="h-6 w-6 shrink-0 text-accent-primary" aria-hidden="true" />
                  <span className="text-lg font-semibold">{scenarios[i]}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Vendor figures: shown only once confirmed */}
      {stats.length > 0 && (
        <section className="border-b border-border">
          <dl className="container mx-auto grid grid-cols-2 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
            {stats.map((s) => (
              <div key={s.label} className="border-r border-border py-8 pr-6 last:border-r-0">
                <dt className="text-body-sm text-muted-foreground">{s.label}</dt>
                <dd className="mt-1 text-h1 font-bold">{s.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      {/* Code vs icons */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-h1 max-w-3xl">{t(`${base}.compareTitle`)}</h2>
          <p className="mt-5 max-w-3xl text-body-lg text-muted-foreground">{t(`${base}.compareLead`)}</p>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <figure className="flex min-w-0 flex-col rounded-[6px] border border-border bg-card">
              <figcaption className="flex items-center justify-between border-b border-border px-5 py-3">
                <span className="font-semibold">{t(`${base}.compareCodeLabel`)}</span>
                <span className="font-mono text-[12px] text-muted-foreground">OrderLoader.java</span>
              </figcaption>
              <pre className="flex-1 overflow-hidden px-5 py-4 [mask-image:linear-gradient(90deg,#000_85%,transparent)] font-mono text-[12px] leading-6 text-muted-foreground" aria-hidden="true">
                {CODE_LINES.map((line, i) => (
                  <div key={i} className="whitespace-pre">
                    <span className="mr-4 inline-block w-5 text-right text-foreground/30">{i + 1}</span>
                    {line}
                  </div>
                ))}
                <div className="mt-1 text-foreground/40">…</div>
              </pre>
              <p className="border-t border-border px-5 py-3 text-body-sm text-muted-foreground">{t(`${base}.compareCodeNote`)}</p>
            </figure>

            <figure className="flex min-w-0 flex-col rounded-[6px] border border-navy-line bg-navy text-white">
              <figcaption className="flex items-center justify-between border-b border-white/10 px-5 py-3">
                <span className="font-semibold">{t(`${base}.compareFlowLabel`)}</span>
                <span className="font-mono text-[12px] text-on-navy-muted">order-load.flow</span>
              </figcaption>
              <ol className="grid flex-1 grid-cols-2 content-center gap-x-3 gap-y-6 px-5 py-8 sm:grid-cols-4">
                {steps.map((step, i) => (
                  <li key={step} className="flex flex-col items-center text-center">
                    <span
                      className={`grid h-12 w-12 place-items-center rounded-[6px] border font-mono text-[12px] font-semibold ${
                        i === 4 ? "border-accent-primary bg-accent-primary text-white" : "border-white/20 bg-navy-surface text-white"
                      }`}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="mt-2 text-[13px] leading-snug text-on-navy">{step}</span>
                  </li>
                ))}
              </ol>
              <p className="border-t border-white/10 px-5 py-3 text-body-sm text-on-navy">{t(`${base}.compareFlowNote`)}</p>
            </figure>
          </div>
          {/* 공식 수치가 확정되면 solutions.dataspider.compareMetric에 넣는다 (빈 값이면 숨김) */}
          {t(`${base}.compareMetric`) && (
            <p className="mt-6 font-mono text-body-sm text-muted-foreground">{t(`${base}.compareMetric`)}</p>
          )}
        </div>
      </section>

      {/* Features */}
      <section className="bg-card py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-h1">{t(`${base}.featuresTitle`)}</h2>
          <div className="mt-10 grid border-t border-foreground md:grid-cols-3">
            {features.map((f, i) => (
              <div key={f.title} className={`border-b border-border py-7 md:pr-8 ${i > 0 ? "md:border-l md:pl-8" : ""}`}>
                <span className="font-mono text-[12px] text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-2 text-xl font-semibold tracking-tight">{f.title}</h3>
                <p className="mt-2 text-body-sm text-muted-foreground">{f.description}</p>
                <ul className="mt-5 space-y-2">
                  {f.items.map((item) => (
                    <li key={item} className="flex gap-2 text-body-sm">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-accent-primary" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Adapters */}
      <section className="bg-navy py-20 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-h1">{t(`${base}.adaptersTitle`)}</h2>
          <div className="mt-10 grid border-t border-white/30 sm:grid-cols-2 lg:grid-cols-4">
            {adapterGroups.map((g) => (
              <div key={g.title} className="border-b border-white/15 py-6 pr-6 lg:border-b-0 lg:border-r lg:pl-6 lg:first:pl-0 lg:last:border-r-0">
                <h3 className="font-mono text-[12px] text-accent-on-dark">{g.title}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {g.items.map((item) => (
                    <li key={item} className="rounded-[4px] border border-white/15 bg-navy-surface px-2.5 py-1 text-body-sm">{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-8 text-body-sm text-on-navy">{t(`${base}.adaptersNote`)}</p>
        </div>
      </section>

      {/* NJONE services + outcomes */}
      <section className="py-20">
        <div className="container mx-auto grid gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <h2 className="text-h2">{t(`${base}.servicesTitle`)}</h2>
            <ul className="mt-6 border-t border-foreground">
              {services.map((item, i) => (
                <li key={item} className="grid grid-cols-[2.5rem_1fr] border-b border-border py-4 text-body">
                  <span className="font-mono text-[12px] leading-7 text-accent-primary">{String(i + 1).padStart(2, "0")}</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-h2">{t(`${base}.effectsTitle`)}</h2>
            <ul className="mt-6 border-t border-foreground">
              {effects.map((item) => (
                <li key={item} className="border-b border-border py-4 text-body text-muted-foreground">{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-card py-20">
        <div className="container mx-auto grid gap-10 px-4 sm:px-6 lg:grid-cols-[0.6fr_1fr] lg:px-8">
          <h2 className="text-h1">{t(`${base}.faqTitle`)}</h2>
          <div className="border-t border-foreground">
            {faq.map((item) => (
              <details key={item.q} className="group border-b border-border">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <Plus className="h-5 w-5 shrink-0 text-accent-primary transition-transform group-open:rotate-45" aria-hidden="true" />
                </summary>
                <p className="pb-6 text-body text-muted-foreground">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border py-20">
        <div className="container mx-auto flex flex-col items-start justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div>
            <h2 className="text-h2">{t("cta.title")}</h2>
            <p className="mt-3 text-body text-muted-foreground">{t("cta.subtitle")}</p>
          </div>
          <Link
            href={`/${locale}/contact`}
            className="inline-flex items-center gap-2 rounded-[4px] bg-accent-primary px-6 py-3.5 font-semibold text-white transition-colors hover:bg-navy"
          >
            {t("cta.button")}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
