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
      {/* Hexagonal shield base */}
      <path
        d="M32 4L56 16V40C56 48 46 58 32 62C18 58 8 48 8 40V16L32 4Z"
        fill="url(#logoGradient)"
        stroke="currentColor"
        strokeWidth="2"
      />
      
      {/* Inner circuit pattern - eye/radar */}
      <circle
        cx="32"
        cy="32"
        r="12"
        fill="none"
        stroke="hsl(var(--primary-foreground))"
        strokeWidth="2"
        opacity="0.9"
      />
      
      {/* Scanning lines */}
      <path
        d="M32 20V32L42 38"
        stroke="hsl(var(--primary-foreground))"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      
      {/* Pulse rings */}
      <circle
        cx="32"
        cy="32"
        r="8"
        fill="none"
        stroke="hsl(var(--primary-foreground))"
        strokeWidth="1.5"
        opacity="0.6"
      />
      
      {/* Connection nodes */}
      <circle cx="32" cy="20" r="2.5" fill="hsl(var(--primary-foreground))" />
      <circle cx="42" cy="38" r="2.5" fill="hsl(var(--primary-foreground))" />
      <circle cx="22" cy="38" r="2.5" fill="hsl(var(--primary-foreground))" />
      
      {/* Additional circuit lines */}
      <path
        d="M32 20L22 38"
        stroke="hsl(var(--primary-foreground))"
        strokeWidth="1.5"
        opacity="0.5"
      />
      <path
        d="M22 38H42"
        stroke="hsl(var(--primary-foreground))"
        strokeWidth="1.5"
        opacity="0.5"
      />
      
      <defs>
        <linearGradient id="logoGradient" x1="8" y1="4" x2="56" y2="62" gradientUnits="userSpaceOnUse">
          <stop stopColor="hsl(var(--primary))" />
          <stop offset="1" stopColor="hsl(var(--accent))" />
        </linearGradient>
      </defs>
    </svg>
  );
};

export default Logo;
