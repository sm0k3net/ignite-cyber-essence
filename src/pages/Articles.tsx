import { ArrowRight, BookOpen, Clock3, Newspaper, Shield, Sparkles, Users2 } from "lucide-react";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import SectionHeading from "@/components/SectionHeading";
import ScrollReveal from "@/components/ScrollReveal";
import CTASection from "@/components/CTASection";
import { Button } from "@/components/ui/button";
import { articles } from "@/data/articles";

const featuredArticle = articles[0];
const otherArticles = articles.slice(1);

const Articles = () => {
  return (
    <Layout>
      <section className="pt-32 pb-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Статьи"
            title="Практические материалы по кибербезопасности"
            description="Пишем о пентесте, безопасной разработке, социальной инженерии и зрелых процессах ИБ без поверхностных советов. Каждый материал — это структурированный разбор с ключевыми выводами, чек-листом и практическими рекомендациями для бизнеса и инженерных команд."
          />

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {[
              {
                icon: Sparkles,
                title: "Структурированные разборы",
                text: "В каждой статье есть выводы, секции по теме, FAQ и прикладной чек-лист, который можно использовать в работе команды.",
              },
              {
                icon: Users2,
                title: "Для бизнеса и инженеров",
                text: "Материалы полезны CISO, CTO, product owners, архитекторам, AppSec и delivery-командам.",
              },
              {
                icon: Shield,
                title: "С фокусом на риск",
                text: "Разбираем не только классы уязвимостей, но и последствия эксплуатации, процессы и контрольные точки.",
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div key={item.title} className="rounded-[28px] border border-border/50 bg-card/70 p-5 shadow-card backdrop-blur-sm">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-foreground">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="pb-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="grid gap-6 lg:grid-cols-[minmax(0,1.45fr)_360px]">
              <div className="overflow-hidden rounded-[28px] border border-border/50 bg-card/80 shadow-card backdrop-blur-sm">
                <div className="grid lg:grid-cols-[1.15fr_minmax(0,1fr)]">
                  <div className="relative min-h-[280px] lg:min-h-full">
                    <img
                      src={featuredArticle.image.src}
                      alt={featuredArticle.image.alt}
                      className="absolute inset-0 h-full w-full object-cover"
                      loading="eager"
                    />
                    <div className="absolute inset-0 bg-gradient-to-tr from-background/80 via-background/30 to-transparent" />
                  </div>
                  <div className="p-6 sm:p-8">
                    <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                      <Newspaper className="h-3.5 w-3.5" />
                      Рекомендуем прочитать
                    </div>
                    <h2 className="mt-5 font-display text-2xl font-bold text-foreground sm:text-3xl">
                      {featuredArticle.title}
                    </h2>
                    <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                      {featuredArticle.excerpt}
                    </p>
                    <div className="mt-6 flex flex-wrap gap-3 text-sm text-muted-foreground">
                      <span className="inline-flex items-center gap-2 rounded-full bg-background/70 px-3 py-1.5">
                        <BookOpen className="h-4 w-4 text-primary" />
                        {featuredArticle.category}
                      </span>
                      <span className="inline-flex items-center gap-2 rounded-full bg-background/70 px-3 py-1.5">
                        <Clock3 className="h-4 w-4 text-primary" />
                        {featuredArticle.readTime}
                      </span>
                    </div>
                    <div className="mt-8">
                      <Button size="lg" className="gap-2" asChild>
                        <Link to={`/articles/${featuredArticle.slug}`}>
                          Читать статью
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      </Button>
                    </div>
                    <div className="mt-6 grid gap-2 sm:grid-cols-2">
                      {featuredArticle.keyTakeaways.slice(0, 4).map((takeaway) => (
                        <div key={takeaway} className="rounded-2xl border border-border/50 bg-background/60 px-4 py-3 text-sm leading-relaxed text-muted-foreground">
                          {takeaway}
                        </div>
                      ))}
                    </div>
                    <p className="mt-5 text-xs text-muted-foreground">
                      Изображение: 
                      <a href={featuredArticle.image.sourceUrl} target="_blank" rel="noreferrer" className="text-primary hover:underline">
                        {featuredArticle.image.sourceName}
                      </a>
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
                {[
                  {
                    icon: Shield,
                    title: "Только практика",
                    text: "Разбираем реальные сценарии эксплуатации, процессные ошибки и рабочие подходы к защите.",
                  },
                  {
                    icon: BookOpen,
                    title: "Для руководителей и инженеров",
                    text: "Материалы полезны CISO, CTO, security team, product owners и архитекторам.",
                  },
                  {
                    icon: Newspaper,
                    title: "Без канцелярита",
                    text: "Пишем по делу: с техническим контекстом, понятной логикой и прикладными выводами.",
                  },
                ].map((item) => {
                  const Icon = item.icon;

                  return (
                    <div key={item.title} className="rounded-3xl border border-border/50 bg-card/70 p-5 backdrop-blur-sm">
                      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="font-display text-lg font-semibold text-foreground">{item.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-16 bg-card/40">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-3">
            {otherArticles.map((article, index) => (
              <ScrollReveal key={article.slug} delay={index * 100}>
                <article className="overflow-hidden rounded-[28px] border border-border/50 bg-card/80 shadow-card backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-card-hover">
                  <div className="aspect-[16/10] overflow-hidden">
                    <img src={article.image.src} alt={article.image.alt} className="h-full w-full object-cover transition-transform duration-500 hover:scale-105" loading="lazy" />
                  </div>
                  <div className="p-6">
                    <div className="flex flex-wrap gap-2 text-xs text-muted-foreground">
                      <span className="rounded-full bg-primary/10 px-3 py-1 font-medium text-primary">{article.category}</span>
                      <span className="rounded-full bg-background px-3 py-1">{article.publishedAt}</span>
                      <span className="rounded-full bg-background px-3 py-1">{article.readTime}</span>
                    </div>
                    <h3 className="mt-4 font-display text-xl font-semibold text-foreground">{article.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{article.excerpt}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {article.audience.slice(0, 2).map((item) => (
                        <span key={item} className="rounded-full border border-border/50 bg-background/70 px-3 py-1 text-xs text-muted-foreground">
                          {item}
                        </span>
                      ))}
                    </div>
                    <div className="mt-6 flex items-center justify-between gap-3">
                      <Button variant="outline" className="gap-2" asChild>
                        <Link to={`/articles/${article.slug}`}>
                          Открыть
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      </Button>
                      <a href={article.image.sourceUrl} target="_blank" rel="noreferrer" className="text-xs text-muted-foreground hover:text-primary">
                        Фото: {article.image.sourceName}
                      </a>
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </Layout>
  );
};

export default Articles;
