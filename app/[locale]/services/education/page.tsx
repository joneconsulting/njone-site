'use client';

import { useTranslations, useLocale } from 'next-intl';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft, GraduationCap, Brain, Database, Building2 } from 'lucide-react';

export default function EducationPage() {
  const t = useTranslations();
  const locale = useLocale();

  const tracks = t.raw('services.education.tracks') as Array<{ title: string; items: string[] }>;
  const clients = t.raw('services.education.clients') as string[];

  const icons = {
    'Microservice': GraduationCap,
    'Big Data & AI': Brain,
    'Cloud Infrastructure': Database,
  };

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
              {t('services.education.short')}
            </span>
          </div>
          <h1 className="text-display mb-6">
            {t('services.education.title')}
          </h1>
          <p className="text-body-lg text-muted-foreground mb-8 max-w-3xl">
            {t('services.education.description')}
          </p>
        </motion.div>
      </section>

      {/* Education Tracks */}
      <section className="bg-card py-16">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-h2 mb-4">교육 과정</h2>
            <p className="text-body text-muted-foreground">
              기업이 필요로 하는 최신 트렌드와 기술에 대한 맞춤형 교육 프로그램
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {tracks.map((track, index) => {
              const IconComponent = icons[track.title as keyof typeof icons] || Building2;
              return (
                <motion.div
                  key={index}
                  className="p-8 bg-background rounded-lg border border-border hover:border-accent-success/50 transition-all duration-300 group"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  viewport={{ once: true }}
                >
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="w-12 h-12 bg-accent-success/10 rounded-lg flex items-center justify-center group-hover:bg-accent-success/20 transition-colors">
                      <IconComponent className="w-6 h-6 text-accent-success" />
                    </div>
                    <h3 className="text-h3">{track.title}</h3>
                  </div>
                  <ul className="space-y-3">
                    {track.items.map((item, idx) => (
                      <li key={idx} className="flex items-center space-x-3">
                        <div className="w-2 h-2 bg-accent-success rounded-full"></div>
                        <span className="text-body-sm text-muted-foreground">{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-h2 mb-4">교육의 특징</h2>
            <p className="text-body text-muted-foreground">
              최고 강사진과 실무 중심 커리큘럼으로 기업의 기술 역량을 향상시킵니다
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: '맞춤형 커리큘럼',
                description: '기업의 현재 기술 스택과 목표에 맞는 교육 과정 설계'
              },
              {
                title: '실무 중심 교육',
                description: '현업에서 바로 활용 가능한 실전 기술과 베스트 프랙티스 제공'
              },
              {
                title: '최고 강사진',
                description: '각 분야 최고 전문가들의 깊이 있는 기술 전수'
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                className="text-center p-6"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="w-16 h-16 bg-accent-warning/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <div className="w-8 h-8 bg-accent-warning rounded"></div>
                </div>
                <h3 className="text-h3 mb-3 text-accent-warning">{feature.title}</h3>
                <p className="text-body-sm text-muted-foreground">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Client Testimonials */}
      <section className="bg-card py-16">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-h2 mb-4">{t('services.education.clientsTitle')}</h2>
            <p className="text-body text-muted-foreground">
              다양한 기업과 기관에서 검증된 교육 프로그램
            </p>
          </motion.div>

          <motion.div
            className="flex flex-wrap justify-center gap-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            {clients.map((client, index) => (
              <span
                key={index}
                className="px-4 py-2 bg-background border border-border rounded text-body-sm text-muted-foreground hover:border-accent-primary/50 transition-colors"
              >
                {client}
              </span>
            ))}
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
            <h2 className="text-h2 mb-6">기술 교육이 필요하신가요?</h2>
            <p className="text-body text-muted-foreground mb-8">
              기업의 기술 역량 향상을 위한 맞춤형 교육 프로그램을 제안합니다
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href={`/${locale}/contact`}
                className="px-8 py-4 bg-accent-primary text-background rounded-lg hover:bg-accent-primary/90 transition-colors font-medium"
              >
                {t('common.contactUs')}
              </Link>
              <Link
                href={`/${locale}/about`}
                className="px-8 py-4 border border-border text-foreground rounded-lg hover:bg-muted transition-colors font-medium"
              >
                팀 소개 보기
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
