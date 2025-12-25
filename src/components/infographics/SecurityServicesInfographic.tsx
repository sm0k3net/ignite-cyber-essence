const SecurityServicesInfographic = () => {
  return (
    <svg
      viewBox="0 0 400 400"
      className="w-full max-w-md mx-auto h-auto"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Outer Ring */}
      <circle
        cx="200"
        cy="200"
        r="180"
        stroke="hsl(var(--border))"
        strokeWidth="2"
        strokeDasharray="10,5"
        fill="none"
        className="animate-[spin_60s_linear_infinite]"
      />

      {/* Middle Ring */}
      <circle
        cx="200"
        cy="200"
        r="140"
        stroke="hsl(var(--primary) / 0.3)"
        strokeWidth="2"
        fill="none"
      />

      {/* Inner Ring */}
      <circle
        cx="200"
        cy="200"
        r="100"
        stroke="hsl(var(--primary) / 0.5)"
        strokeWidth="2"
        fill="hsl(var(--primary) / 0.05)"
      />

      {/* Central Shield */}
      <g transform="translate(165, 155)">
        <path
          d="M35 5L65 18V45C65 65 50 78 35 85C20 78 5 65 5 45V18L35 5Z"
          fill="hsl(var(--primary) / 0.3)"
          stroke="hsl(var(--primary))"
          strokeWidth="2"
        />
        <path
          d="M25 45L32 52L48 35"
          stroke="hsl(var(--primary-foreground))"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </g>

      {/* Service Nodes */}
      {/* Pentest */}
      <g transform="translate(175, 30)">
        <circle cx="25" cy="25" r="22" fill="hsl(var(--card))" stroke="hsl(var(--primary))" strokeWidth="2" />
        <circle cx="25" cy="25" r="10" fill="none" stroke="hsl(var(--primary))" strokeWidth="1.5" />
        <circle cx="25" cy="25" r="4" fill="hsl(var(--primary))" />
        <text x="25" y="65" textAnchor="middle" fill="hsl(var(--foreground))" className="text-[8px]">Пентест</text>
      </g>

      {/* Red Team */}
      <g transform="translate(300, 90)">
        <circle cx="25" cy="25" r="22" fill="hsl(var(--card))" stroke="hsl(var(--destructive))" strokeWidth="2" />
        <circle cx="25" cy="25" r="8" fill="none" stroke="hsl(var(--destructive))" strokeWidth="1.5" />
        <line x1="17" y1="17" x2="33" y2="33" stroke="hsl(var(--destructive))" strokeWidth="1.5" />
        <line x1="33" y1="17" x2="17" y2="33" stroke="hsl(var(--destructive))" strokeWidth="1.5" />
        <text x="25" y="65" textAnchor="middle" fill="hsl(var(--foreground))" className="text-[8px]">Red Team</text>
      </g>

      {/* Audit */}
      <g transform="translate(320, 200)">
        <circle cx="25" cy="25" r="22" fill="hsl(var(--card))" stroke="hsl(var(--primary))" strokeWidth="2" />
        <rect x="16" y="15" width="18" height="22" rx="2" stroke="hsl(var(--primary))" strokeWidth="1.5" fill="none" />
        <line x1="20" y1="21" x2="30" y2="21" stroke="hsl(var(--primary))" strokeWidth="1" />
        <line x1="20" y1="26" x2="30" y2="26" stroke="hsl(var(--primary))" strokeWidth="1" />
        <line x1="20" y1="31" x2="26" y2="31" stroke="hsl(var(--primary))" strokeWidth="1" />
        <text x="25" y="65" textAnchor="middle" fill="hsl(var(--foreground))" className="text-[8px]">Аудит</text>
      </g>

      {/* Cloud */}
      <g transform="translate(280, 300)">
        <circle cx="25" cy="25" r="22" fill="hsl(var(--card))" stroke="hsl(var(--primary))" strokeWidth="2" />
        <ellipse cx="25" cy="28" rx="12" ry="8" stroke="hsl(var(--primary))" strokeWidth="1.5" fill="none" />
        <circle cx="20" cy="24" r="5" stroke="hsl(var(--primary))" strokeWidth="1" fill="none" />
        <circle cx="30" cy="24" r="4" stroke="hsl(var(--primary))" strokeWidth="1" fill="none" />
        <text x="25" y="65" textAnchor="middle" fill="hsl(var(--foreground))" className="text-[8px]">Облако</text>
      </g>

      {/* Mobile */}
      <g transform="translate(100, 300)">
        <circle cx="25" cy="25" r="22" fill="hsl(var(--card))" stroke="hsl(var(--primary))" strokeWidth="2" />
        <rect x="18" y="14" width="14" height="24" rx="2" stroke="hsl(var(--primary))" strokeWidth="1.5" fill="none" />
        <line x1="21" y1="18" x2="29" y2="18" stroke="hsl(var(--primary))" strokeWidth="1" />
        <circle cx="25" cy="34" r="2" stroke="hsl(var(--primary))" strokeWidth="1" fill="none" />
        <text x="25" y="65" textAnchor="middle" fill="hsl(var(--foreground))" className="text-[8px]">Мобильные</text>
      </g>

      {/* Network */}
      <g transform="translate(55, 200)">
        <circle cx="25" cy="25" r="22" fill="hsl(var(--card))" stroke="hsl(var(--primary))" strokeWidth="2" />
        <circle cx="25" cy="20" r="4" fill="hsl(var(--primary))" />
        <circle cx="16" cy="32" r="3" fill="hsl(var(--primary))" />
        <circle cx="34" cy="32" r="3" fill="hsl(var(--primary))" />
        <line x1="25" y1="24" x2="18" y2="30" stroke="hsl(var(--primary))" strokeWidth="1" />
        <line x1="25" y1="24" x2="32" y2="30" stroke="hsl(var(--primary))" strokeWidth="1" />
        <text x="25" y="65" textAnchor="middle" fill="hsl(var(--foreground))" className="text-[8px]">Сети</text>
      </g>

      {/* Social Engineering */}
      <g transform="translate(75, 90)">
        <circle cx="25" cy="25" r="22" fill="hsl(var(--card))" stroke="hsl(var(--accent))" strokeWidth="2" />
        <circle cx="25" cy="20" r="6" stroke="hsl(var(--accent))" strokeWidth="1.5" fill="none" />
        <path d="M15 38C15 32 20 28 25 28C30 28 35 32 35 38" stroke="hsl(var(--accent))" strokeWidth="1.5" fill="none" />
        <text x="25" y="65" textAnchor="middle" fill="hsl(var(--foreground))" className="text-[8px]">Соц. инженерия</text>
      </g>

      {/* Connecting Lines */}
      <line x1="200" y1="55" x2="200" y2="155" stroke="hsl(var(--primary) / 0.3)" strokeWidth="1" strokeDasharray="3,3" />
      <line x1="325" y1="115" x2="235" y2="175" stroke="hsl(var(--primary) / 0.3)" strokeWidth="1" strokeDasharray="3,3" />
      <line x1="345" y1="225" x2="235" y2="210" stroke="hsl(var(--primary) / 0.3)" strokeWidth="1" strokeDasharray="3,3" />
      <line x1="305" y1="325" x2="220" y2="245" stroke="hsl(var(--primary) / 0.3)" strokeWidth="1" strokeDasharray="3,3" />
      <line x1="125" y1="325" x2="180" y2="245" stroke="hsl(var(--primary) / 0.3)" strokeWidth="1" strokeDasharray="3,3" />
      <line x1="80" y1="225" x2="165" y2="210" stroke="hsl(var(--primary) / 0.3)" strokeWidth="1" strokeDasharray="3,3" />
      <line x1="100" y1="115" x2="165" y2="175" stroke="hsl(var(--primary) / 0.3)" strokeWidth="1" strokeDasharray="3,3" />
    </svg>
  );
};

export default SecurityServicesInfographic;
