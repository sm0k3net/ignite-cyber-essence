import { Users, Mail, Phone, MessageSquare, Shield, Target, Brain, AlertTriangle, CheckCircle, GraduationCap } from "lucide-react";
import Layout from "@/components/Layout";
import HeroSection from "@/components/HeroSection";
import CTASection from "@/components/CTASection";
import ScrollReveal from "@/components/ScrollReveal";
import SocialEngineeringInfographic from "@/components/infographics/SocialEngineeringInfographic";
import socialEngineeringBg from "@/assets/social-engineering-bg.jpg";

const attackTypes = [
  {
    icon: <Mail className="h-6 w-6" />,
    title: "Фишинг (Phishing)",
    description: "Отправка поддельных электронных писем для получения конфиденциальной информации или распространения вредоносного ПО.",
    stats: "91% атак начинаются с фишинга",
  },
  {
    icon: <Phone className="h-6 w-6" />,
    title: "Вишинг (Vishing)",
    description: "Телефонные атаки с использованием методов социальной инженерии для получения данных или доступа к системам.",
    stats: "Успех до 65% на неподготовленных сотрудниках",
  },
  {
    icon: <MessageSquare className="h-6 w-6" />,
    title: "Смишинг (Smishing)",
    description: "SMS-атаки с вредоносными ссылками или запросами конфиденциальной информации.",
    stats: "CTR выше в 8 раз чем у email",
  },
  {
    icon: <Users className="h-6 w-6" />,
    title: "Претекстинг",
    description: "Создание ложного сценария для манипуляции жертвой и получения информации или доступа.",
    stats: "Наиболее сложный для обнаружения",
  },
];

const benefits = [
  {
    icon: <Target className="h-8 w-8" />,
    title: "Выявление уязвимостей",
    description: "Определяем слабые места в осведомлённости сотрудников и процессах безопасности.",
  },
  {
    icon: <Brain className="h-8 w-8" />,
    title: "Повышение осведомлённости",
    description: "Сотрудники учатся распознавать и противостоять атакам социальной инженерии.",
  },
  {
    icon: <Shield className="h-8 w-8" />,
    title: "Укрепление защиты",
    description: "Рекомендации по улучшению политик безопасности и процедур.",
  },
  {
    icon: <GraduationCap className="h-8 w-8" />,
    title: "Обучение персонала",
    description: "Тренинги на основе реальных сценариев атак, выявленных в ходе тестирования.",
  },
];

const metrics = [
  { value: "91%", label: "Кибератак начинаются с фишинга" },
  { value: "32%", label: "Средний показатель клика на фишинг" },
  { value: "4.7M$", label: "Средний ущерб от успешной атаки" },
  { value: "74%", label: "Компаний подвергались атакам" },
];

const SocialEngineering = () => {
  return (
    <Layout>
      {/* Hero with Background */}
      <HeroSection
        badge="Социальная инженерия"
        title="Самое слабое звено — человеческий фактор"
        description="Тестируем уровень осведомлённости ваших сотрудников с помощью контролируемых атак социальной инженерии. Выявляем уязвимости в поведении и процессах."
        backgroundImage={socialEngineeringBg}
      >
        <ScrollReveal delay={0.3}>
          <div className="mt-12">
            <SocialEngineeringInfographic />
          </div>
        </ScrollReveal>
      </HeroSection>

      {/* Statistics */}
      <section className="py-16 bg-gradient-to-b from-background to-card/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {metrics.map((metric, index) => (
              <ScrollReveal key={index} delay={index * 0.1}>
                <div className="text-center p-6 rounded-2xl bg-card/80 backdrop-blur-sm border border-border/50">
                  <div className="text-3xl sm:text-4xl font-bold text-primary mb-2">
                    {metric.value}
                  </div>
                  <p className="text-muted-foreground text-sm">{metric.label}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Attack Types */}
      <section className="py-24 bg-card/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
                Виды атак социальной инженерии
              </h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Мы тестируем устойчивость вашей организации ко всем основным векторам атак
              </p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 gap-6">
            {attackTypes.map((attack, index) => (
              <ScrollReveal key={index} delay={index * 0.1}>
                <div className="p-6 rounded-2xl bg-card border border-border/50 hover:border-destructive/30 transition-all duration-300 group h-full">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-destructive/10 flex items-center justify-center text-destructive shrink-0 group-hover:bg-destructive group-hover:text-destructive-foreground transition-colors">
                      {attack.icon}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-display font-semibold text-foreground mb-2">
                        {attack.title}
                      </h3>
                      <p className="text-muted-foreground text-sm mb-3">
                        {attack.description}
                      </p>
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-destructive/10 text-destructive text-xs font-medium">
                        <AlertTriangle className="h-3 w-3" />
                        {attack.stats}
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
                Преимущества тестирования
              </h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Проактивный подход к защите от атак на человеческий фактор
              </p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <ScrollReveal key={index} delay={index * 0.1}>
                <div className="p-6 rounded-2xl bg-card border border-border/50 hover:border-primary/30 transition-all duration-300 text-center h-full group">
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mx-auto mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    {benefit.icon}
                  </div>
                  <h3 className="font-display font-semibold text-foreground mb-2">
                    {benefit.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {benefit.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* What's Included */}
      <section className="py-24 bg-card/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
                Что входит в услугу
              </h2>
            </div>
          </ScrollReveal>

          <div className="max-w-3xl mx-auto">
            <div className="grid gap-4">
              {[
                "Планирование кампании с учётом специфики вашей организации",
                "Создание реалистичных фишинговых сценариев",
                "Проведение контролируемых атак по согласованному графику",
                "Мониторинг реакции сотрудников в реальном времени",
                "Детальный отчёт с статистикой и рекомендациями",
                "Презентация результатов для руководства",
                "Тренинг по повышению осведомлённости (опционально)",
                "Повторное тестирование для оценки прогресса",
              ].map((item, index) => (
                <ScrollReveal key={index} delay={index * 0.05}>
                  <div className="flex items-center gap-4 p-4 rounded-xl bg-card border border-border/50">
                    <CheckCircle className="h-5 w-5 text-primary shrink-0" />
                    <span className="text-foreground">{item}</span>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </Layout>
  );
};

export default SocialEngineering;
