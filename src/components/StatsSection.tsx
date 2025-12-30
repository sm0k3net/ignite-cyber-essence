import { Shield, Users, Award, CheckCircle } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const stats = [
  {
    icon: <Shield className="h-6 w-6" />,
    value: "150+",
    label: "Успешных проектов",
  },
  {
    icon: <Users className="h-6 w-6" />,
    value: "50+",
    label: "Корпоративных клиентов",
  },
  {
    icon: <Award className="h-6 w-6" />,
    value: "CEH, CISSP",
    label: "Сертификаты команды",
  },
  {
    icon: <CheckCircle className="h-6 w-6" />,
    value: "100%",
    label: "Гарантия качества",
  },
];

const StatsSection = () => {
  return (
    <section className="py-16 lg:py-24 bg-card/60 backdrop-blur-sm border-y border-border/30 relative overflow-hidden">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-accent/10 rounded-full blur-3xl" />
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {stats.map((stat, index) => (
            <ScrollReveal key={index} animation="fade-up" delay={index * 100}>
              <div className="text-center group p-6 lg:p-8 rounded-2xl bg-background/50 border border-border/30 hover:border-primary/30 transition-all duration-300 hover:shadow-card">
                <div className="inline-flex p-3 lg:p-4 rounded-xl bg-primary/10 text-primary mb-4 lg:mb-5 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300 group-hover:scale-110 group-hover:shadow-glow">
                  {stat.icon}
                </div>
                <div className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-2 tracking-tight">
                  {stat.value}
                </div>
                <div className="text-muted-foreground text-xs sm:text-sm font-medium">
                  {stat.label}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
