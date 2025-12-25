import { ArrowRight, Shield, Target, Users2, Scan, FileSearch, Server } from "lucide-react";
import { Link } from "react-router-dom";

interface ServicesHeroContentProps {
  className?: string;
}

const ServicesHeroContent = ({ className }: ServicesHeroContentProps) => {
  const highlights = [
    { icon: <Target className="h-5 w-5" />, text: "Пентест", link: "/pentest" },
    { icon: <Users2 className="h-5 w-5" />, text: "Red Team", link: "/red-team" },
    { icon: <Scan className="h-5 w-5" />, text: "Сканирование", link: "/vulnerability-scan" },
    { icon: <FileSearch className="h-5 w-5" />, text: "Аудит", link: "/audit" },
    { icon: <Shield className="h-5 w-5" />, text: "Соц. инженерия", link: "/social-engineering" },
    { icon: <Server className="h-5 w-5" />, text: "Инфраструктура", link: "/audit" },
  ];

  return (
    <div className={className}>
      {/* Quick links to services */}
      <div className="flex flex-wrap justify-center gap-3">
        {highlights.map((item, index) => (
          <Link
            key={index}
            to={item.link}
            className="group inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-card/80 backdrop-blur-sm border border-border/50 hover:border-primary/50 hover:bg-primary/10 transition-all duration-300"
          >
            <span className="text-primary group-hover:scale-110 transition-transform">
              {item.icon}
            </span>
            <span className="text-foreground font-medium text-sm">{item.text}</span>
            <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
          </Link>
        ))}
      </div>
      
      {/* Stats row */}
      <div className="mt-10 flex flex-wrap justify-center gap-8">
        <div className="text-center">
          <div className="text-3xl font-bold text-primary">12+</div>
          <p className="text-muted-foreground text-sm">Типов услуг</p>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-primary">300+</div>
          <p className="text-muted-foreground text-sm">Проектов</p>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-primary">99%</div>
          <p className="text-muted-foreground text-sm">Довольных клиентов</p>
        </div>
      </div>
    </div>
  );
};

export default ServicesHeroContent;
