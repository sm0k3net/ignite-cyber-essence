const RedTeamKillChainInfographic = () => {
  const phases = [
    { title: "Разведка", icon: "eye" },
    { title: "Вооружение", icon: "code" },
    { title: "Доставка", icon: "mail" },
    { title: "Эксплуатация", icon: "target" },
    { title: "Установка", icon: "download" },
    { title: "Управление", icon: "radio" },
    { title: "Действия", icon: "flag" },
  ];

  return (
    <svg
      viewBox="0 0 900 180"
      className="w-full h-auto"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Background Chain */}
      <rect x="50" y="75" width="800" height="30" rx="15" fill="hsl(var(--muted) / 0.3)" />
      
      {/* Progress Fill */}
      <rect x="50" y="75" width="800" height="30" rx="15" fill="url(#killChainGradient)" className="animate-pulse" />
      
      {/* Gradient Definition */}
      <defs>
        <linearGradient id="killChainGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.8" />
          <stop offset="50%" stopColor="hsl(var(--destructive))" stopOpacity="0.6" />
          <stop offset="100%" stopColor="hsl(var(--destructive))" stopOpacity="0.3" />
        </linearGradient>
      </defs>

      {/* Phase Nodes */}
      {phases.map((phase, index) => {
        const x = 80 + index * 115;
        return (
          <g key={index} transform={`translate(${x}, 20)`}>
            {/* Node Circle */}
            <circle
              cx="30"
              cy="70"
              r="25"
              fill="hsl(var(--background))"
              stroke={index < 4 ? "hsl(var(--primary))" : "hsl(var(--destructive))"}
              strokeWidth="3"
            />
            
            {/* Icon placeholder - number */}
            <text
              x="30"
              y="75"
              textAnchor="middle"
              fill={index < 4 ? "hsl(var(--primary))" : "hsl(var(--destructive))"}
              className="text-sm font-bold"
            >
              {index + 1}
            </text>
            
            {/* Label */}
            <text
              x="30"
              y="130"
              textAnchor="middle"
              fill="hsl(var(--foreground))"
              className="text-xs font-display"
            >
              {phase.title}
            </text>
          </g>
        );
      })}

      {/* Arrow at end */}
      <path
        d="M860 90L880 90L870 80M880 90L870 100"
        stroke="hsl(var(--destructive))"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
};

export default RedTeamKillChainInfographic;
