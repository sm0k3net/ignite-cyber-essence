import { FileSearch, Shield, Server, CheckCircle, Award, ClipboardCheck } from "lucide-react";
import Layout from "@/components/Layout";
import HeroSection from "@/components/HeroSection";
import SectionHeading from "@/components/SectionHeading";
import CTASection from "@/components/CTASection";
import ScrollReveal from "@/components/ScrollReveal";
import AuditProcessInfographic from "@/components/infographics/AuditProcessInfographic";
import auditBg from "@/assets/audit-bg.jpg";

const auditTypes = [
  {
    icon: <Shield className="h-8 w-8" />,
    title: "ISO 27001",
    description: "Международный стандарт управления информационной безопасностью.",
    features: [
      "Оценка системы менеджмента ИБ (ISMS)",
      "Анализ рисков",
      "Проверка политик и процедур",
      "Gap-анализ",
      "Подготовка к сертификации",
    ],
  },
  {
    icon: <Award className="h-8 w-8" />,
    title: "PCI DSS",
    description: "Стандарт безопасности данных индустрии платёжных карт.",
    features: [
      "Оценка соответствия всем требованиям",
      "Тестирование сегментации сети",
      "Проверка защиты данных карт",
      "Анализ логирования и мониторинга",
      "Подготовка SAQ или ROC",
    ],
  },
  {
    icon: <ClipboardCheck className="h-8 w-8" />,
    title: "НЦЗПД",
    description: "Соответствие требованиям Национального центра защиты персональных данных.",
    features: [
      "Оценка обработки персональных данных",
      "Анализ правовых оснований",
      "Проверка технических мер защиты",
      "Оценка трансграничной передачи",
      "Подготовка документации",
    ],
  },
  {
    icon: <Server className="h-8 w-8" />,
    title: "Аудит инфраструктуры",
    description: "Комплексная оценка защищённости IT-инфраструктуры организации.",
    features: [
      "Анализ сетевой архитектуры",
      "Проверка конфигураций серверов",
      "Оценка управления доступом",
      "Анализ резервного копирования",
      "Проверка патч-менеджмента",
    ],
  },
];

const process = [
  {
    step: "01",
    title: "Планирование",
    description: "Определение scope аудита, согласование графика и необходимых ресурсов.",
  },
  {
    step: "02",
    title: "Сбор информации",
    description: "Анализ документации, интервью с ключевыми сотрудниками, изучение процессов.",
  },
  {
    step: "03",
    title: "Техническая проверка",
    description: "Сканирование, анализ конфигураций, проверка технических контролей.",
  },
  {
    step: "04",
    title: "Анализ и оценка",
    description: "Сопоставление с требованиями стандарта, выявление несоответствий.",
  },
  {
    step: "05",
    title: "Отчётность",
    description: "Детальный отчёт с findings, рисками и рекомендациями по устранению.",
  },
  {
    step: "06",
    title: "Поддержка",
    description: "Консультации по устранению несоответствий и подготовке к сертификации.",
  },
];

const benefits = [
  {
    title: "Соответствие требованиям",
    description: "Выполнение регуляторных требований и отраслевых стандартов.",
  },
  {
    title: "Снижение рисков",
    description: "Идентификация и устранение уязвимостей до инцидентов.",
  },
  {
    title: "Доверие партнёров",
    description: "Подтверждение надёжности для клиентов и бизнес-партнёров.",
  },
  {
    title: "Оптимизация затрат",
    description: "Эффективное распределение бюджета на безопасность.",
  },
];

const Audit = () => {
  return (
    <Layout>
      {/* Hero with Background */}
      <HeroSection
        badge="Аудит безопасности"
        title="Профессиональный аудит информационной безопасности"
        description="Независимая оценка уровня защищённости вашей организации и соответствия международным стандартам."
        backgroundImage={auditBg}
      >
        <ScrollReveal delay={0.3}>
          <div className="mt-12">
            <AuditProcessInfographic />
          </div>
        </ScrollReveal>
      </HeroSection>

      {/* Audit Types */}
      <section className="py-24 bg-gradient-to-b from-background to-card/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8">
            {auditTypes.map((audit, index) => (
              <ScrollReveal key={index} delay={index * 0.1}>
                <div className="p-8 rounded-2xl bg-card border border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 group">
                  <div className="flex items-start gap-6">
                    <div className="flex-shrink-0 p-4 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                      {audit.icon}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-display text-xl font-semibold text-foreground mb-3">
                        {audit.title}
                      </h3>
                      <p className="text-muted-foreground text-sm mb-6">
                        {audit.description}
                      </p>
                      <ul className="space-y-2">
                        {audit.features.map((feature, i) => (
                          <li key={i} className="flex items-center gap-2 text-sm text-foreground">
                            <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-24 bg-card/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading
              badge="Преимущества"
              title="Зачем нужен аудит безопасности"
            />
          </ScrollReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <ScrollReveal key={index} delay={index * 0.1}>
                <div className="p-6 rounded-2xl bg-card border border-border/50 text-center hover:border-primary/30 transition-all duration-300 group">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary transition-colors duration-300">
                    <CheckCircle className="h-6 w-6 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
                  </div>
                  <h4 className="font-display font-semibold text-foreground mb-2">
                    {benefit.title}
                  </h4>
                  <p className="text-muted-foreground text-sm">
                    {benefit.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading
              badge="Процесс"
              title="Этапы проведения аудита"
            />
          </ScrollReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {process.map((item, index) => (
              <ScrollReveal key={index} delay={index * 0.1}>
                <div className="p-6 rounded-2xl bg-card border border-border/50 hover:border-primary/30 transition-all duration-300">
                  <div className="text-4xl font-display font-bold text-primary/20 mb-4">
                    {item.step}
                  </div>
                  <h4 className="font-display font-semibold text-foreground mb-2">
                    {item.title}
                  </h4>
                  <p className="text-muted-foreground text-sm">
                    {item.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection />
    </Layout>
  );
};

export default Audit;
