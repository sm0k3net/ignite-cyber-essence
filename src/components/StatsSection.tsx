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
    <section className="py-20 bg-card/50 backdrop-blur-sm border-y border-border/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {stats.map((stat, index) => (
            <ScrollReveal key={index} animation="fade-up" delay={index * 100}>
              <div className="text-center group">
                <div className="inline-flex p-3 rounded-xl bg-primary/10 text-primary mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                  {stat.icon}
                </div>
                <div className="font-display text-3xl lg:text-4xl font-bold text-foreground mb-2">
                  {stat.value}
                </div>
                <div className="text-muted-foreground text-sm">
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
