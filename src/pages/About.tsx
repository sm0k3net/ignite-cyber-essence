import { Shield, Award, Users, Target, CheckCircle, Briefcase, GraduationCap, Globe } from "lucide-react";
import Layout from "@/components/Layout";
import SectionHeading from "@/components/SectionHeading";
import CTASection from "@/components/CTASection";

const values = [
  {
    icon: <Shield className="h-6 w-6" />,
    title: "Защита бизнеса",
    description: "Мы понимаем, что кибербезопасность — это основа успешного бизнеса в цифровую эпоху.",
  },
  {
    icon: <Target className="h-6 w-6" />,
    title: "Проактивный подход",
    description: "Выявляем уязвимости до того, как ими воспользуются злоумышленники.",
  },
  {
    icon: <Award className="h-6 w-6" />,
    title: "Экспертиза",
    description: "Команда сертифицированных специалистов с международным опытом.",
  },
  {
    icon: <Users className="h-6 w-6" />,
    title: "Партнёрство",
    description: "Строим долгосрочные отношения с клиентами на основе доверия и результатов.",
  },
];

const certifications = [
  { name: "CEH", description: "Certified Ethical Hacker" },
  { name: "CISSP", description: "Certified Information Systems Security Professional" },
  { name: "OSCP", description: "Offensive Security Certified Professional" },
  { name: "ICSI", description: "International Cybersecurity Institute" },
];

const milestones = [
  { year: "2018", title: "Основание компании", description: "Создание ООО «Сайберити» как специализированной компании в области кибербезопасности." },
  { year: "2019", title: "Первые крупные проекты", description: "Успешное тестирование безопасности для государственных и частных организаций." },
  { year: "2021", title: "Расширение услуг", description: "Запуск услуг Red Team и комплексного аудита на соответствие международным стандартам." },
  { year: "2023", title: "Лидерство на рынке", description: "Признание как одного из ведущих провайдеров услуг кибербезопасности в Беларуси." },
];

const About = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="pt-32 pb-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="О компании"
            title="Exploit.BY — ваш надёжный партнёр в кибербезопасности"
            description="Мы — команда экспертов, которая помогает организациям защищать свои цифровые активы и соответствовать международным стандартам безопасности."
          />
        </div>
      </section>

      {/* Company Info */}
      <section className="pb-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
                <Briefcase className="h-4 w-4" />
                ООО «Сайберити»
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-6">
                Миссия и ценности
              </h2>
              <p className="text-muted-foreground text-lg mb-6">
                Наша миссия — делать бизнес наших клиентов безопаснее, выявляя и устраняя киберугрозы 
                до того, как они нанесут ущерб. Мы верим, что проактивная защита — лучшая стратегия 
                в мире постоянно эволюционирующих угроз.
              </p>
              <p className="text-muted-foreground mb-8">
                Exploit.BY — это бренд компании ООО «Сайберити», специализирующейся на комплексных 
                услугах в области информационной безопасности. Мы работаем с организациями любого 
                размера: от стартапов до крупных государственных структур.
              </p>
              
              <div className="flex flex-wrap gap-3">
                {certifications.map((cert) => (
                  <div key={cert.name} className="px-4 py-2 rounded-lg bg-card border border-border/50">
                    <span className="font-semibold text-primary">{cert.name}</span>
                    <span className="text-muted-foreground text-sm ml-2">{cert.description}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {values.map((value, index) => (
                <div
                  key={index}
                  className="p-6 rounded-2xl bg-card border border-border/50 hover:border-primary/30 transition-colors"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-4">
                    {value.icon}
                  </div>
                  <h4 className="font-display font-semibold text-foreground mb-2">{value.title}</h4>
                  <p className="text-muted-foreground text-sm">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-card/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="История"
            title="Наш путь развития"
            description="От небольшой команды энтузиастов до признанного лидера в сфере кибербезопасности."
          />

          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-0 md:left-1/2 transform md:-translate-x-px h-full w-0.5 bg-border" />

              {milestones.map((milestone, index) => (
                <div
                  key={index}
                  className={`relative flex items-center mb-12 ${
                    index % 2 === 0 ? "md:flex-row-reverse" : ""
                  }`}
                >
                  <div className="flex-1 md:w-1/2" />
                  
                  {/* Center dot */}
                  <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 w-4 h-4 rounded-full bg-primary border-4 border-background" />
                  
                  <div className={`flex-1 md:w-1/2 pl-8 md:pl-0 ${index % 2 === 0 ? "md:pr-12" : "md:pl-12"}`}>
                    <div className="p-6 rounded-2xl bg-card border border-border/50">
                      <span className="text-primary font-bold text-lg">{milestone.year}</span>
                      <h4 className="font-display font-semibold text-foreground mt-2 mb-2">
                        {milestone.title}
                      </h4>
                      <p className="text-muted-foreground text-sm">{milestone.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Expertise */}
      <section className="py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Команда"
            title="Экспертиза нашей команды"
            description="Наши специалисты обладают глубокими знаниями и международными сертификатами в области кибербезопасности."
          />

          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8 rounded-2xl bg-card border border-border/50 text-center">
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mx-auto mb-6">
                <GraduationCap className="h-8 w-8" />
              </div>
              <h4 className="font-display text-xl font-semibold text-foreground mb-3">
                Международные сертификаты
              </h4>
              <p className="text-muted-foreground">
                CEH, CISSP, OSCP, ICSI и другие признанные сертификации в области 
                этичного хакинга и информационной безопасности.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-card border border-border/50 text-center">
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mx-auto mb-6">
                <Globe className="h-8 w-8" />
              </div>
              <h4 className="font-display text-xl font-semibold text-foreground mb-3">
                Международный опыт
              </h4>
              <p className="text-muted-foreground">
                Опыт работы с компаниями из различных отраслей: финансы, телекоммуникации, 
                государственный сектор, IT и e-commerce.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-card border border-border/50 text-center">
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mx-auto mb-6">
                <CheckCircle className="h-8 w-8" />
              </div>
              <h4 className="font-display text-xl font-semibold text-foreground mb-3">
                Постоянное развитие
              </h4>
              <p className="text-muted-foreground">
                Непрерывное обучение и отслеживание новейших угроз и методов защиты 
                для предоставления актуальных решений.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Legal Info */}
      <section className="py-24 bg-card/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h3 className="font-display text-2xl font-bold text-foreground mb-6">
              Юридическая информация
            </h3>
            <div className="p-8 rounded-2xl bg-card border border-border/50">
              <div className="grid sm:grid-cols-2 gap-6 text-left">
                <div>
                  <p className="text-muted-foreground text-sm mb-1">Наименование</p>
                  <p className="font-medium text-foreground">ООО «Сайберити»</p>
                </div>
                <div>
                  <p className="text-muted-foreground text-sm mb-1">УНП</p>
                  <p className="font-medium text-foreground">193792497</p>
                </div>
                <div className="sm:col-span-2">
                  <p className="text-muted-foreground text-sm mb-1">Юридический адрес</p>
                  <p className="font-medium text-foreground">
                    Республика Беларусь, 220114, г. Минск, ул. Макаенка, д. 12Г, пом. 257
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </Layout>
  );
};

export default About;
