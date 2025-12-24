import { Target, Shield, FileSearch, Scan, Users2, Server, Cloud, Network, Smartphone, Code, Database, Globe } from "lucide-react";
import Layout from "@/components/Layout";
import ServiceCard from "@/components/ServiceCard";
import SectionHeading from "@/components/SectionHeading";
import CTASection from "@/components/CTASection";

const services = [
  {
    icon: <Target className="h-6 w-6" />,
    title: "Пентест веб-приложений",
    description: "Выявляем критические уязвимости в ваших веб-приложениях на всех этапах разработки. Предотвращаем утечки данных и финансовые потери.",
    href: "/pentest",
  },
  {
    icon: <Code className="h-6 w-6" />,
    title: "Пентест API",
    description: "Тестирование API помогает находить слабые места, внедрять безопасное кодирование и надёжные механизмы аутентификации.",
    href: "/pentest",
  },
  {
    icon: <Smartphone className="h-6 w-6" />,
    title: "Пентест мобильных приложений",
    description: "Комплексный анализ безопасности мобильных приложений для iOS и Android платформ.",
    href: "/pentest",
  },
  {
    icon: <Network className="h-6 w-6" />,
    title: "Пентест сетевой инфраструктуры",
    description: "Моделирование атак на сеть выявляет и устраняет уязвимости в сетевых устройствах и системах.",
    href: "/pentest",
  },
  {
    icon: <Cloud className="h-6 w-6" />,
    title: "Пентест облачной инфраструктуры",
    description: "Специализированная проверка облачных сервисов и приложений. Защищаем ваши данные в облаке.",
    href: "/pentest",
  },
  {
    icon: <Database className="h-6 w-6" />,
    title: "Пентест IoT устройств",
    description: "Анализ IoT-систем выявляет слабые места в устройствах и сетях Интернета вещей.",
    href: "/pentest",
  },
  {
    icon: <Users2 className="h-6 w-6" />,
    title: "Красная команда (Red Team)",
    description: "Имитация реальных атак помогает обнаружить слабые места и проверить готовность персонала к угрозам.",
    href: "/red-team",
  },
  {
    icon: <Globe className="h-6 w-6" />,
    title: "Социальная инженерия",
    description: "Тестируем уровень осведомлённости сотрудников, выявляем уязвимости в поведении и процессах.",
    href: "/red-team",
  },
  {
    icon: <Scan className="h-6 w-6" />,
    title: "Сканирование уязвимостей",
    description: "Регулярные проверки выявляют новые уязвимости в режиме реального времени, позволяя оперативно реагировать.",
  },
  {
    icon: <Server className="h-6 w-6" />,
    title: "Аудит инфраструктуры",
    description: "Полная оценка защищённости вашей инфраструктуры с конкретными рекомендациями по улучшению.",
    href: "/audit",
  },
  {
    icon: <Shield className="h-6 w-6" />,
    title: "Соответствие ISO 27001",
    description: "Проверяем соответствие требованиям международного стандарта информационной безопасности.",
    href: "/audit",
  },
  {
    icon: <FileSearch className="h-6 w-6" />,
    title: "Соответствие PCI DSS",
    description: "Аудит на соответствие стандарту безопасности данных индустрии платёжных карт.",
    href: "/audit",
  },
];

const Services = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="pt-32 pb-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Услуги"
            title="Полный спектр услуг кибербезопасности"
            description="Мы предоставляем комплексные решения для защиты вашего бизнеса от современных киберугроз. От тестирования на проникновение до аудита соответствия стандартам."
          />
        </div>
      </section>

      {/* Services Grid */}
      <section className="pb-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <ServiceCard key={index} {...service} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection />
    </Layout>
  );
};

export default Services;
