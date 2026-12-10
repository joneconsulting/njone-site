'use client';

import { useTranslations, useLocale } from 'next-intl';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft, Cloud, Boxes, GitBranch, Container } from 'lucide-react';

export default function CloudPage() {
  const t = useTranslations();
  const locale = useLocale();

  const featureDescriptions = t.raw('services.cloud.ui.featureDescriptions') as string[];

  const features = [
    {
      icon: Boxes,
      title: 'Cloud Native Architecture',
      description: featureDescriptions[0]
    },
    {
      icon: GitBranch,
      title: 'Microservice Architecture',
      description: featureDescriptions[1]
    },
    {
      icon: Cloud,
      title: 'Public/Private Cloud',
      description: featureDescriptions[2]
    },
    {
      icon: Container,
      title: 'Microservice Containers',
      description: featureDescriptions[3]
    }
  ];

  const steps = t.raw('services.cloud.diagramSteps') as string[];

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
              {t('services.cloud.short')}
            </span>
          </div>
          <h1 className="text-display mb-6">
            {t('services.cloud.title')}
          </h1>
          <p className="text-body-lg text-muted-foreground mb-8 max-w-3xl">
            {t('services.cloud.description')}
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
            <h2 className="text-h2 mb-4">{t('services.cloud.ui.capabilitiesTitle')}</h2>
            <p className="text-body text-muted-foreground">
              {t('services.cloud.ui.capabilitiesLead')}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <motion.div
                  key={index}
                  className="p-6 bg-background rounded-lg border border-border hover:border-accent-primary/30 transition-colors group"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 bg-accent-secondary/10 rounded-lg flex items-center justify-center group-hover:bg-accent-secondary/20 transition-colors">
                        <IconComponent className="w-6 h-6 text-accent-secondary" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-h3 mb-3">{feature.title}</h3>
                      <p className="text-body-sm text-muted-foreground">{feature.description}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* MSA Transition Process */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-h2 mb-4">{t('services.cloud.diagramTitle')}</h2>
            <p className="text-body text-muted-foreground">
              {t('services.cloud.ui.processLead')}
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {steps.map((step, index) => (
                <motion.div
                  key={index}
                  className="text-center"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  viewport={{ once: true }}
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-accent-primary to-accent-secondary rounded-lg flex items-center justify-center mx-auto mb-4 text-background font-mono font-bold">
                    {index + 1}
                  </div>
                  <h3 className="text-body font-semibold">{step}</h3>
                  {index < steps.length - 1 && (
                    <div className="hidden md:block absolute top-8 left-full w-full h-0.5 bg-gradient-to-r from-accent-primary/30 to-accent-secondary/30 -translate-x-3"></div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Architecture Diagram Placeholder */}
      <section className="bg-card py-16">
        <div className="container mx-auto px-4">
          <motion.div
            className="max-w-4xl mx-auto text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="p-12 bg-gradient-to-br from-accent-primary/5 to-accent-secondary/5 rounded-lg border border-accent-primary/20">
              {/* 아키텍처 다이어그램 이미지가 준비되면 이 자리에 넣는다 */}
              <div className="text-mono text-accent-primary text-sm mb-4">
                {locale === 'ko' ? 'MSA 전환 단계' : 'MSA migration path'}
              </div>
              <p className="text-body text-muted-foreground">
                {locale === 'ko'
                  ? '모놀리식 → 도메인 분리 → 마이크로서비스 → 컨테이너 운영'
                  : 'Monolith → Domain separation → Microservices → Container operations'}
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            className="max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-h2 mb-6">{t('services.cloud.ui.ctaTitle')}</h2>
            <p className="text-body text-muted-foreground mb-8">
              {t('services.cloud.ui.ctaLead')}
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
