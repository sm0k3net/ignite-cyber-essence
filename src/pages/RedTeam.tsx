import { Users2, Target, Eye, Shield, Crosshair, Brain, CheckCircle } from "lucide-react";
import Layout from "@/components/Layout";
import HeroSection from "@/components/HeroSection";
import SectionHeading from "@/components/SectionHeading";
import CTASection from "@/components/CTASection";
import ScrollReveal from "@/components/ScrollReveal";
import RedTeamKillChainInfographic from "@/components/infographics/RedTeamKillChainInfographic";
import redteamBg from "@/assets/redteam-bg.jpg";

const redTeamServices = [
  {
    icon: <Crosshair className="h-8 w-8" />,
    title: "Полноценная имитация атаки",
    description: "Комплексное тестирование с использованием тактик, техник и процедур реальных злоумышленников (TTPs).",
    features: [
      "Многовекторные атаки",
      "Обход средств защиты",
      "Lateral movement",
      "Эскалация привилегий",
      "Эксфильтрация данных",
    ],
  },
  {
    icon: <Brain className="h-8 w-8" />,
    title: "Социальная инженерия",
    description: "Тестирование человеческого фактора — самого слабого звена в безопасности.",
    features: [
      "Фишинговые кампании",
      "Претекстинг",
      "Vishing (голосовой фишинг)",
      "Физический доступ",
      "USB-атаки",
    ],
  },
  {
    icon: <Eye className="h-8 w-8" />,
    title: "OSINT разведка",
    description: "Сбор информации из открытых источников для планирования атаки.",
    features: [
      "Анализ социальных сетей",
      "Поиск утечек данных",
      "Анализ метаданных",
      "Картирование инфраструктуры",
      "Идентификация сотрудников",
    ],
  },
  {
    icon: <Shield className="h-8 w-8" />,
    title: "Тестирование SOC",
    description: "Проверка эффективности центра мониторинга безопасности.",
    features: [
      "Обход SIEM",
      "Тестирование детекции",
      "Проверка реагирования",
      "Анализ time-to-detect",
      "Оценка процессов",
    ],
  },
];

const phases = [
  {
    title: "Планирование",
    description: "Определение целей, scope и правил взаимодействия (Rules of Engagement).",
  },
  {
    title: "Разведка",
    description: "Сбор информации о целевой организации через OSINT и активное сканирование.",
  },
  {
    title: "Начальный доступ",
    description: "Получение первоначального доступа через социальную инженерию или технические уязвимости.",
  },
  {
    title: "Закрепление",
    description: "Установка persistence-механизмов для сохранения доступа.",
  },
  {
    title: "Движение по сети",
    description: "Lateral movement для достижения целевых систем и данных.",
  },
  {
    title: "Достижение целей",
    description: "Демонстрация бизнес-импакта: доступ к данным, системам управления.",
  },
];

const differences = [
  {
    pentest: "Фокус на технических уязвимостях",
    redteam: "Фокус на бизнес-целях и реальных сценариях",
  },
  {
    pentest: "Ограничен по времени и scope",
    redteam: "Длительные операции без ограничений",
  },
  {
    pentest: "Известен команде безопасности",
    redteam: "Команда безопасности не знает об атаке",
  },
  {
    pentest: "Стандартизированные методологии",
    redteam: "Адаптивные тактики реальных атакующих",
  },
];

const RedTeam = () => {
  return (
    <Layout>
      {/* Hero with Background */}
      <HeroSection
        badge="Red Team"
        title="Красная команда — реальные атаки, контролируемая среда"
        description="Имитация действий продвинутых злоумышленников для проверки реальной устойчивости вашей организации к кибератакам."
        backgroundImage={redteamBg}
      />

      {/* Kill Chain Infographic */}
      <section className="py-16 bg-gradient-to-b from-background to-card/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading
              badge="Kill Chain"
              title="Модель кибератаки"
              description="Этапы продвинутой постоянной угрозы (APT) по модели Lockheed Martin Cyber Kill Chain."
            />
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <div className="overflow-x-auto pb-4">
              <RedTeamKillChainInfographic />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Services */}
      <section className="py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8">
            {redTeamServices.map((service, index) => (
              <ScrollReveal key={index} delay={index * 0.1}>
                <div className="p-8 rounded-2xl bg-card border border-border/50 hover:border-destructive/30 transition-all duration-300 hover:shadow-lg hover:shadow-destructive/5 group">
                  <div className="flex items-start gap-6">
                    <div className="flex-shrink-0 p-4 rounded-xl bg-destructive/10 text-destructive group-hover:bg-destructive group-hover:text-destructive-foreground transition-colors duration-300">
                      {service.icon}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-display text-xl font-semibold text-foreground mb-3">
                        {service.title}
                      </h3>
                      <p className="text-muted-foreground text-sm mb-6">
                        {service.description}
                      </p>
                      <ul className="space-y-2">
                        {service.features.map((feature, i) => (
                          <li key={i} className="flex items-center gap-2 text-sm text-foreground">
                            <CheckCircle className="h-4 w-4 text-destructive flex-shrink-0" />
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

      {/* Difference */}
      <section className="py-24 bg-card/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading
              badge="Сравнение"
              title="Пентест vs Red Team"
              description="Понимание ключевых различий поможет выбрать подходящий тип тестирования."
            />
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <div className="max-w-4xl mx-auto">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="p-8 rounded-2xl bg-card border border-border/50 hover:border-primary/30 transition-all duration-300">
                  <div className="flex items-center gap-3 mb-6">
                    <Target className="h-6 w-6 text-primary" />
                    <h3 className="font-display text-xl font-semibold text-foreground">Пентест</h3>
                  </div>
                  <ul className="space-y-4">
                    {differences.map((item, index) => (
                      <li key={index} className="text-muted-foreground text-sm flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground mt-2 flex-shrink-0" />
                        {item.pentest}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-8 rounded-2xl bg-destructive/5 border border-destructive/20 hover:border-destructive/40 transition-all duration-300">
                  <div className="flex items-center gap-3 mb-6">
                    <Users2 className="h-6 w-6 text-destructive" />
                    <h3 className="font-display text-xl font-semibold text-foreground">Red Team</h3>
                  </div>
                  <ul className="space-y-4">
                    {differences.map((item, index) => (
                      <li key={index} className="text-foreground text-sm font-medium flex items-start gap-2">
                        <CheckCircle className="h-4 w-4 text-destructive mt-0.5 flex-shrink-0" />
                        {item.redteam}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Phases */}
      <section className="py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading
              badge="Процесс"
              title="Фазы Red Team операции"
            />
          </ScrollReveal>

          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-destructive to-destructive hidden md:block" />

              <div className="space-y-8">
                {phases.map((phase, index) => (
                  <ScrollReveal key={index} delay={index * 0.1}>
                    <div className="relative flex gap-8">
                      <div className={`flex-shrink-0 w-16 h-16 rounded-full flex items-center justify-center font-display font-bold text-xl z-10 transition-all duration-300 ${
                        index < 3 
                          ? 'bg-primary text-primary-foreground' 
                          : 'bg-destructive text-destructive-foreground'
                      }`}>
                        {index + 1}
                      </div>
                      <div className="flex-1 p-6 rounded-2xl bg-card border border-border/50 hover:border-primary/30 transition-all duration-300">
                        <h4 className="font-display font-semibold text-foreground mb-2">
                          {phase.title}
                        </h4>
                        <p className="text-muted-foreground text-sm">
                          {phase.description}
                        </p>
                      </div>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection />
    </Layout>
  );
};

export default RedTeam;
