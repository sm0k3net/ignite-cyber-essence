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
  x: number;
  y: number;
  labelAlign?: "left" | "right";
}

const locations: GlobeLocation[] = [
  {
    id: "usa",
    region: "Северная Америка",
    country: "США",
    project: "Подготовка к ISO 27001 и оценка зрелости процессов ИБ",
    summary: "Работа с документацией, контрольными мерами и техническими рисками перед аудитом и трансформацией процессов.",
    formats: ["Governance", "Audit readiness", "Process maturity"],
    icon: <FileCheck className="h-4 w-4" />,
    x: 228,
    y: 178,
    labelAlign: "right",
  },
  {
    id: "belarus",
    region: "Восточная Европа",
    country: "Беларусь",
    project: "Комплексные проекты для банковского и корпоративного сектора",
    summary: "Пентест веба, внутренней инфраструктуры, AD и сценарии социальной инженерии с учётом production-ограничений.",
    formats: ["Web", "Internal", "Social engineering"],
    icon: <Building2 className="h-4 w-4" />,
    x: 544,
    y: 158,
    labelAlign: "left",
  },
  {
    id: "qatar",
    region: "Ближний Восток",
    country: "Катар",
    project: "Пентест мобильных приложений и API для чувствительных сервисов",
    summary: "Проверка мобильных клиентов, backend-логики, сценариев аутентификации и устойчивости интеграций.",
    formats: ["Mobile", "API", "Auth flows"],
    icon: <Flag className="h-4 w-4" />,
    x: 604,
    y: 228,
    labelAlign: "left",
  },
];

const worldContours = [
  "M118 144c18-29 54-53 101-67 58-17 112-17 149-6 31 10 57 29 73 54 9 15 11 34 2 50-11 20-34 29-64 35-22 4-42 10-59 24-14 11-22 28-39 36-26 13-58 11-88 0-38-13-71-38-89-74-10-20-15-37-13-52 1-1 1-1 1 0z",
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
    text: "Работаем не по абстрактному чек-листу, а по ролям, маршрутам данных и сценариям эксплуатации, которые действительно критичны для бизнеса.",
  },
  {
    icon: ShieldCheck,
    title: "Адаптация под среду",
    text: "Учитываем ограничения production, требования регуляторов, внутренние процессы заказчика и формат взаимодействия с их командами.",
  },
];

const InteractiveGlobe = () => {
  const [activeLocationId, setActiveLocationId] = useState<string>(locations[1].id);
  const activeLocation = locations.find((location) => location.id === activeLocationId) ?? locations[0];

  return (
    <div className="relative overflow-hidden rounded-[32px] border border-primary/15 bg-card/80 p-5 shadow-card backdrop-blur-sm sm:p-6 lg:p-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,hsl(var(--primary)/0.12),transparent_34%),radial-gradient(circle_at_bottom_right,hsl(var(--accent)/0.10),transparent_32%)]" />
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(hsl(var(--primary)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--primary)) 1px, transparent 1px)",
          backgroundSize: "52px 52px",
        }}
      />

      <div className="relative">
        <div className="flex flex-col gap-5 xl:flex-row xl:items-end xl:justify-between">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              <Globe className="h-3.5 w-3.5" />
              География проектов
            </p>
            <h3 className="mt-4 font-display text-2xl font-bold text-foreground sm:text-3xl">Международные проекты с локальным контекстом</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
              Формат работ адаптируем под отрасль, среду и требования заказчика: от банковских систем и внутренних сетей до mobile/API-платформ и подготовки к соответствию стандартам.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-3 xl:min-w-[430px]">
            {[
              { label: "Регионы", value: "3" },
              { label: "Ключевые форматы", value: "Web / API / Mobile" },
              { label: "Подход", value: "Risk-based delivery" },
            ].map((item) => (
              <div key={item.label} className="rounded-2xl border border-border/50 bg-background/70 p-4 text-center">
                <div className="font-display text-lg font-bold text-foreground">{item.value}</div>
                <div className="mt-1 text-xs text-muted-foreground">{item.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-6 xl:grid-cols-[minmax(0,1.15fr)_320px]">
          <div className="space-y-4">
            <div className="overflow-hidden rounded-[28px] border border-border/50 bg-slate-950/85 shadow-2xl shadow-primary/5">
              <div className="aspect-[16/10] w-full sm:aspect-[16/9]">
                <svg viewBox="0 0 1000 520" className="h-full w-full" preserveAspectRatio="xMidYMid meet">
                  <defs>
                    <linearGradient id="ocean" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#081120" />
                      <stop offset="100%" stopColor="#0b1a2d" />
                    </linearGradient>
                    <linearGradient id="land" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="rgba(73, 214, 205, 0.32)" />
                      <stop offset="100%" stopColor="rgba(73, 214, 205, 0.12)" />
                    </linearGradient>
                    <filter id="marker-glow" x="-180%" y="-180%" width="360%" height="360%">
                      <feGaussianBlur stdDeviation="8" result="blur" />
                      <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                  </defs>

                  <rect width="1000" height="520" fill="url(#ocean)" />

                  <g stroke="rgba(92, 205, 255, 0.09)" strokeWidth="1">
                    {[65, 130, 195, 260, 325, 390, 455].map((y) => (
                      <line key={`h-${y}`} x1="0" y1={y} x2="1000" y2={y} />
                    ))}
                    {[90, 180, 270, 360, 450, 540, 630, 720, 810, 900].map((x) => (
                      <line key={`v-${x}`} x1={x} y1="0" x2={x} y2="520" />
                    ))}
                  </g>

                  <g fill="url(#land)" stroke="rgba(111, 255, 243, 0.18)" strokeWidth="1.4">
                    {worldContours.map((path) => (
                      <path key={path} d={path} />
                    ))}
                  </g>

                  <g stroke="rgba(95, 239, 220, 0.26)" strokeWidth="1.5" strokeDasharray="7 8" fill="none">
                    <path d={`M ${locations[0].x} ${locations[0].y} C 360 125, 460 128, ${locations[1].x} ${locations[1].y}`} />
                    <path d={`M ${locations[1].x} ${locations[1].y} C 575 176, 590 188, ${locations[2].x} ${locations[2].y}`} />
                  </g>

                  {locations.map((location) => {
                    const isActive = location.id === activeLocationId;
                    const labelWidth = 164;
                    const labelX = location.labelAlign === "right" ? location.x - (labelWidth + 18) : location.x + 18;
                    const labelY = location.y - 16;

                    return (
                      <g
                        key={location.id}
                        onMouseEnter={() => setActiveLocationId(location.id)}
                        onClick={() => setActiveLocationId(location.id)}
                        style={{ cursor: "pointer" }}
                      >
                        <circle cx={location.x} cy={location.y} r={isActive ? 26 : 20} fill="none" stroke="rgba(80, 255, 230, 0.42)" strokeWidth="2">
                          <animate attributeName="r" values={isActive ? "18;27;18" : "14;20;14"} dur="2.6s" repeatCount="indefinite" />
                          <animate attributeName="opacity" values={isActive ? "0.7;0.14;0.7" : "0.45;0.08;0.45"} dur="2.6s" repeatCount="indefinite" />
                        </circle>
                        <circle cx={location.x} cy={location.y} r={isActive ? 9 : 7} fill="#41f5df" filter="url(#marker-glow)" />
                        <circle cx={location.x} cy={location.y} r={isActive ? 4.5 : 3.5} fill="#ffffff" />
                        <g transform={`translate(${labelX} ${labelY})`}>
                          <rect
                            width={labelWidth}
                            height="42"
                            rx="12"
                            fill={isActive ? "rgba(8, 18, 32, 0.95)" : "rgba(8, 18, 32, 0.84)"}
                            stroke={isActive ? "rgba(80, 255, 230, 0.5)" : "rgba(80, 255, 230, 0.16)"}
                          />
                          <text x="12" y="17" fill="#d7fef8" fontSize="11" fontWeight="700">
                            {location.country}
                          </text>
                          <text x="12" y="31" fill="rgba(215,254,248,0.68)" fontSize="10">
                            {location.region}
                          </text>
                        </g>
                      </g>
                    );
                  })}
                </svg>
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
            <div className="rounded-[28px] border border-border/50 bg-background/75 p-5">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  {activeLocation.icon}
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-display text-lg font-semibold text-foreground">{activeLocation.country}</p>
                    <span className="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">{activeLocation.region}</span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{activeLocation.project}</p>
                  <p className="mt-3 text-sm leading-relaxed text-foreground/85">{activeLocation.summary}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {activeLocation.formats.map((format) => (
                      <span key={format} className="rounded-full border border-border/50 bg-card/70 px-3 py-1 text-xs text-muted-foreground">
                        {format}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="grid gap-4">
              {locations.map((location) => {
                const isActive = location.id === activeLocationId;

                return (
                  <button
                    key={location.id}
                    type="button"
                    onMouseEnter={() => setActiveLocationId(location.id)}
                    onFocus={() => setActiveLocationId(location.id)}
                    onClick={() => setActiveLocationId(location.id)}
                    className={`rounded-[24px] border p-5 text-left transition-all duration-300 ${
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
