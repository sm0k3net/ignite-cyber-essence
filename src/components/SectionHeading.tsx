import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface SectionHeadingProps {
  badge?: string;
  badgeIcon?: ReactNode;
  title: string;
  description?: string;
  centered?: boolean;
  className?: string;
}

const SectionHeading = ({ 
  badge, 
  badgeIcon,
  title, 
  description, 
  centered = true,
  className 
}: SectionHeadingProps) => {
  return (
    <div className={cn(
      "max-w-3xl mb-16",
      centered && "mx-auto text-center",
      className
    )}>
      {badge && (
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 text-primary text-sm font-medium mb-6 backdrop-blur-sm">
          {badgeIcon}
          <span>{badge}</span>
        </div>
      )}
      <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6 tracking-tight leading-tight">
        {title}
      </h2>
      {description && (
        <p className="text-muted-foreground text-lg lg:text-xl leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
};

export default SectionHeading;
