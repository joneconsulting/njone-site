"use client";

import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { Send } from "lucide-react";

export default function ContactForm() {
  const t = useTranslations();
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const mailtoHref = useMemo(() => {
    const subject = encodeURIComponent(`[NJONE] ${company || t("contact.title")} - ${name}`);
    const body = encodeURIComponent(`${t("contact.name")}: ${name}\n${t("contact.company")}: ${company}\n${t("contact.email")}: ${email}\n\n${message}`);
    return `mailto:${t("company.email")}?subject=${subject}&body=${body}`;
  }, [company, email, message, name, t]);

  return (
    <form className="grid gap-5" onSubmit={(event) => event.preventDefault()}>
      <label className="grid gap-2 text-body-sm text-muted-foreground">
        {t("contact.name")}
        <input value={name} onChange={(event) => setName(event.target.value)} className="h-12 rounded-lg border border-border bg-card px-4 text-foreground outline-none transition-colors focus:border-accent-primary" />
      </label>
      <label className="grid gap-2 text-body-sm text-muted-foreground">
        {t("contact.company")}
        <input value={company} onChange={(event) => setCompany(event.target.value)} className="h-12 rounded-lg border border-border bg-card px-4 text-foreground outline-none transition-colors focus:border-accent-primary" />
      </label>
      <label className="grid gap-2 text-body-sm text-muted-foreground">
        {t("contact.email")}
        <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} className="h-12 rounded-lg border border-border bg-card px-4 text-foreground outline-none transition-colors focus:border-accent-primary" />
      </label>
      <label className="grid gap-2 text-body-sm text-muted-foreground">
        {t("contact.message")}
        <textarea value={message} onChange={(event) => setMessage(event.target.value)} rows={7} className="rounded-lg border border-border bg-card px-4 py-3 text-foreground outline-none transition-colors focus:border-accent-primary" />
      </label>
      <a href={mailtoHref} className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-accent-primary px-5 font-medium text-background transition-colors hover:bg-accent-primary/90">
        <Send className="h-4 w-4" aria-hidden="true" />
        {t("contact.submit")}
      </a>
    </form>
  );
}
