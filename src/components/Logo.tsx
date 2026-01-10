interface LogoProps {
  className?: string;
  size?: number;
  variant?: "default" | "horizontal" | "icon";
  showText?: boolean;
}

const Logo = ({ className = "", size = 40, variant = "default", showText = false }: LogoProps) => {
  // Minimalist icon version
  if (variant === "icon") {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
      >
        <defs>
          <linearGradient id="iconGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="hsl(var(--primary))" />
            <stop offset="100%" stopColor="hsl(var(--accent))" />
          </linearGradient>
          <filter id="iconGlow">
            <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        
        {/* Circle background */}
        <circle cx="32" cy="32" r="30" fill="hsl(var(--card))" stroke="url(#iconGradient)" strokeWidth="2" />
        
        {/* Crosshair target */}
        <g filter="url(#iconGlow)">
          <circle cx="32" cy="32" r="12" stroke="hsl(var(--primary))" strokeWidth="2" fill="none" />
          <circle cx="32" cy="32" r="6" stroke="hsl(var(--primary))" strokeWidth="2" fill="none" />
          <circle cx="32" cy="32" r="3" fill="hsl(var(--destructive))" />
          <line x1="32" y1="14" x2="32" y2="22" stroke="hsl(var(--primary))" strokeWidth="2" strokeLinecap="round" />
          <line x1="32" y1="42" x2="32" y2="50" stroke="hsl(var(--primary))" strokeWidth="2" strokeLinecap="round" />
          <line x1="14" y1="32" x2="22" y2="32" stroke="hsl(var(--primary))" strokeWidth="2" strokeLinecap="round" />
          <line x1="42" y1="32" x2="50" y2="32" stroke="hsl(var(--primary))" strokeWidth="2" strokeLinecap="round" />
        </g>
      </svg>
    );
  }

  // Horizontal version with text
  if (variant === "horizontal") {
    const logoSize = size;
    const totalWidth = size * 4.5;
    
    return (
      <div className={`flex items-center gap-3 ${className}`}>
        <svg
          width={logoSize}
          height={logoSize}
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="circleGradientH" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="hsl(var(--primary))" />
              <stop offset="100%" stopColor="hsl(var(--accent))" />
            </linearGradient>
            <linearGradient id="innerGradientH" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.15" />
              <stop offset="100%" stopColor="hsl(var(--accent))" stopOpacity="0.08" />
            </linearGradient>
            <filter id="glowH">
              <feGaussianBlur stdDeviation="1.5" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>
          
          {/* Outer circle with gradient */}
          <circle cx="32" cy="32" r="30" fill="url(#innerGradientH)" stroke="url(#circleGradientH)" strokeWidth="2.5" />
          
          {/* Inner decorative ring */}
          <circle cx="32" cy="32" r="24" stroke="hsl(var(--primary))" strokeWidth="0.5" strokeDasharray="4 4" opacity="0.4" />
          
          {/* Terminal bracket > */}
          <g filter="url(#glowH)">
            <path
              d="M20 18L32 32L20 46"
              stroke="hsl(var(--primary))"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
          </g>
          
          {/* Target element */}
          <g filter="url(#glowH)">
            <circle cx="42" cy="28" r="8" stroke="hsl(var(--primary))" strokeWidth="1.5" fill="none" opacity="0.6" />
            <circle cx="42" cy="28" r="4" stroke="hsl(var(--primary))" strokeWidth="1.5" fill="none" />
            <circle cx="42" cy="28" r="2" fill="hsl(var(--destructive))" />
          </g>
          
          {/* Cursor */}
          <rect x="36" y="40" width="10" height="3" rx="1.5" fill="hsl(var(--primary))" className="animate-pulse" />
          
          {/* Circuit nodes */}
          <circle cx="8" cy="32" r="2" fill="hsl(var(--primary))" opacity="0.6" />
          <circle cx="56" cy="32" r="2" fill="hsl(var(--primary))" opacity="0.6" />
          <circle cx="32" cy="8" r="2" fill="hsl(var(--primary))" opacity="0.6" />
        </svg>
        
        <div className="flex flex-col">
          <span className="font-display font-bold text-foreground text-lg leading-tight tracking-tight">
            Exploit<span className="text-primary">.By</span>
          </span>
          <span className="text-muted-foreground text-xs font-medium tracking-wide">
            CYBERSECURITY
          </span>
        </div>
      </div>
    );
  }

  // Default circular logo
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <linearGradient id="circleGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="hsl(var(--primary))" />
          <stop offset="100%" stopColor="hsl(var(--accent))" />
        </linearGradient>
        <linearGradient id="innerGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.15" />
          <stop offset="50%" stopColor="hsl(var(--primary))" stopOpacity="0.08" />
          <stop offset="100%" stopColor="hsl(var(--accent))" stopOpacity="0.12" />
        </linearGradient>
        <filter id="logoGlow">
          <feGaussianBlur stdDeviation="1.5" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      
      {/* Outer circle with gradient stroke */}
      <circle cx="32" cy="32" r="30" fill="url(#innerGradient)" stroke="url(#circleGradient)" strokeWidth="2.5" />
      
      {/* Inner decorative circle */}
      <circle cx="32" cy="32" r="25" stroke="hsl(var(--primary))" strokeWidth="0.5" strokeDasharray="3 3" opacity="0.3" />
      
      {/* Circuit lines */}
      <g opacity="0.4" stroke="hsl(var(--primary))" strokeWidth="0.5">
        <line x1="5" y1="32" x2="10" y2="32" />
        <line x1="54" y1="32" x2="59" y2="32" />
        <line x1="32" y1="5" x2="32" y2="10" />
        <line x1="32" y1="54" x2="32" y2="59" />
        <circle cx="5" cy="32" r="1.5" fill="hsl(var(--primary))" />
        <circle cx="59" cy="32" r="1.5" fill="hsl(var(--primary))" />
        <circle cx="32" cy="5" r="1.5" fill="hsl(var(--primary))" />
        <circle cx="32" cy="59" r="1.5" fill="hsl(var(--primary))" />
      </g>
      
      {/* Terminal bracket > */}
      <g filter="url(#logoGlow)">
        <path
          d="M18 18L32 32L18 46"
          stroke="hsl(var(--primary))"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </g>
      
      {/* Target/crosshair element */}
      <g filter="url(#logoGlow)">
        <circle cx="42" cy="26" r="9" stroke="hsl(var(--primary))" strokeWidth="1.5" fill="none" opacity="0.5" />
        <circle cx="42" cy="26" r="5" stroke="hsl(var(--primary))" strokeWidth="1.5" fill="none" />
        <circle cx="42" cy="26" r="2.5" fill="hsl(var(--destructive))" />
        
        {/* Crosshair lines */}
        <line x1="42" y1="14" x2="42" y2="19" stroke="hsl(var(--primary))" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="42" y1="33" x2="42" y2="38" stroke="hsl(var(--primary))" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="30" y1="26" x2="35" y2="26" stroke="hsl(var(--primary))" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="49" y1="26" x2="54" y2="26" stroke="hsl(var(--primary))" strokeWidth="1.5" strokeLinecap="round" />
      </g>
      
      {/* Blinking cursor */}
      <rect
        x="34"
        y="42"
        width="12"
        height="3"
        rx="1.5"
        fill="hsl(var(--primary))"
        className="animate-pulse"
      />
      
      {/* Decorative corner accents */}
      <circle cx="11" cy="11" r="2" fill="hsl(var(--primary))" opacity="0.4" />
      <circle cx="53" cy="11" r="2" fill="hsl(var(--primary))" opacity="0.4" />
      <circle cx="11" cy="53" r="2" fill="hsl(var(--accent))" opacity="0.4" />
      <circle cx="53" cy="53" r="2" fill="hsl(var(--accent))" opacity="0.4" />
    </svg>
  );
};

export default Logo;