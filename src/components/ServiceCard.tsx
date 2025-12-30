import { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

interface ServiceCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  href?: string;
}

const ServiceCard = ({ icon, title, description, href }: ServiceCardProps) => {
  const content = (
    <div className="group relative h-full p-6 lg:p-8 rounded-2xl bg-card/80 backdrop-blur-sm border border-border/40 hover:border-primary/40 transition-all duration-400 shadow-card hover:shadow-card-hover">
      {/* Gradient overlay on hover */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/8 via-primary/4 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
      
      {/* Glow effect */}
      <div className="absolute -inset-px rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-400" />
      
      <div className="relative">
        <div className="mb-5 inline-flex p-3.5 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300 group-hover:scale-110 group-hover:shadow-glow">
          {icon}
        </div>
        
        <h3 className="font-display text-lg lg:text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors duration-300">
          {title}
        </h3>
        
        <p className="text-muted-foreground text-sm leading-relaxed mb-5">
          {description}
        </p>
        
        {href && (
          <div className="flex items-center gap-2 text-primary font-medium text-sm opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
            <span>Подробнее</span>
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
          </div>
        )}
      </div>
    </div>
  );

  if (href) {
    return <Link to={href} className="block h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded-2xl">{content}</Link>;
  }

  return content;
};

export default ServiceCard;
