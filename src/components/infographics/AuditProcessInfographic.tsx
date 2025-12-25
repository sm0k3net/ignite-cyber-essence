const AuditProcessInfographic = () => {
  return (
    <svg
      viewBox="0 0 600 400"
      className="w-full max-w-2xl mx-auto h-auto"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Central Shield */}
      <g transform="translate(250, 150)">
        <path
          d="M50 0L100 25V75C100 110 75 135 50 150C25 135 0 110 0 75V25L50 0Z"
          fill="hsl(var(--primary) / 0.2)"
          stroke="hsl(var(--primary))"
          strokeWidth="3"
        />
        <path
          d="M50 20L85 38V75C85 100 67 120 50 130C33 120 15 100 15 75V38L50 20Z"
          fill="hsl(var(--primary) / 0.3)"
        />
        {/* Checkmark */}
        <path
          d="M35 75L47 87L70 60"
          stroke="hsl(var(--primary-foreground))"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </g>

      {/* Orbiting Elements */}
      {/* ISO 27001 */}
      <g transform="translate(80, 60)">
        <circle cx="40" cy="40" r="35" fill="hsl(var(--card))" stroke="hsl(var(--border))" strokeWidth="2" />
        <text x="40" y="35" textAnchor="middle" fill="hsl(var(--primary))" className="text-xs font-bold">ISO</text>
        <text x="40" y="50" textAnchor="middle" fill="hsl(var(--foreground))" className="text-xs">27001</text>
        <line x1="75" y1="60" x2="250" y2="170" stroke="hsl(var(--primary) / 0.3)" strokeWidth="1" strokeDasharray="4,4" />
      </g>

      {/* PCI DSS */}
      <g transform="translate(450, 60)">
        <circle cx="40" cy="40" r="35" fill="hsl(var(--card))" stroke="hsl(var(--border))" strokeWidth="2" />
        <text x="40" y="35" textAnchor="middle" fill="hsl(var(--primary))" className="text-xs font-bold">PCI</text>
        <text x="40" y="50" textAnchor="middle" fill="hsl(var(--foreground))" className="text-xs">DSS</text>
        <line x1="40" y1="75" x2="320" y2="180" stroke="hsl(var(--primary) / 0.3)" strokeWidth="1" strokeDasharray="4,4" />
      </g>

      {/* Infrastructure */}
      <g transform="translate(80, 280)">
        <circle cx="40" cy="40" r="35" fill="hsl(var(--card))" stroke="hsl(var(--border))" strokeWidth="2" />
        {/* Server icon */}
        <rect x="25" y="25" width="30" height="30" rx="3" stroke="hsl(var(--primary))" strokeWidth="2" fill="none" />
        <line x1="25" y1="40" x2="55" y2="40" stroke="hsl(var(--primary))" strokeWidth="1.5" />
        <circle cx="50" cy="32" r="2" fill="hsl(var(--primary))" />
        <circle cx="50" cy="48" r="2" fill="hsl(var(--primary))" />
        <line x1="75" y1="30" x2="260" y2="230" stroke="hsl(var(--primary) / 0.3)" strokeWidth="1" strokeDasharray="4,4" />
      </g>

      {/* НЦЗПД */}
      <g transform="translate(450, 280)">
        <circle cx="40" cy="40" r="35" fill="hsl(var(--card))" stroke="hsl(var(--border))" strokeWidth="2" />
        <text x="40" y="45" textAnchor="middle" fill="hsl(var(--primary))" className="text-xs font-bold">НЦЗПД</text>
        <line x1="40" y1="5" x2="310" y2="220" stroke="hsl(var(--primary) / 0.3)" strokeWidth="1" strokeDasharray="4,4" />
      </g>

      {/* Labels */}
      <text x="300" y="380" textAnchor="middle" fill="hsl(var(--muted-foreground))" className="text-sm">Комплексный аудит безопасности</text>
    </svg>
  );
};

export default AuditProcessInfographic;
