import { Link } from "react-router-dom";
import { ArrowRight, Shield, Target, FileSearch, Scan, Users2, Server, Cloud, Network, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";
import ServiceCard from "@/components/ServiceCard";
import SectionHeading from "@/components/SectionHeading";
import StatsSection from "@/components/StatsSection";
import CTASection from "@/components/CTASection";
import ClientsSection from "@/components/ClientsSection";
import ScrollReveal from "@/components/ScrollReveal";
import heroBg from "@/assets/hero-bg.jpg";

const services = [
  {
    icon: <Target className="h-6 w-6" />,
    title: "Пентест веб-приложений",
    description: "Выявляем критические уязвимости в ваших приложениях на всех этапах разработки. Предотвращаем утечки данных.",
    href: "/pentest",
  },
  {
    icon: <Users2 className="h-6 w-6" />,
    title: "Красная команда",
    description: "Имитация реальных атак помогает обнаружить слабые места и проверить готовность персонала к угрозам.",
    href: "/red-team",
  },
  {
    icon: <FileSearch className="h-6 w-6" />,
    title: "Аудит безопасности",
    description: "Полная оценка защищённости вашей инфраструктуры с конкретными рекомендациями по улучшению.",
    href: "/audit",
  },
  {
    icon: <Scan className="h-6 w-6" />,
    title: "Сканирование уязвимостей",
    description: "Регулярные проверки выявляют новые уязвимости в режиме реального времени.",
    href: "/services",
  },
  {
    icon: <Server className="h-6 w-6" />,
    title: "Аудит инфраструктуры",
    description: "Комплексная проверка сетевой инфраструктуры и серверного оборудования.",
    href: "/services",
  },
  {
    icon: <Shield className="h-6 w-6" />,
    title: "Соответствие стандартам",
    description: "ISO 27001, PCI DSS, GDPR и других стандартов. Помогаем пройти сертификацию.",
    href: "/audit",
  },
];

const certifications = ["CEH", "CISSP", "ICSI", "OSCP"];

const Index = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[92vh] flex items-center overflow-hidden">
        {/* Background Image with enhanced overlay */}
        <div className="absolute inset-0">
          <img
            src={heroBg}
            alt="Cybersecurity background"
            className="w-full h-full object-cover scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/95 to-background/60" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
          {/* Animated scan line effect */}
          <div className="absolute inset-0 overflow-hidden opacity-10">
            <div className="absolute w-full h-px bg-gradient-to-r from-transparent via-primary to-transparent animate-pulse" style={{ top: '30%' }} />
            <div className="absolute w-full h-px bg-gradient-to-r from-transparent via-primary to-transparent animate-pulse" style={{ top: '60%', animationDelay: '1s' }} />
          </div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-20">
          <div className="max-w-3xl">
            <ScrollReveal animation="fade-up" delay={100}>
              <div className="flex flex-wrap gap-2.5 mb-8">
                {certifications.map((cert, index) => (
                  <span
                    key={cert}
                    className={`px-4 py-2 text-xs font-bold rounded-full bg-primary/10 text-primary border border-primary/20 backdrop-blur-sm hover:bg-primary/20 transition-all duration-300 stagger-${index + 1}`}
                  >
                    {cert}
                  </span>
                ))}
              </div>
            </ScrollReveal>

            <ScrollReveal animation="fade-up" delay={200}>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-foreground mb-8 leading-tight">
                Превентивная защита
                <br />
                <span className="text-gradient text-glow">от киберугроз</span>
              </h1>
            </ScrollReveal>

            <ScrollReveal animation="fade-up" delay={300}>
              <p className="text-lg sm:text-xl text-muted-foreground mb-10 max-w-2xl leading-relaxed">
                Мы помогаем компаниям выявлять и устранять уязвимости до того, 
                как ими воспользуются злоумышленники. Комплексная кибербезопасность 
                и тестирование на проникновение.
              </p>
            </ScrollReveal>

            <ScrollReveal animation="fade-up" delay={400}>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="gap-2 text-base group" asChild>
                  <Link to="/services">
                    Наши услуги
                    <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="text-base hover:bg-primary/5" asChild>
                  <Link to="/contacts">Получить консультацию</Link>
                </Button>
              </div>
            </ScrollReveal>

            {/* Trust indicators */}
            <ScrollReveal animation="fade-up" delay={500}>
              <div className="mt-16 lg:mt-20 pt-8 border-t border-border/40">
                <p className="text-sm text-muted-foreground mb-6 font-medium uppercase tracking-wider">Обеспечиваем:</p>
                <div className="flex flex-wrap gap-x-10 gap-y-4">
                  {[
                    { icon: Shield, text: "Соответствие стандартам" },
                    { icon: Target, text: "Защиту активов" },
                    { icon: Users2, text: "Готовность персонала" },
                  ].map((item, index) => (
                    <div key={index} className="flex items-center gap-3 group cursor-default">
                      <div className="p-2 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300 group-hover:scale-110 group-hover:shadow-glow">
                        <item.icon className="h-4 w-4" />
                      </div>
                      <span className="text-sm text-foreground font-medium group-hover:text-primary transition-colors">{item.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Stats */}
      <StatsSection />

      {/* Services */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal animation="fade-up">
            <SectionHeading
              badge="Услуги"
              title="Комплексная защита вашего бизнеса"
              description="Мы предоставляем полный спектр услуг по кибербезопасности для защиты вашей организации от современных угроз."
            />
          </ScrollReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
            {services.map((service, index) => (
              <ScrollReveal key={index} animation="fade-up" delay={index * 80}>
                <ServiceCard {...service} />
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal animation="fade-up" delay={500}>
            <div className="text-center mt-14">
              <Button variant="outline" size="lg" className="gap-2" asChild>
                <Link to="/services">
                  Все услуги
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Why Us */}
      <section className="py-20 lg:py-28 bg-card/50 backdrop-blur-sm relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent" />
        </div>
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <ScrollReveal animation="fade-right">
                <SectionHeading
                  centered={false}
                  badge="Почему мы"
                  title="Экспертиза и опыт в кибербезопасности"
                />
              </ScrollReveal>
              
              <div className="space-y-6 lg:space-y-8">
                <ScrollReveal animation="fade-right" delay={100}>
                  <div className="flex gap-4 lg:gap-5 p-4 rounded-xl hover:bg-background/50 transition-colors duration-300">
                    <div className="flex-shrink-0 w-12 h-12 lg:w-14 lg:h-14 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-colors duration-300">
                      <Shield className="h-6 w-6 lg:h-7 lg:w-7 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-display font-semibold text-foreground mb-2 text-lg">
                        Международные сертификаты
                      </h4>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        Наша команда имеет сертификаты CEH, CISSP, ICSI и опыт реального противодействия атакам.
                      </p>
                    </div>
                  </div>
                </ScrollReveal>

                <ScrollReveal animation="fade-right" delay={200}>
                  <div className="flex gap-4 lg:gap-5 p-4 rounded-xl hover:bg-background/50 transition-colors duration-300">
                    <div className="flex-shrink-0 w-12 h-12 lg:w-14 lg:h-14 rounded-xl bg-primary/10 flex items-center justify-center">
                      <Target className="h-6 w-6 lg:h-7 lg:w-7 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-display font-semibold text-foreground mb-2 text-lg">
                        Индивидуальный подход
                      </h4>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        Каждый проект уникален. Мы разрабатываем стратегию защиты под ваши конкретные потребности.
                      </p>
                    </div>
                  </div>
                </ScrollReveal>

                <ScrollReveal animation="fade-right" delay={300}>
                  <div className="flex gap-4 lg:gap-5 p-4 rounded-xl hover:bg-background/50 transition-colors duration-300">
                    <div className="flex-shrink-0 w-12 h-12 lg:w-14 lg:h-14 rounded-xl bg-primary/10 flex items-center justify-center">
                      <FileSearch className="h-6 w-6 lg:h-7 lg:w-7 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-display font-semibold text-foreground mb-2 text-lg">
                        Детальная отчётность
                      </h4>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        Предоставляем подробные отчёты с практическими рекомендациями по устранению уязвимостей.
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              </div>
            </div>

            <div className="relative">
              <div className="grid grid-cols-2 gap-4 lg:gap-5">
                <div className="space-y-4 lg:space-y-5">
                  <ScrollReveal animation="zoom-in" delay={100}>
                    <div className="p-5 lg:p-6 rounded-2xl bg-card/80 backdrop-blur-sm border border-border/40 shadow-card hover:shadow-card-hover hover:border-primary/30 transition-all duration-300 group">
                      <Cloud className="h-8 w-8 text-primary mb-4 group-hover:scale-110 transition-transform duration-300" />
                      <h5 className="font-display font-semibold text-foreground mb-2">Cloud</h5>
                      <p className="text-muted-foreground text-sm">Пентест облачных сервисов</p>
                    </div>
                  </ScrollReveal>
                  <ScrollReveal animation="zoom-in" delay={200}>
                    <div className="p-5 lg:p-6 rounded-2xl bg-card/80 backdrop-blur-sm border border-border/40 shadow-card hover:shadow-card-hover hover:border-primary/30 transition-all duration-300 group">
                      <Network className="h-8 w-8 text-primary mb-4 group-hover:scale-110 transition-transform duration-300" />
                      <h5 className="font-display font-semibold text-foreground mb-2">Network</h5>
                      <p className="text-muted-foreground text-sm">Анализ сетевой инфраструктуры</p>
                    </div>
                  </ScrollReveal>
                </div>
                <div className="space-y-4 lg:space-y-5 mt-8 lg:mt-10">
                  <ScrollReveal animation="zoom-in" delay={300}>
                    <div className="p-5 lg:p-6 rounded-2xl bg-card/80 backdrop-blur-sm border border-border/40 shadow-card hover:shadow-card-hover hover:border-primary/30 transition-all duration-300 group">
                      <Smartphone className="h-8 w-8 text-primary mb-4 group-hover:scale-110 transition-transform duration-300" />
                      <h5 className="font-display font-semibold text-foreground mb-2">Mobile</h5>
                      <p className="text-muted-foreground text-sm">Тестирование приложений</p>
                    </div>
                  </ScrollReveal>
                  <ScrollReveal animation="zoom-in" delay={400}>
                    <div className="p-5 lg:p-6 rounded-2xl bg-card/80 backdrop-blur-sm border border-border/40 shadow-card hover:shadow-card-hover hover:border-primary/30 transition-all duration-300 group">
                      <Server className="h-8 w-8 text-primary mb-4 group-hover:scale-110 transition-transform duration-300" />
                      <h5 className="font-display font-semibold text-foreground mb-2">IoT</h5>
                      <p className="text-muted-foreground text-sm">Анализ IoT-устройств</p>
                    </div>
                  </ScrollReveal>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clients */}
      <ClientsSection />

      {/* CTA */}
      <CTASection />
    </Layout>
  );
};

export default Index;
