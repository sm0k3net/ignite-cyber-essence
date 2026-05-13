import { ArrowRight, BadgeCheck, Briefcase, Building2, FileSearch, Handshake, LifeBuoy, ScanSearch, Search, ShieldCheck, Users2 } from "lucide-react";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import HeroSection from "@/components/HeroSection";
import ScrollReveal from "@/components/ScrollReveal";
import CTASection from "@/components/CTASection";
import { Button } from "@/components/ui/button";
import aboutBg from "@/assets/about-bg.jpg";

const partnershipModels = [
  {
    icon: <Handshake className="h-6 w-6" />,
    title: "Delivery-партнёрство",
    description:
      "Подключаемся как внешний offensive security-партнёр к вашим проектам, усиливая delivery-команду под конкретный scope, дедлайн и требования заказчика.",
  },
  {
    icon: <Building2 className="h-6 w-6" />,
    title: "White-label формат",
    description:
      "Работаем полностью под вашим брендом: аккуратная коммуникация, согласованный тон, NDA, адаптация отчётности и процесс доставки результата без потери качества.",
  },
  {
    icon: <Users2 className="h-6 w-6" />,
    title: "Встроенная экспертная команда",
    description:
      "Выделяем профильных специалистов под поток запросов: от отдельных security assessment до регулярного цикла проверок для ваших клиентов.",
  },
  {
    icon: <Briefcase className="h-6 w-6" />,
    title: "Referral + pre-sales support",
    description:
      "Помогаем на этапе пресейла: уточнение scope, участие в discovery, оценка рисков, помощь с формированием коммерческого предложения и технического подхода.",
  },
];

const services = [
  {
    icon: <ShieldCheck className="h-5 w-5" />,
    title: "Пентест",
    text: "Веб-приложения, API, мобильные клиенты, внешняя и внутренняя инфраструктура, targeted assessment и validation после исправлений.",
  },
  {
    icon: <ScanSearch className="h-5 w-5" />,
    title: "Сканирование уязвимостей",
    text: "Регулярные vulnerability assessment с понятной приоритизацией, hygiene-контролем и поддержкой remediation-процесса.",
  },
  {
    icon: <Users2 className="h-5 w-5" />,
    title: "Социальная инженерия",
    text: "Phishing, spear phishing, vishing и оценка организационных процессов, а не только отдельных действий сотрудников.",
  },
  {
    icon: <LifeBuoy className="h-5 w-5" />,
    title: "Форензика и incident support",
    text: "Техническая помощь в разборе инцидентов, первичный triage, анализ артефактов и подготовка материалов для дальнейшего расследования.",
  },
  {
    icon: <Search className="h-5 w-5" />,
    title: "OSINT",
    text: "Проверка внешнего цифрового следа, анализ публичной поверхности атаки, поиск данных и контекста для последующих security assessment.",
  },
];

const deliveryFlow = [
  "Совместно определяем формат партнёрства, роли, модель коммуникации и правила эскалации.",
  "Проводим discovery по scope: активы, среда, ограничения, отраслевой контекст, критерии качества и сроки.",
  "Собираем delivery-план: специалисты, окна работ, формат статусов, уровень вовлечения вашей команды и клиента.",
  "Выполняем проверку в согласованной модели: co-branded, white-label или полностью under-the-hood.",
  "Передаём понятный результат: отчёт, executive summary, повторную валидацию, материалы для клиента и поддержку follow-up вопросов.",
  "При регулярном формате выстраиваем repeatable delivery: единый шаблон, SLA, приоритеты и предсказуемый security throughput.",
];

const partnerTypes = [
  "IT-интеграторы и системные интеграторы, которым нужен сильный offensive security delivery без расширения внутреннего штата.",
  "Разработчики и digital-команды, которые хотят закрывать security scope для своих клиентов в понятной, контролируемой модели.",
  "Консалтинг, compliance и audit-практики, которым нужен технический партнёр для penetration testing, validation и форензики.",
  "MSSP, SOC и service-команды, которым важно быстро усиливать offensive security-направление под проектные и регулярные запросы.",
];

const operatingPrinciples = [
  "NDA, согласованный процесс коммуникации и аккуратная работа с клиентским контекстом.",
  "Отчётность под ваш бренд или co-branded формат без потери технической глубины.",
  "Понятное разграничение ролей: кто общается с клиентом, кто эскалирует риски и кто принимает решения по scope.",
  "Гибкость по модели участия: от invisible white-label delivery до совместных встреч и technical deep-dive с заказчиком.",
];

const Partnership = () => {
  return (
    <Layout>
      <HeroSection
        badge="Партнерство"
        title="Партнёрские модели для компаний, которым нужен сильный offensive security delivery"
        description="Помогаем закрывать клиентские запросы в кибербезопасности как delivery-партнёр или в white-label формате: аккуратно, структурированно и без потери качества исполнения."
        backgroundImage={aboutBg}
      >
        <ScrollReveal delay={0.15}>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button size="lg" asChild>
              <Link to="/contacts">
                Обсудить партнёрство
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link to="/pentest/questionnaire">Открыть опросник на пентест</Link>
            </Button>
          </div>
        </ScrollReveal>
      </HeroSection>

      <section className="py-24 bg-gradient-to-b from-background to-card/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-4">
            {partnershipModels.map((item, index) => (
              <ScrollReveal key={item.title} delay={index * 0.08}>
                <div className="h-full rounded-[28px] border border-border/50 bg-card/80 p-6 shadow-card backdrop-blur-sm">
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    {item.icon}
                  </div>
                  <h2 className="font-display text-xl font-semibold text-foreground">{item.title}</h2>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">{item.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-card/40">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 xl:grid-cols-[minmax(0,1.05fr)_420px]">
            <ScrollReveal>
              <div className="rounded-[32px] border border-primary/15 bg-card/80 p-8 shadow-card backdrop-blur-sm lg:p-10">
                <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                  <BadgeCheck className="h-3.5 w-3.5" />
                  White-label подход
                </div>
                <h2 className="mt-5 font-display text-3xl font-bold text-foreground sm:text-4xl">Работаем так, чтобы усиливать ваш бренд, а не конкурировать с ним</h2>
                <p className="mt-4 text-base leading-8 text-muted-foreground">
                  White-label формат подходит компаниям, которые уже ведут клиента, но хотят усилить offensive security delivery без найма отдельной команды. Мы можем оставаться полностью в фоне, работать как ваша внутренняя security-практика или участвовать в согласованной модели с вашим project manager и account owner.
                </p>
                <p className="mt-4 text-base leading-8 text-muted-foreground">
                  Такой формат особенно полезен, когда запрос уже продан, сроки сжаты, а клиент ожидает сильную экспертную глубину по пентесту, vulnerability scanning, социальной инженерии, форензике или OSINT. Мы помогаем удерживать качество delivery, не ломая вашу клиентскую коммуникацию и не создавая лишний операционный шум.
                </p>
                <div className="mt-8 grid gap-3 sm:grid-cols-2">
                  {operatingPrinciples.map((item) => (
                    <div key={item} className="rounded-2xl border border-border/50 bg-background/60 px-4 py-4 text-sm leading-7 text-muted-foreground">
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.12}>
              <div className="rounded-[32px] border border-border/50 bg-card/80 p-8 shadow-card backdrop-blur-sm">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">Что получает партнёр</p>
                <div className="mt-6 space-y-4">
                  {[
                    "Предсказуемый offensive security delivery без расширения штатной команды.",
                    "Поддержку на пресейле, discovery и уточнении scope до начала работ.",
                    "Структурированные результаты: технический отчёт, executive summary, рекомендации и re-test.",
                    "Гибкость по модели присутствия: invisible delivery, co-branded формат или совместные встречи.",
                  ].map((item) => (
                    <div key={item} className="flex gap-3 rounded-2xl border border-border/50 bg-background/60 px-4 py-4 text-sm leading-7 text-muted-foreground">
                      <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-primary" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-b from-background to-card/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">Направления</p>
              <h2 className="mt-4 font-display text-3xl font-bold text-foreground sm:text-4xl">Какие запросы можем закрывать в партнёрской модели</h2>
              <p className="mt-4 text-base leading-8 text-muted-foreground">
                Подключаемся точечно под отдельный проект или строим repeatable delivery под поток запросов вашей компании.
              </p>
            </div>
          </ScrollReveal>

          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-5">
            {services.map((service, index) => (
              <ScrollReveal key={service.title} delay={index * 0.08}>
                <div className="h-full rounded-[28px] border border-border/50 bg-card/80 p-6 shadow-card backdrop-blur-sm">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    {service.icon}
                  </div>
                  <h3 className="font-display text-lg font-semibold text-foreground">{service.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">{service.text}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-card/40">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 xl:grid-cols-[360px_minmax(0,1fr)]">
            <ScrollReveal>
              <div className="rounded-[32px] border border-border/50 bg-card/80 p-8 shadow-card backdrop-blur-sm">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">Подходит для</p>
                <h2 className="mt-4 font-display text-3xl font-bold text-foreground">Кому обычно нужен такой формат</h2>
                <div className="mt-6 space-y-4">
                  {partnerTypes.map((item) => (
                    <div key={item} className="rounded-2xl border border-border/50 bg-background/60 px-4 py-4 text-sm leading-7 text-muted-foreground">
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.12}>
              <div className="rounded-[32px] border border-primary/15 bg-card/80 p-8 shadow-card backdrop-blur-sm lg:p-10">
                <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                  <FileSearch className="h-3.5 w-3.5" />
                  Delivery workflow
                </div>
                <h2 className="mt-5 font-display text-3xl font-bold text-foreground sm:text-4xl">Как строим партнёрскую delivery-модель</h2>
                <div className="mt-8 grid gap-4 md:grid-cols-2">
                  {deliveryFlow.map((item, index) => (
                    <div key={item} className="rounded-[24px] border border-border/50 bg-background/60 p-5">
                      <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary/10 text-sm font-semibold text-primary">
                        {index + 1}
                      </div>
                      <p className="mt-4 text-sm leading-7 text-muted-foreground">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className="pb-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="mx-auto max-w-4xl rounded-[32px] border border-primary/15 bg-gradient-to-br from-primary/10 via-card/90 to-accent/10 p-8 text-center shadow-card backdrop-blur-sm sm:p-10">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">Следующий шаг</p>
              <h2 className="mt-4 font-display text-3xl font-bold text-foreground sm:text-4xl">Если у вас есть клиентский запрос — можно быстро перейти к совместному scoping</h2>
              <p className="mt-4 text-base leading-8 text-muted-foreground">
                Подскажем подходящую модель партнёрства, уточним scope, согласуем white-label или co-branded delivery и предложим реалистичный план работ под ваш процесс и сроки.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Button size="lg" asChild>
                  <Link to="/contacts">
                    Связаться по партнёрству
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link to="/services">Посмотреть все услуги</Link>
                </Button>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <CTASection />
    </Layout>
  );
};

export default Partnership;
