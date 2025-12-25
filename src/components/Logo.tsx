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
      {/* Outer hexagon frame */}
      <path
        d="M32 2L58 17V47L32 62L6 47V17L32 2Z"
        fill="url(#logoGradient)"
        stroke="hsl(var(--primary))"
        strokeWidth="1.5"
      />
      
      {/* Inner dark area */}
      <path
        d="M32 8L52 20V44L32 56L12 44V20L32 8Z"
        fill="hsl(var(--background))"
        opacity="0.9"
      />
      
      {/* Stylized "E" with exploit/terminal aesthetic */}
      <g transform="translate(18, 18)">
        {/* Terminal bracket */}
        <path
          d="M4 4L12 14L4 24"
          stroke="hsl(var(--primary))"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        
        {/* Cursor/underscore */}
        <rect
          x="16"
          y="20"
          width="12"
          height="3"
          rx="1"
          fill="hsl(var(--primary))"
          className="animate-pulse"
        />
        
        {/* Target crosshair - representing exploit targeting */}
        <circle
          cx="22"
          cy="12"
          r="6"
          stroke="hsl(var(--primary))"
          strokeWidth="1.5"
          fill="none"
        />
        <circle
          cx="22"
          cy="12"
          r="2"
          fill="hsl(var(--destructive))"
        />
        <line x1="22" y1="4" x2="22" y2="8" stroke="hsl(var(--primary))" strokeWidth="1" />
        <line x1="22" y1="16" x2="22" y2="20" stroke="hsl(var(--primary))" strokeWidth="1" />
        <line x1="14" y1="12" x2="18" y2="12" stroke="hsl(var(--primary))" strokeWidth="1" />
        <line x1="26" y1="12" x2="30" y2="12" stroke="hsl(var(--primary))" strokeWidth="1" />
      </g>
      
      {/* Corner accents */}
      <circle cx="32" cy="2" r="2" fill="hsl(var(--primary))" />
      <circle cx="58" cy="17" r="1.5" fill="hsl(var(--primary))" opacity="0.6" />
      <circle cx="58" cy="47" r="1.5" fill="hsl(var(--primary))" opacity="0.6" />
      <circle cx="32" cy="62" r="2" fill="hsl(var(--accent))" />
      <circle cx="6" cy="47" r="1.5" fill="hsl(var(--primary))" opacity="0.6" />
      <circle cx="6" cy="17" r="1.5" fill="hsl(var(--primary))" opacity="0.6" />
      
      <defs>
        <linearGradient id="logoGradient" x1="6" y1="2" x2="58" y2="62" gradientUnits="userSpaceOnUse">
          <stop stopColor="hsl(var(--primary))" stopOpacity="0.2" />
          <stop offset="1" stopColor="hsl(var(--accent))" stopOpacity="0.3" />
        </linearGradient>
      </defs>
    </svg>
  );
};

export default Logo;
