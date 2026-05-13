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

// Equirectangular 1000×520 projection
// x = (lon + 180) / 360 * 1000   y = (90 - lat) / 180 * 520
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
    // Kansas: lon=-98, lat=38 → x=228, y=151
    markerX: 228,
    markerY: 151,
    labelX: 115,
    labelY: 96,
    // Simplified USA outline (NW→N border→E coast→Florida→Gulf→SW border→Pacific coast)
    countryPath: "M156,121 L267,119 L289,159 L278,188 L265,173 L231,185 L206,168 L175,168 Z",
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
    // Minsk: lon=27.5, lat=53.9 → x=576, y=104
    markerX: 576,
    markerY: 104,
    labelX: 455,
    labelY: 58,
    // Belarus: lon 23–33, lat 51–56 → x=564–591, y=98–113
    countryPath: "M562,97 L593,97 L593,114 L562,114 Z",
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
    // Doha: lon=51.5, lat=25.3 → x=643, y=187
    markerX: 643,
    markerY: 187,
    labelX: 655,
    labelY: 153,
    // Qatar (enlarged for visibility): lon 50–52, lat 24–27
    countryPath: "M638,181 L648,181 L648,193 L638,193 Z",
  },
];

// Simplified geographically positioned continent outlines (equirectangular 1000×520)
const continentPaths = [
  // North America (including Central America to Panama)
  "M36,75 L70,55 L111,58 L139,63 L194,41 L264,35 L303,55 L347,92 L353,124 L325,134 L267,140 L289,159 L278,188 L265,173 L231,185 L211,206 L250,217 L269,234 L264,234 L250,222 L208,206 L175,168 L156,125 L97,92 L70,97 Z",
  // South America
  "M294,228 L331,228 L342,240 L361,249 L403,275 L403,289 L381,317 L367,340 L353,358 L339,361 L311,424 L292,404 L303,346 L278,283 L278,266 L286,258 Z",
  // Eurasia (Europe + Asia as one landmass, including Arabian Peninsula + India)
  "M475,154 L475,134 L486,122 L486,92 L514,93 L539,55 L667,55 L736,46 L861,49 L972,69 L953,113 L897,127 L858,159 L806,203 L789,258 L744,235 L714,240 L689,198 L647,198 L628,225 L594,172 L572,151 L561,157 L539,154 L519,134 L483,157 Z",
  // Africa
  "M453,157 L525,154 L569,169 L594,172 L619,225 L644,225 L617,258 L611,289 L597,347 L592,369 L550,369 L533,318 L506,249 L453,219 Z",
  // Australia
  "M817,323 L858,289 L903,301 L925,346 L919,372 L886,383 L858,374 L817,374 Z",
  // Greenland
  "M311,35 L417,17 L450,29 L450,63 L381,87 L358,84 Z",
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
  const activeLocation = locations.find((loc) => loc.id === activeLocationId) ?? locations[0];

  return (
    <div className="relative overflow-hidden rounded-[28px] border border-primary/15 bg-card/90 p-4 shadow-card backdrop-blur-sm sm:rounded-[32px] sm:p-6 lg:p-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,hsl(var(--primary)/0.08),transparent_32%),radial-gradient(circle_at_bottom_right,hsl(var(--accent)/0.10),transparent_36%)]" />

      <div className="relative space-y-6 lg:space-y-8">
        {/* Header */}
        <div className="flex flex-col gap-5 xl:flex-row xl:items-end xl:justify-between">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              <Globe className="h-3.5 w-3.5" />
              География проектов
            </p>
            <h3 className="mt-4 font-display text-2xl font-bold text-foreground sm:text-3xl">
              Международные проекты с локальным пониманием среды
            </h3>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              Работаем с проектами в разных регионах и адаптируем формат проверки под отраслевой контекст, ограничения инфраструктуры и ожидания внутренних команд заказчика.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 xl:min-w-[420px]">
            {[
              { label: "Активные регионы", value: "3" },
              { label: "Форматы", value: "Веб / API / Mobile" },
              { label: "Подход", value: "Ориентация на риск" },
            ].map((item) => (
              <div key={item.label} className="rounded-2xl border border-border/50 bg-background/75 p-3 text-center sm:p-4">
                <div className="font-display text-base font-bold text-foreground sm:text-lg">{item.value}</div>
                <div className="mt-1 text-xs text-muted-foreground">{item.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Map + Sidebar */}
        <div className="grid gap-6 xl:grid-cols-[minmax(0,1.08fr)_320px]">
          {/* Map column */}
          <div className="space-y-4 sm:space-y-5">
            {/* SVG Map */}
            <div className="overflow-hidden rounded-[22px] border border-primary/20 bg-[#060e1e] shadow-[0_12px_48px_rgba(59,130,246,0.12)]">
              <div className="aspect-[16/10] w-full sm:aspect-[16/9]">
                <svg
                  viewBox="0 0 1000 520"
                  className="h-full w-full"
                  preserveAspectRatio="xMidYMid meet"
                  role="img"
                  aria-label="Карта мира: США, Беларусь и Катар"
                >
                  <defs>
                    <filter id="glow-marker" x="-200%" y="-200%" width="500%" height="500%">
                      <feGaussianBlur stdDeviation="5" result="blur" />
                      <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                    <filter id="glow-country" x="-60%" y="-60%" width="220%" height="220%">
                      <feGaussianBlur stdDeviation="4" result="blur" />
                      <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                    <radialGradient id="mapVignette" cx="50%" cy="50%" r="72%">
                      <stop offset="0%" stopColor="#060e1e" stopOpacity="0" />
                      <stop offset="100%" stopColor="#020810" stopOpacity="0.55" />
                    </radialGradient>
                  </defs>

                  {/* Ocean background */}
                  <rect width="1000" height="520" fill="#060e1e" />

                  {/* Graticule grid */}
                  <g stroke="#0d1f3c" strokeWidth="0.7" opacity="1">
                    {[87, 145, 203, 260, 318, 376, 433].map((y) => (
                      <line key={`lat-${y}`} x1="0" y1={y} x2="1000" y2={y} />
                    ))}
                    {[100, 200, 300, 400, 500, 600, 700, 800, 900].map((x) => (
                      <line key={`lon-${x}`} x1={x} y1="0" x2={x} y2="520" />
                    ))}
                  </g>
                  {/* Equator */}
                  <line x1="0" y1="260" x2="1000" y2="260" stroke="#112848" strokeWidth="1" opacity="0.8" />

                  {/* Continent fills — properly positioned */}
                  <g fill="#0d2348" stroke="#1a3a6e" strokeWidth="1.2" strokeLinejoin="round">
                    {continentPaths.map((d, i) => (
                      <path key={i} d={d} />
                    ))}
                  </g>

                  {/* Country highlights */}
                  {locations.map((loc) => {
                    const isActive = loc.id === activeLocationId;
                    return (
                      <path
                        key={`country-${loc.id}`}
                        d={loc.countryPath}
                        fill={isActive ? "#2563eb" : "#1d4a9e"}
                        stroke={isActive ? "#60a5fa" : "#3b71d0"}
                        strokeWidth={isActive ? 1.5 : 1}
                        opacity={isActive ? 1 : 0.75}
                        filter={isActive ? "url(#glow-country)" : undefined}
                      />
                    );
                  })}

                  {/* Connection arcs */}
                  <g stroke="#3b82f6" strokeWidth="1.5" strokeDasharray="6 8" fill="none" opacity="0.35">
                    <path d={`M ${locations[0].markerX} ${locations[0].markerY} C 370,75 480,68 ${locations[1].markerX} ${locations[1].markerY}`} />
                    <path d={`M ${locations[1].markerX} ${locations[1].markerY} C 606,78 626,118 ${locations[2].markerX} ${locations[2].markerY}`} />
                  </g>

                  {/* Location markers */}
                  {locations.map((loc) => {
                    const isActive = loc.id === activeLocationId;
                    return (
                      <g
                        key={`marker-${loc.id}`}
                        onMouseEnter={() => setActiveLocationId(loc.id)}
                        onClick={() => setActiveLocationId(loc.id)}
                        style={{ cursor: "pointer" }}
                      >
                        <circle
                          cx={loc.markerX}
                          cy={loc.markerY}
                          r={isActive ? 18 : 13}
                          fill="none"
                          stroke={isActive ? "#60a5fa" : "#3b82f6"}
                          strokeWidth="1.5"
                          opacity={isActive ? 0.6 : 0.28}
                        >
                          <animate attributeName="r" values={isActive ? "12;20;12" : "9;14;9"} dur="2.6s" repeatCount="indefinite" />
                          <animate attributeName="opacity" values={isActive ? "0.7;0.1;0.7" : "0.35;0.04;0.35"} dur="2.6s" repeatCount="indefinite" />
                        </circle>
                        <circle cx={loc.markerX} cy={loc.markerY} r={isActive ? 7 : 5} fill={isActive ? "#3b82f6" : "#1d4ed8"} filter="url(#glow-marker)" />
                        <circle cx={loc.markerX} cy={loc.markerY} r="2.5" fill="#ffffff" />
                      </g>
                    );
                  })}

                  {/* Active location tooltip */}
                  <g transform={`translate(${activeLocation.labelX} ${activeLocation.labelY})`}>
                    <rect width="174" height="50" rx="10" fill="#0d1f38" stroke="#2563eb" strokeWidth="1.2" opacity="0.96" />
                    <text x="13" y="20" fill="#f1f5f9" fontSize="12" fontWeight="700" fontFamily="sans-serif">
                      {activeLocation.country}
                    </text>
                    <text x="13" y="36" fill="#64748b" fontSize="10" fontFamily="sans-serif">
                      {activeLocation.region}
                    </text>
                  </g>

                  {/* Vignette */}
                  <rect width="1000" height="520" fill="url(#mapVignette)" />
                </svg>
              </div>
            </div>

            {/* Highlight feature cards */}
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

          {/* Location detail sidebar */}
          <div className="space-y-4">
            {/* Active detail card */}
            <div className="rounded-[24px] border border-primary/20 bg-primary/5 p-5">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  {activeLocation.icon}
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-display text-base font-semibold text-foreground">{activeLocation.country}</p>
                    <span className="rounded-full bg-background px-2.5 py-0.5 text-xs font-medium text-primary">{activeLocation.region}</span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-foreground/90">{activeLocation.project}</p>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{activeLocation.summary}</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {activeLocation.formats.map((fmt) => (
                      <span key={fmt} className="rounded-full border border-border/50 bg-background/80 px-2.5 py-0.5 text-xs text-muted-foreground">
                        {fmt}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Location list */}
            <div className="grid gap-3">
              {locations.map((loc) => {
                const isActive = loc.id === activeLocationId;
                return (
                  <button
                    key={loc.id}
                    type="button"
                    onMouseEnter={() => setActiveLocationId(loc.id)}
                    onFocus={() => setActiveLocationId(loc.id)}
                    onClick={() => setActiveLocationId(loc.id)}
                    className={`rounded-[20px] border p-4 text-left transition-all duration-300 ${
                      isActive
                        ? "border-primary/35 bg-primary/10 shadow-lg shadow-primary/10"
                        : "border-border/50 bg-card/70 hover:border-primary/20 hover:bg-background/70"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-muted-foreground">
                          <MapPin className="h-3 w-3 text-primary" />
                          {loc.region}
                        </div>
                        <h4 className="mt-1.5 font-display text-base font-semibold text-foreground">{loc.country}</h4>
                        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted-foreground">{loc.project}</p>
                      </div>
                      <ArrowUpRight className={`mt-0.5 h-4 w-4 shrink-0 ${isActive ? "text-primary" : "text-muted-foreground"}`} />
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
