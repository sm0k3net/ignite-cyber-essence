import { ArrowLeft, ArrowRight, BookOpen, CalendarDays, Clock3 } from "lucide-react";
import { Link, Navigate, useParams } from "react-router-dom";
import Layout from "@/components/Layout";
import ScrollReveal from "@/components/ScrollReveal";
import CTASection from "@/components/CTASection";
import { Button } from "@/components/ui/button";
import { articles, getArticleBySlug } from "@/data/articles";

const ArticleDetail = () => {
  const { slug } = useParams();

  if (!slug) {
    return <Navigate to="/articles" replace />;
  }

  const article = getArticleBySlug(slug);

  if (!article) {
    return <Navigate to="/articles" replace />;
  }

  const related = articles.filter((item) => item.slug !== article.slug).slice(0, 2);

  return (
    <Layout>
      <article className="pt-28 pb-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="mx-auto max-w-5xl">
              <Button variant="ghost" className="mb-6 gap-2 pl-0 text-muted-foreground hover:text-foreground" asChild>
                <Link to="/articles">
                  <ArrowLeft className="h-4 w-4" />
                  Все статьи
                </Link>
              </Button>

              <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
                <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1.5 font-medium text-primary">
                  <BookOpen className="h-4 w-4" />
                  {article.category}
                </span>
                <span className="inline-flex items-center gap-2 rounded-full bg-card px-3 py-1.5">
                  <CalendarDays className="h-4 w-4 text-primary" />
                  {article.publishedAt}
                </span>
                <span className="inline-flex items-center gap-2 rounded-full bg-card px-3 py-1.5">
                  <Clock3 className="h-4 w-4 text-primary" />
                  {article.readTime}
                </span>
              </div>

              <h1 className="mt-6 font-display text-4xl font-bold leading-tight text-foreground sm:text-5xl">
                {article.title}
              </h1>
              <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground">
                {article.excerpt}
              </p>
            </div>
          </ScrollReveal>
        </div>
      </article>

      <section className="pb-14">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="mx-auto max-w-5xl overflow-hidden rounded-[32px] border border-border/50 bg-card/70 shadow-card backdrop-blur-sm">
              <div className="aspect-[16/8] overflow-hidden">
                <img src={article.image.src} alt={article.image.alt} className="h-full w-full object-cover" loading="eager" />
              </div>
              <div className="border-t border-border/50 bg-background/40 px-6 py-4 text-sm text-muted-foreground sm:px-8">
                Изображение: <a href={article.image.authorUrl} target="_blank" rel="noreferrer" className="text-primary hover:underline">{article.image.author}</a>, 
                <a href={article.image.sourceUrl} target="_blank" rel="noreferrer" className="ml-1 text-primary hover:underline">{article.image.sourceName}</a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="pb-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-[minmax(0,1fr)_260px]">
            <ScrollReveal>
              <div className="rounded-[32px] border border-border/50 bg-card/70 p-6 shadow-card backdrop-blur-sm sm:p-8 lg:p-10">
                <div className="prose prose-invert max-w-none">
                  {article.sections.map((section, index) => (
                    <section key={`${article.slug}-${index}`} className={index > 0 ? "mt-10" : ""}>
                      {section.title && (
                        <h2 className="font-display text-2xl font-semibold text-foreground sm:text-3xl">{section.title}</h2>
                      )}
                      {section.paragraphs?.map((paragraph) => (
                        <p key={paragraph.slice(0, 40)} className="mt-4 text-base leading-8 text-muted-foreground">
                          {paragraph}
                        </p>
                      ))}
                      {section.bullets && (
                        <ul className="mt-5 space-y-3">
                          {section.bullets.map((bullet) => (
                            <li key={bullet.slice(0, 40)} className="flex gap-3 text-base leading-7 text-muted-foreground">
                              <span className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-primary" />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </section>
                  ))}
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={100}>
              <aside className="h-fit rounded-[28px] border border-border/50 bg-card/70 p-5 shadow-card backdrop-blur-sm lg:sticky lg:top-28">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">В этой статье</p>
                <div className="mt-4 space-y-3">
                  {article.sections
                    .filter((section) => section.title)
                    .map((section) => (
                      <div key={section.title} className="rounded-2xl border border-border/50 bg-background/60 px-4 py-3 text-sm leading-relaxed text-muted-foreground">
                        {section.title}
                      </div>
                    ))}
                </div>
              </aside>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className="pb-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-5xl">
            <ScrollReveal>
              <div className="mb-8 flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">Ещё материалы</p>
                  <h2 className="mt-2 font-display text-3xl font-bold text-foreground">Связанные статьи</h2>
                </div>
                <Button variant="outline" asChild>
                  <Link to="/articles">Все статьи</Link>
                </Button>
              </div>
            </ScrollReveal>

            <div className="grid gap-6 md:grid-cols-2">
              {related.map((item, index) => (
                <ScrollReveal key={item.slug} delay={index * 100}>
                  <article className="overflow-hidden rounded-[28px] border border-border/50 bg-card/70 shadow-card backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/30">
                    <div className="aspect-[16/10] overflow-hidden">
                      <img src={item.image.src} alt={item.image.alt} className="h-full w-full object-cover" loading="lazy" />
                    </div>
                    <div className="p-6">
                      <div className="flex flex-wrap gap-2 text-xs text-muted-foreground">
                        <span className="rounded-full bg-primary/10 px-3 py-1 font-medium text-primary">{item.category}</span>
                        <span className="rounded-full bg-background px-3 py-1">{item.readTime}</span>
                      </div>
                      <h3 className="mt-4 font-display text-xl font-semibold text-foreground">{item.title}</h3>
                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.excerpt}</p>
                      <Button variant="ghost" className="mt-5 gap-2 px-0 text-primary" asChild>
                        <Link to={`/articles/${item.slug}`}>
                          Читать дальше
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      </Button>
                    </div>
                  </article>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </Layout>
  );
};

export default ArticleDetail;
