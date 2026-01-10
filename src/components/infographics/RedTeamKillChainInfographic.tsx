import { Eye, Code, Mail, Target, Download, Radio, Flag, Skull, AlertTriangle, ArrowRight } from "lucide-react";

const RedTeamKillChainInfographic = () => {
  const phases = [
    { 
      title: "Разведка", 
      icon: Eye, 
      desc: "OSINT & сбор данных о цели",
      details: "Анализ открытых источников, социальных сетей, утечек данных",
      stage: "preparation"
    },
    { 
      title: "Вооружение", 
      icon: Code, 
      desc: "Создание вредоносного ПО",
      details: "Разработка эксплойтов и payload под конкретную цель",
      stage: "preparation"
    },
    { 
      title: "Доставка", 
      icon: Mail, 
      desc: "Фишинг & доставка эксплойтов",
      details: "Отправка вредоносного контента жертве",
      stage: "preparation"
    },
    { 
      title: "Эксплуатация", 
      icon: Target, 
      desc: "Взлом целевой системы",
      details: "Эксплуатация уязвимости для получения доступа",
      stage: "attack"
    },
    { 
      title: "Установка", 
      icon: Download, 
      desc: "Закрепление в системе",
      details: "Установка бэкдора и persistence-механизмов",
      stage: "attack"
    },
    { 
      title: "C2", 
      icon: Radio, 
      desc: "Канал управления",
      details: "Установка связи с командным сервером",
      stage: "attack"
    },
    { 
      title: "Действия", 
      icon: Flag, 
      desc: "Достижение целей атаки",
      details: "Эксфильтрация данных, разрушение, шпионаж",
      stage: "objective"
    },
  ];

  return (
    <div className="w-full max-w-7xl mx-auto">
      {/* Desktop view - enhanced horizontal chain */}
      <div className="hidden lg:block">
        <div className="relative">
          {/* Background gradient bar */}
          <div className="absolute top-[100px] left-8 right-8 h-3 rounded-full overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-primary via-destructive to-red-900" />
            <div className="absolute inset-0 bg-gradient-to-r from-primary via-destructive to-red-900 blur-md opacity-50" />
            {/* Animated pulse */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse" style={{ animationDuration: '3s' }} />
          </div>
          
          {/* Stage labels */}
          <div className="flex justify-between mb-8 px-4">
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30">
              <div className="w-3 h-3 rounded-full bg-primary" />
              <span className="text-sm font-medium text-primary">Подготовка</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-destructive/10 border border-destructive/30">
              <AlertTriangle className="w-4 h-4 text-destructive" />
              <span className="text-sm font-medium text-destructive">Атака</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-red-900/10 border border-red-800/30">
              <Skull className="w-4 h-4 text-red-500" />
              <span className="text-sm font-medium text-red-500">Цель</span>
            </div>
          </div>
          
          {/* Phase nodes */}
          <div className="relative grid grid-cols-7 gap-4 pt-4">
            {phases.map((phase, index) => {
              const getColors = () => {
                if (phase.stage === 'preparation') return {
                  bg: 'from-primary/20 to-primary/5',
                  border: 'border-primary/40 hover:border-primary',
                  icon: 'text-primary',
                  badge: 'bg-primary',
                  glow: 'shadow-primary/20',
                  ring: 'ring-primary/30'
                };
                if (phase.stage === 'attack') return {
                  bg: 'from-destructive/20 to-destructive/5',
                  border: 'border-destructive/40 hover:border-destructive',
                  icon: 'text-destructive',
                  badge: 'bg-destructive',
                  glow: 'shadow-destructive/20',
                  ring: 'ring-destructive/30'
                };
                return {
                  bg: 'from-red-900/20 to-red-900/5',
                  border: 'border-red-800/40 hover:border-red-700',
                  icon: 'text-red-500',
                  badge: 'bg-red-700',
                  glow: 'shadow-red-900/20',
                  ring: 'ring-red-800/30'
                };
              };
              
              const colors = getColors();
              
              return (
                <div key={index} className="relative group">
                  {/* Glow effect on hover */}
                  <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${colors.bg} blur-xl opacity-0 group-hover:opacity-100 transition-all duration-500`} />
                  
                  {/* Main card */}
                  <div className={`relative p-4 rounded-2xl bg-gradient-to-br ${colors.bg} border-2 ${colors.border} transition-all duration-300 group-hover:shadow-2xl ${colors.glow} group-hover:-translate-y-2`}>
                    {/* Step number */}
                    <div className={`absolute -top-3 -right-3 w-7 h-7 rounded-full ${colors.badge} text-white text-xs font-bold flex items-center justify-center shadow-lg ring-2 ${colors.ring}`}>
                      {index + 1}
                    </div>
                    
                    {/* Icon */}
                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${colors.bg} flex items-center justify-center mb-3 mx-auto group-hover:scale-110 transition-transform ring-1 ${colors.ring}`}>
                      <phase.icon className={`w-7 h-7 ${colors.icon}`} />
                    </div>
                    
                    {/* Title */}
                    <h4 className="font-display font-bold text-foreground text-center mb-1">
                      {phase.title}
                    </h4>
                    
                    {/* Description */}
                    <p className="text-xs text-muted-foreground text-center leading-relaxed mb-2">
                      {phase.desc}
                    </p>
                    
                    {/* Details on hover */}
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 pt-2 border-t border-border/50">
                      <p className="text-xs text-foreground/80 text-center leading-relaxed">
                        {phase.details}
                      </p>
                    </div>
                  </div>
                  
                  {/* Arrow connector */}
                  {index < phases.length - 1 && (
                    <div className="absolute -right-3 top-[100px] z-10 hidden xl:block">
                      <ArrowRight className={`w-5 h-5 ${
                        index < 2 ? 'text-primary' : index < 5 ? 'text-destructive' : 'text-red-600'
                      } animate-pulse`} style={{ animationDuration: '2s' }} />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          
          {/* Info box */}
          <div className="mt-8 p-4 rounded-xl bg-card/50 border border-border/50 flex items-center justify-center gap-6">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">Lockheed Martin</span>
              Cyber Kill Chain®
            </div>
            <div className="h-4 w-px bg-border" />
            <span className="text-sm text-muted-foreground">
              Модель описывает последовательность этапов продвинутой целевой атаки (APT)
            </span>
          </div>
        </div>
      </div>
      
      {/* Mobile view - enhanced vertical */}
      <div className="lg:hidden">
        <div className="relative">
          {/* Vertical gradient line */}
          <div className="absolute left-9 top-0 bottom-0 w-1 rounded-full bg-gradient-to-b from-primary via-destructive to-red-900" />
          
          <div className="space-y-6">
            {phases.map((phase, index) => {
              const getColors = () => {
                if (phase.stage === 'preparation') return {
                  bg: 'from-primary/20 to-primary/5',
                  border: 'border-primary/40',
                  icon: 'text-primary',
                  badge: 'bg-primary',
                };
                if (phase.stage === 'attack') return {
                  bg: 'from-destructive/20 to-destructive/5',
                  border: 'border-destructive/40',
                  icon: 'text-destructive',
                  badge: 'bg-destructive',
                };
                return {
                  bg: 'from-red-900/20 to-red-900/5',
                  border: 'border-red-800/40',
                  icon: 'text-red-500',
                  badge: 'bg-red-700',
                };
              };
              
              const colors = getColors();
              
              return (
                <div key={index} className="relative flex items-start gap-4">
                  {/* Node */}
                  <div className={`relative z-10 flex-shrink-0 w-[72px] h-[72px] rounded-2xl bg-gradient-to-br ${colors.bg} border-2 ${colors.border} flex items-center justify-center shadow-lg`}>
                    <phase.icon className={`w-8 h-8 ${colors.icon}`} />
                    <div className={`absolute -top-2 -right-2 w-6 h-6 rounded-full ${colors.badge} text-white text-xs font-bold flex items-center justify-center shadow-lg`}>
                      {index + 1}
                    </div>
                  </div>
                  
                  {/* Content */}
                  <div className="flex-1 pt-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                        phase.stage === 'preparation' ? 'bg-primary/10 text-primary' :
                        phase.stage === 'attack' ? 'bg-destructive/10 text-destructive' :
                        'bg-red-900/10 text-red-500'
                      }`}>
                        {phase.stage === 'preparation' ? 'Подготовка' : 
                         phase.stage === 'attack' ? 'Атака' : 'Цель'}
                      </span>
                    </div>
                    <h4 className="font-display font-bold text-foreground text-lg mb-1">
                      {phase.title}
                    </h4>
                    <p className="text-sm text-muted-foreground mb-1">{phase.desc}</p>
                    <p className="text-xs text-foreground/70">{phase.details}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RedTeamKillChainInfographic;