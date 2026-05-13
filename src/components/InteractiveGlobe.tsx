import { useState } from "react";
import { ArrowUpRight, Building2, FileCheck, Flag, Globe, MapPin, Radar, ShieldCheck } from "lucide-react";

interface GlobeLocation {
  id: string;
  region: string;
  country: string;
  project: string;
  summary: string;
  formats: string[];
  icon: React.ReactNode;
  markerX: number;
  markerY: number;
  labelX: number;
  labelY: number;
  countryPath: string;
}

const locations: GlobeLocation[] = [
  {
    id: "usa",
    region: "Северная Америка",
    country: "США",
    project: "Подготовка к ISO 27001 и оценка зрелости процессов ИБ",
    summary:
      "Работа с документацией, контрольными мерами и техническими рисками перед аудитом и трансформацией внутренних процессов безопасности.",
    formats: ["Подготовка к аудиту", "Контрольные меры", "Зрелость процессов"],
    icon: <FileCheck className="h-4 w-4" />,
    markerX: 228,
    markerY: 179,
    labelX: 150,
    labelY: 118,
    countryPath:
      "M178 146 L191 142 L205 145 L216 141 L227 144 L239 149 L248 157 L260 159 L269 170 L265 180 L254 183 L247 191 L235 196 L222 193 L211 198 L201 195 L194 187 L185 183 L177 173 L170 165 L173 155 Z",
  },
  {
    id: "belarus",
    region: "Восточная Европа",
    country: "Беларусь",
    project: "Комплексные проекты для банковского и корпоративного сектора",
    summary:
      "Пентест веб-приложений, внутренней инфраструктуры, Active Directory и сценарии социальной инженерии с учётом ограничений промышленной среды.",
    formats: ["Веб", "Внутренняя сеть", "Социальная инженерия"],
    icon: <Building2 className="h-4 w-4" />,
    markerX: 544,
    markerY: 159,
    labelX: 575,
    labelY: 108,
    countryPath: "M538 152 L545 150 L552 153 L554 160 L548 165 L541 164 L536 159 Z",
  },
  {
    id: "qatar",
    region: "Ближний Восток",
    country: "Катар",
    project: "Пентест мобильных приложений и API для чувствительных сервисов",
    summary:
      "Проверка мобильных клиентов, backend-логики, сценариев аутентификации и устойчивости интеграций для чувствительных цифровых сервисов.",
    formats: ["Мобильные приложения", "API", "Сценарии аутентификации"],
    icon: <Flag className="h-4 w-4" />,
    markerX: 605,
    markerY: 228,
    labelX: 634,
    labelY: 190,
    countryPath: "M602 224 L607 223 L610 228 L609 236 L605 241 L600 236 L600 228 Z",
  },
];

const continentContours = [
  "M117 144c18-29 54-53 101-67 58-17 112-17 149-6 31 10 57 29 73 54 9 15 11 34 2 50-11 20-34 29-64 35-22 4-42 10-59 24-14 11-22 28-39 36-26 13-58 11-88 0-38-13-71-38-89-74-10-20-15-37-13-52 1-1 1-1 1 0z",
  "M258 251c20-10 42-9 59 2 18 12 31 35 41 63 13 39 17 80 10 121-5 31-17 58-34 81-15 19-34 26-53 21-19-5-34-22-43-45-11-27-12-63-7-103 5-38 13-74 27-105z",
  "M420 113c14-15 34-24 57-27 25-3 48 4 62 18 12 11 15 25 11 38-4 15-18 24-40 29-26 5-47 13-57 27-11 15-11 33-18 48-8 20-26 29-52 29-23 0-41-7-51-21-10-13-10-31-1-52 12-28 37-46 89-89z",
  "M476 232c27-21 59-29 94-25 33 4 60 19 79 42 21 25 31 56 31 94 0 42-12 79-36 111-24 31-57 48-93 48-40 0-74-16-97-44-24-30-36-70-34-115 1-47 18-84 56-111z",
  "M528 116c32-29 74-49 128-58 62-11 129-6 185 14 44 16 74 40 89 73 13 28 10 55-10 79-22 28-58 43-106 46-54 4-103 9-138 27-31 16-47 42-74 55-23 11-56 13-85 5-29-8-53-25-68-49-17-29-22-63-14-99 9-40 32-70 93-93z",
  "M686 332c17-13 39-22 64-24 31-3 60 5 79 23 18 18 25 42 22 67-3 24-16 46-38 61-25 17-56 24-87 18-28-5-49-20-60-43-11-23-10-48 0-70 4-9 11-22 20-32z",
  "M814 382c20-10 43-12 63-5 19 7 31 21 35 40 3 16-1 31-14 43-14 14-33 22-56 24-24 2-44-3-58-16-13-11-19-27-16-44 3-20 18-34 46-42z",
  "M211 95c13-11 31-18 48-18 17 0 29 6 34 16 6 11 2 24-11 35-14 11-31 17-46 15-16-1-28-8-31-19-3-10 0-20 6-29z",
];

const regionHighlights = [
  {
    icon: Radar,
    title: "Фокус на реальном риске",
    text: "Выстраиваем проверку вокруг ролей, маршрутов данных и сценариев эксплуатации, которые действительно важны для бизнеса заказчика.",
  },
  {
    icon: ShieldCheck,
    title: "Адаптация под среду",
    text: "Учитываем требования регуляторов, ограничения промышленной среды, внутренние процессы клиента и формат взаимодействия с командами.",
  },
];

const InteractiveGlobe = () => {
  const [activeLocationId, setActiveLocationId] = useState<string>(locations[1].id);
  const activeLocation = locations.find((location) => location.id === activeLocationId) ?? locations[0];

  return (
    <div className="relative overflow-hidden rounded-[28px] border border-primary/15 bg-card/90 p-4 shadow-card backdrop-blur-sm sm:rounded-[32px] sm:p-6 lg:p-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,hsl(var(--primary)/0.08),transparent_32%),radial-gradient(circle_at_bottom_right,hsl(var(--accent)/0.10),transparent_36%)]" />

      <div className="relative space-y-6 lg:space-y-8">
        <div className="flex flex-col gap-5 xl:flex-row xl:items-end xl:justify-between">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              <Globe className="h-3.5 w-3.5" />
              География проектов
            </p>
            <h3 className="mt-4 font-display text-2xl font-bold text-foreground sm:text-3xl">Международные проекты с локальным пониманием среды</h3>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              Работаем с проектами в разных регионах и адаптируем формат проверки под отраслевой контекст, ограничения инфраструктуры и ожидания внутренних команд заказчика.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 xl:min-w-[460px]">
            {[
              { label: "Активные регионы", value: "3" },
              { label: "Ключевые форматы", value: "Веб / API / Mobile" },
              { label: "Подход", value: "Ориентация на реальный риск" },
            ].map((item) => (
              <div key={item.label} className="rounded-2xl border border-border/50 bg-background/75 p-4 text-center">
                <div className="font-display text-lg font-bold text-foreground">{item.value}</div>
                <div className="mt-1 text-xs text-muted-foreground">{item.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-6 xl:grid-cols-[minmax(0,1.08fr)_340px]">
          <div className="space-y-4 sm:space-y-5">
            <div className="rounded-[24px] border border-border/50 bg-background/80 p-3 sm:p-4">
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">Стилизованная карта мира</span>
                <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">Выделены страны с подтверждённым проектным опытом</span>
              </div>

              <div className="overflow-hidden rounded-[22px] border border-blue-100 bg-white shadow-[0_18px_50px_rgba(37,99,235,0.08)]">
                <div className="aspect-[16/10] w-full sm:aspect-[16/9]">
                  <svg viewBox="0 0 1000 520" className="h-full w-full" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Карта мира с выделенными странами: США, Беларусь и Катар">
                    <defs>
                      <filter id="location-glow" x="-150%" y="-150%" width="300%" height="300%">
                        <feGaussianBlur stdDeviation="10" result="blur" />
                        <feMerge>
                          <feMergeNode in="blur" />
                          <feMergeNode in="SourceGraphic" />
                        </feMerge>
                      </filter>
                    </defs>

                    <rect width="1000" height="520" fill="#f8fbff" />

                    <g stroke="#dbeafe" strokeWidth="1">
                      {[70, 140, 210, 280, 350, 420].map((y) => (
                        <line key={`lat-${y}`} x1="0" y1={y} x2="1000" y2={y} />
                      ))}
                      {[90, 180, 270, 360, 450, 540, 630, 720, 810, 900].map((x) => (
                        <line key={`lon-${x}`} x1={x} y1="0" x2={x} y2="520" />
                      ))}
                    </g>

                    <g fill="#5b92d5" stroke="#ffffff" strokeWidth="1.8">
                      {continentContours.map((path) => (
                        <path key={path} d={path} />
                      ))}
                    </g>

                    <g>
                      {locations.map((location) => {
                        const isActive = location.id === activeLocationId;

                        return (
                          <path
                            key={location.id}
                            d={location.countryPath}
                            fill={isActive ? "#0f4fa8" : "#245fbd"}
                            stroke="#ffffff"
                            strokeWidth="2"
                            opacity={1}
                          />
                        );
                      })}
                    </g>

                    <g stroke="#6ea8e8" strokeWidth="2.5" strokeDasharray="7 8" fill="none" opacity="0.65">
                      <path d={`M ${locations[0].markerX} ${locations[0].markerY} C 365 118, 470 122, ${locations[1].markerX} ${locations[1].markerY}`} />
                      <path d={`M ${locations[1].markerX} ${locations[1].markerY} C 575 178, 592 188, ${locations[2].markerX} ${locations[2].markerY}`} />
                    </g>

                    {locations.map((location) => {
                      const isActive = location.id === activeLocationId;

                      return (
                        <g
                          key={location.id}
                          onMouseEnter={() => setActiveLocationId(location.id)}
                          onClick={() => setActiveLocationId(location.id)}
                          style={{ cursor: "pointer" }}
                        >
                          <circle cx={location.markerX} cy={location.markerY} r={isActive ? 18 : 14} fill="none" stroke="#60a5fa" strokeWidth="2" opacity={isActive ? 0.55 : 0.35}>
                            <animate attributeName="r" values={isActive ? "12;18;12" : "10;14;10"} dur="2.4s" repeatCount="indefinite" />
                            <animate attributeName="opacity" values={isActive ? "0.65;0.2;0.65" : "0.45;0.14;0.45"} dur="2.4s" repeatCount="indefinite" />
                          </circle>
                          <circle cx={location.markerX} cy={location.markerY} r={isActive ? 7 : 6} fill="#0f4fa8" filter="url(#location-glow)" />
                          <circle cx={location.markerX} cy={location.markerY} r="3" fill="#ffffff" />
                        </g>
                      );
                    })}

                    <g transform={`translate(${activeLocation.labelX} ${activeLocation.labelY})`}>
                      <rect width="170" height="48" rx="14" fill="#ffffff" stroke="#bfdbfe" strokeWidth="1.5" />
                      <text x="14" y="20" fill="#0f172a" fontSize="12" fontWeight="700">
                        {activeLocation.country}
                      </text>
                      <text x="14" y="35" fill="#64748b" fontSize="10.5">
                        {activeLocation.region}
                      </text>
                    </g>
                  </svg>
                </div>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {regionHighlights.map((item) => {
                const Icon = item.icon;

                return (
                  <div key={item.title} className="rounded-[24px] border border-border/50 bg-card/70 p-5">
                    <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h4 className="font-display text-base font-semibold text-foreground">{item.title}</h4>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="space-y-4">
            <div className="rounded-[24px] border border-primary/15 bg-primary/5 p-5">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  {activeLocation.icon}
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-display text-lg font-semibold text-foreground">{activeLocation.country}</p>
                    <span className="rounded-full bg-background px-2.5 py-1 text-xs font-medium text-primary">{activeLocation.region}</span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-foreground">{activeLocation.project}</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{activeLocation.summary}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {activeLocation.formats.map((format) => (
                      <span key={format} className="rounded-full border border-border/50 bg-background/80 px-3 py-1 text-xs text-muted-foreground">
                        {format}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="grid gap-3">
              {locations.map((location) => {
                const isActive = location.id === activeLocationId;

                return (
                  <button
                    key={location.id}
                    type="button"
                    onMouseEnter={() => setActiveLocationId(location.id)}
                    onFocus={() => setActiveLocationId(location.id)}
                    onClick={() => setActiveLocationId(location.id)}
                    className={`rounded-[22px] border p-4 text-left transition-all duration-300 sm:p-5 ${
                      isActive
                        ? "border-primary/35 bg-primary/10 shadow-lg shadow-primary/10"
                        : "border-border/50 bg-card/70 hover:border-primary/20 hover:bg-background/70"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-muted-foreground">
                          <MapPin className="h-3.5 w-3.5 text-primary" />
                          {location.region}
                        </div>
                        <h4 className="mt-2 font-display text-lg font-semibold text-foreground">{location.country}</h4>
                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{location.project}</p>
                      </div>
                      <ArrowUpRight className={`h-4 w-4 shrink-0 ${isActive ? "text-primary" : "text-muted-foreground"}`} />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InteractiveGlobe;
