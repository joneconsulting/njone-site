import { useStaticLocale, type LocalePageProps } from "@/lib/static-locale";
import { useTranslations } from "next-intl";
import ContactForm from "@/components/ContactForm";
import { Mail } from "lucide-react";

export default function ContactPage({ params }: LocalePageProps) {
  useStaticLocale(params);
  const t = useTranslations();

  return (
    <section className="container mx-auto px-4 py-20">
      <div className="grid gap-12 lg:grid-cols-[0.85fr_1fr]">
        <div>
          <p className="text-mono text-accent-primary">{t("navigation.contact")}</p>
          <h1 className="mt-4 text-display">{t("contact.title")}</h1>
          <p className="mt-6 text-body-lg text-muted-foreground">{t("contact.subtitle")}</p>
          <div className="mt-10 rounded-lg border border-border bg-card p-6">
            <div className="flex items-center gap-3 text-body font-medium">
              <Mail className="h-5 w-5 text-accent-primary" aria-hidden="true" />
              {t("contact.direct")}
            </div>
            <p className="mt-3 text-mono text-body-sm text-accent-primary">{t("company.email")}</p>
            <p className="mt-5 text-body-sm text-muted-foreground">{t("contact.note")}</p>
          </div>
        </div>
        <div className="rounded-lg border border-border bg-background p-6">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
