import { useState } from "react";
import { ArrowUpRight, Building2, FileCheck, Flag, Globe, MapPin, Radar, ShieldCheck } from "lucide-react";

interface GlobeLocation {
  id: string;
  region: string;
  country: string;
  project: string;
  summary: string;
  icon: React.ReactNode;
  x: number;
  y: number;
}

const locations: GlobeLocation[] = [
  {
    id: "belarus",
    region: "Восточная Европа",
    country: "Беларусь",
    project: "Комплексные проекты для банковского и корпоративного сектора",
    summary: "Пентест веба, внутренней инфраструктуры и сценарии социальной инженерии.",
    icon: <Building2 className="h-4 w-4" />,
    x: 540,
    y: 150,
  },
  {
    id: "usa",
    region: "Северная Америка",
    country: "США",
    project: "Подготовка к ISO 27001 и оценка зрелости процессов ИБ",
    summary: "Работа с документацией, контрольными мерами и техническими рисками перед аудитом.",
    icon: <FileCheck className="h-4 w-4" />,
    x: 220,
    y: 165,
  },
  {
    id: "qatar",
    region: "Ближний Восток",
    country: "Катар",
    project: "Пентест мобильных приложений и API для чувствительных сервисов",
    summary: "Проверка мобильных клиентов, backend-логики и сценариев аутентификации.",
    icon: <Flag className="h-4 w-4" />,
    x: 585,
    y: 215,
  },
];

const contours = [
  "M78 106c42-27 95-41 149-34 41 5 68 18 87 40 19 20 27 43 39 71 12 27 24 42 41 53 16 12 24 28 18 44-10 29-38 39-73 44-25 4-50 4-74 12-19 7-28 23-44 19-25-7-49-31-73-55-27-27-50-58-52-94-1-37 22-76 52-100z",
  "M217 284c24-7 44-7 60 5 16 12 29 34 43 69 12 28 19 57 18 88-1 31-9 63-26 95-16 31-33 47-55 52-21 4-42-5-57-25-14-17-19-42-20-72-1-36 2-75 11-116 8-36 14-69 26-96z",
  "M451 84c25-10 57-18 92-17 32 0 60 6 82 17 21 11 36 28 49 49 10 17 12 33 5 48-8 18-24 29-49 36-23 7-51 11-84 10-32 0-61-4-83-13-23-9-36-25-42-48-6-23 0-48 12-82 4-10 10-16 18-20z",
  "M461 224c18-8 42-12 71-8 30 3 57 14 80 31 20 15 33 37 41 68 10 37 8 77-3 119-10 36-30 66-60 90-29 24-61 33-97 30-34-4-58-20-74-47-16-29-25-63-32-102-7-38-6-71 2-100 11-43 35-68 72-81z",
  "M598 69c51-12 111-16 170-8 48 6 92 20 127 45 31 22 49 51 58 85 8 32 1 60-18 80-18 20-46 33-85 39-44 7-90 8-137 0-36-6-73-8-112-22-33-12-57-34-71-69-10-26-13-53-6-77 9-34 33-58 74-73z",
  "M711 322c28-9 62-11 92-2 31 10 54 28 69 54 13 22 14 47 5 74-8 24-25 43-53 56-29 13-60 17-95 8-33-8-57-26-71-57-12-28-11-55 2-82 13-28 29-42 51-51z",
  "M618 222c18-7 42-10 70-7 25 3 48 12 65 27 16 13 21 30 17 47-4 15-16 28-37 37-20 10-44 14-71 14-26-1-47-8-66-22-18-14-27-30-24-52 2-18 16-33 46-44z",
];

const InteractiveGlobe = () => {
  const [hoveredLocation, setHoveredLocation] = useState<string>(locations[0].id);
  const activeLocation = locations.find((location) => location.id === hoveredLocation) ?? locations[0];

  return (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,1.25fr)_360px]">
      <div className="relative overflow-hidden rounded-[32px] border border-primary/15 bg-card/80 p-4 shadow-card backdrop-blur-sm sm:p-6 lg:p-8">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,hsl(var(--primary)/0.12),transparent_40%),radial-gradient(circle_at_bottom_right,hsl(var(--accent)/0.1),transparent_35%)]" />
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(hsl(var(--primary)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--primary)) 1px, transparent 1px)",
            backgroundSize: "54px 54px",
          }}
        />

        <div className="relative flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              <Globe className="h-3.5 w-3.5" />
              Project footprint
            </p>
            <h3 className="mt-4 font-display text-2xl font-bold text-foreground sm:text-3xl">Международные проекты с локальным контекстом</h3>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              Подстраиваем формат работ под отрасль, среду и требования заказчика: от банковских систем и внутренних сетей до мобильных приложений и подготовки к соответствию стандартам.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:min-w-[220px]">
            {[
              { label: "Регионы", value: "3" },
              { label: "Ключевые форматы", value: "Web / API / Mobile" },
            ].map((item) => (
              <div key={item.label} className="rounded-2xl border border-border/50 bg-background/70 p-4 text-center">
                <div className="font-display text-lg font-bold text-foreground">{item.value}</div>
                <div className="mt-1 text-xs text-muted-foreground">{item.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_280px]">
          <div className="overflow-hidden rounded-[28px] border border-border/50 bg-slate-950/70 p-3 shadow-2xl shadow-primary/5">
            <svg viewBox="0 0 980 520" className="h-auto w-full">
              <defs>
                <linearGradient id="ocean" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#07111f" />
                  <stop offset="100%" stopColor="#0c1c2f" />
                </linearGradient>
                <linearGradient id="land" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="rgba(51, 211, 202, 0.30)" />
                  <stop offset="100%" stopColor="rgba(51, 211, 202, 0.10)" />
                </linearGradient>
                <filter id="marker-glow" x="-150%" y="-150%" width="300%" height="300%">
                  <feGaussianBlur stdDeviation="7" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              <rect width="980" height="520" rx="24" fill="url(#ocean)" />

              <g stroke="rgba(81, 193, 255, 0.12)" strokeWidth="1">
                {[70, 140, 210, 280, 350, 420].map((y) => (
                  <line key={`h-${y}`} x1="0" y1={y} x2="980" y2={y} />
                ))}
                {[98, 196, 294, 392, 490, 588, 686, 784, 882].map((x) => (
                  <line key={`v-${x}`} x1={x} y1="0" x2={x} y2="520" />
                ))}
              </g>

              <g fill="url(#land)" stroke="rgba(111, 255, 243, 0.20)" strokeWidth="1.5">
                {contours.map((path) => (
                  <path key={path} d={path} />
                ))}
              </g>

              <g stroke="rgba(95, 239, 220, 0.22)" strokeWidth="1.4" strokeDasharray="7 7">
                <path d={`M ${locations[1].x} ${locations[1].y} C 340 120, 460 120, ${locations[0].x} ${locations[0].y}`} />
                <path d={`M ${locations[2].x} ${locations[2].y} C 600 180, 575 170, ${locations[0].x} ${locations[0].y}`} />
              </g>

              {locations.map((location) => {
                const isActive = location.id === hoveredLocation;
                return (
                  <g
                    key={location.id}
                    onMouseEnter={() => setHoveredLocation(location.id)}
                    onMouseLeave={() => setHoveredLocation(location.id)}
                    style={{ cursor: "pointer" }}
                  >
                    <circle cx={location.x} cy={location.y} r={isActive ? 26 : 19} fill="none" stroke="rgba(80, 255, 230, 0.45)" strokeWidth="2">
                      <animate attributeName="r" values={isActive ? "20;28;20" : "15;21;15"} dur="2.4s" repeatCount="indefinite" />
                      <animate attributeName="opacity" values={isActive ? "0.7;0.15;0.7" : "0.45;0.1;0.45"} dur="2.4s" repeatCount="indefinite" />
                    </circle>
                    <circle cx={location.x} cy={location.y} r={isActive ? 10 : 8} fill="#41f5df" filter="url(#marker-glow)" />
                    <circle cx={location.x} cy={location.y} r={isActive ? 5 : 4} fill="#ffffff" />
                    <g transform={`translate(${location.x + 16} ${location.y - 14})`}>
                      <rect
                        width="148"
                        height="40"
                        rx="12"
                        fill={isActive ? "rgba(10, 20, 34, 0.95)" : "rgba(10, 20, 34, 0.82)"}
                        stroke={isActive ? "rgba(80, 255, 230, 0.55)" : "rgba(80, 255, 230, 0.18)"}
                      />
                      <text x="12" y="17" fill="#d7fef8" fontSize="11" fontWeight="700">
                        {location.country}
                      </text>
                      <text x="12" y="30" fill="rgba(215,254,248,0.68)" fontSize="10">
                        {location.region}
                      </text>
                    </g>
                  </g>
                );
              })}
            </svg>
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
                </div>
              </div>
            </div>

            <div className="grid gap-4">
              {locations.map((location) => {
                const isActive = location.id === hoveredLocation;
                return (
                  <button
                    key={location.id}
                    type="button"
                    onMouseEnter={() => setHoveredLocation(location.id)}
                    onFocus={() => setHoveredLocation(location.id)}
                    className={`rounded-3xl border p-5 text-left transition-all duration-300 ${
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

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-1">
              {[
                {
                  icon: Radar,
                  title: "Фокус на реальном риске",
                  text: "Работаем не только по чек-листу, а по сценариям эксплуатации, ролям и критичным маршрутам в продукте.",
                },
                {
                  icon: ShieldCheck,
                  title: "Адаптация под среду",
                  text: "Учитываем ограничения production, требования регуляторов и формат взаимодействия с внутренними командами заказчика.",
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="rounded-3xl border border-border/50 bg-card/70 p-5">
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
        </div>
      </div>
    </div>
  );
};

export default InteractiveGlobe;
