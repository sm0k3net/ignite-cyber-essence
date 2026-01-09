import { Mail, Phone, MessageSquare, UserX, DoorOpen, Gift, ArrowDown } from "lucide-react";

const SocialEngineeringInfographic = () => {
  const attackVectors = [
    { icon: Mail, title: "Фишинг", desc: "Поддельные письма и сайты", color: "primary" },
    { icon: Phone, title: "Вишинг", desc: "Телефонные атаки", color: "destructive" },
    { icon: MessageSquare, title: "Смишинг", desc: "SMS-атаки", color: "primary" },
    { icon: UserX, title: "Претекстинг", desc: "Ложный контекст", color: "accent" },
    { icon: DoorOpen, title: "Тейлгейтинг", desc: "Физический доступ", color: "destructive" },
    { icon: Gift, title: "Baiting", desc: "Ловушки на носителях", color: "primary" },
  ];

  const processSteps = [
    { step: 1, title: "Планирование", desc: "Определение целей и сценариев атак" },
    { step: 2, title: "Подготовка", desc: "Создание фишинговых материалов" },
    { step: 3, title: "Атака", desc: "Проведение контролируемых атак" },
    { step: 4, title: "Анализ", desc: "Оценка реакции сотрудников" },
    { step: 5, title: "Обучение", desc: "Тренинги по результатам тестов" },
  ];

  return (
    <div className="w-full max-w-5xl mx-auto space-y-16">
      {/* Attack vectors grid */}
      <div>
        <h4 className="font-display text-xl font-semibold text-foreground mb-6 text-center">
          Векторы атак социальной инженерии
        </h4>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {attackVectors.map((vector, index) => (
            <div
              key={index}
              className="group relative overflow-hidden"
            >
              {/* Glow effect */}
              <div className={`absolute inset-0 rounded-2xl bg-${vector.color}/10 blur-xl opacity-0 group-hover:opacity-100 transition-all duration-500`} />
              
              {/* Card */}
              <div className={`relative p-6 rounded-2xl bg-gradient-to-br from-card via-card to-${vector.color}/5 border border-border/50 hover:border-${vector.color}/50 transition-all duration-300 hover:shadow-xl hover:shadow-${vector.color}/10 hover:-translate-y-1`}>
                {/* Icon container */}
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br from-${vector.color}/20 to-${vector.color}/5 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <vector.icon className={`w-7 h-7 text-${vector.color}`} />
                </div>
                
                {/* Content */}
                <h5 className="font-display font-semibold text-foreground text-lg mb-1">
                  {vector.title}
                </h5>
                <p className="text-muted-foreground text-sm">{vector.desc}</p>
                
                {/* Decorative corner */}
                <div className={`absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-${vector.color}/10 to-transparent rounded-bl-3xl`} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Process flow */}
      <div className="relative p-8 rounded-3xl bg-gradient-to-br from-card/80 to-card border border-border/50">
        <h4 className="font-display text-xl font-semibold text-foreground mb-8 text-center">
          Процесс тестирования
        </h4>
        
        {/* Timeline */}
        <div className="relative">
          {/* Center line - desktop */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 -translate-x-1/2">
            <div className="h-full bg-gradient-to-b from-primary via-destructive to-primary/30 rounded-full" />
          </div>
          
          {/* Center line - mobile */}
          <div className="md:hidden absolute left-6 top-0 bottom-0 w-0.5">
            <div className="h-full bg-gradient-to-b from-primary via-destructive to-primary/30 rounded-full" />
          </div>
          
          <div className="space-y-6">
            {processSteps.map((item, index) => (
              <div
                key={index}
                className={`relative flex items-center gap-4 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Content - left/right on desktop, always right on mobile */}
                <div className={`flex-1 ${index % 2 === 0 ? "md:text-right" : "md:text-left"} ml-16 md:ml-0`}>
                  <div className={`inline-block p-5 rounded-xl bg-background/80 backdrop-blur-sm border border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-lg ${index % 2 === 0 ? "md:ml-auto" : ""}`}>
                    <div className={`flex items-center gap-2 mb-2 ${index % 2 === 0 ? "md:flex-row-reverse" : ""}`}>
                      <span className="text-xs font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-full">
                        Этап {item.step}
                      </span>
                    </div>
                    <h5 className="font-display font-semibold text-foreground text-lg mb-1">
                      {item.title}
                    </h5>
                    <p className="text-muted-foreground text-sm">{item.desc}</p>
                  </div>
                </div>
                
                {/* Center node */}
                <div className="absolute left-6 md:left-1/2 md:-translate-x-1/2 z-10">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center text-primary-foreground font-bold shadow-lg shadow-primary/30 border-4 border-background">
                    {item.step}
                  </div>
                </div>
                
                {/* Spacer for other side - desktop only */}
                <div className="hidden md:block flex-1" />
              </div>
            ))}
          </div>
          
          {/* Arrow at bottom */}
          <div className="flex justify-center mt-6">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center animate-bounce">
              <ArrowDown className="w-5 h-5 text-primary" />
            </div>
          </div>
        </div>
        
        {/* Result badge */}
        <div className="mt-8 text-center">
          <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/30">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="font-medium text-foreground">Повышение осведомлённости сотрудников</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SocialEngineeringInfographic;
