import { Eye, Code, Mail, Target, Download, Radio, Flag, Skull, ChevronRight } from "lucide-react";
import { useState } from "react";

const RedTeamKillChainInfographic = () => {
  const [activePhase, setActivePhase] = useState<number | null>(null);

  const phases = [
    { 
      title: "Разведка", 
      icon: Eye, 
      desc: "OSINT & сбор данных",
      details: "Анализ открытых источников, социальных сетей, утечек данных и инфраструктуры цели",
      stage: "preparation",
      tactics: ["OSINT", "Footprinting", "Social profiling"]
    },
    { 
      title: "Вооружение", 
      icon: Code, 
      desc: "Создание инструментов",
      details: "Разработка кастомных эксплойтов, payload и вредоносного ПО под конкретную цель",
      stage: "preparation",
      tactics: ["Malware dev", "Exploit crafting", "Payload encoding"]
    },
    { 
      title: "Доставка", 
      icon: Mail, 
      desc: "Фишинг & доставка",
      details: "Отправка вредоносного контента через email, USB, watering hole или supply chain",
      stage: "preparation",
      tactics: ["Spear phishing", "USB drops", "Watering hole"]
    },
    { 
      title: "Эксплуатация", 
      icon: Target, 
      desc: "Взлом системы",
      details: "Эксплуатация уязвимости для получения первоначального доступа в инфраструктуру",
      stage: "attack",
      tactics: ["RCE", "Privilege abuse", "Zero-days"]
    },
    { 
      title: "Установка", 
      icon: Download, 
      desc: "Закрепление",
      details: "Установка persistence-механизмов, бэкдоров и инструментов удалённого доступа",
      stage: "attack",
      tactics: ["Backdoors", "Scheduled tasks", "Registry keys"]
    },
    { 
      title: "C2", 
      icon: Radio, 
      desc: "Командный центр",
      details: "Установка скрытого канала связи с командным сервером для управления атакой",
      stage: "attack",
      tactics: ["Covert channels", "DNS tunneling", "HTTPS beaconing"]
    },
    { 
      title: "Действия", 
      icon: Flag, 
      desc: "Достижение целей",
      details: "Выполнение конечных целей: эксфильтрация данных, разрушение или шпионаж",
      stage: "objective",
      tactics: ["Data exfil", "Ransomware", "Espionage"]
    },
  ];

  const stageInfo = {
    preparation: { label: "Подготовка", color: "primary", icon: Eye },
    attack: { label: "Атака", color: "destructive", icon: Target },
    objective: { label: "Цель", color: "red-600", icon: Skull }
  };

  return (
    <div className="w-full">
      {/* Desktop - Horizontal Kill Chain */}
      <div className="hidden lg:block">
        {/* Stage labels */}
        <div className="flex items-center justify-between mb-6 px-4">
          <div className="flex items-center gap-8">
            {Object.entries(stageInfo).map(([key, info]) => (
              <div 
                key={key}
                className={`flex items-center gap-2 px-4 py-2 rounded-full border transition-all ${
                  key === 'preparation' ? 'bg-primary/10 border-primary/30 text-primary' :
                  key === 'attack' ? 'bg-destructive/10 border-destructive/30 text-destructive' :
                  'bg-red-600/10 border-red-600/30 text-red-500'
                }`}
              >
                <info.icon className="w-4 h-4" />
                <span className="text-sm font-semibold">{info.label}</span>
              </div>
            ))}
          </div>
          <div className="text-sm text-muted-foreground">
            <span className="font-semibold text-foreground">Lockheed Martin</span> Cyber Kill Chain®
          </div>
        </div>

        {/* Timeline track */}
        <div className="relative mb-8">
          <div className="absolute top-[72px] left-0 right-0 h-1.5 rounded-full overflow-hidden bg-muted/30">
            <div 
              className="h-full rounded-full"
              style={{
                background: 'linear-gradient(90deg, hsl(var(--primary)) 0%, hsl(var(--primary)) 42%, hsl(var(--destructive)) 43%, hsl(var(--destructive)) 85%, #dc2626 86%, #dc2626 100%)'
              }}
            />
          </div>
        </div>

        {/* Phase cards */}
        <div className="grid grid-cols-7 gap-3">
          {phases.map((phase, index) => {
            const isActive = activePhase === index;
            const stageColor = phase.stage === 'preparation' ? 'primary' : 
                               phase.stage === 'attack' ? 'destructive' : 'red-600';
            
            return (
              <div 
                key={index}
                className="relative group"
                onMouseEnter={() => setActivePhase(index)}
                onMouseLeave={() => setActivePhase(null)}
              >
                {/* Connection arrow */}
                {index < phases.length - 1 && (
                  <div className="absolute right-[-14px] top-[72px] z-10">
                    <ChevronRight className={`w-5 h-5 transition-colors ${
                      index < 2 ? 'text-primary/60' : 
                      index < 5 ? 'text-destructive/60' : 'text-red-600/60'
                    }`} />
                  </div>
                )}

                {/* Card */}
                <div 
                  className={`relative overflow-hidden rounded-2xl border-2 transition-all duration-300 ${
                    isActive 
                      ? `shadow-xl scale-105 -translate-y-1 ${
                          stageColor === 'primary' ? 'border-primary shadow-primary/20' :
                          stageColor === 'destructive' ? 'border-destructive shadow-destructive/20' :
                          'border-red-600 shadow-red-600/20'
                        }`
                      : 'border-border/50 hover:border-border'
                  } bg-card`}
                >
                  {/* Background gradient */}
                  <div className={`absolute inset-0 opacity-10 transition-opacity ${
                    isActive ? 'opacity-20' : ''
                  } ${
                    stageColor === 'primary' ? 'bg-gradient-to-br from-primary to-transparent' :
                    stageColor === 'destructive' ? 'bg-gradient-to-br from-destructive to-transparent' :
                    'bg-gradient-to-br from-red-600 to-transparent'
                  }`} />

                  <div className="relative p-4">
                    {/* Step number */}
                    <div className={`absolute top-3 right-3 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                      isActive 
                        ? `${stageColor === 'primary' ? 'bg-primary text-primary-foreground' :
                           stageColor === 'destructive' ? 'bg-destructive text-white' :
                           'bg-red-600 text-white'}`
                        : 'bg-muted text-muted-foreground'
                    }`}>
                      {index + 1}
                    </div>

                    {/* Icon */}
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-3 transition-all ${
                      isActive 
                        ? `${stageColor === 'primary' ? 'bg-primary/20 text-primary' :
                           stageColor === 'destructive' ? 'bg-destructive/20 text-destructive' :
                           'bg-red-600/20 text-red-500'}`
                        : 'bg-muted/50 text-muted-foreground group-hover:text-foreground'
                    }`}>
                      <phase.icon className="w-6 h-6" />
                    </div>

                    {/* Title */}
                    <h4 className={`font-display font-bold mb-1 transition-colors ${
                      isActive ? 'text-foreground' : 'text-foreground/80'
                    }`}>
                      {phase.title}
                    </h4>

                    {/* Description */}
                    <p className="text-xs text-muted-foreground leading-relaxed mb-3">
                      {phase.desc}
                    </p>

                    {/* Expandable details */}
                    <div className={`space-y-2 overflow-hidden transition-all duration-300 ${
                      isActive ? 'max-h-32 opacity-100' : 'max-h-0 opacity-0'
                    }`}>
                      <p className="text-xs text-foreground/80 leading-relaxed">
                        {phase.details}
                      </p>
                      <div className="flex flex-wrap gap-1">
                        {phase.tactics.map((tactic, i) => (
                          <span 
                            key={i}
                            className={`text-[10px] px-1.5 py-0.5 rounded font-medium ${
                              stageColor === 'primary' ? 'bg-primary/10 text-primary' :
                              stageColor === 'destructive' ? 'bg-destructive/10 text-destructive' :
                              'bg-red-600/10 text-red-500'
                            }`}
                          >
                            {tactic}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Mobile - Vertical Kill Chain */}
      <div className="lg:hidden">
        <div className="relative pl-12">
          {/* Vertical line */}
          <div 
            className="absolute left-5 top-0 bottom-0 w-1 rounded-full"
            style={{
              background: 'linear-gradient(180deg, hsl(var(--primary)) 0%, hsl(var(--primary)) 40%, hsl(var(--destructive)) 41%, hsl(var(--destructive)) 82%, #dc2626 83%, #dc2626 100%)'
            }}
          />

          <div className="space-y-4">
            {phases.map((phase, index) => {
              const stageColor = phase.stage === 'preparation' ? 'primary' : 
                                 phase.stage === 'attack' ? 'destructive' : 'red-600';
              
              return (
                <div key={index} className="relative">
                  {/* Node */}
                  <div className={`absolute left-[-30px] w-10 h-10 rounded-xl flex items-center justify-center border-2 bg-card ${
                    stageColor === 'primary' ? 'border-primary/50 text-primary' :
                    stageColor === 'destructive' ? 'border-destructive/50 text-destructive' :
                    'border-red-600/50 text-red-500'
                  }`}>
                    <phase.icon className="w-5 h-5" />
                  </div>

                  {/* Content */}
                  <div className={`p-4 rounded-2xl border bg-card ${
                    stageColor === 'primary' ? 'border-primary/20' :
                    stageColor === 'destructive' ? 'border-destructive/20' :
                    'border-red-600/20'
                  }`}>
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <span className={`inline-block text-xs font-semibold px-2 py-0.5 rounded-full mb-2 ${
                          stageColor === 'primary' ? 'bg-primary/10 text-primary' :
                          stageColor === 'destructive' ? 'bg-destructive/10 text-destructive' :
                          'bg-red-600/10 text-red-500'
                        }`}>
                          {stageInfo[phase.stage].label}
                        </span>
                        <h4 className="font-display font-bold text-foreground">
                          {phase.title}
                        </h4>
                      </div>
                      <span className="text-lg font-bold text-muted-foreground/20">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </div>
                    
                    <p className="text-sm text-muted-foreground mb-2">{phase.desc}</p>
                    <p className="text-xs text-foreground/70 mb-3">{phase.details}</p>
                    
                    <div className="flex flex-wrap gap-1.5">
                      {phase.tactics.map((tactic, i) => (
                        <span 
                          key={i}
                          className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                            stageColor === 'primary' ? 'bg-primary/10 text-primary' :
                            stageColor === 'destructive' ? 'bg-destructive/10 text-destructive' :
                            'bg-red-600/10 text-red-500'
                          }`}
                        >
                          {tactic}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Footer info */}
      <div className="mt-8 p-4 rounded-xl bg-muted/30 border border-border/50 text-center">
        <p className="text-sm text-muted-foreground">
          Модель <span className="font-semibold text-foreground">Cyber Kill Chain®</span> описывает последовательность этапов продвинутой целевой атаки (APT)
        </p>
      </div>
    </div>
  );
};

export default RedTeamKillChainInfographic;
