import { Eye, Code, Mail, Target, Download, Radio, Flag, ChevronRight } from "lucide-react";

const RedTeamKillChainInfographic = () => {
  const phases = [
    { title: "Разведка", icon: Eye, desc: "OSINT & сбор данных" },
    { title: "Вооружение", icon: Code, desc: "Создание payloads" },
    { title: "Доставка", icon: Mail, desc: "Фишинг & эксплойты" },
    { title: "Эксплуатация", icon: Target, desc: "Взлом системы" },
    { title: "Установка", icon: Download, desc: "Persistence" },
    { title: "Управление", icon: Radio, desc: "C2 канал" },
    { title: "Действия", icon: Flag, desc: "Достижение целей" },
  ];

  return (
    <div className="w-full max-w-6xl mx-auto">
      {/* Desktop view - horizontal chain */}
      <div className="hidden lg:block">
        <div className="relative">
          {/* Background chain bar */}
          <div className="absolute top-1/2 left-0 right-0 h-2 -translate-y-1/2">
            <div className="h-full rounded-full bg-muted/30" />
            <div 
              className="absolute inset-0 rounded-full bg-gradient-to-r from-primary via-destructive to-destructive/50 animate-pulse"
              style={{ animationDuration: '3s' }}
            />
          </div>
          
          {/* Phase nodes */}
          <div className="relative flex justify-between items-center py-12">
            {phases.map((phase, index) => {
              const isFirst = index < 3;
              const color = isFirst ? 'primary' : 'destructive';
              
              return (
                <div key={index} className="relative group">
                  {/* Glow effect */}
                  <div className={`absolute inset-0 rounded-2xl bg-${color}/20 blur-2xl opacity-0 group-hover:opacity-100 transition-all duration-500`} />
                  
                  {/* Node */}
                  <div className={`relative flex flex-col items-center`}>
                    {/* Icon container */}
                    <div className={`w-16 h-16 rounded-xl bg-gradient-to-br from-${color}/30 to-${color}/10 border-2 border-${color}/50 flex items-center justify-center mb-3 group-hover:scale-110 group-hover:border-${color} transition-all duration-300 shadow-lg shadow-${color}/20`}>
                      <phase.icon className={`w-7 h-7 text-${color}`} />
                    </div>
                    
                    {/* Number badge */}
                    <div className={`absolute -top-2 -right-2 w-6 h-6 rounded-full bg-${color} text-${color}-foreground text-xs font-bold flex items-center justify-center shadow-lg`}>
                      {index + 1}
                    </div>
                    
                    {/* Title */}
                    <span className="font-display font-semibold text-foreground text-sm whitespace-nowrap mb-1">
                      {phase.title}
                    </span>
                    
                    {/* Description */}
                    <span className="text-xs text-muted-foreground whitespace-nowrap">
                      {phase.desc}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
          
          {/* Arrow at end */}
          <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-8">
            <ChevronRight className="w-8 h-8 text-destructive animate-pulse" />
          </div>
        </div>
        
        {/* Legend */}
        <div className="flex justify-center gap-8 mt-6">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-primary" />
            <span className="text-sm text-muted-foreground">Подготовка</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-destructive" />
            <span className="text-sm text-muted-foreground">Атака & Эксплуатация</span>
          </div>
        </div>
      </div>
      
      {/* Mobile view - vertical */}
      <div className="lg:hidden">
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-7 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-destructive to-destructive/50" />
          
          <div className="space-y-4">
            {phases.map((phase, index) => {
              const isFirst = index < 3;
              const color = isFirst ? 'primary' : 'destructive';
              
              return (
                <div key={index} className="relative flex items-start gap-4 group">
                  {/* Node */}
                  <div className={`relative z-10 flex-shrink-0 w-14 h-14 rounded-xl bg-gradient-to-br from-${color}/30 to-${color}/10 border-2 border-${color}/50 flex items-center justify-center group-hover:scale-110 group-hover:border-${color} transition-all duration-300 shadow-lg`}>
                    <phase.icon className={`w-6 h-6 text-${color}`} />
                    
                    {/* Number badge */}
                    <div className={`absolute -top-2 -right-2 w-5 h-5 rounded-full bg-${color} text-${color}-foreground text-xs font-bold flex items-center justify-center`}>
                      {index + 1}
                    </div>
                  </div>
                  
                  {/* Content */}
                  <div className="flex-1 pt-1">
                    <h4 className="font-display font-semibold text-foreground mb-0.5">
                      {phase.title}
                    </h4>
                    <p className="text-sm text-muted-foreground">{phase.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
          
          {/* Arrow at bottom */}
          <div className="flex justify-center mt-6">
            <div className="w-8 h-8 rounded-full bg-destructive/10 flex items-center justify-center">
              <ChevronRight className="w-5 h-5 text-destructive rotate-90" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RedTeamKillChainInfographic;
