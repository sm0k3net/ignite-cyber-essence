import { Shield, Target, FileSearch, Server, CheckCircle, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";
import SectionHeading from "@/components/SectionHeading";
import CTASection from "@/components/CTASection";
import ScrollReveal from "@/components/ScrollReveal";
import AnimatedCounter from "@/components/AnimatedCounter";

const caseStudies = [
  {
    id: 1,
    category: "Государственный сектор",
    title: "Комплексный аудит информационной безопасности",
    client: "Крупная государственная организация",
    challenge: "Необходимость оценки уровня защищённости критической инфраструктуры и соответствия требованиям регуляторов.",
    solution: "Проведён полный аудит информационной безопасности, включая анализ политик, процедур и технических средств защиты.",
    results: [
      "Выявлено 47 уязвимостей различной степени критичности",
      "Разработана дорожная карта по устранению рисков",
      "Достигнуто соответствие требованиям НЦЗПД",
      "Снижение рисков информационной безопасности на 78%",
    ],
    icon: <FileSearch className="h-6 w-6" />,
  },
  {
    id: 2,
    category: "Телекоммуникации",
    title: "Тестирование на проникновение сетевой инфраструктуры",
    client: "Телекоммуникационная компания",
    challenge: "Оценка защищённости сетевой инфраструктуры от внешних и внутренних атак.",
    solution: "Проведено комплексное тестирование на проникновение внешнего и внутреннего периметра с использованием методологии OWASP и PTES.",
    results: [
      "Обнаружены критические уязвимости в сетевом оборудовании",
      "Выявлены слабые места в сегментации сети",
      "Предоставлены рекомендации по усилению защиты",
      "Повторное тестирование подтвердило устранение 100% критических уязвимостей",
    ],
    icon: <Server className="h-6 w-6" />,
  },
  {
    id: 3,
    category: "Финансовый сектор",
    title: "Пентест веб-приложения и мобильного банкинга",
    client: "Финансовая организация",
    challenge: "Проверка безопасности интернет-банкинга и мобильного приложения перед запуском обновления.",
    solution: "Глубокий анализ безопасности веб-приложения и мобильных клиентов (iOS/Android) с фокусом на OWASP Top 10 и специфические банковские угрозы.",
    results: [
      "Выявлено 23 уязвимости, включая 5 критических",
      "Обнаружены проблемы с аутентификацией и авторизацией",
      "Рекомендации внедрены до релиза продукта",
      "Успешное прохождение регуляторной проверки",
    ],
    icon: <Target className="h-6 w-6" />,
  },
  {
    id: 4,
    category: "IT-компания",
    title: "Red Team операция",
    client: "IT-компания с международным присутствием",
    challenge: "Проверка готовности организации к целенаправленным атакам и оценка эффективности службы безопасности.",
    solution: "Проведена полноценная Red Team операция с использованием социальной инженерии, фишинга и технических атак.",
    results: [
      "Получен доступ к критическим системам через фишинг",
      "Выявлены пробелы в мониторинге безопасности",
      "Проведено обучение персонала по результатам",
      "Улучшены процедуры реагирования на инциденты",
    ],
    icon: <Shield className="h-6 w-6" />,
  },
];

const stats = [
  { value: 20, suffix: "+", label: "Успешных проектов" },
  { value: 98, suffix: "%", label: "Клиентов рекомендуют" },
  { value: 10, suffix: "", label: "Экспертов в команде" },
  { value: 100, suffix: "%", label: "Конфиденциальность" },
];

const Portfolio = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="pt-32 pb-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Портфолио"
            title="Кейсы и примеры работ"
            description="Ознакомьтесь с примерами наших проектов в области кибербезопасности. Все данные анонимизированы для защиты конфиденциальности клиентов."
          />
        </div>
      </section>

      {/* Stats */}
      <section className="pb-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <ScrollReveal key={index} delay={index * 0.1}>
                <div className="p-6 rounded-2xl bg-card border border-border/50 text-center hover:border-primary/30 hover:shadow-card transition-all duration-300">
                  <AnimatedCounter 
                    end={stat.value}
                    suffix={stat.suffix}
                    delay={index * 150}
                    className="font-display text-3xl md:text-4xl font-bold text-primary mb-2"
                  />
                  <p className="text-muted-foreground text-sm">{stat.label}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-24 bg-card/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            {caseStudies.map((caseStudy, index) => (
              <ScrollReveal key={caseStudy.id} delay={index * 0.1}>
                <div
                  className={`grid lg:grid-cols-2 gap-8 items-start ${
                    index % 2 === 1 ? "lg:grid-flow-dense" : ""
                  }`}
                >
                  <div className={index % 2 === 1 ? "lg:col-start-2" : ""}>
                    <div className="p-8 rounded-2xl bg-card border border-border/50 h-full hover:border-primary/30 hover:shadow-card transition-all duration-300">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 rounded-lg bg-primary/10 text-primary">
                          {caseStudy.icon}
                        </div>
                        <span className="text-sm font-medium text-primary">{caseStudy.category}</span>
                      </div>
                      <h3 className="font-display text-2xl font-bold text-foreground mb-3">
                        {caseStudy.title}
                      </h3>
                      <p className="text-muted-foreground text-sm mb-6">
                        Клиент: {caseStudy.client}
                      </p>

                      <div className="space-y-4">
                        <div>
                          <h4 className="font-semibold text-foreground mb-2">Задача</h4>
                          <p className="text-muted-foreground text-sm">{caseStudy.challenge}</p>
                        </div>
                        <div>
                          <h4 className="font-semibold text-foreground mb-2">Решение</h4>
                          <p className="text-muted-foreground text-sm">{caseStudy.solution}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className={index % 2 === 1 ? "lg:col-start-1 lg:row-start-1" : ""}>
                    <div className="p-8 rounded-2xl bg-primary/5 border border-primary/20 h-full">
                      <h4 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                        <CheckCircle className="h-5 w-5 text-primary" />
                        Результаты
                      </h4>
                      <ul className="space-y-3">
                        {caseStudy.results.map((result, idx) => (
                          <li key={idx} className="flex items-start gap-3">
                            <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                            <span className="text-muted-foreground text-sm">{result}</span>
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

      {/* Approach */}
      <section className="py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Подход"
            title="Как мы работаем"
            description="Наш структурированный подход гарантирует качественный результат на каждом этапе проекта."
          />

          <div className="grid md:grid-cols-4 gap-6">
            {[
              { step: "01", title: "Анализ", description: "Изучаем инфраструктуру, определяем scope и согласовываем методологию." },
              { step: "02", title: "Тестирование", description: "Проводим всестороннее тестирование с использованием актуальных техник." },
              { step: "03", title: "Отчёт", description: "Формируем детальный отчёт с описанием уязвимостей и рекомендациями." },
              { step: "04", title: "Поддержка", description: "Помогаем с устранением уязвимостей и проводим верификацию исправлений." },
            ].map((item, index) => (
              <ScrollReveal key={index} delay={index * 0.1}>
                <div className="relative">
                  <div className="p-6 rounded-2xl bg-card border border-border/50 h-full hover:border-primary/30 hover:shadow-card transition-all duration-300">
                    <span className="font-display text-4xl font-bold text-primary/20">{item.step}</span>
                    <h4 className="font-display font-semibold text-foreground mt-4 mb-2">{item.title}</h4>
                    <p className="text-muted-foreground text-sm">{item.description}</p>
                  </div>
                  {index < 3 && (
                    <div className="hidden md:block absolute top-1/2 -right-3 transform -translate-y-1/2">
                      <ArrowRight className="h-6 w-6 text-primary/30" />
                    </div>
                  )}
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-card/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-display text-3xl font-bold text-foreground mb-6">
              Хотите стать нашим следующим успешным кейсом?
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              Свяжитесь с нами для обсуждения вашего проекта. Мы поможем определить оптимальный 
              подход к обеспечению безопасности вашей организации.
            </p>
            <Button size="lg" asChild>
              <Link to="/contacts" className="gap-2">
                Обсудить проект
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Portfolio;
