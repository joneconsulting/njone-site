import { useStaticLocale, type LocalePageProps } from "@/lib/static-locale";
import { useTranslations } from "next-intl";
import { Award, BookOpen, BriefcaseBusiness, Users } from "lucide-react";

type TeamMember = {
  name: string;
  role: string;
  note: string;
};

type ValueItem = {
  title: string;
  description: string;
};

export default function AboutPage({ params }: LocalePageProps) {
  useStaticLocale(params);
  const t = useTranslations();
  const values = t.raw("values.items") as ValueItem[];
  const leaderBio = t.raw("aboutPage.leaderBio") as string[];
  const credentials = t.raw("aboutPage.credentials") as string[];
  const books = t.raw("aboutPage.books") as string[];
  const team = t.raw("aboutPage.team") as TeamMember[];

  return (
    <section className="container mx-auto px-4 py-20">
      <div className="grid gap-12 lg:grid-cols-[1fr_0.85fr]">
        <div>
          <p className="text-mono text-accent-primary">{t("company.tagline")}</p>
          <h1 className="mt-4 text-display">{t("aboutPage.title")}</h1>
          <p className="mt-6 text-body-lg text-muted-foreground">{t("aboutPage.intro")}</p>
          <p className="mt-5 text-body text-muted-foreground">{t("company.description")}</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {values.map((value) => (
            <div key={value.title} className="rounded-lg border border-border bg-card p-5">
              <h2 className="text-h3 text-accent-primary">{value.title}</h2>
              <p className="mt-3 text-body-sm text-muted-foreground">{value.description}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-20 rounded-lg border border-border bg-card p-7">
        <div className="flex items-center gap-3">
          <BriefcaseBusiness className="h-6 w-6 text-accent-primary" aria-hidden="true" />
          <h2 className="text-h2">{t("aboutPage.leadershipTitle")}</h2>
        </div>
        <div className="mt-8 grid gap-8 lg:grid-cols-[0.6fr_1fr]">
          <div className="rounded-lg border border-border bg-background p-6">
            <div className="flex h-20 w-20 items-center justify-center rounded-lg bg-accent-primary/10 text-h2 text-accent-primary">
              {t("aboutPage.leaderInitials")}
            </div>
            <h3 className="mt-6 text-h3">{t("aboutPage.leaderName")}</h3>
            <p className="mt-2 text-body-sm text-accent-primary">{t("aboutPage.leaderRole")}</p>
          </div>
          <div>
            <ul className="grid gap-3">
              {leaderBio.map((item) => (
                <li key={item} className="text-body text-muted-foreground">{item}</li>
              ))}
            </ul>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              <div>
                <div className="flex items-center gap-2 text-body font-medium">
                  <Award className="h-5 w-5 text-accent-primary" aria-hidden="true" />
                  {t("aboutPage.credentialsTitle")}
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {credentials.map((item) => (
                    <span key={item} className="rounded border border-border px-3 py-1 text-xs text-muted-foreground">{item}</span>
                  ))}
                </div>
              </div>
              <div>
                <div className="flex items-center gap-2 text-body font-medium">
                  <BookOpen className="h-5 w-5 text-accent-primary" aria-hidden="true" />
                  {t("aboutPage.booksTitle")}
                </div>
                <div className="mt-4 grid gap-2">
                  {books.map((item) => (
                    <p key={item} className="text-body-sm text-muted-foreground">{item}</p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-20">
        <div className="flex items-center gap-3">
          <Users className="h-6 w-6 text-accent-primary" aria-hidden="true" />
          <h2 className="text-h2">{t("aboutPage.teamTitle")}</h2>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {team.map((member) => (
            <article key={member.name} className="rounded-lg border border-border bg-card p-6">
              <div className="h-24 rounded-lg border border-dashed border-border bg-background" />
              <h3 className="mt-5 text-h3">{member.name}</h3>
              <p className="mt-2 text-body-sm text-accent-primary">{member.role}</p>
              <p className="mt-3 text-body-sm text-muted-foreground">{member.note}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
