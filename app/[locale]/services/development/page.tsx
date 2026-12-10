'use client';

import { useTranslations, useLocale } from 'next-intl';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle, FileText, Users, Target, Settings } from 'lucide-react';

export default function DevelopmentPage() {
  const t = useTranslations();
  const locale = useLocale();

  const detailTexts = t.raw('services.development.ui.details') as { title: string; description: string }[];

  const details = [
    {
      icon: FileText,
      title: detailTexts[0].title,
      description: detailTexts[0].description
    },
    {
      icon: Target,
      title: detailTexts[1].title,
      description: detailTexts[1].description
    },
    {
      icon: Users,
      title: detailTexts[2].title,
      description: detailTexts[2].description
    },
    {
      icon: Settings,
      title: detailTexts[3].title,
      description: detailTexts[3].description
    }
  ];

  const projects = t.raw('services.development.projects') as string[];

  return (
    <div className="min-h-screen">
      {/* Back Navigation */}
      <div className="container mx-auto px-4 py-6">
        <Link
          href={`/${locale}/services`}
          className="inline-flex items-center text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          {t('common.backToServices')}
        </Link>
      </div>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-12">
        <motion.div
          className="max-w-4xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="mb-6">
            <span className="px-3 py-1 bg-accent-primary/10 text-accent-primary text-sm rounded-full">
              {t('services.development.short')}
            </span>
          </div>
          <h1 className="text-display mb-6">
            {t('services.development.title')}
          </h1>
          <p className="text-body-lg text-muted-foreground mb-8 max-w-3xl">
            {t('services.development.description')}
          </p>
        </motion.div>
      </section>

      {/* Core Features */}
      <section className="bg-card py-16">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-h2 mb-4">{t('services.development.ui.processTitle')}</h2>
            <p className="text-body text-muted-foreground">
              {t('services.development.ui.processLead')}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {details.map((detail, index) => {
              const IconComponent = detail.icon;
              return (
                <motion.div
                  key={index}
                  className="p-6 bg-background rounded-lg border border-border"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 bg-accent-primary/10 rounded-lg flex items-center justify-center">
                        <IconComponent className="w-6 h-6 text-accent-primary" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-h3 mb-3">{detail.title}</h3>
                      <p className="text-body-sm text-muted-foreground">{detail.description}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Project Examples */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-h2 mb-4">{t('services.development.projectsTitle')}</h2>
            <p className="text-body text-muted-foreground">
              {t('services.development.ui.projectsLead')}
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            {projects.map((project, index) => (
              <div
                key={index}
                className="p-6 bg-card rounded-lg border border-border hover:border-accent-primary/50 transition-colors"
              >
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-5 h-5 text-accent-primary flex-shrink-0 mt-0.5" />
                  <span className="text-body">{project}</span>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-card py-16">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            className="max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-h2 mb-6">{t('services.development.ui.ctaTitle')}</h2>
            <p className="text-body text-muted-foreground mb-8">
              {t('services.development.ui.ctaLead')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href={`/${locale}/contact`}
                className="px-8 py-4 bg-accent-primary text-background rounded-lg hover:bg-accent-primary/90 transition-colors font-medium"
              >
                {t('common.contactUs')}
              </Link>
              <Link
                href={`/${locale}/solutions`}
                className="px-8 py-4 border border-border text-foreground rounded-lg hover:bg-muted transition-colors font-medium"
              >
                {t('common.viewSolutions')}
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
