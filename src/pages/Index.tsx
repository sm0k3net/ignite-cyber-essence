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
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src={heroBg}
            alt="Cybersecurity background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/95 to-background/80" />
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <ScrollReveal animation="fade-up" delay={100}>
              <div className="flex flex-wrap gap-2 mb-6">
                {certifications.map((cert) => (
                  <span
                    key={cert}
                    className="px-3 py-1 text-xs font-medium rounded-full bg-primary/10 text-primary border border-primary/20"
                  >
                    {cert}
                  </span>
                ))}
              </div>
            </ScrollReveal>

            <ScrollReveal animation="fade-up" delay={200}>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6">
                Превентивная защита
                <br />
                <span className="text-gradient">от киберугроз</span>
              </h1>
            </ScrollReveal>

            <ScrollReveal animation="fade-up" delay={300}>
              <p className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-2xl">
                Мы помогаем компаниям выявлять и устранять уязвимости до того, 
                как ими воспользуются злоумышленники. Комплексная кибербезопасность 
                и тестирование на проникновение.
              </p>
            </ScrollReveal>

            <ScrollReveal animation="fade-up" delay={400}>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="gap-2" asChild>
                  <Link to="/services">
                    Наши услуги
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link to="/contacts">Получить консультацию</Link>
                </Button>
              </div>
            </ScrollReveal>

            {/* Trust indicators */}
            <ScrollReveal animation="fade-up" delay={500}>
              <div className="mt-16 pt-8 border-t border-border/50">
                <p className="text-sm text-muted-foreground mb-4">Обеспечиваем:</p>
                <div className="flex flex-wrap gap-6">
                  <div className="flex items-center gap-2">
                    <Shield className="h-5 w-5 text-primary" />
                    <span className="text-sm text-foreground">Соответствие стандартам</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Target className="h-5 w-5 text-primary" />
                    <span className="text-sm text-foreground">Защиту активов</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users2 className="h-5 w-5 text-primary" />
                    <span className="text-sm text-foreground">Готовность персонала</span>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Stats */}
      <StatsSection />

      {/* Services */}
      <section className="py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal animation="fade-up">
            <SectionHeading
              badge="Услуги"
              title="Комплексная защита вашего бизнеса"
              description="Мы предоставляем полный спектр услуг по кибербезопасности для защиты вашей организации от современных угроз."
            />
          </ScrollReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <ScrollReveal key={index} animation="fade-up" delay={index * 100}>
                <ServiceCard {...service} />
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal animation="fade-up" delay={600}>
            <div className="text-center mt-12">
              <Button variant="outline" size="lg" asChild>
                <Link to="/services" className="gap-2">
                  Все услуги
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Why Us */}
      <section className="py-24 bg-card/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <ScrollReveal animation="fade-right">
                <SectionHeading
                  centered={false}
                  badge="Почему мы"
                  title="Экспертиза и опыт в кибербезопасности"
                />
              </ScrollReveal>
              
              <div className="space-y-6">
                <ScrollReveal animation="fade-right" delay={100}>
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                      <Shield className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-display font-semibold text-foreground mb-2">
                        Международные сертификаты
                      </h4>
                      <p className="text-muted-foreground text-sm">
                        Наша команда имеет сертификаты CEH, CISSP, ICSI и опыт реального противодействия атакам.
                      </p>
                    </div>
                  </div>
                </ScrollReveal>

                <ScrollReveal animation="fade-right" delay={200}>
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                      <Target className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-display font-semibold text-foreground mb-2">
                        Индивидуальный подход
                      </h4>
                      <p className="text-muted-foreground text-sm">
                        Каждый проект уникален. Мы разрабатываем стратегию защиты под ваши конкретные потребности.
                      </p>
                    </div>
                  </div>
                </ScrollReveal>

                <ScrollReveal animation="fade-right" delay={300}>
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                      <FileSearch className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-display font-semibold text-foreground mb-2">
                        Детальная отчётность
                      </h4>
                      <p className="text-muted-foreground text-sm">
                        Предоставляем подробные отчёты с практическими рекомендациями по устранению уязвимостей.
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              </div>
            </div>

            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <ScrollReveal animation="zoom-in" delay={100}>
                    <div className="p-6 rounded-2xl bg-card border border-border/50 shadow-card">
                      <Cloud className="h-8 w-8 text-primary mb-4" />
                      <h5 className="font-display font-semibold text-foreground mb-2">Cloud</h5>
                      <p className="text-muted-foreground text-sm">Пентест облачных сервисов</p>
                    </div>
                  </ScrollReveal>
                  <ScrollReveal animation="zoom-in" delay={200}>
                    <div className="p-6 rounded-2xl bg-card border border-border/50 shadow-card">
                      <Network className="h-8 w-8 text-primary mb-4" />
                      <h5 className="font-display font-semibold text-foreground mb-2">Network</h5>
                      <p className="text-muted-foreground text-sm">Анализ сетевой инфраструктуры</p>
                    </div>
                  </ScrollReveal>
                </div>
                <div className="space-y-4 mt-8">
                  <ScrollReveal animation="zoom-in" delay={300}>
                    <div className="p-6 rounded-2xl bg-card border border-border/50 shadow-card">
                      <Smartphone className="h-8 w-8 text-primary mb-4" />
                      <h5 className="font-display font-semibold text-foreground mb-2">Mobile</h5>
                      <p className="text-muted-foreground text-sm">Тестирование приложений</p>
                    </div>
                  </ScrollReveal>
                  <ScrollReveal animation="zoom-in" delay={400}>
                    <div className="p-6 rounded-2xl bg-card border border-border/50 shadow-card">
                      <Server className="h-8 w-8 text-primary mb-4" />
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
