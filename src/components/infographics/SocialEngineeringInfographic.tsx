const SocialEngineeringInfographic = () => {
  const attackVectors = [
    { icon: "📧", title: "Фишинг", desc: "Поддельные письма" },
    { icon: "📞", title: "Вишинг", desc: "Телефонные атаки" },
    { icon: "💬", title: "Смишинг", desc: "SMS-атаки" },
    { icon: "🎭", title: "Претекстинг", desc: "Ложный контекст" },
    { icon: "🔓", title: "Тейлгейтинг", desc: "Физический доступ" },
    { icon: "🎁", title: "Baiting", desc: "Ловушки на носителях" },
  ];

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* Attack vectors grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-12">
        {attackVectors.map((vector, index) => (
          <div
            key={index}
            className="p-6 rounded-2xl bg-card/80 backdrop-blur-sm border border-border/50 hover:border-primary/50 transition-all duration-300 group hover:shadow-lg hover:shadow-primary/10"
          >
            <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">
              {vector.icon}
            </div>
            <h4 className="font-display font-semibold text-foreground mb-1">
              {vector.title}
            </h4>
            <p className="text-muted-foreground text-sm">{vector.desc}</p>
          </div>
        ))}
      </div>

      {/* Process flow */}
      <div className="relative">
        <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-destructive to-primary/30 -translate-x-1/2" />
        
        <div className="space-y-8">
          {[
            { step: 1, title: "Планирование", desc: "Определение целей и сценариев атак", side: "left" },
            { step: 2, title: "Подготовка", desc: "Создание фишинговых материалов", side: "right" },
            { step: 3, title: "Атака", desc: "Проведение контролируемых атак", side: "left" },
            { step: 4, title: "Анализ", desc: "Оценка реакции сотрудников", side: "right" },
            { step: 5, title: "Обучение", desc: "Тренинги по результатам тестов", side: "left" },
          ].map((item, index) => (
            <div
              key={index}
              className={`flex items-center gap-4 ${
                item.side === "right" ? "flex-row-reverse text-right" : ""
              }`}
            >
              <div className={`flex-1 ${item.side === "right" ? "text-right" : ""}`}>
                <div className="inline-block p-4 rounded-xl bg-card/80 backdrop-blur-sm border border-border/50">
                  <h4 className="font-display font-semibold text-foreground mb-1">
                    {item.title}
                  </h4>
                  <p className="text-muted-foreground text-sm">{item.desc}</p>
                </div>
              </div>
              
              <div className="relative z-10 w-10 h-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold shrink-0">
                {item.step}
              </div>
              
              <div className="flex-1" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SocialEngineeringInfographic;
