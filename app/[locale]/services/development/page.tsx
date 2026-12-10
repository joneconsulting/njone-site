'use client';

import { useTranslations, useLocale } from 'next-intl';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle, FileText, Users, Target, Settings } from 'lucide-react';

export default function DevelopmentPage() {
  const t = useTranslations();
  const locale = useLocale();

  const details = [
    {
      icon: FileText,
      title: '영업환경 분석과 전략 수립',
      description: '기반 경영 방침·전략 책정 / 업무 개정·개선 / 시스템 요구 정리'
    },
    {
      icon: Target,
      title: '시스템화 기획서 작성',
      description: '업무 플로우 작성, 신규 기능 설정, 범위·요구사항 정의'
    },
    {
      icon: Users,
      title: '시스템 발주사양서(RFP)',
      description: '요구사양 작성, RFP 발행, 선정 기준, 개발사 선정'
    },
    {
      icon: Settings,
      title: '시스템 개발 프로젝트·운용 계획',
      description: 'PJ 계획서, 비용·품질·납기·진척 관리, 운용계획·모니터링'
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
            <span className="px-3 py-1 bg-accent-primary/10 text-accent-primary text-sm rounded-[3px] font-mono">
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
            <h2 className="text-h2 mb-4">핵심 프로세스</h2>
            <p className="text-body text-muted-foreground">
              기획서 작성부터 구축까지 전 과정을 체계적으로 컨설팅합니다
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
              다양한 산업 분야에서의 시스템 구축 경험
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
            <h2 className="text-h2 mb-6">프로젝트 컨설팅이 필요하신가요?</h2>
            <p className="text-body text-muted-foreground mb-8">
              요구사항 분석부터 시스템 구축까지 전 과정을 함께 설계합니다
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
