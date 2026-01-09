import { Shield, FileCheck, Server, Database, Lock, CheckCircle2, ArrowRight } from "lucide-react";

const AuditProcessInfographic = () => {
  const standards = [
    { 
      title: "ISO 27001", 
      subtitle: "Международный стандарт",
      icon: Shield,
      color: "primary",
      items: ["Политики безопасности", "Управление рисками", "Контроль доступа"]
    },
    { 
      title: "PCI DSS", 
      subtitle: "Безопасность платежей",
      icon: Lock,
      color: "primary",
      items: ["Защита данных карт", "Шифрование", "Мониторинг"]
    },
    { 
      title: "НЦЗПД", 
      subtitle: "Персональные данные",
      icon: Database,
      color: "primary",
      items: ["Обработка ПДн", "Согласия", "Хранение данных"]
    },
    { 
      title: "Инфраструктура", 
      subtitle: "Технический аудит",
      icon: Server,
      color: "primary",
      items: ["Сетевая архитектура", "Конфигурации", "Патч-менеджмент"]
    },
  ];

  const auditSteps = [
    { title: "Планирование", desc: "Определение scope и целей" },
    { title: "Сбор данных", desc: "Анализ документации и систем" },
    { title: "Оценка", desc: "Выявление несоответствий" },
    { title: "Отчёт", desc: "Рекомендации и план действий" },
  ];

  return (
    <div className="w-full max-w-6xl mx-auto space-y-12">
      {/* Central Shield with Orbiting Standards */}
      <div className="relative py-8">
        <div className="flex flex-col lg:flex-row items-center justify-center gap-8">
          {/* Central Shield */}
          <div className="relative flex-shrink-0">
            {/* Outer glow */}
            <div className="absolute inset-0 rounded-full bg-primary/20 blur-3xl" />
            
            {/* Animated rings */}
            <div className="absolute inset-[-20px] rounded-full border border-primary/20 animate-[spin_20s_linear_infinite]" />
            <div className="absolute inset-[-40px] rounded-full border border-primary/10 animate-[spin_30s_linear_infinite_reverse]" />
            
            {/* Shield container */}
            <div className="relative w-40 h-40 rounded-full bg-gradient-to-br from-primary/30 to-primary/10 border-4 border-primary/50 flex items-center justify-center shadow-2xl shadow-primary/20">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center">
                <CheckCircle2 className="w-12 h-12 text-primary-foreground" strokeWidth={2} />
              </div>
            </div>
            
            {/* Label */}
            <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap">
              <span className="text-sm font-medium text-foreground bg-card px-4 py-2 rounded-full border border-border shadow-lg">
                Комплексный аудит
              </span>
            </div>
          </div>
          
          {/* Standards grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mt-8 lg:mt-0">
            {standards.map((standard, index) => (
              <div
                key={index}
                className="group relative overflow-hidden"
              >
                {/* Glow */}
                <div className="absolute inset-0 rounded-2xl bg-primary/5 blur-xl opacity-0 group-hover:opacity-100 transition-all duration-500" />
                
                {/* Card */}
                <div className="relative p-5 rounded-2xl bg-gradient-to-br from-card via-card to-primary/5 border border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10">
                  {/* Header */}
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                      <standard.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-display font-bold text-foreground text-lg">
                        {standard.title}
                      </h4>
                      <p className="text-muted-foreground text-sm">{standard.subtitle}</p>
                    </div>
                  </div>
                  
                  {/* Items */}
                  <ul className="space-y-2">
                    {standard.items.map((item, itemIndex) => (
                      <li key={itemIndex} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  
                  {/* Connection line to center */}
                  <div className="hidden lg:block absolute left-0 top-1/2 -translate-x-full w-8 h-px bg-gradient-to-l from-primary/30 to-transparent" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Audit Process Steps */}
      <div className="p-8 rounded-3xl bg-gradient-to-br from-card/80 to-card border border-border/50">
        <h4 className="font-display text-xl font-semibold text-foreground mb-8 text-center">
          Этапы проведения аудита
        </h4>
        
        <div className="flex flex-col md:flex-row items-stretch justify-between gap-4">
          {auditSteps.map((step, index) => (
            <div key={index} className="flex items-center flex-1">
              <div className="flex-1 group">
                <div className="relative p-5 rounded-xl bg-background/50 border border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-lg h-full">
                  {/* Step number */}
                  <div className="absolute -top-3 left-4 w-7 h-7 rounded-full bg-primary text-primary-foreground text-sm font-bold flex items-center justify-center shadow-lg">
                    {index + 1}
                  </div>
                  
                  <h5 className="font-display font-semibold text-foreground mt-2 mb-2">
                    {step.title}
                  </h5>
                  <p className="text-muted-foreground text-sm">{step.desc}</p>
                </div>
              </div>
              
              {/* Arrow */}
              {index < auditSteps.length - 1 && (
                <div className="hidden md:flex flex-shrink-0 px-2">
                  <ArrowRight className="w-5 h-5 text-primary/40" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AuditProcessInfographic;
