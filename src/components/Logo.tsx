const Logo = ({ className = "", size = 40 }: { className?: string; size?: number }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Background shield shape */}
      <defs>
        <linearGradient id="logoShieldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.15" />
          <stop offset="50%" stopColor="hsl(var(--primary))" stopOpacity="0.08" />
          <stop offset="100%" stopColor="hsl(var(--accent))" stopOpacity="0.12" />
        </linearGradient>
        <linearGradient id="logoStrokeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="hsl(var(--primary))" />
          <stop offset="100%" stopColor="hsl(var(--accent))" />
        </linearGradient>
        <filter id="logoGlow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="1.5" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
        <clipPath id="shieldClip">
          <path d="M32 4L56 16V38C56 46 46 54 32 60C18 54 8 46 8 38V16L32 4Z" />
        </clipPath>
      </defs>
      
      {/* Outer shield with gradient stroke */}
      <path
        d="M32 4L56 16V38C56 46 46 54 32 60C18 54 8 46 8 38V16L32 4Z"
        fill="url(#logoShieldGradient)"
        stroke="url(#logoStrokeGradient)"
        strokeWidth="1.5"
      />
      
      {/* Inner shield area */}
      <path
        d="M32 9L51 19V37C51 43.5 43 50 32 55C21 50 13 43.5 13 37V19L32 9Z"
        fill="hsl(var(--background))"
        opacity="0.95"
      />
      
      {/* Circuit lines decoration */}
      <g opacity="0.3" stroke="hsl(var(--primary))" strokeWidth="0.5">
        <path d="M18 22H14" />
        <path d="M50 22H46" />
        <path d="M18 34H14" />
        <path d="M50 34H46" />
        <circle cx="14" cy="22" r="1" fill="hsl(var(--primary))" />
        <circle cx="50" cy="22" r="1" fill="hsl(var(--primary))" />
        <circle cx="14" cy="34" r="1" fill="hsl(var(--primary))" />
        <circle cx="50" cy="34" r="1" fill="hsl(var(--primary))" />
      </g>
      
      {/* Main "E" letter with terminal aesthetic */}
      <g filter="url(#logoGlow)">
        {/* Terminal bracket > */}
        <path
          d="M22 20L31 32L22 44"
          stroke="hsl(var(--primary))"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        
        {/* Blinking cursor */}
        <rect
          x="34"
          y="40"
          width="10"
          height="3"
          rx="1.5"
          fill="hsl(var(--primary))"
          className="animate-pulse"
        />
      </g>
      
      {/* Target/crosshair element */}
      <g filter="url(#logoGlow)">
        {/* Outer ring */}
        <circle
          cx="40"
          cy="26"
          r="8"
          stroke="hsl(var(--primary))"
          strokeWidth="1.5"
          fill="none"
          opacity="0.6"
        />
        
        {/* Inner ring */}
        <circle
          cx="40"
          cy="26"
          r="5"
          stroke="hsl(var(--primary))"
          strokeWidth="1.5"
          fill="none"
        />
        
        {/* Center dot - exploit target */}
        <circle
          cx="40"
          cy="26"
          r="2"
          fill="hsl(var(--destructive))"
        />
        
        {/* Crosshair lines */}
        <line x1="40" y1="16" x2="40" y2="20" stroke="hsl(var(--primary))" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="40" y1="32" x2="40" y2="36" stroke="hsl(var(--primary))" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="30" y1="26" x2="34" y2="26" stroke="hsl(var(--primary))" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="46" y1="26" x2="50" y2="26" stroke="hsl(var(--primary))" strokeWidth="1.5" strokeLinecap="round" />
      </g>
      
      {/* Top accent */}
      <circle cx="32" cy="4" r="2.5" fill="hsl(var(--primary))" />
      
      {/* Bottom shield point accent */}
      <circle cx="32" cy="58" r="2" fill="hsl(var(--accent))" opacity="0.8" />
      
      {/* Side accents */}
      <circle cx="8" cy="28" r="1.5" fill="hsl(var(--primary))" opacity="0.5" />
      <circle cx="56" cy="28" r="1.5" fill="hsl(var(--primary))" opacity="0.5" />
    </svg>
  );
};

export default Logo;
