import { Shield, Award, Users, Target, CheckCircle, Briefcase, GraduationCap, Globe, Building2, Flag, FileCheck, Handshake, TrendingUp, Calendar, MapPin, Star, Zap } from "lucide-react";
import Layout from "@/components/Layout";
import HeroSection from "@/components/HeroSection";
import CTASection from "@/components/CTASection";
import ScrollReveal from "@/components/ScrollReveal";
import aboutBg from "@/assets/about-bg.jpg";

const values = [
  { icon: <Shield className="h-6 w-6" />, title: "Защита бизнеса", description: "Мы понимаем, что кибербезопасность — это основа успешного бизнеса в цифровую эпоху." },
  { icon: <Target className="h-6 w-6" />, title: "Проактивный подход", description: "Выявляем уязвимости до того, как ими воспользуются злоумышленники." },
  { icon: <Award className="h-6 w-6" />, title: "Экспертиза", description: "Команда сертифицированных специалистов с международным опытом." },
  { icon: <Users className="h-6 w-6" />, title: "Партнёрство", description: "Строим долгосрочные отношения с клиентами на основе доверия и результатов." },
];

const certifications = [
  { name: "CEH", description: "Certified Ethical Hacker" },
  { name: "OSCP", description: "Offensive Security Certified Professional" },
  { name: "ICSI", description: "International Cybersecurity Institute" },
];

const milestones = [
  { 
    year: "2024", 
    quarter: "Q1",
    title: "Основание компании", 
    description: "Создание ООО «Сайберити» и бренда Exploit.By. Формирование команды специалистов по кибербезопасности.",
    icon: <Building2 className="h-5 w-5" />,
    highlight: false
  },
  { 
    year: "2024", 
    quarter: "Q2-Q4",
    title: "Первый контракт и развитие", 
    description: "Заключение первого долгосрочного контракта. Начало сотрудничества, которое продолжается по сей день — уже второй год работаем с этим клиентом.",
    icon: <Handshake className="h-5 w-5" />,
    highlight: true
  },
  { 
    year: "2025", 
    quarter: "Q1",
    title: "Расширение команды", 
    description: "Масштабирование команды экспертов. Успешное выполнение более 10 проектов различного формата. Получение положительных рекомендаций от клиентов.",
    icon: <TrendingUp className="h-5 w-5" />,
    highlight: false
  },
  { 
    year: "2025", 
    quarter: "Q1-Q2",
    title: "Выход на международные рынки", 
    description: "Расширение географии присутствия: США и арабские страны. Начало работы с международными клиентами и государственными заказчиками.",
    icon: <Globe className="h-5 w-5" />,
    highlight: true
  },
  { 
    year: "2025", 
    quarter: "Q2",
    title: "Проект для Катара", 
    description: "Успешное выполнение проекта для государственного заказчика из Катара: комплексный пентест мобильных приложений и API.",
    icon: <Flag className="h-5 w-5" />,
    highlight: true,
    badge: "Гос. заказчик"
  },
  { 
    year: "2025", 
    quarter: "Q2",
    title: "Комплексный проект для банка", 
    description: "Для белорусского банка проведён масштабный проект: пентест внешнего периметра, внутренней инфраструктуры и социальная инженерия.",
    icon: <Building2 className="h-5 w-5" />,
    highlight: true,
    badge: "Банковский сектор"
  },
  { 
    year: "2025", 
    quarter: "Q2-Q3",
    title: "Подготовка к ISO 27001", 
    description: "Для американской компании успешно проведён предаудит и подготовлена полная документация для соответствия стандарту ISO 27001.",
    icon: <FileCheck className="h-5 w-5" />,
    highlight: false,
    badge: "США"
  },
  { 
    year: "2025", 
    quarter: "Q3",
    title: "Стратегические партнёрства", 
    description: "Заключение долгосрочных контрактов с двумя крупнейшими белорусскими организациями. Укрепление позиций на рынке.",
    icon: <Star className="h-5 w-5" />,
    highlight: true
  },
  { 
    year: "2025", 
    quarter: "Q3-Q4",
    title: "Кибер учения и расследования", 
    description: "Участие в кибер учениях. Помощь в расследовании кибер инцидентов для одного из предприятий. Развитие экспертизы в области incident response.",
    icon: <Zap className="h-5 w-5" />,
    highlight: false
  },
];

const achievements = [
  { value: "10+", label: "Проектов", description: "успешно выполнено" },
  { value: "5+", label: "Стран", description: "география клиентов" },
  { value: "2", label: "Года", description: "успешной работы" },
  { value: "100%", label: "Клиентов", description: "рекомендуют нас" },
];

const About = () => {
  return (
    <Layout>
      <HeroSection
        badge="О компании"
        title="Exploit.By — ваш надёжный партнёр в кибербезопасности"
        description="Мы — команда экспертов, которая помогает организациям защищать свои цифровые активы и соответствовать международным стандартам безопасности."
        backgroundImage={aboutBg}
      />

      {/* Company Info */}
      <section className="py-24 bg-gradient-to-b from-background to-card/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <ScrollReveal>
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
                  <Briefcase className="h-4 w-4" />
                  ООО «Сайберити»
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-6">Миссия и ценности</h2>
                <p className="text-muted-foreground text-lg mb-6">Наша миссия — делать бизнес наших клиентов безопаснее, выявляя и устраняя киберугрозы до того, как они нанесут ущерб.</p>
                <p className="text-muted-foreground mb-8">Exploit.By — это бренд компании ООО «Сайберити», специализирующейся на комплексных услугах в области информационной безопасности.</p>
                <div className="flex flex-wrap gap-3">
                  {certifications.map((cert) => (
                    <div key={cert.name} className="px-4 py-2 rounded-lg bg-card border border-border/50 hover:border-primary/30 transition-colors">
                      <span className="font-semibold text-primary">{cert.name}</span>
                      <span className="text-muted-foreground text-sm ml-2">{cert.description}</span>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
            <div className="grid grid-cols-2 gap-4">
              {values.map((value, index) => (
                <ScrollReveal key={index} delay={index * 0.1}>
                  <div className="p-6 rounded-2xl bg-card border border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-4">{value.icon}</div>
                    <h4 className="font-display font-semibold text-foreground mb-2">{value.title}</h4>
                    <p className="text-muted-foreground text-sm">{value.description}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Achievements Stats */}
      <section className="py-16 bg-primary/5 border-y border-border/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {achievements.map((stat, index) => (
              <ScrollReveal key={index} delay={index * 0.1}>
                <div className="text-center">
                  <div className="text-4xl md:text-5xl font-display font-bold text-primary mb-2">{stat.value}</div>
                  <div className="text-lg font-semibold text-foreground mb-1">{stat.label}</div>
                  <div className="text-sm text-muted-foreground">{stat.description}</div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-card/50 overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
                <Calendar className="h-4 w-4" />
                История развития
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">Наш путь: 2024–2025</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">От основания до международного признания — история нашего роста и достижений</p>
            </div>
          </ScrollReveal>
          
          <div className="max-w-5xl mx-auto relative">
            {/* Timeline Line */}
            <div className="absolute left-4 md:left-1/2 transform md:-translate-x-px top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-primary/50 to-primary/20" />
            
            {milestones.map((milestone, index) => (
              <ScrollReveal key={index} delay={index * 0.08}>
                <div className={`relative flex items-start mb-8 md:mb-12 ${index % 2 === 0 ? "md:flex-row-reverse" : ""}`}>
                  {/* Spacer for alternating layout */}
                  <div className="hidden md:block flex-1 md:w-1/2" />
                  
                  {/* Timeline Node */}
                  <div className="absolute left-4 md:left-1/2 transform -translate-x-1/2 z-10">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center border-4 border-background transition-all duration-300 ${
                      milestone.highlight 
                        ? "bg-primary text-primary-foreground shadow-lg shadow-primary/30" 
                        : "bg-card text-primary border-primary/30"
                    }`}>
                      {milestone.icon}
                    </div>
                  </div>
                  
                  {/* Content Card */}
                  <div className={`flex-1 md:w-1/2 pl-16 md:pl-0 ${index % 2 === 0 ? "md:pr-16" : "md:pl-16"}`}>
                    <div className={`p-6 rounded-2xl border transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${
                      milestone.highlight 
                        ? "bg-card border-primary/30 shadow-lg" 
                        : "bg-card/80 border-border/50"
                    }`}>
                      {/* Year Badge */}
                      <div className="flex items-center gap-2 mb-3 flex-wrap">
                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-bold ${
                          milestone.highlight 
                            ? "bg-primary text-primary-foreground" 
                            : "bg-primary/10 text-primary"
                        }`}>
                          {milestone.year}
                        </span>
                        <span className="text-xs text-muted-foreground font-medium">{milestone.quarter}</span>
                        {milestone.badge && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-accent/50 text-accent-foreground text-xs font-medium">
                            <MapPin className="h-3 w-3" />
                            {milestone.badge}
                          </span>
                        )}
                      </div>
                      
                      <h4 className="font-display font-semibold text-lg text-foreground mb-2">{milestone.title}</h4>
                      <p className="text-muted-foreground text-sm leading-relaxed">{milestone.description}</p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Key Projects Highlight */}
      <section className="py-24 bg-gradient-to-b from-background to-card/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
                <Globe className="h-4 w-4" />
                География проектов
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">Международный опыт</h2>
            </div>
          </ScrollReveal>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                region: "Ближний Восток", 
                country: "Катар",
                project: "Пентест мобильных приложений и API для государственного заказчика",
                icon: <Flag className="h-6 w-6" />
              },
              { 
                region: "Северная Америка", 
                country: "США",
                project: "Предаудит и подготовка документации по ISO 27001",
                icon: <FileCheck className="h-6 w-6" />
              },
              { 
                region: "Восточная Европа", 
                country: "Беларусь",
                project: "Комплексный пентест для банковского сектора и крупных организаций",
                icon: <Building2 className="h-6 w-6" />
              },
            ].map((item, index) => (
              <ScrollReveal key={index} delay={index * 0.15}>
                <div className="p-8 rounded-2xl bg-card border border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-xl hover:-translate-y-2 group">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    {item.icon}
                  </div>
                  <div className="text-sm text-primary font-medium mb-1">{item.region}</div>
                  <h4 className="font-display text-xl font-semibold text-foreground mb-3">{item.country}</h4>
                  <p className="text-muted-foreground">{item.project}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team Expertise */}
      <section className="py-24 bg-card/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: <GraduationCap className="h-8 w-8" />, title: "Международные сертификаты", desc: "CEH, OSCP, ICSI и другие признанные сертификации в области кибербезопасности." },
              { icon: <Globe className="h-8 w-8" />, title: "Глобальный охват", desc: "Опыт работы с клиентами из США, Катара, Беларуси и других стран." },
              { icon: <CheckCircle className="h-8 w-8" />, title: "Комплексный подход", desc: "От пентеста до расследования инцидентов — полный цикл услуг безопасности." },
            ].map((item, index) => (
              <ScrollReveal key={index} delay={index * 0.1}>
                <div className="p-8 rounded-2xl bg-card border border-border/50 text-center hover:border-primary/30 transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mx-auto mb-6">{item.icon}</div>
                  <h4 className="font-display text-xl font-semibold text-foreground mb-3">{item.title}</h4>
                  <p className="text-muted-foreground">{item.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </Layout>
  );
};

export default About;