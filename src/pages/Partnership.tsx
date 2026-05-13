import { ArrowRight, BadgeCheck, Briefcase, Building2, CheckCircle2, ChevronRight, FileSearch, Handshake, LifeBuoy, ScanSearch, Search, ShieldCheck, Users2 } from "lucide-react";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import HeroSection from "@/components/HeroSection";
import ScrollReveal from "@/components/ScrollReveal";
import CTASection from "@/components/CTASection";
import { Button } from "@/components/ui/button";
import aboutBg from "@/assets/about-bg.jpg";

const partnershipModels = [
  {
    num: "01",
    icon: <Handshake className="h-6 w-6" />,
    title: "Партнёрство по реализации проектов",
    description:
      "Подключаемся как внешний партнёр по offensive security и усиливаем команду реализации под конкретный объём работ, дедлайн и требования заказчика.",
    accent: "from-blue-500/20 to-blue-600/5",
    border: "border-blue-500/30",
  },
  {
    num: "02",
    icon: <Building2 className="h-6 w-6" />,
    title: "Работа под вашим брендом",
    description:
      "Работаем полностью под вашим брендом: аккуратная коммуникация, согласованный тон, NDA, адаптация отчётности и процесс доставки результата без потери качества.",
    accent: "from-violet-500/20 to-violet-600/5",
    border: "border-violet-500/30",
  },
  {
    num: "03",
    icon: <Users2 className="h-6 w-6" />,
    title: "Встроенная экспертная команда",
    description:
      "Выделяем профильных специалистов под поток запросов: от отдельных оценок защищённости до регулярного цикла проверок для ваших клиентов.",
    accent: "from-cyan-500/20 to-cyan-600/5",
    border: "border-cyan-500/30",
  },
  {
    num: "04",
    icon: <Briefcase className="h-6 w-6" />,
    title: "Поддержка рекомендаций и пресейла",
    description:
      "Помогаем на этапе пресейла: уточняем объём работ, участвуем в discovery, оцениваем риски и помогаем сформировать коммерческое предложение.",
    accent: "from-emerald-500/20 to-emerald-600/5",
    border: "border-emerald-500/30",
  },
];

const services = [
  {
    icon: <ShieldCheck className="h-5 w-5" />,
    title: "Пентест",
    text: "Веб, API, мобильные клиенты, внешняя и внутренняя инфраструктура, целевая оценка и повторная проверка после исправлений.",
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
    text: "Техническая помощь в разборе инцидентов, первичный triage, анализ артефактов и подготовка материалов для расследования.",
  },
  {
    icon: <Search className="h-5 w-5" />,
    title: "OSINT",
    text: "Анализ внешнего цифрового следа, публичной поверхности атаки и контекста для последующих security assessment.",
  },
];

const deliveryFlow = [
  {
    title: "Согласование модели",
    text: "Определяем формат партнёрства, роли, модель коммуникации и правила эскалации.",
  },
  {
    title: "Уточнение объёма работ",
    text: "Активы, среда, ограничения, отраслевой контекст, критерии качества и сроки.",
  },
  {
    title: "Формирование плана",
    text: "Специалисты, окна работ, формат статусов и уровень вовлечения вашей команды и клиента.",
  },
  {
    title: "Выполнение проверки",
    text: "Совместный формат, работа под вашим брендом или полностью в фоновом режиме.",
  },
  {
    title: "Передача результата",
    text: "Отчёт, управленческое резюме, повторная валидация, материалы для клиента и поддержка follow-up вопросов.",
  },
  {
    title: "Повторяемый процесс",
    text: "При регулярном формате выстраиваем единый шаблон, SLA, приоритеты и предсказуемую скорость поставки.",
  },
];

const partnerTypes = [
  { icon: <ChevronRight className="h-4 w-4 shrink-0 text-primary" />, text: "IT-интеграторы и системные интеграторы, которым нужен сильный offensive security delivery без расширения внутреннего штата." },
  { icon: <ChevronRight className="h-4 w-4 shrink-0 text-primary" />, text: "Разработчики и digital-команды, которые хотят закрывать задачи по безопасности для своих клиентов в понятной, контролируемой модели." },
  { icon: <ChevronRight className="h-4 w-4 shrink-0 text-primary" />, text: "Консалтинг, compliance и audit-практики, которым нужен технический партнёр для тестирования на проникновение и форензики." },
  { icon: <ChevronRight className="h-4 w-4 shrink-0 text-primary" />, text: "MSSP, SOC и сервисные команды, которым важно усиливать offensive security-направление под проектные и регулярные запросы." },
];

const operatingPrinciples = [
  "NDA, согласованный процесс коммуникации и аккуратная работа с клиентским контекстом.",
  "Отчётность под ваш бренд или в совместном формате без потери технической глубины.",
  "Понятное разграничение ролей: кто общается с клиентом, кто эскалирует риски и кто принимает решения по объёму работ.",
  "Гибкость по модели участия: от полностью фоновой работы под вашим брендом до совместных встреч с заказчиком.",
];

const partnerBenefits = [
  "Предсказуемое выполнение проектов без расширения штатной offensive security-команды.",
  "Поддержка на этапах пресейла, определения объёма работ и согласования модели взаимодействия.",
  "Результаты в удобном формате: технический отчёт, управленческое резюме, рекомендации и повторная проверка.",
  "Гибкость по модели присутствия: полностью под вашим брендом, совместный формат или общие встречи с клиентом.",
];

const Partnership = () => {
  return (
    <Layout>
      <HeroSection
        badge="Партнерство"
        title="Партнёрские модели для компаний, которым нужен сильный delivery в кибербезопасности"
        description="Помогаем закрывать клиентские запросы в кибербезопасности как партнёр по реализации проектов или в формате работы под вашим брендом: аккуратно, структурированно и без потери качества исполнения."
        backgroundImage={aboutBg}
      >
        <ScrollReveal delay={0.15}>
          <div className="mt-8 flex flex-wrap justify-center gap-2 sm:mt-10">
            {[
              "Работа под вашим брендом",
              "Поддержка discovery и пресейла",
              "Подключение под дедлайн",
            ].map((item) => (
              <span key={item} className="rounded-full border border-primary/20 bg-background/65 px-3 py-1.5 text-xs font-medium text-foreground/85 backdrop-blur-sm sm:text-sm">
                {item}
              </span>
            ))}
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <div className="mt-8 flex w-full flex-col items-center justify-center gap-4 sm:mt-10 sm:flex-row">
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

      {/* ── Partnership models ───────────────────────────────────────── */}
      <section className="bg-gradient-to-b from-background to-card/30 py-16 sm:py-20 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="mx-auto mb-12 max-w-2xl text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">Модели сотрудничества</p>
              <h2 className="mt-4 font-display text-3xl font-bold text-foreground sm:text-4xl">
                Подстраиваем модель работы под ваш процесс
              </h2>
              <p className="mt-4 text-base leading-8 text-muted-foreground">
                От разового проекта до регулярного партнёрства — подключаемся там, где это нужно.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {partnershipModels.map((item, index) => (
              <ScrollReveal key={item.title} delay={index * 0.07}>
                <div className={`group relative h-full overflow-hidden rounded-[28px] border bg-gradient-to-br ${item.accent} ${item.border} p-6 transition-shadow duration-300 hover:shadow-[0_8px_32px_hsl(var(--primary)/0.12)]`}>
                  {/* Number badge */}
                  <div className="mb-5 flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-background/60 text-primary backdrop-blur-sm">
                      {item.icon}
                    </div>
                    <span className="font-display text-3xl font-bold text-foreground/10 select-none">{item.num}</span>
                  </div>
                  <h3 className="font-display text-lg font-semibold leading-snug text-foreground">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">{item.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── White-label deep dive ────────────────────────────────────── */}
      <section className="bg-card/40 py-16 sm:py-20 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 xl:grid-cols-[minmax(0,1.1fr)_400px]">
            <ScrollReveal>
              <div className="rounded-[32px] border border-primary/15 bg-card/80 p-6 shadow-card backdrop-blur-sm sm:p-8 lg:p-10">
                <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                  <BadgeCheck className="h-3.5 w-3.5" />
                  Работа под вашим брендом
                </div>
                <h2 className="mt-5 font-display text-2xl font-bold text-foreground sm:text-3xl lg:text-4xl">
                  Усиливаем ваш бренд — а не конкурируем с ним
                </h2>
                <p className="mt-4 text-base leading-8 text-muted-foreground">
                  Такой формат подходит компаниям, которые уже ведут клиента, но хотят усилить delivery в offensive security без найма отдельной команды. Мы можем оставаться полностью в фоне, работать как ваша внутренняя security-практика или участвовать в согласованной модели вместе с вашим project manager.
                </p>
                <p className="mt-4 text-base leading-8 text-muted-foreground">
                  Особенно полезно, когда запрос уже продан, сроки сжаты, а клиент ожидает сильную экспертную глубину по пентесту, сканированию, социальной инженерии или форензике.
                </p>
                {/* Principle pills */}
                <div className="mt-8 space-y-3">
                  {operatingPrinciples.map((principle, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary/70" />
                      <p className="text-sm leading-7 text-muted-foreground">{principle}</p>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.12}>
              <div className="flex h-full flex-col gap-6 rounded-[32px] border border-border/50 bg-card/80 p-6 shadow-card backdrop-blur-sm sm:p-8">
                {/* Scenarios */}
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">Когда нас подключают</p>
                  <ul className="mt-5 space-y-3">
                    {[
                      "Есть запрос на пентест, но внутренней offensive security-команды недостаточно.",
                      "Нужно закрыть проект под вашим брендом, сохранив единый клиентский опыт.",
                      "Важно быстро сформировать технический подход до старта проекта.",
                      "Нужен повторяемый процесс поставки услуг для потока клиентских запросов.",
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm leading-7 text-muted-foreground">
                        <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/60" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="h-px w-full bg-border/50" />

                {/* Benefits */}
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">Что получает партнёр</p>
                  <ul className="mt-5 space-y-3">
                    {partnerBenefits.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm leading-7 text-muted-foreground">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary/70" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ── Services we cover ───────────────────────────────────────── */}
      <section className="py-16 sm:py-20 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">Направления</p>
              <h2 className="mt-4 font-display text-3xl font-bold text-foreground sm:text-4xl">
                Какие запросы закрываем в партнёрской модели
              </h2>
              <p className="mt-4 text-base leading-8 text-muted-foreground">
                Подключаемся точечно под отдельный проект или строим повторяемую модель под поток запросов вашей компании.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <div className="mt-12 overflow-hidden rounded-[32px] border border-border/50 bg-card/70">
              {services.map((service, index) => (
                <div
                  key={service.title}
                  className={`flex items-start gap-5 p-6 sm:gap-6 sm:p-8 ${index < services.length - 1 ? "border-b border-border/50" : ""}`}
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    {service.icon}
                  </div>
                  <div>
                    <h3 className="font-display text-base font-semibold text-foreground sm:text-lg">{service.title}</h3>
                    <p className="mt-1.5 text-sm leading-7 text-muted-foreground">{service.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ── Delivery workflow + Who it's for ────────────────────────── */}
      <section className="bg-card/40 py-16 sm:py-20 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 xl:grid-cols-[380px_minmax(0,1fr)]">
            {/* Who it's for */}
            <ScrollReveal>
              <div className="flex h-full flex-col rounded-[32px] border border-border/50 bg-card/80 p-6 shadow-card backdrop-blur-sm sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">Подходит для</p>
                <h2 className="mt-4 font-display text-2xl font-bold text-foreground sm:text-3xl">Кому обычно нужен такой формат</h2>
                <ul className="mt-7 grow space-y-4">
                  {partnerTypes.map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      {item.icon}
                      <p className="text-sm leading-7 text-muted-foreground">{item.text}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>

            {/* Delivery workflow */}
            <ScrollReveal delay={0.1}>
              <div className="rounded-[32px] border border-primary/15 bg-card/80 p-6 shadow-card backdrop-blur-sm sm:p-8 lg:p-10">
                <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                  <FileSearch className="h-3.5 w-3.5" />
                  Схема взаимодействия
                </div>
                <h2 className="mt-5 font-display text-2xl font-bold text-foreground sm:text-3xl">
                  Как строим партнёрскую модель работы
                </h2>

                {/* Vertical timeline */}
                <ol className="mt-8 space-y-0">
                  {deliveryFlow.map((step, index) => (
                    <li key={step.title} className="relative flex gap-5">
                      {/* Timeline line */}
                      {index < deliveryFlow.length - 1 && (
                        <div className="absolute left-5 top-12 h-[calc(100%-12px)] w-px bg-border/60" />
                      )}
                      {/* Step number */}
                      <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-primary/30 bg-primary/10 text-sm font-bold text-primary">
                        {index + 1}
                      </div>
                      {/* Content */}
                      <div className={`pb-7 ${index === deliveryFlow.length - 1 ? "pb-0" : ""}`}>
                        <p className="font-display text-base font-semibold text-foreground">{step.title}</p>
                        <p className="mt-1.5 text-sm leading-7 text-muted-foreground">{step.text}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ── Final CTA ────────────────────────────────────────────────── */}
      <section className="pb-16 sm:pb-20 lg:pb-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="mx-auto max-w-4xl rounded-[32px] border border-primary/15 bg-gradient-to-br from-primary/10 via-card/90 to-accent/10 p-6 text-center shadow-card backdrop-blur-sm sm:p-8 lg:p-12">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">Следующий шаг</p>
              <h2 className="mt-4 font-display text-2xl font-bold text-foreground sm:text-3xl lg:text-4xl">
                Есть клиентский запрос? Можно быстро перейти к совместному определению объёма работ
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-muted-foreground">
                Подскажем подходящую модель партнёрства, согласуем формат работы под вашим брендом или совместную модель и предложим реалистичный план под ваш процесс и сроки.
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
    title: "Партнёрство по реализации проектов",
    description:
      "Подключаемся как внешний партнёр по offensive security и усиливаем команду реализации под конкретный объём работ, дедлайн и требования заказчика.",
  },
  {
    icon: <Building2 className="h-6 w-6" />,
    title: "Работа под вашим брендом",
    description:
      "Работаем полностью под вашим брендом: аккуратная коммуникация, согласованный тон, NDA, адаптация отчётности и процесс доставки результата без потери качества.",
  },
  {
    icon: <Users2 className="h-6 w-6" />,
    title: "Встроенная экспертная команда",
    description:
      "Выделяем профильных специалистов под поток запросов: от отдельных оценок защищённости до регулярного цикла проверок для ваших клиентов.",
  },
  {
    icon: <Briefcase className="h-6 w-6" />,
    title: "Поддержка рекомендаций и пресейла",
    description:
      "Помогаем на этапе пресейла: уточняем объём работ, участвуем в discovery, оцениваем риски и помогаем сформировать коммерческое предложение.",
  },
];

const partnershipScenarios = [
  "У клиента уже есть запрос на пентест или оценку защищённости, но внутренней offensive security-команды недостаточно.",
  "Нужно закрыть проект под вашим брендом, сохранив единый клиентский опыт и ваш бренд в центре коммуникации.",
  "Требуется быстро подключиться к уточнению объёма работ и формированию технического подхода до старта проекта.",
  "Нужен повторяемый процесс поставки услуг безопасности для потока клиентских запросов, а не разовая помощь.",
];

const partnerBenefits = [
  "Предсказуемое выполнение проектов без расширения штатной offensive security-команды.",
  "Поддержка на этапах пресейла, определения объёма работ и согласования модели взаимодействия.",
  "Результаты в удобном формате: технический отчёт, управленческое резюме, рекомендации и повторная проверка.",
  "Гибкость по модели присутствия: полностью под вашим брендом, совместный формат или общие встречи с клиентом.",
];

const services = [
  {
    icon: <ShieldCheck className="h-5 w-5" />,
    title: "Пентест",
    text: "Веб-приложения, API, мобильные клиенты, внешняя и внутренняя инфраструктура, целевая оценка и повторная проверка после исправлений.",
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
  "Проводим уточнение объёма работ: активы, среда, ограничения, отраслевой контекст, критерии качества и сроки.",
  "Собираем план реализации: специалисты, окна работ, формат статусов и уровень вовлечения вашей команды и клиента.",
  "Выполняем проверку в согласованной модели: совместный формат, работа под вашим брендом или полностью в фоновом режиме.",
  "Передаём понятный результат: отчёт, управленческое резюме, повторную валидацию, материалы для клиента и поддержку follow-up вопросов.",
  "При регулярном формате выстраиваем повторяемый процесс: единый шаблон, SLA, приоритеты и предсказуемую скорость поставки услуг.",
];

const partnerTypes = [
  "IT-интеграторы и системные интеграторы, которым нужен сильный offensive security delivery без расширения внутреннего штата.",
  "Разработчики и digital-команды, которые хотят закрывать задачи по безопасности для своих клиентов в понятной, контролируемой модели.",
  "Консалтинг, compliance и audit-практики, которым нужен технический партнёр для penetration testing, validation и форензики.",
  "MSSP, SOC и сервисные команды, которым важно быстро усиливать offensive security-направление под проектные и регулярные запросы.",
];

const operatingPrinciples = [
  "NDA, согласованный процесс коммуникации и аккуратная работа с клиентским контекстом.",
  "Отчётность под ваш бренд или в совместном формате без потери технической глубины.",
  "Понятное разграничение ролей: кто общается с клиентом, кто эскалирует риски и кто принимает решения по объёму работ.",
  "Гибкость по модели участия: от полностью фоновой работы под вашим брендом до совместных встреч и технических разборов с заказчиком.",
];

const Partnership = () => {
  return (
    <Layout>
      <HeroSection
        badge="Партнерство"
        title="Партнёрские модели для компаний, которым нужен сильный delivery в кибербезопасности"
        description="Помогаем закрывать клиентские запросы в кибербезопасности как партнёр по реализации проектов или в формате работы под вашим брендом: аккуратно, структурированно и без потери качества исполнения."
        backgroundImage={aboutBg}
      >
        <ScrollReveal delay={0.15}>
          <div className="mt-8 flex flex-wrap justify-center gap-2 sm:mt-10">
            {[
              "Работа под вашим брендом и в совместном формате",
              "Поддержка discovery и определения объёма работ",
              "Подключение под дедлайн и поток запросов",
            ].map((item) => (
              <span key={item} className="rounded-full border border-primary/20 bg-background/65 px-3 py-1.5 text-xs font-medium text-foreground/85 backdrop-blur-sm sm:text-sm">
                {item}
              </span>
            ))}
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <div className="mt-8 flex w-full flex-col items-center justify-center gap-4 sm:mt-10 sm:flex-row">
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

      <section className="bg-gradient-to-b from-background to-card/30 py-16 sm:py-20 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-12">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">Модели сотрудничества</p>
              <h2 className="mt-4 font-display text-3xl font-bold text-foreground sm:text-4xl">Подстраиваем модель работы под ваш процесс и клиента</h2>
              <p className="mt-4 text-base leading-8 text-muted-foreground">
                Можно подключиться к отдельному проекту, регулярному потоку запросов или к этапу пресейла, где важно быстро и точно определить объём работ.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-4">
            {partnershipModels.map((item, index) => (
              <ScrollReveal key={item.title} delay={index * 0.08}>
                <div className="h-full rounded-[28px] border border-border/50 bg-card/80 p-5 shadow-card backdrop-blur-sm sm:p-6">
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

      <section className="bg-card/40 py-16 sm:py-20 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 xl:grid-cols-[minmax(0,1.05fr)_420px]">
            <ScrollReveal>
              <div className="rounded-[32px] border border-primary/15 bg-card/80 p-6 shadow-card backdrop-blur-sm sm:p-8 lg:p-10">
                <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                  <BadgeCheck className="h-3.5 w-3.5" />
                  Работа под вашим брендом
                </div>
                <h2 className="mt-5 font-display text-3xl font-bold text-foreground sm:text-4xl">Работаем так, чтобы усиливать ваш бренд, а не конкурировать с ним</h2>
                <p className="mt-4 text-base leading-8 text-muted-foreground">
                  Формат работы под вашим брендом подходит компаниям, которые уже ведут клиента, но хотят усилить delivery в offensive security без найма отдельной команды. Мы можем оставаться полностью в фоне, работать как ваша внутренняя security-практика или участвовать в согласованной модели вместе с вашим project manager и account owner.
                </p>
                <p className="mt-4 text-base leading-8 text-muted-foreground">
                  Такой формат особенно полезен, когда запрос уже продан, сроки сжаты, а клиент ожидает сильную экспертную глубину по пентесту, сканированию уязвимостей, социальной инженерии, форензике или OSINT. Мы помогаем удерживать качество реализации, не ломая вашу клиентскую коммуникацию и не создавая лишний операционный шум.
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
              <div className="space-y-6 rounded-[32px] border border-border/50 bg-card/80 p-6 shadow-card backdrop-blur-sm sm:p-8">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">Когда нас подключают</p>
                  <div className="mt-5 space-y-3">
                    {partnershipScenarios.map((item) => (
                      <div key={item} className="rounded-2xl border border-border/50 bg-background/60 px-4 py-4 text-sm leading-7 text-muted-foreground">
                        {item}
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">Что получает партнёр</p>
                <div className="mt-6 space-y-4">
                    {partnerBenefits.map((item) => (
                      <div key={item} className="flex gap-3 rounded-2xl border border-border/50 bg-background/60 px-4 py-4 text-sm leading-7 text-muted-foreground">
                        <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-primary" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-b from-background to-card/30 py-16 sm:py-20 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">Направления</p>
              <h2 className="mt-4 font-display text-3xl font-bold text-foreground sm:text-4xl">Какие запросы можем закрывать в партнёрской модели</h2>
              <p className="mt-4 text-base leading-8 text-muted-foreground">
                Подключаемся точечно под отдельный проект или строим повторяемую модель реализации под поток запросов вашей компании.
              </p>
            </div>
          </ScrollReveal>

          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-5">
            {services.map((service, index) => (
              <ScrollReveal key={service.title} delay={index * 0.08}>
                <div className="h-full rounded-[28px] border border-border/50 bg-card/80 p-5 shadow-card backdrop-blur-sm sm:p-6">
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

      <section className="bg-card/40 py-16 sm:py-20 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 xl:grid-cols-[360px_minmax(0,1fr)]">
            <ScrollReveal>
              <div className="rounded-[32px] border border-border/50 bg-card/80 p-6 shadow-card backdrop-blur-sm sm:p-8">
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
              <div className="rounded-[32px] border border-primary/15 bg-card/80 p-6 shadow-card backdrop-blur-sm sm:p-8 lg:p-10">
                <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                  <FileSearch className="h-3.5 w-3.5" />
                  Схема взаимодействия
                </div>
                <h2 className="mt-5 font-display text-3xl font-bold text-foreground sm:text-4xl">Как строим партнёрскую модель работы</h2>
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

      <section className="pb-16 sm:pb-20 lg:pb-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="mx-auto max-w-4xl rounded-[32px] border border-primary/15 bg-gradient-to-br from-primary/10 via-card/90 to-accent/10 p-6 text-center shadow-card backdrop-blur-sm sm:p-8 lg:p-10">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">Следующий шаг</p>
              <h2 className="mt-4 font-display text-3xl font-bold text-foreground sm:text-4xl">Если у вас уже есть клиентский запрос — можно быстро перейти к совместному определению объёма работ</h2>
              <p className="mt-4 text-base leading-8 text-muted-foreground">
                Подскажем подходящую модель партнёрства, уточним объём работ, согласуем формат работы под вашим брендом или совместную модель и предложим реалистичный план под ваш процесс и сроки.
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
